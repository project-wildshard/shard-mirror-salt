# Wave 2 small shards: Mirror Salt (lane w2-ship-small)

- sdk 0.10.8 (format 0.110.0, engine 0.1.138): `wildshard upgrade 0.10.8`, check pass, hero current, no content change.
- Nothing to port. Both encounters (`mirror.colossus`, `mirror.brineking`) keep `respawn`: dropping it for a
  `world/waypoints` post is blocked by `wildshard check` on engine 0.1.138 (its report world calls `postedEncounters(shard)` with
  no sections, engine `runtimeCreatures.ts:212`; Dunes and Far Reach proved the post tick-equal and hit the same refusal).
  `sword` needs no rename: format 0.110 keeps it as a stock icon.
