#!/usr/bin/env bash

set -euo pipefail

urls=(
  "https://www.bennington.edu/curriculum/course/spring-2026/linguistic-field-methods"
  "https://www.ucl.ac.uk/module-catalogue/modules/field-methods-in-linguistics-PLIN0088"
  "https://ling.franklin.uga.edu/courses/content/ling-48806880"
  "https://english.missouri.edu/courses/english-4670w7670"
  "https://linguistics.stanford.edu/courses"
  "https://ocw.mit.edu/courses/24-942-grammar-of-a-less-familiar-language-spring-2003/"
  "https://ocw.mit.edu/courses/24-942-grammar-of-a-less-familiar-language-spring-2003/24.942-spring-2003.zip"
)

failures=0
for url in "${urls[@]}"; do
  http_code="$(curl -L --silent --show-error --output /dev/null --write-out '%{http_code}' "$url")"
  if [[ "$http_code" == "200" ]]; then
    echo "OK $http_code $url"
  else
    echo "FAIL $http_code $url" >&2
    failures=$((failures + 1))
  fi
done

if (( failures > 0 )); then
  echo "$failures field-methods source link(s) failed" >&2
  exit 1
fi

echo "Field-methods source links OK: ${#urls[@]}/${#urls[@]}"
