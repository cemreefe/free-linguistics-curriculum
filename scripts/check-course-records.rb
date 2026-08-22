#!/usr/bin/env ruby

require "yaml"
require "date"

root = File.expand_path("..", __dir__)
programme = YAML.safe_load_file(File.join(root, "programme.yml"), aliases: false)
errors = []

programme_modules = {}
programme.fetch("stages").each do |stage|
  stage.fetch("modules").each do |mod|
    programme_modules[mod.fetch("id")] = {
      "title" => mod.fetch("title"),
      "credits" => mod.fetch("credits"),
      "level" => stage.fetch("fheq_level"),
      "implementation" => mod.fetch("implementation")
    }
  end
end

required_gate_keys = %w[
  source_courses learning_outcomes licence_audit teaching_sequence progression
  assessments workload feedback accessibility ethics academic_review overall
]
allowed_gate_values = %w[pass partial fail not-applicable]

records = {}
Dir.glob(File.join(root, "courses", "*", "course.yml")).sort.each do |path|
  record = YAML.safe_load_file(path, permitted_classes: [Date], aliases: false)
  id = record.fetch("course_id")
  relative = path.delete_prefix("#{root}/")

  if records.key?(id)
    errors << "duplicate course record for #{id}: #{records[id]} and #{relative}"
    next
  end
  records[id] = relative

  expected = programme_modules[id]
  unless expected
    errors << "#{relative}: #{id} does not exist in programme.yml"
    next
  end

  errors << "#{relative}: title does not match programme.yml" unless record.fetch("course_title") == expected.fetch("title")

  framework = record.fetch("framework")
  errors << "#{relative}: FHEQ level does not match programme.yml" unless framework.fetch("fheq_level") == expected.fetch("level")
  errors << "#{relative}: credits do not match programme.yml" unless framework.fetch("planning_credits_uk") == expected.fetch("credits")
  errors << "#{relative}: target hours must equal credits × 10" unless framework.fetch("target_notional_hours") == expected.fetch("credits") * 10
  errors << "#{relative}: ECTS equivalent must equal credits ÷ 2" unless framework.fetch("ects_equivalent") == expected.fetch("credits") / 2.0

  gate = record.fetch("parity_gate")
  missing_gate_keys = required_gate_keys - gate.keys
  extra_gate_keys = gate.keys - required_gate_keys
  errors << "#{relative}: missing parity gates #{missing_gate_keys.join(', ')}" unless missing_gate_keys.empty?
  errors << "#{relative}: unknown parity gates #{extra_gate_keys.join(', ')}" unless extra_gate_keys.empty?
  gate.each do |key, value|
    errors << "#{relative}: invalid #{key} gate value #{value.inspect}" unless allowed_gate_values.include?(value)
  end

  if gate["overall"] == "pass"
    unresolved = gate.reject { |key, value| key == "overall" || %w[pass not-applicable].include?(value) }
    errors << "#{relative}: overall pass with unresolved gates #{unresolved.keys.join(', ')}" unless unresolved.empty?
  end

  if gate["source_courses"] == "pass"
    errors << "#{relative}: source-course pass needs a primary source" unless record["primary_source"].is_a?(Hash)
    comparisons = record.fetch("comparison_sources", [])
    errors << "#{relative}: source-course pass needs at least two comparisons" unless comparisons.length >= 2
  end

  if expected.fetch("implementation") == "scaffolded"
    course_dir = File.dirname(path)
    %w[README.md schedule.md assessments.md workload.md comparison.md].each do |name|
      errors << "#{relative}: scaffold missing #{name}" unless File.file?(File.join(course_dir, name))
    end
  end

  if record.dig("local_use", "human_review", "reviewer") && gate["academic_review"] != "pass"
    errors << "#{relative}: named reviewer present but academic-review gate is not pass"
  end
end

programme_modules.each do |id, mod|
  if mod.fetch("implementation") == "scaffolded" && !records.key?(id)
    errors << "programme.yml marks #{id} scaffolded but no course record exists"
  end
end

unless errors.empty?
  warn errors.map { |error| "ERROR: #{error}" }.join("\n")
  exit 1
end

implemented = records.keys.sort
puts "Course records OK: #{implemented.length} scaffolded modules (#{implemented.join(', ')})"
