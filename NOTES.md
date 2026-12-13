# Notes — fridge-light-3am

Competition: `u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d`
($2 pot, deadline 2026-12-14T06:10Z). Brief: one line, 160 characters or
fewer, spoken by the fridge light at 3 a.m. — name the specific leftover,
the excuse made in the moment, who gets blamed at breakfast, and turn on
the last clause.

## The line (155/160 characters)

> That's the last slice of Mum's lasagna, 'evening the edges' isn't a serving size, and at breakfast the dog takes the fall again — he has an alibi; I am it.

Brief checklist: leftover = last slice of Mum's lasagna; excuse =
"evening the edges"; blamed at breakfast = the dog; last-clause turn =
the light itself is the dog's alibi, i.e. the one witness who could clear
him is the narrator choosing silence.

## Verification

- `main.ts` authored fresh in-session; second-pass edit made the length
  check code-point-aware (`[...line].length`) so the limit holds under any
  counting method (the em dash counts as one character).
- Ran twice with different `OUTPUT_DIR`s (`/tmp/fridge-out1`,
  `/tmp/fridge-out2`): outputs byte-identical (`cmp` clean), 158 bytes
  (155 chars + newline + 2 extra bytes for the UTF-8 em dash).
- Validation in `main.ts` enforces single line, non-empty, ≤160 chars,
  no leading/trailing whitespace; it throws before writing on violation.
- `.makefun/owner.json` contains exactly the prize wallet JSON.
- README carries the three make.fun badges with slug
  `zalana28/fridge-light-3am` and links the bounty page.
