#!/usr/bin/env ruby

require "yaml"

root = File.expand_path("..", __dir__)
programme_path = File.join(root, "programme.yml")
programme = YAML.safe_load_file(programme_path, aliases: false)

errors = []
reference = programme.fetch("reference_model")
stages = programme.fetch("stages")

stage_credits = stages.sum { |stage| stage.fetch("uk_credits") }
module_credits = stages.sum do |stage|
  stage.fetch("modules").sum { |course| course.fetch("credits") }
end

if stage_credits != reference.fetch("uk_credits_total")
  errors << "stage credits total #{stage_credits}, expected #{reference.fetch('uk_credits_total')}"
end

if module_credits != reference.fetch("uk_credits_total")
  errors << "module credits total #{module_credits}, expected #{reference.fetch('uk_credits_total')}"
end

expected_levels = [4, 5, 6]
actual_levels = stages.map { |stage| stage.fetch("fheq_level") }
errors << "levels are #{actual_levels.inspect}, expected #{expected_levels.inspect}" unless actual_levels == expected_levels

stages.each do |stage|
  declared = stage.fetch("uk_credits")
  calculated = stage.fetch("modules").sum { |course| course.fetch("credits") }
  errors << "#{stage.fetch('stage')} declares #{declared} credits but modules total #{calculated}" unless declared == calculated
  errors << "#{stage.fetch('stage')} must total 120 credits" unless declared == 120
end

ids = stages.flat_map { |stage| stage.fetch("modules").map { |course| course.fetch("id") } }
duplicates = ids.tally.select { |_id, count| count > 1 }.keys
errors << "duplicate module IDs: #{duplicates.join(', ')}" unless duplicates.empty?

allowed_implementation_values = %w[
  scaffolded source-needed source-gap partial-candidate unselected
]
stages.each do |stage|
  stage.fetch("modules").each do |course|
    unless allowed_implementation_values.include?(course.fetch("implementation"))
      errors << "#{course.fetch('id')} has unknown implementation status #{course.fetch('implementation').inspect}"
    end
    errors << "#{course.fetch('id')} must be a 15- or 30-credit module" unless [15, 30].include?(course.fetch("credits"))
  end
end

hours = reference.fetch("uk_credits_total") * reference.fetch("uk_credit_hours")
if hours != reference.fetch("notional_hours_total")
  errors << "credit-derived hours #{hours}, expected #{reference.fetch('notional_hours_total')}"
end

ects = reference.fetch("uk_credits_total") / 2.0
if ects != reference.fetch("ects_equivalent_total")
  errors << "ECTS equivalent #{ects}, expected #{reference.fetch('ects_equivalent_total')}"
end

outcomes = programme.fetch("programme_outcomes")
errors << "programme outcome count must be positive" unless outcomes.fetch("count").positive?
outcome_record = File.join(root, outcomes.fetch("record"))
errors << "programme outcome record does not exist: #{outcomes.fetch('record')}" unless File.file?(outcome_record)

parity_status = programme.fetch("parity_status")
if parity_status.fetch("overall") == "pass"
  unresolved = parity_status.reject { |key, value| key == "overall" || value == "pass" }
  errors << "overall programme pass with unresolved gates #{unresolved.keys.join(', ')}" unless unresolved.empty?
end

unless errors.empty?
  warn errors.map { |error| "ERROR: #{error}" }.join("\n")
  exit 1
end

puts "Programme structure OK: #{ids.length} modules, #{module_credits} UK credits, #{hours} hours"
