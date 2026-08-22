#!/usr/bin/env bash

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
repo_root="$(cd "$script_dir/.." && pwd -P)"
source_root="$repo_root/.sources"
target_dir="$source_root/stanford-ling130a-winter-2025"
base_url="https://web.stanford.edu/class/linguist130a"
expected_file_count="48"
expected_manifest_sha256="82b47dfff17fdcc273043146b0ee55e35c31169e536897444b8e11c7645bd606"

case "$target_dir" in
  "$source_root/"*) ;;
  *) echo "Unexpected source target: $target_dir" >&2; exit 1 ;;
esac

if [[ -e "$target_dir" ]]; then
  echo "Refusing to overwrite existing source directory: $target_dir" >&2
  exit 1
fi

temporary_dir="$(mktemp -d)"
if [[ -z "$temporary_dir" || ! -d "$temporary_dir" || -L "$temporary_dir" ]]; then
  echo "Could not create a safe temporary directory." >&2
  exit 1
fi

archive_dir="$temporary_dir/stanford-ling130a-winter-2025"
mkdir "$archive_dir"

curl -fL --retry 2 --silent --show-error "$base_url/" -o "$archive_dir/index.html"
curl -fL --retry 2 --silent --show-error "$base_url/syllabus.html" -o "$archive_dir/syllabus.html"
curl -fL --retry 2 --silent --show-error "$base_url/section.html" -o "$archive_dir/section.html"

# Only fetch instructor-created relative paths. The explicit filter excludes the
# third-party readings directory, Canvas, Overleaf, YouTube, and external sites.
for page in "$archive_dir/index.html" "$archive_dir/section.html"; do
  rg -o 'href="[^"]+"' "$page" | sed -E 's/^href="|"$//g'
done | rg '^(materials|assignments|exams|section)/[A-Za-z0-9._-]+$' | sort -u |
  TARGET_DIR="$archive_dir" BASE_URL="$base_url" xargs -P 8 -n 1 sh -c '
    relative_path="$1"
    output_path="$TARGET_DIR/$relative_path"
    mkdir -p "$(dirname "$output_path")"
    curl -fL --retry 2 --silent --show-error "$BASE_URL/$relative_path" -o "$output_path"
  ' sh

(
  cd "$archive_dir"
  find . -type f ! -name SHA256SUMS -print | LC_ALL=C sort |
    while IFS= read -r source_file; do
      shasum -a 256 "$source_file"
    done > SHA256SUMS
)

actual_file_count="$(find "$archive_dir" -type f ! -name SHA256SUMS | wc -l | tr -d ' ')"
if [[ "$actual_file_count" != "$expected_file_count" ]]; then
  echo "File-count mismatch. Expected $expected_file_count but received $actual_file_count." >&2
  echo "Unverified files remain at $archive_dir" >&2
  exit 1
fi

actual_manifest_sha256="$(shasum -a 256 "$archive_dir/SHA256SUMS" | awk '{print $1}')"
if [[ "$actual_manifest_sha256" != "$expected_manifest_sha256" ]]; then
  echo "Manifest mismatch. Expected $expected_manifest_sha256 but received $actual_manifest_sha256." >&2
  echo "Unverified files remain at $archive_dir" >&2
  exit 1
fi

mkdir -p "$source_root"
mv "$archive_dir" "$target_dir"
rmdir "$temporary_dir"

echo "Verified Stanford LINGUIST 130A Winter 2025 course-created files at:"
echo "$target_dir"
echo "Third-party readings and external services were deliberately excluded."
