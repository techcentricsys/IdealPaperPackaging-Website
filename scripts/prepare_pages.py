#!/usr/bin/env python3
"""Copy the static site into a GitHub Pages artifact with project-site URLs."""
from __future__ import annotations

import argparse
import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE_DIRS = (
    "about",
    "capabilities",
    "careers",
    "contact",
    "css",
    "fonts",
    "gallery",
    "images",
    "industries",
    "js",
    "privacy-policy",
    "products",
    "quality",
)
SITE_FILES = (
    "404.html",
    "favicon.png",
    "index.html",
    "robots.txt",
    "sitemap.xml",
)
ROOT_PATH_ATTR = re.compile(
    r'(?P<attr>\b(?:href|src|action)\s*=\s*["\'])/(?!/)(?P<path>[^"\']*)'
)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()

    repository_name = os.environ.get(
        "GITHUB_REPOSITORY", "techcentricsys/IdealPaperPackaging-Website"
    ).split("/", 1)[1]
    base_path = "/" + repository_name
    destination = args.output.resolve()
    if destination.exists():
        raise SystemExit(f"Refusing to reuse existing output directory: {destination}")
    destination.mkdir(parents=True)

    for name in SITE_DIRS:
        shutil.copytree(ROOT / name, destination / name)
    for name in SITE_FILES:
        shutil.copy2(ROOT / name, destination / name)

    rewritten = 0
    for page in destination.rglob("*.html"):
        content = page.read_text(encoding="utf-8")
        updated, count = ROOT_PATH_ATTR.subn(
            lambda match: f"{match.group('attr')}{base_path}/{match.group('path')}",
            content,
        )
        page.write_text(updated, encoding="utf-8")
        rewritten += count

    (destination / ".nojekyll").touch()
    print(f"Prepared {len(list(destination.rglob('*.html')))} HTML pages")
    print(f"Rewrote {rewritten} root-absolute paths for {base_path}/")


if __name__ == "__main__":
    main()
