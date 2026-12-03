# sdk 0.9.13 and the author lint base

- Moved the sdk pins from 0.9.3 to 0.9.13 with `wildshard upgrade`
  (meta DEV-TOOLS DT3b). The sdk now owns the shard author lint rules
  and ships one base, `@wildshard/sdk/lint/author.json`, so author lint
  needs no engine.
- `.oxlintrc.author.json` is now only the extend: the base, this repo's
  own ignorePatterns, and an empty overrides block. No shard turns an
  author rule off (Jake, 2026-12-02: "All rules back on"). None was off
  here: the old `closedShards` lists named other shards only, and the
  newly on `no-hand-graph` finds nothing.
- The new sdk refused the build: the engine now keeps only its title
  theme, so a `pine` day slot must come from the shard's own set. This
  shard already carries that set (`mirror-salt-piano`), so
  `world.music` now says `own: true`.
- That changed the shard source, so the hero went stale: captured it
  again headless from `wildshard dev` (muted), looked at all three
  cards, and `wildshard check` passes.
- Ran in a clean clone, since the shared checkout holds another lane's
  untracked `public/`.
