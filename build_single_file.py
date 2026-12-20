"""Assemble le site en UN SEUL fichier HTML (dist/eportfolio.html), pratique à envoyer par e-mail.
Usage : python tools/build_single_file.py
"""
import re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">',
              lambda m: "<style>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</style>", html)
html = re.sub(r'<script src="([^"]+)"></script>',
              lambda m: "<script>\n" + (root / m.group(1)).read_text(encoding="utf-8") + "\n</script>", html)
photo = root / "assets" / "photo.jpg"
if photo.exists():
    import base64
    uri = "data:image/jpeg;base64," + base64.b64encode(photo.read_bytes()).decode()
    html = html.replace('"assets/photo.jpg"', '"' + uri + '"')
out = root / "dist"
out.mkdir(exist_ok=True)
(out / "eportfolio.html").write_text(html, encoding="utf-8")
print("OK ->", out / "eportfolio.html", f"({len(html)//1024} Ko)")
