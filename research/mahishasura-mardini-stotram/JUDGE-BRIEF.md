# Judge brief (mahishasura-mardini-stotram)

You are given `verse=<vN>` and `task=<name>`.

1. Open `research/mahishasura-mardini-stotram/<vN>/judge-inputs/tasks.json` and find the entry whose `group` (or `check`) is `<name>`.
2. Judge exactly the checks that entry lists (rubrics at `checks/judges/<CHECK>.md`), on its `input` bundle, using its `evidence`:
   a folder (read its `*.md`) or a list of files (read only those).
3. Context you may rely on: the hymn has 21 verses; every verse ends with the same refrain line
   (jaya jaya he mahiṣāsuramardini ramyakapardini śailasute).
4. Output only JSON: for a group, an object keyed by check id (as `checks/judges/README.md` specifies); for a single check, an array.
   Keep each `message` to one or two sentences and each `suggested_fix` concrete.
5. `words.*.notes` and `compounds.*.note` are working data and are not shown on the site: do not flag them for naming the
   analyser (Vidyut), rejected splits, or grammar terms. Report nothing that lies outside the rubrics you were given.
