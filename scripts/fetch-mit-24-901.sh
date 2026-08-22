#!/usr/bin/env bash

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
repo_root="$(cd "$script_dir/.." && pwd -P)"
source_root="$repo_root/.sources"
target_dir="$source_root/mit-24-901-fall-2010"
archive_url="https://ocw.mit.edu/courses/24-901-language-and-its-structure-i-phonology-fall-2010/24.901-fall-2010.zip"
expected_sha256="7c8775999030e57291d43fa083ca9d6a38aa463ebf0f391f6358175cac44781b"

if [[ -e "$target_dir" ]]; then
  echo "Refusing to overwrite existing source directory: $target_dir" >&2
  exit 1
fi

temporary_dir="$(mktemp -d)"
if [[ -z "$temporary_dir" || ! -d "$temporary_dir" ]]; then
  echo "Could not create a temporary directory." >&2
  exit 1
fi

archive_path="$temporary_dir/24.901-fall-2010.zip"

cleanup() {
  if [[ -n "${archive_path:-}" && "$archive_path" == "$temporary_dir/"* ]]; then
    if [[ -f "$archive_path" || -L "$archive_path" ]]; then
      rm -f -- "$archive_path"
    fi
  fi

  if [[ -n "${temporary_dir:-}" && -d "$temporary_dir" && ! -L "$temporary_dir" ]]; then
    rmdir -- "$temporary_dir"
  fi
}

trap cleanup EXIT

curl -fL --retry 2 --output "$archive_path" "$archive_url"

actual_sha256="$(shasum -a 256 "$archive_path" | awk '{print $1}')"
if [[ "$actual_sha256" != "$expected_sha256" ]]; then
  echo "Checksum mismatch. Expected $expected_sha256 but received $actual_sha256." >&2
  exit 1
fi

mkdir -p "$source_root"
mkdir "$target_dir"
unzip -q "$archive_path" -d "$target_dir"

echo "Verified and unpacked MIT 24.901 Fall 2010 to:"
echo "$target_dir"
echo "Open $target_dir/index.html in a browser to use the offline course."
