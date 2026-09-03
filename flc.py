#!/usr/bin/env python3
"""Entry point so the CLI can be run as ./flc from a checkout."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from flc.cli import main  # noqa: E402

if __name__ == "__main__":
    sys.exit(main())
