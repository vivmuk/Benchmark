"""Turn bench/raw/speedlab/*.json into site/speedlab.js (the Speed lab tab)."""
import datetime, statistics
from common import *

DIR = RAW / "speedlab"


def med(xs):
    xs = [x for x in xs if isinstance(x, (int, float))]
    return statistics.median(xs) if xs else None


def rnd(x, n=2):
    return None if x is None else round(x, n)


# How a model id maps to the lab and icon used by the site.
LAB_RULES = [
    ("claude", "Anthropic"), ("gemini", "Google"), ("gemma", "Google"), ("openai", "OpenAI"),
    ("qwen", "Alibaba"), ("deepseek", "DeepSeek"), ("kimi", "Moonshot AI"), ("glm", "Z.ai"),
    ("z-ai", "Z.ai"), ("zai-org", "Z.ai"), ("minimax", "MiniMax"), ("grok", "xAI"),
    ("nemotron", "NVIDIA"), ("nvidia", "NVIDIA"), ("amazon", "Amazon"), ("mistral", "Mistral"),
    ("aion", "Aion Labs"), ("xiaomi", "Xiaomi"), ("mimo", "Xiaomi"), ("seed", "ByteDance"),
    ("inkling", "Thinking Machines"), ("hy4", "Tencent"), ("llama", "Meta"), ("muse", "Meta"),
    ("abliteration", "Abliteration AI"), ("venice", "Venice"), ("olafangensan", "Z.ai"),
]
ICON_RULES = [
    ("claude", "claude-color"), ("gemini", "gemini-color"), ("gemma", "gemma-color"),
    ("openai", "openai"), ("qwen", "qwen-color"), ("deepseek", "deepseek-color"),
    ("kimi", "kimi-color"), ("glm", "zai"), ("z-ai", "zai"), ("zai-org", "zai"),
    ("minimax", "minimax"), ("grok", "grok"), ("nemotron", "nvidia"), ("nvidia", "nvidia"),
    ("amazon", "amazon-color"), ("mistral", "mistral-color"), ("aion", "aionlabs-color"),
    ("seed", "bytedance-color"), ("inkling", "thinkingmachines"), ("hy4", "hy4"),
    ("llama", "meta-color"), ("muse", "meta-color"), ("abliteration", "venice-color"),
    ("venice", "venice-color"), ("olafangensan", "zai"),
]


def lookup(mid, rules):
    k = mid[5:] if mid.startswith("e2ee-") else mid
    for key, val in rules:
        if key in k:
            return val
    return "Venice" if rules is LAB_RULES else "venice-color"


def runs(mid, probe, n):
    out = []
    for i in range(n):
        r = load(DIR / ("%s-%s-%d.json" % (mid, probe, i)))
        if r:
            out.append(r)
    return out


def build_model(mid, s):
    name = s["name"] + (" (E2EE)" if mid.startswith("e2ee-") else "")
    m = {"id": mid, "name": name, "lab": lookup(mid, LAB_RULES), "icon": "logos/%s.svg" % lookup(mid, ICON_RULES),
         "released": datetime.datetime.fromtimestamp(s["created"], datetime.timezone.utc).date().isoformat(),
         "price_in": s["in"], "price_out": s["out"], "context": s.get("context"), "privacy": s.get("privacy"),
         "reasoning": s["reasoning"], "effort": s.get("effort")}

    ping = [r for r in runs(mid, "ping", 3) if not r.get("error")]
    ttfts = [r["t_first_token"] for r in ping if r.get("t_first_token") is not None]
    fws = [r["t_first_content"] for r in ping if r.get("t_first_content") is not None]
    m["ttft"] = rnd(med(ttfts), 3)
    m["ttft_min"] = rnd(min(ttfts), 3) if ttfts else None
    m["ttft_max"] = rnd(max(ttfts), 3) if ttfts else None
    m["ttft_n"] = len(ttfts)
    m["first_word"] = rnd(med(fws), 3)
    m["first_word_min"] = rnd(min(fws), 3) if fws else None
    m["first_word_max"] = rnd(max(fws), 3) if fws else None
    m["first_word_n"] = len(fws)

    gen = [r for r in runs(mid, "gen", 2)
           if not r.get("error") and (r.get("usage") or {}).get("completion_tokens")]
    tps, ans, toks, trunc = [], [], [], 0
    for r in gen:
        ct = r["usage"]["completion_tokens"]
        # Wall-clock throughput: billed output tokens over the whole request. A span-based
        # figure (last token - first token) explodes for providers that deliver a burst.
        tps.append(ct / r["t_total"])
        toks.append(ct)
        if r.get("finish") == "length":
            trunc += 1
        else:
            ans.append(r["t_total"])
    m["tps"] = rnd(med(tps), 1)
    m["tps_n"] = len(tps)
    m["out_tokens"] = rnd(med(toks), 0)
    m["answer_s"] = rnd(med(ans), 1)
    m["gen_truncated"] = trunc

    pf = [r for r in runs(mid, "prefill", 2) if not r.get("error") and r.get("t_first_token") is not None]
    pts = [r["t_first_token"] for r in pf]
    ptoks = [(r.get("usage") or {}).get("prompt_tokens") for r in pf]
    ptoks = [x for x in ptoks if x]
    m["prefill_s"] = rnd(med(pts), 3)
    m["prefill_tokens"] = rnd(med(ptoks), 0)
    m["prefill_n"] = len(pts)
    m["prefill_tps"] = round(med(ptoks) / med(pts)) if (pts and ptoks) else None
    if m["prefill_s"] is None:
        e = next((r for r in runs(mid, "prefill", 2) if r.get("error")), None)
        if e:
            m["prefill_error"] = ("timed out after 120 s" if e.get("error") == "exception"
                                  else "HTTP %s" % e.get("error"))

    if m["ttft"] is None:
        e = next((r for r in runs(mid, "ping", 3) if r.get("error")), None)
        m["status"] = "failed"
        m["error"] = ("%s: %s" % (e.get("error"), str(e.get("body", ""))[:180])) if e else "No result."
    else:
        m["status"] = "ok"
    return m


def main():
    specs = load(DIR / "specs.json") or {}
    models, spend = [], 0.0
    for mid, s in specs.items():
        for p in sorted(DIR.glob(mid + "-*.json")):
            try:
                spend += (json.loads(p.read_text()).get("cost") or 0)
            except Exception:
                pass
        if not (DIR / (mid + "-ping-0.json")).exists() and not (DIR / (mid + "-ping-1.json")).exists():
            continue
        models.append(build_model(mid, s))
    # newest first when equal on every other sort
    models.sort(key=lambda m: m["released"], reverse=True)
    ok = [m for m in models if m.get("ttft") is not None]
    data = {"generated": datetime.date.today().isoformat(), "catalog": len(specs), "tested": len(ok),
            "spend": round(spend, 2), "models": models}
    (SITE / "speedlab.js").write_text("window.SPEEDLAB = " + json.dumps(data, indent=1).replace("</", "<\\/") + ";\n")
    print("speedlab: %d models, %d with ttft, spend $%.2f" % (len(models), len(ok), spend))
    for m in sorted(ok, key=lambda x: x["ttft"])[:12]:
        print("  %-44s ttft %.2fs  fw %s  tps %s  ans %s  pf %s" % (
            m["id"], m["ttft"], m["first_word"], m["tps"], m["answer_s"], m["prefill_s"]))
    bad = [m for m in models if m.get("status") != "ok"]
    if bad:
        print("FAILED:", [(m["id"], m.get("error", "")[:80]) for m in bad])


if __name__ == "__main__":
    main()
