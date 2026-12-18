"""Speed lab: TTFT, first visible word, streaming speed and 4k-prompt latency for every
text model in the Venice catalogue.

Three probes, per model, stored one JSON per call under bench/raw/speedlab/:

  <id>-ping-<n>     a one-sentence question, read until the first visible word, then closed.
                    Gives the first token (any - reasoning counts) and the first visible word.
  <id>-gen-<n>      a 120-word writing task, read to the end. Gives stream speed and answer time.
  <id>-prefill-<n>  a ~4,000-token document plus a one-word answer. Gives prompt latency.

Resumable: a stored result without an error is reused. Run: python3 speedlab.py [model-id ...]
"""
import http.client, json, random, socket, sys, time
from concurrent.futures import ThreadPoolExecutor
from common import *

DIR = RAW / "speedlab"

PING_PROMPT = "Describe the ocean in one short sentence."
GEN_PROMPT = ("Write a plain-prose explanation, about 120 words long, of how a bicycle works. "
              "No headings, no lists, no preamble.")
PREFILL_ASKS = "Question: reply with the single word OK."

FILLER = [
    "The water cycle describes how water moves between the ocean, the atmosphere and the land. Heat from "
    "the sun evaporates water from the surface of lakes, rivers and seas. The vapour rises, cools and "
    "condenses into tiny droplets that form clouds. When droplets grow heavy enough they fall as rain, "
    "snow or hail. Some of the water runs quickly over the ground into streams and rivers; some sinks "
    "into the soil and slowly refills underground reservoirs. Plants take up moisture through their roots "
    "and release it again through their leaves, a process called transpiration. Glaciers and ice caps "
    "store water for long periods. The cycle has no beginning and no end, and the total amount of water "
    "on Earth stays roughly the same.",

    "A suspension bridge carries the weight of its deck and traffic by turning it into tension in the "
    "main cables, then passing that tension to towers and anchorages. The roadway is held by hangers that "
    "hang from the main cables at regular intervals. Each hanger is in tension: the deck pulls down on "
    "it, and it pulls down on the cable with nearly the same force. Because the deck is continuous, a "
    "heavy truck also changes the forces in neighbouring hangers, spreading the disturbance over a long "
    "stretch. The main cables take these loads mostly as axial tension and adopt a curved shape close to "
    "a parabola under a uniform load. Towers carry the cable forces to the ground.",

    "The printing press spread across Europe in the fifteenth century after Johannes Gutenberg combined "
    "movable metal type, oil-based ink and a screw press in Mainz. Before it, books were copied by hand, "
    "mostly in monasteries, and a single volume could take months to produce. A press could print "
    "hundreds of pages a day, so the price of a book fell sharply and the number of titles grew. "
    "Printers set type one letter at a time in a composing stick, inked the forme with leather balls, "
    "laid a damp sheet on it and pulled the bar. The trade moved from town to town with its craftsmen, "
    "and by 1500 presses were working in more than two hundred European cities.",

    "Tides are the regular rise and fall of the sea caused mainly by the gravitational pull of the Moon "
    "and, to a lesser extent, the Sun. The Moon pulls the water on the near side of the Earth toward it "
    "and the Earth itself away from the water on the far side, which produces two tidal bulges. As the "
    "Earth rotates, a coast passes through both bulges each day, giving two high waters and two low "
    "waters in about twenty-four hours and fifty minutes. When the Sun and Moon line up, at new and "
    "full moon, their pulls add and the range is largest: these are spring tides. When they are at "
    "right angles, at the quarter moons, the range is smallest: neap tides.",

    "Photosynthesis is the process by which plants, algae and some bacteria use light energy to convert "
    "carbon dioxide and water into sugars and oxygen. In plants it takes place in chloroplasts, which "
    "contain the green pigment chlorophyll. The light reactions, on the thylakoid membranes, split "
    "water molecules, release oxygen and store energy in ATP and NADPH. The Calvin cycle, in the stroma, "
    "then uses that energy to fix carbon dioxide into three-carbon sugars. The overall equation is six "
    "molecules of carbon dioxide plus six of water, with light, giving one molecule of glucose and six "
    "of oxygen. The sugars feed the plant and, through the food chain, almost every other living thing.",

    "Roman roads were built by soldiers and engineers to move troops, supplies and messages quickly "
    "across the empire. Surveyors laid out a straight line with a groma and dug a trench down to firm "
    "ground. They placed large stones as a foundation, then layers of gravel and sand, and finally "
    "paving stones on top, slightly raised in the middle so rain ran off to ditches on either side. "
    "The best roads were about three to five metres wide, enough for two carts to pass. Milestones "
    "recorded distances, and posting stations along the route offered fresh horses. Some of the routes, "
    "such as the Appian Way, are still in use today.",

    "A bicycle works by turning the rider's pedalling into forward motion through a chain and two "
    "wheels. The pedals turn a toothed chainring; the chain carries that turning to a smaller cog on "
    "the rear wheel. Gears let the rider choose how far the wheel turns for each turn of the pedals: a "
    "low gear is easy to push on a hill, a high gear covers more ground on the flat. The frame holds "
    "the wheels in line and carries the rider's weight. When the front wheel meets a bump, the tyre "
    "flexes and the fork and frame absorb part of the shock. To turn, the rider leans the bicycle and "
    "steers; at speed, leaning does most of the work.",

    "Bread rises because yeast and bacteria in the dough ferment sugars released from the flour. The "
    "microbes produce carbon dioxide, which is trapped in the stretchy gluten network and makes the "
    "dough swell, and they also produce alcohol and acids that give flavour. A long, cool fermentation "
    "gives a sourer taste and a better rise in the oven. In the oven, the gas expands quickly, the "
    "dough sets, and the crust browns through reactions between sugars and amino acids. Steam escaping "
    "from the surface keeps the crust soft for the first minutes so the loaf can grow; later the crust "
    "hardens and darkens. Bakers judge the rise by the springiness of the dough.",

    "The Solar System formed about four and a half billion years ago from a cloud of gas and dust that "
    "collapsed under its own gravity. Most of the material fell to the centre to form the Sun; the "
    "rest flattened into a disc in which dust grains stuck together and grew into planets. The four "
    "inner planets are rocky and small, while the outer planets are giants of gas and ice. Between "
    "Mars and Jupiter lies the asteroid belt, left over from a region where the growing planetesimals "
    "could not assemble into a planet. Comets come from the cold outer reaches, and their tails point "
    "away from the Sun. The planets move in nearly circular orbits, all in the same direction.",

    "Paper is made from plant fibres suspended in water and pressed into a flat sheet. The basic "
    "process has changed little since it was developed in China: the fibres are separated, washed, "
    "beaten and mixed with water, then a suspension is scooped onto a screen so the water drains "
    "away. The wet sheet is pressed, dried and often sized or coated to make it smooth. Modern mills "
    "use wood pulp, recovered paper and mineral fillers, and machines can make sheets many metres "
    "wide at speeds above a kilometre a minute. The way the fibres align during draining gives paper "
    "its grain, and the amount of filler determines its opacity. Recycling shortens the fibres, so "
    "recycled stock is usually weaker.",
]


def prefill_prompt(run):
    """A ~4,000-token document, shuffled per run so no prefix cache can serve it."""
    rnd = random.Random(20261218 + run)
    paras = []
    while sum(len(p.split()) for p in paras) < 2900:
        block = FILLER[:]
        rnd.shuffle(block)
        paras += block
    doc = "\n\n".join(paras)
    return ("Read the reference text below.\n\n" + doc + "\n\n" + PREFILL_ASKS)


def sse(model, content, max_tokens, timeout, stop_on=None):
    """Stream one chat completion and time the deltas. stop_on: None | 'first_token' | 'first_content'."""
    body = {"model": model, "messages": [{"role": "user", "content": content}], "stream": True,
            "stream_options": {"include_usage": True},
            "venice_parameters": {"include_venice_system_prompt": False},
            "max_completion_tokens": max_tokens}
    c = http.client.HTTPSConnection("api.venice.ai", timeout=timeout)
    t0 = time.monotonic()
    try:
        c.request("POST", "/api/v1/chat/completions", json.dumps(body),
                  {"Authorization": "Bearer " + key(), "Content-Type": "application/json"})
        r = c.getresponse()
    except Exception as e:
        c.close()
        return {"error": "exception", "body": repr(e)[:300], "t_total": round(time.monotonic() - t0, 3)}
    if r.status != 200:
        b = r.read().decode("utf-8", "replace")[:400]
        c.close()
        return {"error": r.status, "body": b, "t_total": round(time.monotonic() - t0, 3)}
    out = {"t_first_token": None, "t_first_kind": None, "t_first_content": None, "t_last": None,
           "content_chars": 0, "reasoning_chars": 0, "chunks": 0, "finish": None, "usage": None}
    try:
        for line in r:
            if not line.startswith(b"data:"):
                continue
            d = line[5:].strip()
            if d == b"[DONE]":
                break
            try:
                j = json.loads(d)
            except ValueError:
                continue
            if j.get("usage"):
                out["usage"] = j["usage"]
            for ch in j.get("choices") or []:
                if ch.get("finish_reason"):
                    out["finish"] = ch["finish_reason"]
                dl = ch.get("delta") or {}
                rc = dl.get("reasoning_content") or dl.get("reasoning")
                rd = dl.get("reasoning_details")
                if rc is None and rd:
                    # Some providers send encrypted reasoning as a list of detail objects.
                    rc = rd if isinstance(rd, str) else ("".join(str(x.get("data") or x.get("text") or "") for x in rd if isinstance(x, dict)) or "reasoning")
                ct = dl.get("content")
                if rc or ct:
                    now = time.monotonic() - t0
                    if out["t_first_token"] is None:
                        out["t_first_token"] = now
                        out["t_first_kind"] = "reasoning" if (rc and not ct) else "content"
                    out["t_last"] = now
                    out["chunks"] += 1
                if rc:
                    out["reasoning_chars"] += len(rc) if isinstance(rc, str) else 1
                if ct:
                    if out["t_first_content"] is None:
                        out["t_first_content"] = now
                    out["content_chars"] += len(ct) if isinstance(ct, str) else 1
            if stop_on == "first_token" and out["t_first_token"] is not None:
                break
            if stop_on == "first_content" and out["t_first_content"] is not None:
                break
    except Exception as e:  # socket timeout, reset, closed early
        out["timeout"] = repr(e)[:120]
    out["t_total"] = round(time.monotonic() - t0, 3)
    c.close()
    return out


TRANSIENT = (402, 429, 500, 502, 503, 504)


def do_call(spec, tag, content, max_tokens, timeout, stop_on, i):
    mid = spec["id"]
    path = DIR / ("%s-%s-%d.json" % (mid, tag, i))
    old = load(path)
    if old and not old.get("error"):
        return old
    r = {"error": "not run"}
    for attempt in range(3):
        r = sse(mid, content, max_tokens, timeout, stop_on)
        if not r.get("error"):
            break
        if not (isinstance(r.get("error"), str) or r["error"] in TRANSIENT):
            break
        if attempt < 2:
            time.sleep(8 * (attempt + 1))
    r["probe"] = tag
    u = r.get("usage") or {}
    if u:
        r["cost"] = round((u.get("prompt_tokens", 0) * spec["in"] + u.get("completion_tokens", 0) * spec["out"]) / 1e6, 6)
    save(path, r)
    if r.get("error"):
        print("%s %s-%d ERR %s %s" % (mid, tag, i, r.get("error"), str(r.get("body", ""))[:100]), flush=True)
    else:
        print("%s %s-%d ok ttft=%s fw=%s t=%.1fs%s" % (
            mid, tag, i, _f(r.get("t_first_token")), _f(r.get("t_first_content")), r["t_total"],
            (" " + str(r.get("finish"))) if r.get("finish") else ""), flush=True)
    return r


def _f(v):
    return "-" if v is None else round(v, 2)


def run_model(spec):
    mid = spec["id"]
    try:
        for i in range(3):
            do_call(spec, "ping", PING_PROMPT, spec["max_out"], 120, "first_content", i)
        for i in range(2):
            do_call(spec, "gen", GEN_PROMPT, spec["max_out"], 240, None, i)
        for i in range(2):
            do_call(spec, "prefill", prefill_prompt(i), 64, 120, None, i)
    except Exception as e:
        print(mid, "LOOP ERROR", repr(e)[:200], flush=True)
    return mid


def catalogue():
    out = {}
    for x in get("/models?type=text")["data"]:
        s = x["model_spec"]
        cap = s.get("capabilities", {})
        out[x["id"]] = {"id": x["id"], "name": s["name"], "created": x["created"],
                        "in": s["pricing"]["input"]["usd"], "out": s["pricing"]["output"]["usd"],
                        "context": s.get("availableContextTokens") or x.get("context_length"),
                        "max_out": min(8192, s.get("maxCompletionTokens") or 8192),
                        "vision": bool(cap.get("supportsVision")),
                        "reasoning": bool(cap.get("supportsReasoning")),
                        "effort": cap.get("defaultReasoningEffort"),
                        "privacy": s.get("privacy")}
    return out


if __name__ == "__main__":
    DIR.mkdir(parents=True, exist_ok=True)
    cat = catalogue()
    save(DIR / "specs.json", cat)
    only = sys.argv[1:]
    specs = [cat[m] for m in cat if not only or m in only]
    print("models:", len(specs), flush=True)
    t0 = time.time()
    with ThreadPoolExecutor(5) as ex:
        list(ex.map(run_model, specs))
    done = {p.name for p in DIR.glob("*.json")}
    print("SPEEDLAB DONE %d files in %.0fs" % (len(done), time.time() - t0), flush=True)
