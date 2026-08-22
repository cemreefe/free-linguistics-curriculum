# Contributing

This is a source-led curriculum. A contribution should improve access to real,
attributed academic work rather than replace it with plausible-looking generated
material.

## Before proposing a course

1. Identify a primary course that was actually taught by a university.
2. Identify at least two comparison courses from other institutions.
3. Record the primary source, instructor, term, URL, licence, and retrieval date.
4. Audit every reading, assignment, image, recording, and dataset separately.
5. Mark unlicensed third-party items `reference-only`.
6. Explain every departure from the primary course.

Copy [SOURCE_RECORD_TEMPLATE.yml](SOURCE_RECORD_TEMPLATE.yml) into the proposed
course directory and complete it before adding course material.

## Academic-content policy

Do not use AI-generated academic exposition, examples, problem sets, solutions,
reading summaries, or learning outcomes as finished course content.

Automation and AI may assist with:

- source discovery and licence triage;
- transcription, format conversion, link checking, and accessibility work;
- comparison tables and coverage audits;
- editorial suggestions that a qualified human reviews;
- clearly labelled drafts that are not released as course material.

New academic material is permitted only when a named reviewer with relevant
subject expertise approves it. Record the reviewer and review date in the course's
source record.

## Import labels

Every local item derived from elsewhere must use one of these statuses:

- `adopted`: an unmodified local copy of licensed material;
- `adapted`: licensed material changed by this project;
- `reference-only`: a citation or link; content is not redistributed;
- `original-reviewed`: new material approved by a named expert;
- `editorial`: navigation, provenance, or non-academic supporting text.

## Required checks

- Run the four structural validators listed in the root README; duplicate YAML
  keys are rejected because ordinary parsers may silently overwrite evidence.
- All relative links resolve.
- External source and licence links return successfully.
- Attribution names the institution, instructor or author, title, term or year,
  source URL, licence, and changes.
- No university branding suggests endorsement.
- Fieldwork and human-participant activities have an ethics and consent review.
- No downloaded archives, videos, or other large upstream assets are committed
  unless there is a documented reason.

See [the full reuse policy](docs/REUSE_POLICY.md).
