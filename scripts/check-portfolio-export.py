"""Check generated HTML routes and critical navigation before deployment.

This is a static export contract test, not browser or external-link verification.
"""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

OUT = Path("out")
BASE = "/dg-portfolio"
LIVE = "https://dgutensohn03.github.io/dotnet-insurance-dashboard"
REPO = "https://github.com/dgutensohn03/dotnet-insurance-dashboard"
PROPERTY = "https://dgutensohn03.github.io/PropertyOps"

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = set()
        self.sources = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("href"):
            self.hrefs.add(attrs["href"])
        if tag in {"img", "iframe"} and attrs.get("src"):
            self.sources.add(attrs["src"])

def read(route):
    path = OUT / route / "index.html"
    assert path.is_file(), f"Missing exported route: {path}"
    parser = Links()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser

def require(parser, *urls):
    normalized = {href.rstrip("/") for href in parser.hrefs}
    for url in urls:
        assert url.rstrip("/") in normalized, f"Missing navigation link: {url}"

home = read("")
case = read("insurance-operations")
deep = read("insurance-operations/technical-deep-dive")
require(home, BASE + "/insurance-operations/", LIVE, REPO, PROPERTY + "/case-study/", PROPERTY)
require(case, BASE + "/", BASE + "/insurance-operations/technical-deep-dive/", LIVE, REPO)
require(deep, BASE + "/insurance-operations/", REPO)
for page in (home, case, deep):
    for src in page.sources:
        parsed = urlsplit(src)
        if not parsed.scheme and not parsed.netloc and parsed.path.startswith(BASE + "/"):
            target = OUT / parsed.path.removeprefix(BASE + "/")
            assert target.is_file(), f"Missing exported image or frame: {src}"
print("Flagship static navigation and base-path asset checks passed")
