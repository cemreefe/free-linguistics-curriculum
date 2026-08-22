#!/usr/bin/env ruby

require "yaml"
require "date"

root = File.expand_path("..", __dir__)
ledger_path = File.join(root, "docs", "COURSE_STATUS.md")
ledger = File.read(ledger_path)
errors = []

records = Dir.glob(File.join(root, "courses", "*", "course.yml")).to_h do |path|
  record = YAML.safe_load_file(path, permitted_classes: [Date], aliases: false)
  [record.fetch("course_id"), record]
end

ledger_counts = {}
ledger.scan(/^\| \[([^\]]+).*?\| \*\*(\d+)\/(\d+)\/(\d+)\/(\d+)\*\* \|/) do |label, pass, partial, fail_count, not_applicable|
  course_id = label.split.first
  if ledger_counts.key?(course_id)
    errors << "duplicate ledger row for #{course_id}"
  end
  ledger_counts[course_id] = [pass, partial, fail_count, not_applicable].map(&:to_i)
end

records.each do |course_id, record|
  values = record.fetch("parity_gate").reject { |key, _value| key == "overall" }.values
  expected = %w[pass partial fail not-applicable].map { |state| values.count(state) }
  actual = ledger_counts[course_id]

  if actual.nil?
    errors << "missing ledger row for #{course_id}"
  elsif actual != expected
    errors << "#{course_id} ledger count #{actual.join('/')} does not match course.yml #{expected.join('/')}"
  end
end

(ledger_counts.keys - records.keys).each do |course_id|
  errors << "ledger row #{course_id} has no course.yml"
end

unless errors.empty?
  warn errors.map { |error| "ERROR: #{error}" }.join("\n")
  exit 1
end

puts "Course status ledger OK: #{records.length} module rows and gate counts agree"
