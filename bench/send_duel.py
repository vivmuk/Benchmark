#!/usr/bin/env python3
"""Email the duel report with the HTML attached, then verify it landed in Sent."""
from __future__ import annotations

import datetime
import email
import imaplib
import os
import smtplib
import time
from email.message import EmailMessage
from pathlib import Path

SENDER = "vivgatesai@gmail.com"
RECIPIENT = "vivek@live.de"
PASSWORD = Path.home().joinpath(".hermes/secrets/gmail_app_password").read_text().strip()
REPORT = Path(__file__).resolve().parent.parent / "site" / "duel.html"

SUMMARY = """DeepSeek V4.1 Flash, one revision apart — three benchmarks, same prompts.

EXAM (30 closed-book items, answer key withheld): 1214 30/30, 1017 30/30.
  physics 15–15 · maths 15–15. Both at ceiling; the new revision got there in
  4,199 output tokens against 6,240 (33% fewer) and 14.6 s against 29.6 s.

CODE (merge_intervals, 6 hidden assertions): 1214 6/6 in 120 tokens, 1017 6/6 in 415.

BUILD (light ops dashboard, component checklist): 1214 16 components, 1017 13 —
  and the new model used 34,233 tokens against 43,314 while finishing faster
  (134 s vs 166 s).

Totals across the three tasks: 1214 38,552 tokens / $0.0234 · 1017 49,969 / $0.0448.
Same correctness, roughly half the cost and a quarter fewer tokens.

Full report attached as HTML; open it in any browser.
"""


def main() -> None:
    msg = EmailMessage()
    msg["From"] = SENDER
    msg["To"] = RECIPIENT
    msg["Subject"] = "DeepSeek 1214 vs 1017 — exam, code, build (HTML report)"
    msg.set_content(SUMMARY)
    msg.add_alternative(
        "<html><body style=\"font-family:-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.55;color:#0B1220\">"
        "<h2 style=\"margin:0 0 4px\">DeepSeek V4.1 Flash, one revision apart</h2>"
        "<p style=\"color:#44506B;margin:0 0 16px\">Three benchmarks, identical prompts, reasoning pinned to low.</p>"
        "<table cellpadding=6 cellspacing=0 style=\"border-collapse:collapse;font-size:14px\">"
        "<tr><th align=left style=\"border-bottom:1px solid #E2E8F0\">Task</th><th align=left style=\"border-bottom:1px solid #E2E8F0\">1214 · new</th><th align=left style=\"border-bottom:1px solid #E2E8F0\">1017 · previous</th></tr>"
        "<tr><td>Exam (30 items)</td><td><strong>30/30</strong> · 4,199 tok · 14.6 s</td><td>30/30 · 6,240 tok · 29.6 s</td></tr>"
        "<tr><td>Code (6 tests)</td><td><strong>6/6</strong> · 120 tok</td><td>6/6 · 415 tok</td></tr>"
        "<tr><td>Build (components)</td><td><strong>16</strong> · 34,233 tok · 134 s</td><td>13 · 43,314 tok · 166 s</td></tr>"
        "<tr><td><strong>Total</strong></td><td><strong>38,552 tok · $0.0234</strong></td><td>49,969 tok · $0.0448</td></tr>"
        "</table>"
        "<p style=\"color:#44506B;font-size:13px;margin-top:16px\">Same correctness on exam and code; the new revision is ~25% more token-efficient and ~48% cheaper. Full visual report attached.</p>"
        "</body></html>",
        subtype="html",
    )
    msg.add_attachment(REPORT.read_bytes(), maintype="text", subtype="html", filename="deepseek-1214-vs-1017.html")

    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as s:
        s.login(SENDER, PASSWORD)
        s.send_message(msg)
    print("sent to", RECIPIENT)

    time.sleep(6)
    try:
        box = imaplib.IMAP4_SSL("imap.gmail.com")
        box.login(SENDER, PASSWORD)
        box.select('"[Gmail]/Sent Mail"', readonly=True)
        typ, data = box.search(None, 'SUBJECT', '"DeepSeek 1214 vs 1017"')
        ids = data[0].split()
        print("sent-folder copies:", len(ids))
        if ids:
            typ, raw = box.fetch(ids[-1], "(BODY.PEEK[HEADER.FIELDS (SUBJECT TO DATE)])")
            print(raw[0][1].decode(errors="replace").strip()[:300])
        box.logout()
    except Exception as e:
        print("imap check failed:", repr(e)[:160])


if __name__ == "__main__":
    main()
