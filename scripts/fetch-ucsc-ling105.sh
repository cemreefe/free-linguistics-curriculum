#!/usr/bin/env bash
# Fetch UCSC LING 105 Morphology (Spring 2021) for personal study.
# Materials are publicly accessible but NOT openly licensed.
# This script downloads for PERSONAL USE ONLY. Do not redistribute.
# See: https://babel.ucsc.edu/~hank/105.html

set -euo pipefail

REPO_ROOT="/Users/cemre/Documents/code/free-linguistics-curriculum"
source_root="$REPO_ROOT/.sources"
target_dir="$source_root/ucsc-ling105-spring-2021"

base_url="https://babel.ucsc.edu/~hank"

# All files from source-links.txt
files=(
    "105/105.syllabus"
    "105/ex2.hungarian.pdf"
    "105/2.turkish"
    "esperanto.pdf"
    "105/nida_aztec.pdf"
    "105/2.TURKISH"
    "105/3.turkish"
    "105/dinka.pdf"
    "105/wedel_tk_redup.pdf"
    "105/sr_3_30_21"
    "105/sr_4_6_21"
    "105/sr_4_13_21"
    "105/sr_5_4_21"
    "105/section_plan_5_11_21"
    "105/6.turkish"
    "105/7.turkish"
    "105/assignment3.key"
    "105/6.turkish.help"
    "105/7.turkish.help"
    "105/dont_try"
    "105/aggl_infl.pdf"
    "105/4.spanish"
    "105/5.spanish"
    "105/2.swahili"
    "105/swahili_exercise"
    "105/section_plan_4_27_21"
    "105/swahili_passive"
    "105/5.chamorro"
    "105/6.chamorro"
    "105/6.german"
    "105/7.german"
    "105/7.spanish"
    "105/8.exercise"
    "105/8.tzotzil"
    "105/105.problems/hungarian_morrison.pdf"
    "105/105.problems/hungarian_morrison_solution.pdf"
    "105/105.problems/maori_heekin.pdf"
    "105/105.problems/latin_peoples.pdf"
    "105/105.problems/italian_oleary.pdf"
    "105/105.problems/bavarian_sheets.pdf"
    "105/105.problems/german_kraus.pdf"
    "105/105.problems/turk_jap_causatives.pdf"
    "105/105.handout"
)

if [[ -e "$target_dir" ]]; then
  echo "Directory already exists: $target_dir"
  echo "Remove it first if you want to re-fetch."
  exit 1
fi

mkdir -p "$target_dir"

echo "Fetching UCSC LING 105 Morphology (Spring 2021) to $target_dir"
echo "For PERSONAL STUDY ONLY. Do not redistribute."
echo

for f in "${files[@]}"; do
    url="${base_url}/${f}"
    out_path="${target_dir}/${f}"
    mkdir -p "$(dirname "$out_path")"
    
    echo "  Downloading: $f"
    if curl -fL --retry 2 --silent --output "$out_path" "$url"; then
        echo "    ✓ Saved: $out_path"
    else
        echo "    ✗ Failed: $url"
    fi
done

echo
echo "Done. Files saved to: $target_dir"
echo "Run the link checker: bash scripts/check-ucsc-ling105-links.sh"
