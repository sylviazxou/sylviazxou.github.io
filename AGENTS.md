# Working on Sylvia Ou's Museum

Before making design changes, read these files in order:

1. [MUSEUM.md](MUSEUM.md) defines the museum's identity, purpose, curatorial principles, visitor experience, and redesign acceptance criteria. Change its core philosophy only with Sylvia's explicit approval.
2. [DESIGN.md](DESIGN.md) documents the current visual system, measured references, and implementation guidance. These decisions can evolve in service of the constitution.
3. [DESIGN_LOG.md](DESIGN_LOG.md) records the history of decisions, experiments, and feedback. Use it to understand earlier choices and their status.

Resolve design conflicts in this order: `MUSEUM.md` → `DESIGN.md` → individual implementation decisions. The log gives historical context. A prior preference or experiment becomes a current decision only with evidence of acceptance. Keep the constitution's acceptance test visible in major reviews: would the experience still feel curatorial with the word “Museum” covered?

For each significant iteration, append a dated log entry with the change, rationale, status, and feedback when received. Label Sylvia's explicit feedback and the collaborator's interpretations or proposals. Mark undecided concepts as exploratory and update `DESIGN.md` when a visual decision becomes current.

Preserve existing content, URLs, and applicable repository instructions. Keep local previews separate from the production build. Confirm publication scope before pushing site changes to the deployment branch.
