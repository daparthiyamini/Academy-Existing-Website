#!/usr/bin/env python3
"""Wrap academy.css and academy.js into one Webflow embed."""
from pathlib import Path

root = Path(__file__).resolve().parent
css = (root / "academy.css").read_text()
js = (root / "academy.js").read_text()
embed = (
    "<!-- Paste once, above the other Academy embeds. -->\n"
    "<style>\n"
    + css
    + "</style>\n"
    "<script>\n"
    + js
    + "</script>\n"
)
out = root / "embeds" / "design-system.html"
out.write_text(embed)
print(f"wrote {out} ({out.stat().st_size} bytes)")
