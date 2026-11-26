"""Rebuild index.html from the files in src/.

Usage: python3 build.py
"""
from pathlib import Path

src = Path(__file__).parent / "src"
template = (src / "template.html").read_text()
engine = (src / "data.js").read_text() + (src / "core.js").read_text()
ui = (src / "ui_head.js").read_text() + (src / "r3.js").read_text() + (src / "ui_game.js").read_text()
out = template.replace("/*ENGINE*/", engine).replace("/*UI*/", ui)
(Path(__file__).parent / "index.html").write_text(out)
print("Wrote index.html")
