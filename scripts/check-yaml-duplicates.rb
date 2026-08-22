#!/usr/bin/env ruby

require "psych"

root = File.expand_path("..", __dir__)
errors = []

def check_node(node, relative, errors)
  if node.is_a?(Psych::Nodes::Mapping)
    seen = {}

    node.children.each_slice(2) do |key_node, value_node|
      if key_node.is_a?(Psych::Nodes::Scalar)
        key = key_node.value
        line = key_node.start_line + 1
        if seen.key?(key)
          errors << "#{relative}: duplicate key #{key.inspect} at lines #{seen[key]} and #{line}"
        else
          seen[key] = line
        end
      end

      check_node(key_node, relative, errors)
      check_node(value_node, relative, errors)
    end
  elsif node.respond_to?(:children)
    Array(node.children).each { |child| check_node(child, relative, errors) }
  end
end

paths = [File.join(root, "programme.yml")] +
  Dir.glob(File.join(root, "courses", "*", "course.yml")).sort

paths.each do |path|
  relative = path.delete_prefix("#{root}/")
  check_node(Psych.parse_file(path), relative, errors)
end

unless errors.empty?
  warn errors.map { |error| "ERROR: #{error}" }.join("\n")
  exit 1
end

puts "YAML keys OK: #{paths.length} files contain no duplicate mapping keys"
