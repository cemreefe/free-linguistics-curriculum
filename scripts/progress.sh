#!/usr/bin/env bash
# Progress tracker for Free Linguistics Curriculum
# Uses Python for YAML handling

set -euo pipefail

REPO_ROOT="/Users/cemre/Documents/code/free-linguistics-curriculum"
cd "$REPO_ROOT"

PROGRESS_FILE=".progress.yml"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

# Run Python for all operations
python3 << 'PYEOF'
import yaml, sys, os

PROGRESS_FILE = ".progress_file"
REPO_ROOT = "/Users/cemre/Documents/code/free-linguistics-curriculum"

def load_progress():
    if not os.path.exists(PROGRESS_FILE):
        # Initialize
        modules = {
            "LING-101-foundations": {"status": "available", "lectures_read": [], "problems_done": []},
            "LING-102-phonetics-transcription": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-103-phonology-i": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-104-morphology-i": {"status": "available", "lectures_read": [], "problems_done": []},
            "LING-105-syntax-i": {"status": "partial", "lectures_read": [], "problems_done": []},
            "LING-106-semantics-pragmatics-i": {"status": "available", "lectures_read": [], "problems_done": []},
            "LING-107-language-society-discourse-power": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-108-core-issues-academic-practice": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-201-acoustic-experimental-phonetics": {"status": "available", "lectures_read": [], "problems_done": []},
            "LING-202-phonology-ii": {"status": "supplementary", "lectures_read": [], "problems_done": []},
            "LING-203-morphosyntactic-analysis": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-204-syntax-ii": {"status": "supplementary", "lectures_read": [], "problems_done": []},
            "LING-205-formal-semantics": {"status": "supplementary", "lectures_read": [], "problems_done": []},
            "LING-206-historical-linguistics-language-change": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-207-psycholinguistics-acquisition-processing": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-208-research-methods-statistics": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-301-linguistic-typology-diversity": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "LING-302-corpus-linguistics": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "DEPTH-1-advanced-syntactic-theory-i": {"status": "available", "lectures_read": [], "problems_done": []},
            "DEPTH-2-advanced-syntactic-theory-ii": {"status": "available", "lectures_read": [], "problems_done": []},
            "BREADTH-1-linguistics-of-sign-languages": {"status": "unavailable", "lectures_read": [], "problems_done": []},
            "BREADTH-2-language-documentation-field-methods": {"status": "supplementary", "lectures_read": [], "problems_done": []},
            "LING-399-honours-research-project": {"status": "unavailable", "lectures_read": [], "problems_done": []},
        }
        data = {"modules": modules}
        with open(PROGRESS_FILE, 'w') as f:
            yaml.dump(data, f, default_flow_style=False)
        print("Created .progress.yml")
    else:
        with open(PROGRESS_FILE) as f:
            data = yaml.safe_load(f)
    return data

def save_progress(data):
    with open(PROGRESS_FILE, 'w') as f:
        yaml.dump(data, f, default_flow_style=False)

data = load_progress()

# Colors
GREEN = '\033[0;32m'
RED = '\033[0;31m'
YELLOW = '\033[1;33m'
BLUE = '\033[0;34m'
CYAN = '\033[0;36m'
NC = '\033[0m'

cmd = sys.argv[1] if len(sys.argv) > 1 else None

if cmd == "list":
    print(f"{CYAN}=== Curriculum Status ==={NC}\n")
    print(f"{'Module':<40} {'Status':<16} {'Progress'}")
    print(f"{'------':<40} {'------':<16} {'--------'}")
    
    for module, info in data["modules"].items():
        status = info.get("status", "unknown")
        lectures_read = len(info.get("lectures_read", []))
        problems_done = len(info.get("problems_done", []))
        
        # Count available lectures
        lecture_dir = f"courses/{module}/lecture-notes"
        if os.path.exists(lecture_dir):
            total = len([f for f in os.listdir(lecture_dir) if f.endswith(".md")])
        else:
            total = 0
        
        status_color = {
            "available": GREEN, "partial": YELLOW, 
            "supplementary": BLUE, "unavailable": RED
        }.get(status, NC)
        
        if total > 0:
            prog = f"lectures: {lectures_read}/{total}, problems: {problems_done}"
        else:
            prog = "no local materials"
        
        print(f"{module:<40} {status_color}{status:<10}{NC} {prog}")

elif cmd == "status":
    if len(sys.argv) < 3:
        print("Usage: progress status <module>")
        sys.exit(1)
    module = sys.argv[2]
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        sys.exit(1)
    
    info = data["modules"][module]
    status = info.get("status", "unknown")
    lectures_read = info.get("lectures_read", [])
    problems_done = info.get("problems_done", [])
    
    status_color = {
        "available": GREEN, "partial": YELLOW, 
        "supplementary": BLUE, "unavailable": RED
    }.get(status, NC)
    
    print(f"{CYAN}=== {module} ==={NC}")
    print(f"Status: {status_color}{status}{NC}")
    print(f"Lectures read: {len(lectures_read)}")
    print(f"Problems done: {len(problems_done)}")
    print()
    
    # Show available lectures
    lecture_dir = f"courses/{module}/lecture-notes"
    if os.path.exists(lecture_dir):
        print("Available lectures:")
        for f in sorted(os.listdir(lecture_dir)):
            if not f.endswith(".md"):
                continue
            base = f[:-3]
            if base in lectures_read:
                print(f"  {GREEN}✓{NC} {base}")
            else:
                print(f"  {RED}○{NC} {base}")
    else:
        print("No local lectures available.")
    
    # Show available problems
    problem_dir = f"courses/{module}/problem-sets"
    if os.path.exists(problem_dir):
        print("\nAvailable problem sets:")
        for f in sorted(os.listdir(problem_dir)):
            if not f.endswith(".md"):
                continue
            base = f[:-3]
            if base in problems_done:
                print(f"  {GREEN}✓{NC} {base}")
            else:
                print(f"  {RED}○{NC} {base}")

elif cmd == "read":
    if len(sys.argv) < 4:
        print("Usage: progress read <module> <lecture>")
        sys.exit(1)
    module = sys.argv[2]
    lecture = sys.argv[3]
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        sys.exit(1)
    
    if lecture not in data["modules"][module]["lectures_read"]:
        data["modules"][module]["lectures_read"].append(lecture)
        save_progress(data)
        print(f"Marked {module}: {lecture} as read")
    else:
        print(f"Already marked: {lecture}")

elif cmd == "problem":
    if len(sys.argv) < 4:
        print("Usage: progress problem <module> <problem>")
        sys.exit(1)
    module = sys.argv[2]
    problem = sys.argv[3]
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        sys.exit(1)
    
    if problem not in data["modules"][module]["problems_done"]:
        data["modules"][module]["problems_done"].append(problem)
        save_progress(data)
        print(f"Marked {module}: {problem} as done")
    else:
        print(f"Already marked: {problem}")

elif cmd == "start":
    if len(sys.argv) < 3:
        print("Usage: progress start <module>")
        sys.exit(1)
    module = sys.argv[2]
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        sys.exit(1)
    
    data["modules"][module]["status"] = "in_progress"
    save_progress(data)
    print(f"Started {module}")

elif cmd == "avail":
    print(f"{CYAN}=== Modules with Local Materials ==={NC}\n")
    for module, info in data["modules"].items():
        lecture_dir = f"courses/{module}/lecture-notes"
        if os.path.exists(lecture_dir):
            count = len([f for f in os.listdir(lecture_dir) if f.endswith(".md")])
            if count > 0:
                print(f"{GREEN}{module}{NC} — {count} lectures")

elif cmd == "map":
    print(f"{CYAN}=== Curriculum Dependency Map ==={NC}\n")
    print("""LEVEL 4 - FOUNDATION
LING-101 (✅ available) 
  ├─→ LING-102 (❌ unavailable) ─→ LING-201 (✅ available)
  ├─→ LING-103 (❌ unavailable) ─→ LING-202 (🔵 supplementary)
  ├─→ LING-104 (✅ available) ─→ LING-203 (❌ unavailable)
  ├─→ LING-105 (🟡 partial) ─→ LING-204 (🔵 supplementary) ─→ DEPTH-1 (✅ available) ─→ DEPTH-2 (✅ available)
  ├─→ LING-106 (✅ available) ─→ LING-205 (🔵 supplementary)
  ├─→ LING-107 (❌ unavailable) ─→ LING-206 (❌ unavailable)
  └─→ LING-108 (❌ unavailable) ─→ LING-208 (❌ unavailable)
                                   ├─→ LING-301 (❌ unavailable)
                                   └─→ LING-302 (❌ unavailable)

LEVEL 5 - DEVELOPMENT
LING-201 (Acoustic Phonetics)     ← LING-102, LING-103
LING-202 (Phonology II)           ← LING-103
LING-203 (Morphosyntax)           ← LING-104, LING-105
LING-204 (Syntax II)              ← LING-105
LING-205 (Formal Semantics)       ← LING-106
LING-206 (Historical Ling)        ← LING-103, LING-107
LING-207 (Psycholinguistics)      ← LING-101
LING-208 (Research Methods)       ← LING-108

LEVEL 6 - ADVANCED
LING-301 (Typology)               ← LING-203
LING-302 (Corpus)                 ← LING-208
DEPTH-1 (Adv Syntax I)            ← LING-204
DEPTH-2 (Adv Syntax II)           ← DEPTH-1
BREADTH-1 (Sign Languages)        ← LING-103-105
BREADTH-2 (Field Methods)         ← LING-102-105, LING-203, LING-208

CAPSTONE
LING-399 (Honours Project)        ← all Level 6 + supervision

Legend: ✅ available | 🔵 supplementary | 🟡 partial | ❌ unavailable""")

else:
    print("Usage: progress [list|status <module>|read <module> <lecture>|problem <module> <problem>|start <module>|avail|map]")
    sys.exit(1)
PYEOF