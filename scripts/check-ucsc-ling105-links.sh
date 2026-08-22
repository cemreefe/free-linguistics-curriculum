#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
links_file="$repo_root/courses/LING-104-morphology-i/source-links.txt"
source_base="https://babel.ucsc.edu/~hank/"
expected_count=43
source_urls=()

if [[ ! -f "$links_file" ]]; then
  echo "Missing source-link inventory: $links_file" >&2
  exit 1
fi

while IFS= read -r relative_path; do
  [[ -z "$relative_path" || "$relative_path" == \#* ]] && continue
  source_urls+=("${source_base}${relative_path}")
done < "$links_file"

checked_count=${#source_urls[@]}
if [[ "$checked_count" -ne "$expected_count" ]]; then
  echo "Expected $expected_count inventory entries; found $checked_count" >&2
  exit 1
fi

failure_output=$(
  printf '%s\0' "${source_urls[@]}" |
    xargs -0 -P 8 -n 1 bash -c '
      if ! curl --location --fail --silent --show-error \
        --connect-timeout 10 --max-time 30 --output /dev/null "$1"; then
        printf "%s\n" "$1"
      fi
    ' _
)

if [[ -n "$failure_output" ]]; then
  printf 'Unavailable: %s\n' "$failure_output" >&2
  exit 1
fi

echo "UCSC LING 105 source links OK: $checked_count of $checked_count"
