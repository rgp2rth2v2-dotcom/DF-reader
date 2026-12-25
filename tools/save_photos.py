#!/usr/bin/env python3
"""Save every DeanFlip story photo into img/story/ so the app never waits on a live Wikipedia lookup.
Reads the photo titles in data/links.js, daily.json, data/spanish.js and the COVERS list in index.html, downloads only what is missing,
drops photos no story uses any more, and writes data/photos.js (title -> file) and credits.html.
Only freely licensed Wikimedia Commons files are saved; anything else keeps the live lookup.
Run: python3 tools/save_photos.py   (needs Pillow)"""
import html, io, json, os, re, sys, time, unicodedata, urllib.parse, urllib.request
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
UA = {"User-Agent": "DeanFlip-photo-saver/1.0 (static reading app)"}
API = "https://en.wikipedia.org/w/api.php?format=json&formatversion=2&"
STOP = time.time() + 40 * 60  # save what we have after this long; the next run picks up the rest
OUT = "img/story"; os.makedirs(OUT, exist_ok=True)

def get(url):
    for wait in (5, 15, 30, 45, 60, 60, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r: return r.read()
        except Exception as e:
            if wait is None or getattr(e, "code", 0) in (400, 404): raise
            after = (getattr(e, "headers", None) or {}).get("Retry-After", "")  # wait as long as Wikimedia asks
            time.sleep(min(120, int(after) + 1) if after.isdigit() else wait)
def api(**q): return json.loads(get(API + urllib.parse.urlencode(q)))
def text(v): return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", v or ""))).strip()

titles = re.findall(r'\bwi:\s*"((?:[^"\\]|\\.)*)"', open("data/links.js", encoding="utf8").read() + open("data/art.js", encoding="utf8").read())
titles = [json.loads('"%s"' % t) for t in titles] + [s.get("wi", "") for s in json.load(open("daily.json", encoding="utf8"))]
titles += [json.loads('"%s"' % t) for t in re.findall(r'\bw:\s*"((?:[^"\\]|\\.)*)"', open("data/spanish.js", encoding="utf8").read())]
page = open("index.html", encoding="utf8").read()
titles += re.findall(r'"([^"]+)"', page[page.index("const COVERS = {"):page.index("function cover(key)")])
titles = list(dict.fromkeys(t for t in titles if t))

old = {}
if os.path.exists("data/photos.json"): old = json.load(open("data/photos.json", encoding="utf8"))
have = {t: v for t, v in old.items() if t in titles and os.path.exists(v["f"])}
todo = [t for t in titles if t not in have]
print(len(titles), "titles,", len(todo), "to look up")

try:
    files = {}  # title -> Commons file name
    for i in range(0, len(todo), 45):
        q = api(action="query", redirects=1, prop="pageimages", piprop="name|thumbnail", pithumbsize=1280, pilimit=50, titles="|".join(todo[i:i+45]))["query"]
        alias = {x["from"]: x["to"] for k in ("normalized", "redirects") for x in q.get(k, [])}
        by = {p["title"]: p for p in q["pages"]}
        for t in todo[i:i+45]:
            k, n = t, 0
            while k in alias and n < 4: k, n = alias[k], n + 1
            p = by.get(k, {})
            if p.get("pageimage") and "/wikipedia/commons/" in p["thumbnail"]["source"]: files[t] = (p["pageimage"], p["thumbnail"]["source"])
            else: print("  no free photo:", t)
    info = {}
    names = sorted({f for f, _ in files.values()})
    for i in range(0, len(names), 45):
        q = api(action="query", prop="imageinfo", iiprop="url|extmetadata", iiextmetadatafilter="Artist|LicenseShortName|LicenseUrl", titles="|".join("File:" + n for n in names[i:i+45]))["query"]
        back = {x["to"]: x["from"] for x in q.get("normalized", [])}
        for p in q["pages"]:
            if p.get("imageinfo"): info[back.get(p["title"], p["title"])[5:].replace(" ", "_")] = p["imageinfo"][0]
    for t, (name, src) in files.items():
        if time.time() > STOP: print("out of time, the rest next run"); break
        slug = re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()).strip("-")[:60]
        path = f"{OUT}/{slug}.jpg"
        try:
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(get(src))))
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA"); bg = Image.new("RGB", im.size, "white"); bg.paste(im, mask=im.split()[3]); im = bg
            im = im.convert("RGB"); im.thumbnail((1280, 1600)); im.save(path, "JPEG", quality=74, optimize=True, progressive=True)
        except Exception as e: print("  failed:", t, e); continue
        ii = info.get(name.replace(" ", "_"), {}); m = ii.get("extmetadata", {})
        have[t] = {"f": path, "by": text(m.get("Artist", {}).get("value"))[:120], "lic": text(m.get("LicenseShortName", {}).get("value")), "url": ii.get("descriptionurl", "")}
        time.sleep(.3)

except Exception as e:  # keep what we have; the next run picks up the rest, and the app falls back to the live lookup
    print("stopped early:", e)
have = {t: have[t] for t in sorted(have)}
used = {v["f"] for v in have.values()}
for f in os.listdir(OUT):
    if f"{OUT}/{f}" not in used: os.remove(f"{OUT}/{f}"); print("  removed unused", f)
json.dump(have, open("data/photos.json", "w", encoding="utf8"), ensure_ascii=False, indent=0)
open("data/photos.js", "w", encoding="utf8").write("// Written by tools/save_photos.py. Story photo title -> saved file.\nwindow.PHOTOS = " + json.dumps({t: v["f"] for t, v in have.items()}, ensure_ascii=False, indent=0) + ";\n")
rows = "".join(f'<li><a href="{html.escape(v["url"])}">{html.escape(t)}</a>: {html.escape(v["by"] or "Unknown author")}, {html.escape(v["lic"] or "see file page")}</li>\n' for t, v in have.items())
open("credits.html", "w", encoding="utf8").write('<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DeanFlip photo credits</title><style>body{font:18px/1.6 system-ui;max-width:760px;margin:24px auto;padding:0 18px}</style><p><a href="./">‹ Back to DeanFlip</a></p><h1>Photo credits</h1><p>Photos from Wikimedia Commons, resized.</p><ul>\n' + rows + "</ul>\n")
print("saved", len(have), "of", len(titles))
