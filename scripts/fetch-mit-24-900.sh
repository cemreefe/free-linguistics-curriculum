#!/usr/bin/env bash

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
repo_root="$(cd "$script_dir/.." && pwd -P)"
source_root="$repo_root/.sources"
target_dir="$source_root/mit-24-900-spring-2022"
archive_url="https://ocw.mit.edu/courses/24-900-introduction-to-linguistics-spring-2022/24.900-spring-2022.zip"
expected_sha256="a1d4e991899ca243d228bbebac71d682b013d5d52e33d352209c17d1720e4686"

if [[ -e "$target_dir" ]]; then
  echo "Refusing to overwrite existing source directory: $target_dir" >&2
  exit 1
fi

temporary_dir="$(mktemp -d)"
if [[ -z "$temporary_dir" || ! -d "$temporary_dir" ]]; then
  echo "Could not create a temporary directory." >&2
  exit 1
fi

archive_path="$temporary_dir/24.900-spring-2022.zip"

cleanup() {
  if [[ -n "${archive_path:-}" && "$archive_path" == "$temporary_dir/"* ]]; then
    if [[ -f "$archive_path" || -L "$archive_path" ]]; then
      rm -f -- "$archive_path"
    fi
  fi

  # rmdir deliberately refuses to remove a non-empty or substituted directory.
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

echo "Verified and unpacked MIT 24.900 Spring 2022 to:"
echo "$target_dir"
echo "Open $target_dir/index.html in a browser to use the offline course."
