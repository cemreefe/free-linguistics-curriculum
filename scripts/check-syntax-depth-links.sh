#!/usr/bin/env bash
set -euo pipefail

repo_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
link_files=(
  "$repo_root/courses/DEPTH-1-advanced-syntactic-theory-i/source-links.txt"
  "$repo_root/courses/DEPTH-2-advanced-syntactic-theory-ii/source-links.txt"
)
expected_count=20
source_urls=()

for links_file in "${link_files[@]}"; do
  if [[ ! -f "$links_file" ]]; then
    echo "Missing source-link inventory: $links_file" >&2
    exit 1
  fi

  while IFS= read -r source_url; do
    [[ -z "$source_url" || "$source_url" == \#* ]] && continue
    source_urls+=("$source_url")
  done < "$links_file"
done

checked_count=${#source_urls[@]}
if [[ "$checked_count" -ne "$expected_count" ]]; then
  echo "Expected $expected_count inventory entries; found $checked_count" >&2
  exit 1
fi

failure_output=$(
  printf '%s\0' "${source_urls[@]}" |
    xargs -0 -P 10 -n 1 bash -c '
      if ! curl --location --fail --silent --show-error \
        --connect-timeout 10 --max-time 45 --output /dev/null "$1"; then
        printf "%s\n" "$1"
      fi
    ' _
)

if [[ -n "$failure_output" ]]; then
  printf 'Unavailable: %s\n' "$failure_output" >&2
  exit 1
fi

echo "Syntax-depth source links OK: $checked_count of $checked_count"
