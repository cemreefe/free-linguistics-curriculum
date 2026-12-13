#!/usr/bin/env bash
# Master fetch script for all courses with downloadable materials.
# Usage: bash scripts/fetch-all.sh [course-id|all|list]

set -euo pipefail

REPO_ROOT="/Users/cemre/Documents/code/free-linguistics-curriculum"
cd "$REPO_ROOT"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

list_courses() {
    echo -e "${BLUE}=== Courses with downloadable materials ===${NC}"
    echo
    echo -e "${GREEN}MIT OpenCourseWare (CC BY-NC-SA 4.0)${NC}"
    echo "  ling-101        MIT 24.900  Introduction to Linguistics (Spring 2022)"
    echo "  ling-201        MIT 24.915  Linguistic Phonetics (Fall 2015)"
    echo "  ling-202-supp   MIT 24.901  Phonology I (Fall 2010) [supplementary]"
    echo "  ling-204-supp   MIT 24.902  Syntax II (Fall 2015) [supplementary]"
    echo "  ling-205-supp   MIT 24.903  Semantics & Pragmatics (Spring 2005) [supplementary]"
    echo "  depth-1         MIT 24.951  Advanced Syntactic Theory I (Fall 2003)"
    echo "  depth-2         MIT 24.952  Advanced Syntactic Theory II (Spring 2007)"
    echo "  breadth-2-supp  MIT 24.942  Field Methods (Spring 2003) [supplementary]"
    echo
    echo -e "${GREEN}Stanford (CC BY-SA 4.0)${NC}"
    echo "  ling-106        LINGUIST 130A  Semantics & Pragmatics (Winter 2025)"
    echo
    echo -e "${YELLOW}UCSC (public but NO open licence - personal use only)${NC}"
    echo "  ling-104        LING 105  Morphology (Spring 2021)"
    echo
    echo -e "${RED}No downloadable materials (reference-only)${NC}"
    echo "  ling-102, ling-103, ling-105, ling-107, ling-108"
    echo "  ling-203, ling-205, ling-206, ling-207, ling-208"
    echo "  ling-301, ling-302, ling-399, breadth-1"
    echo
}

fetch_mit() {
    local course_code="$1"
    local script_name="fetch-${course_code}.sh"
    if [[ -f "scripts/$script_name" ]]; then
        echo -e "${BLUE}Fetching MIT $course_code...${NC}"
        bash "scripts/$script_name"
    else
        echo -e "${RED}No fetch script for MIT $course_code${NC}"
    fi
}

fetch_stanford() {
    echo -e "${BLUE}Fetching Stanford LINGUIST 130A...${NC}"
    bash scripts/fetch-stanford-ling130a.sh
}

fetch_ucsc() {
    echo -e "${BLUE}Fetching UCSC LING 105 (PERSONAL USE ONLY)...${NC}"
    bash scripts/fetch-ucsc-ling105.sh
}

extract_course() {
    local course_dir="$1"
    echo -e "${BLUE}Extracting $course_dir...${NC}"
    
    case "$course_dir" in
        LING-101-foundations)
            python3 -c "
import re, subprocess
from pathlib import Path

def extract(pdf_path):
    r = subprocess.run(['mutool', 'draw', '-F', 'txt', str(pdf_path)], capture_output=True, timeout=60)
    return r.stdout.decode('utf-8', errors='replace')

def clean(t):
    t = re.sub(r'page .*?\.pdf \d+\n', '', t)
    t = t.replace('\f', '\n\n')
    t = re.sub(r'\n{4,}', '\n\n', t)
    return t.strip()

source = Path('.sources/mit-24-900-spring-2022/static_resources')
target = Path('courses/LING-101-foundations/lecture-notes')
target.mkdir(exist_ok=True)

lecture_map = {
    '1': 'Introduction', '2': 'Morphology-I', '3': 'Morphology-II', '4': 'Morphology-III',
    '5': 'Phonetics-I', '6': 'Phonetics-II', '7': 'Phonetics-III', '8': 'Phonology-I',
    '9': 'Phonology-II', '10': 'Phonology-III', '11': 'Syntax-I', '12': 'Syntax-II',
    '13': 'Syntax-III', '14': 'Syntax-IV', '15': 'Syntax-V', '16': 'Syntax-VI',
    '17': 'Syntax-VII-Semantics-I', '18': 'Semantics-II', '19': 'Semantics-III',
    '20': 'Semantics-IV', '21': 'Semantics-V', '22': 'Dialects', '23': 'Historical-Linguistics',
    '24': 'Endangered-Languages', '25': 'Language-Acquisition', '26': 'Signed-Languages'
}

for pdf in source.glob('mit24_900s22_lec*.pdf'):
    m = re.search(r'lec(\d+)', pdf.name)
    if m:
        num = m.group(1)
        title = lecture_map.get(num, f'Lecture-{num}')
        text = clean(extract(pdf))
        out = target / f'lecture-{num.zfill(2)}-{title.lower()}.md'
        out.write_text(f'# {title}\n\n*Source: {pdf.name}*\n\n*Diagrams/trees may not render. See original PDF.*\n\n{text}')
        print(f'  {out.name}')

for pdf in source.glob('*transcript*.pdf'):
    text = clean(extract(pdf))
    out = Path('courses/LING-101-foundations/materials') / f'{pdf.stem}.md'
    out.parent.mkdir(exist_ok=True)
    out.write_text(f'# {pdf.stem}\n\n*Source: {pdf.name}*\n\n{text}')
"
            ;;
        LING-106-semantics-pragmatics-i)
            python3 -c "
import re, subprocess
from pathlib import Path

def extract(pdf_path):
    r = subprocess.run(['mutool', 'draw', '-F', 'txt', str(pdf_path)], capture_output=True, timeout=60)
    return r.stdout.decode('utf-8', errors='replace')

def clean(t):
    t = re.sub(r'page .*?\.pdf \d+\n', '', t)
    t = t.replace('\f', '\n\n')
    t = re.sub(r'\n{4,}', '\n\n', t)
    return t.strip()

source = Path('.sources/stanford-ling130a-winter-2025')
target = Path('courses/LING-106-semantics-pragmatics-i')

for pdf in source.rglob('*.pdf'):
    if 'restricted' in str(pdf):
        continue
    text = clean(extract(pdf))
    if len(text) < 100:
        continue
    rel = pdf.relative_to(source)
    name = pdf.stem
    if 'handout' in name:
        out = target / 'lecture-notes' / f'{name}.md'
    elif 'assign' in name:
        out = target / 'problem-sets' / f'{name}.md'
    elif 'exam' in name:
        out = target / 'assessments' / f'{name}.md'
    elif 'project' in name:
        out = target / 'assessments' / f'{name}.md'
    else:
        out = target / 'materials' / f'{name}.md'
    out.parent.mkdir(exist_ok=True, parents=True)
    out.write_text(f'# {name}\n\n*Source: {rel}*\n\n{text}')
    print(f'  {out.relative_to(target)}')
"
            ;;
        LING-201-acoustic-experimental-phonetics)
            python3 -c "
import re, subprocess
from pathlib import Path

def extract(pdf_path):
    r = subprocess.run(['mutool', 'draw', '-F', 'txt', str(pdf_path)], capture_output=True, timeout=60)
    return r.stdout.decode('utf-8', errors='replace')

def clean(t):
    t = re.sub(r'page .*?\.pdf \d+\n', '', t)
    t = t.replace('\f', '\n\n')
    t = re.sub(r'\n{4,}', '\n\n', t)
    return t.strip()

source = Path('.sources/mit-24-915-fall-2015/static_resources')
target = Path('courses/LING-201-acoustic-experimental-phonetics')
lecture_map = {
    '1': 'Introduction-to-Phonetics-and-Grammar', '2': 'Audition-Analog-Digital-Conversion',
    '3': 'Position-of-Phonetics-in-Grammars', '4': 'Source-Filter-Model-of-Speech-Production',
    '5': 'Acoustics-of-Vowels', '6': 'Spectral-Analysis-Techniques', '7': 'Theory-of-Adaptive-Dispersion',
    '8': 'Source-Filter-Analysis-of-Fricatives', '9': 'Speech-Perception-I-Cues-Perceptual-Space',
    '10': 'Speech-Perception-II-Distinctiveness-and-Cue-Strength', '11': 'Acoustics-of-Nasals-and-Laterals',
    '12': 'Speech-Production', '13': 'Coarticulation-Gestures-and-Timing', '14': 'Basic-Statistics',
    '15': 'Targets-in-Speech-Production', '16': 'Phonology-and-Lexical-Access',
    '17': 'Phonetic-Grammar-and-Lexical-Access', '18': 'Phonetics-and-Sound-Change'
}

for pdf in source.glob('MIT24_915F15_lec*.pdf'):
    m = re.search(r'lec(\d+)', pdf.name)
    if m:
        num = m.group(1)
        title = lecture_map.get(num, f'Lecture-{num}')
        text = clean(extract(pdf))
        out = target / 'lecture-notes' / f'lecture-{num.zfill(2)}-{title.lower()}.md'
        out.parent.mkdir(exist_ok=True)
        out.write_text(f'# {title}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}')
        print(f'  {out.name}')

for pdf in source.glob('MIT24_915F15_Assignment*.pdf'):
    m = re.search(r'Assignment(\d+)', pdf.name)
    if m:
        num = m.group(1)
        text = clean(extract(pdf))
        out = target / 'problem-sets' / f'assignment-{num.zfill(2)}.md'
        out.parent.mkdir(exist_ok=True)
        out.write_text(f'# Assignment {num}\n\n*Source: {pdf.name}*\n\n{text}')
        print(f'  {out.name}')

for pdf in source.glob('MIT24_915F15_FinalProject.pdf'):
    text = clean(extract(pdf))
    out = target / 'assessments' / f'final-project.md'
    out.parent.mkdir(exist_ok=True)
    out.write_text(f'# Final Project\n\n*Source: {pdf.name}*\n\n{text}')
    print(f'  {out.name}')
"
            ;;
        *)
            echo -e "${YELLOW}No extractor for $course_dir yet${NC}"
            ;;
    esac
}

# Main
case "${1:-}" in
    list|"")
        list_courses
        ;;
    all)
        echo -e "${BLUE}Fetching ALL downloadable courses...${NC}"
        echo
        
        # MIT courses
        for c in mit-24-900 mit-24-915 mit-24-901 mit-24-902 mit-24-903 mit-24-951 mit-24-952 mit-24-942; do
            fetch_mit "$c"
        done
        
        # Stanford
        fetch_stanford
        
        # UCSC
        fetch_ucsc
        
        echo
        echo -e "${GREEN}Fetch complete. Now extracting...${NC}"
        
        # Extract all
        for d in LING-101-foundations LING-106-semantics-pragmatics-i LING-201-acoustic-experimental-phonetics; do
            extract_course "$d"
        done
        
        # Other MIT courses need their extractors written
        echo -e "${YELLOW}Note: Extractors for other MIT courses need to be added.${NC}"
        ;;
    ling-101)
        fetch_mit mit-24-900
        extract_course LING-101-foundations
        ;;
    ling-201)
        fetch_mit mit-24-915
        extract_course LING-201-acoustic-experimental-phonetics
        ;;
    ling-106)
        fetch_stanford
        extract_course LING-106-semantics-pragmatics-i
        ;;
    ling-104)
        fetch_ucsc
        extract_course LING-104-morphology-i
        ;;
    ling-202-supp)
        fetch_mit mit-24-901
        ;;
    ling-204-supp)
        fetch_mit mit-24-902
        ;;
    ling-205-supp)
        fetch_mit mit-24-903
        ;;
    depth-1)
        fetch_mit mit-24-951
        ;;
    depth-2)
        fetch_mit mit-24-952
        ;;
    breadth-2-supp)
        fetch_mit mit-24-942
        ;;
    *)
        echo "Usage: $0 [course-id|all|list]"
        echo
        list_courses
        exit 1
        ;;
esac
