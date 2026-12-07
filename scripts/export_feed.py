"""Export the corrected fresher feed for the frontend.

Usage (from anywhere):  python3 scripts/export_feed.py

jobfeed.fresher_feed() stays the single source of truth: this script only
serialises its output, in the same order, to frontend/src/data/feed.json.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from jobfeed.feed import fresher_feed, load  # noqa: E402

SOURCE = ROOT / "data" / "jobs.json"
TARGET = ROOT / "frontend" / "src" / "data" / "feed.json"


def main():
    feed = fresher_feed(load(str(SOURCE)))
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    with open(TARGET, "w", encoding="utf-8") as f:
        json.dump(feed, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("Wrote %d jobs to %s" % (len(feed), TARGET.relative_to(ROOT)))


if __name__ == "__main__":
    main()
