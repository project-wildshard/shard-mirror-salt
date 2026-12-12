# Z1: respawn posts behind a switch (lane zones-small)

HOST-AUDIT HA29 (meta host-audit plan, "Fast finish", Z1): every zone writes its fights' respawn posts in
`world/waypoints` and drops the encounter's `respawn`.

- New `src/generators/haPorts.ts` (`WS_HA_PORTS`, ON empty: main builds as before) with one switch, `respawn`.
  On, `respawnPosts.ts` writes `mirror.brineking.respawn` and `mirror.colossus.respawn` (`world.waypoint`, kind respawn, the
  road head where both rows' `respawn` stood) and `canyon.ts`, `pans.ts` drop `respawn` from the two encounters.
- Why a switch: dropping `respawn` needs format 0.111's headless list (`world/waypoints`), which only sdk 0.10.10
  carries. Main stays on sdk 0.10.8 until then.
- Proof on the linked sdk 0.10.10 (format 0.111.0, engine 765c22ae9, the v0.1.143 cut), against the live 0.0.14 build:
  the switch-on product differs from off only in `combat/encounters` (no `respawn`) and the build stamps; its
  `world/waypoints` is byte-equal to the posts the build derived from the rows before. Proof tape, 1200 walk ticks and
  the lead placed by each fight (Brine King 2400 ticks, Colossus 3000), 10,401 ticks: every body, the player and the
  flags equal every tick; saves at 2000, 6000, 8000, 10000 restore and play on equal. No blow was struck (neither boss
  takes an idle player), so the retry pose rests on the engine filling a missing `respawn` from the post
  (`postedEncounters`, proven over both fights by w2-generic) and on the byte-equal posts.
- The flip (ON gets `respawn`, version 0.0.15, hero) waits for sdk 0.10.10 on npm: meta
  `support/host-audit/Z1-UPLOADS.md`.
