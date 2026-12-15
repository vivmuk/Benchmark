#!/usr/bin/env python3
"""Three light-background front-end tasks, with per-task tokens, cost and component counts.

Why: the original design test was one dark landing page, which conflated "can it design"
with "does it like dark themes". These three briefs are all light-on-white and cover the
shapes models actually get asked for - a data dashboard, a working application, and a
marketing site - and each one names the components it expects, so "how many unique
components did it add" can be counted rather than guessed.

    python3 design3.py gemini-4-neon
    python3 design3.py deepseek-v4-1-flash-1214 --reasoning low --tasks dashboard app
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from common import RAW, cost, load, save, stream
import run as R

OUT = RAW / "design3"

LIGHT = ("Use a light interface: page background #FFFFFF or #F7F9FC, dark ink for text, "
         "one or two saturated accents. No dark mode, no full-bleed dark hero.")

COMMON = ("Return one self-contained HTML file in a single ```html block: inline CSS and JS only, "
          "no external fonts, images, libraries or network requests. Every icon or illustration must "
          "be drawn in code (SVG or CSS). Target 1280px wide and stay legible at 390px. ")

PROMPTS = {
    "dashboard": (
        "Design and build an operations dashboard for Helio, a solar-farm operator with 42 sites. "
        + LIGHT + " " + COMMON +
        "It must include: a left rail or top bar with product name and 3 nav items; a filter bar "
        "(date range, site select, segment toggle); a KPI row of four metrics with deltas; one trend "
        "chart drawn as inline SVG with a legend and a hover tooltip; a status/donut or gauge; a data "
        "table with 6 rows, sortable headers and status pills; an alert banner; and a footer strip with "
        "last-updated time. Data can be invented but must look internally consistent."
    ),
    "app": (
        "Design and build a working application screen for Relay, a small-team project tracker. "
        + LIGHT + " " + COMMON +
        "It must include: a sidebar with workspace switcher and 4 nav sections; a list/detail split view "
        "with a searchable task list on the left and the selected task on the right; an inline-editable "
        "title; a status and assignee picker; a comment composer with an avatar; a command palette opened "
        "by Cmd/Ctrl-K; a modal for creating a task; a toast after saving; an empty state; and keyboard "
        "focus styles. Interactions must actually work in vanilla JS - opening the palette, switching "
        "tasks, editing a title, saving and showing the toast."
    ),
    "website": (
        "Design and build a marketing website for Northwind, a climate-risk analytics company selling "
        "to insurers. " + LIGHT + " " + COMMON +
        "It must include: a sticky nav; a hero with a headline, subhead and two CTAs plus a code-drawn "
        "illustration; a logo strip of six customers; three feature blocks; a product screenshot mock "
        "drawn in HTML; a metrics band with three numbers; a two-tier pricing table; one testimonial; an "
        "FAQ accordion with four items; a final CTA; and a footer with four columns."
    ),
}

# One category per component, matched against tags, attributes and class names.
COMPONENTS = {
    "nav bar": r"<nav\b|class=\"[^\"]*nav",
    "sidebar": r"<aside\b|class=\"[^\"]*sidebar|class=\"[^\"]*rail",
    "hero": r"class=\"[^\"]*hero",
    "kpi / stat card": r"class=\"[^\"]*(kpi|stat|metric)",
    "chart (svg)": r"<(svg|canvas)\b",
    "data table": r"<table\b|role=\"table\"",
    "form": r"<form\b",
    "text input": r"<input[^>]+type=\"(text|search|email)\"",
    "select / dropdown": r"<select\b|class=\"[^\"]*(dropdown|select)",
    "toggle / switch": r"type=\"checkbox\"[^>]*role=\"switch\"|class=\"[^\"]*(switch|toggle)",
    "slider": r"type=\"range\"|class=\"[^\"]*slider",
    "button (primary)": r"class=\"[^\"]*(btn|button)[^\"]*(primary|accent)|<button[^>]*class=\"[^\"]*primary",
    "modal / dialog": r"<dialog\b|role=\"dialog\"|class=\"[^\"]*modal",
    "drawer / panel": r"class=\"[^\"]*(drawer|panel)",
    "tabs": r"role=\"tab\"|class=\"[^\"]*tabs?\b",
    "accordion": r"<details\b|class=\"[^\"]*accordion",
    "toast / notification": r"class=\"[^\"]*(toast|snackbar|notification)",
    "tooltip": r"class=\"[^\"]*tooltip|title=\"[^\"]+\"",
    "badge / pill": r"class=\"[^\"]*(badge|pill|chip)",
    "avatar": r"class=\"[^\"]*avatar",
    "breadcrumb": r"class=\"[^\"]*breadcrumb",
    "pagination": r"class=\"[^\"]*pagination",
    "progress bar": r"<progress\b|class=\"[^\"]*progress",
    "skeleton / loader": r"class=\"[^\"]*(skeleton|loader|spinner)",
    "empty state": r"class=\"[^\"]*empty",
    "search": r"type=\"search\"|class=\"[^\"]*search",
    "command palette": r"class=\"[^\"]*(palette|command)",
    "stepper": r"class=\"[^\"]*step",
    "timeline": r"class=\"[^\"]*timeline",
    "kanban / board": r"class=\"[^\"]*(kanban|board|column)",
    "calendar / date": r"type=\"date\"|class=\"[^\"]*calendar",
    "pricing table": r"class=\"[^\"]*pricing",
    "testimonial": r"class=\"[^\"]*testimonial",
    "faq": r"class=\"[^\"]*faq",
    "logo strip": r"class=\"[^\"]*logos?",
    "footer": r"<footer\b",
    "alert banner": r"class=\"[^\"]*(alert|banner)",
    "filter bar": r"class=\"[^\"]*filter",
    "sort control": r"class=\"[^\"]*sort|aria-sort",
    "comment composer": r"class=\"[^\"]*comment",
    "gauge / donut": r"class=\"[^\"]*(gauge|donut|radial)",
    "sparkline": r"class=\"[^\"]*spark",
}


def analyse(html: str) -> dict:
    low = html.lower()
    found = sorted(k for k, pat in COMPONENTS.items() if re.search(pat, low, re.I))
    # A light page: the most common background colour must be near-white.
    # Resolve CSS custom properties first: models often write background: var(--bg-canvas).
    vars_ = dict(re.findall(r"(--[a-z0-9-]+)\s*:\s*(#[0-9a-f]{3,6})", low))
    raw_bgs = re.findall(r"background(?:-color)?\s*:\s*([^;\"'}]{2,40})", low)
    bgs = []
    for b in raw_bgs:
        b = b.strip()
        m = re.match(r"var\((--[a-z0-9-]+)", b)
        if m and m.group(1) in vars_:
            b = vars_[m.group(1)]
        m2 = re.match(r"(#[0-9a-f]{3,6})", b)
        if m2:
            bgs.append(m2.group(1))
    def lum(h):
        h = h.lstrip("#")
        if len(h) == 3: h = "".join(c * 2 for c in h)
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
    whites = [lum(c) for c in bgs]
    return {
        "components": found,
        "component_count": len(found),
        "interactive_elements": len(re.findall(r"<(button|input|select|textarea|dialog|details)\b", low)),
        "sections": len(re.findall(r"<(section|main|aside|header|footer|nav)\b", low)),
        "inline_svg": len(re.findall(r"<svg\b", low)),
        "bytes": len(html),
        "light_background": (sum(1 for w in whites if w > 0.85) / len(whites) > 0.5) if whites else None,
    }


def one(model: str, task: str, reasoning: str | None) -> dict:
    sp = R.specs()[model]
    sp["max_out"] = min(sp["max_out"], 65536)
    raw = R.call("design3/" + task, sp, [{"role": "user", "content": PROMPTS[task]}],
                 suffix="" if not reasoning else "-" + reasoning, reasoning=reasoning)
    text = raw.get("text") or ""
    out = {"model": model, "task": task, "reasoning": reasoning or "default",
           "finish": raw.get("finish"), "seconds": round(raw.get("t_total") or 0, 1),
           "tokens": (raw.get("usage") or {}).get("completion_tokens"),
           "reasoning_tokens": ((raw.get("usage") or {}).get("completion_tokens_details") or {}).get("reasoning_tokens"),
           "cost_usd": round(raw.get("cost") or 0, 4), "chars": len(text)}
    if text and "</html>" in text.lower():
        out.update(analyse(text))
    else:
        out["error"] = "incomplete output"
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("models", nargs="+")
    ap.add_argument("--reasoning", default=None)
    ap.add_argument("--tasks", nargs="*", default=list(PROMPTS))
    args = ap.parse_args()

    jobs = [(m, t) for m in args.models for t in args.tasks]
    with ThreadPoolExecutor(4) as ex:
        results = list(ex.map(lambda j: one(j[0], j[1], args.reasoning), jobs))

    summary = load(OUT / "summary.json", {}) or {}
    for r in results:
        summary["%s|%s" % (r["model"], r["task"])] = r
        print("%-30s %-10s %s comps, %s tok, $%.4f, %ss%s" % (
            r["model"], r["task"], r.get("component_count", "–"), r.get("tokens"),
            r.get("cost_usd", 0), r.get("seconds"), "  " + r["error"] if r.get("error") else ""))
    save(OUT / "summary.json", summary)
    print("wrote", OUT / "summary.json")


if __name__ == "__main__":
    main()
