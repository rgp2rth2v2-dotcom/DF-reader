#!/usr/bin/env python3
"""Check that YouTube videos play when embedded in DeanFlip. Usage: python3 tools/check_video.py ID [ID...]
With no ids it checks every song in data/songs.js. Exit code 1 if any fails. "OK" means the embedded player accepts it."""
import json, re, sys, urllib.request, urllib.error
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36", "Accept-Language": "en-US,en"}
def fetch(url, body=None, extra={}):
    r = urllib.request.Request(url, headers={**UA, **extra}, data=body)
    with urllib.request.urlopen(r, timeout=20) as f: return f.read().decode("utf8", "replace")
def check(v):
    try: o = json.loads(fetch("https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=" + v))
    except urllib.error.HTTPError as e: return False, {401: "embedding switched off", 404: "no such video", 400: "no such video"}.get(e.code, "http %d" % e.code), "", ""
    page = fetch("https://www.youtube.com/embed/" + v, extra={"Referer": "https://example.com/"})
    m = re.search(r'\\?"previewPlayabilityStatus\\?":\{\\?"status\\?":\\?"([A-Z_]+)', page)
    status = m.group(1) if m else "UNKNOWN"
    return status == "OK", status, o["title"], o["author_name"]
if __name__ == "__main__":
    ids = sys.argv[1:] or re.findall(r'\bv:\s*"([\w-]{11})"', open("data/songs.js", encoding="utf8").read())
    bad = 0
    for v in ids:
        ok, why, t, a = check(v); bad += not ok
        print("OK  " if ok else "FAIL", v, why, "|", t, "|", a)
    sys.exit(1 if bad else 0)
