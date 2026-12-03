"""Check the exported route files and flagship card asset before deployment.

The theme provider mounts page content after hydration. HTML-only parsing
cannot verify rendered links; check-portfolio-browser.cjs tests those instead.
"""
from pathlib import Path

out = Path("out")
for route in ("", "insurance-operations", "insurance-operations/technical-deep-dive"):
    path = out / route / "index.html"
    assert path.is_file() and path.stat().st_size > 0, f"Missing exported route: {path}"
asset = out / "images/projects/insurance/insureops-dashboard-card.svg"
assert asset.is_file() and asset.stat().st_size > 0, f"Missing InsureOps preview: {asset}"
print("Flagship export route and preview files passed")
