# Decisions on ABI v2 (WASM-HOST H13)

opus-wasm-core's share of H13 moves Mirror Salt's two decision rows,
the Brine King and the Salt Colossus, from abi 1.0 to 2.0.

- The sdk moves to 0.9.17 (format 0.86.0), the first to compile a 2.0
  decision row as a v2 sim module from the same source and bindings.
- `test/script-abi.test.mjs` compiles each row's source under 1.0 and
  2.0 and admits both (R2-09), until v1 leaves.
- The module bytes changed, so the hero went stale; it was captured again
  from `wildshard dev`. The world it shows is unchanged.
- Engine's script parity test (H23) is green on this build, installed
  locally as the mirror-salt pin. Nothing is uploaded: the change ships
  at the H13 cutover.

## Later: the scene state script on ABI v2

- sdk 0.9.18 compiles the scene's generated state script (sharddev
  `e8ff8070`) on the numeric frame and declares it in `sim/modules` as
  `scene.state`; it was the shard's last ABI 0 module (`sim/sim`).
- The sdk's lint now asks for dot notation where TypeScript forbids it
  (an index signature), so `pans.ts` reads the plane's vertex count
  through `getAttribute('position')`.
- Proof: engine script-parity (H23) and script-abi-census on a local
  pin; mirror-salt's census is empty. The node tests pass.

- sdk 0.9.19 (tag fd011816; format 0.87.1, engine 0.1.124), lane
  opus-wasm-shards, from core's pushed c63cc2b. `wildshard upgrade`
  passes check, and pnpm test passes (46 shard tests, 374 kit tests).
  The census over `out/mirror-salt` finds nothing. On a local engine
  candidate pin (never committed), the census drops the ABI 0 module
  c297e4aa9df2 and the brineking and colossus decisions. The hero is
  unchanged.
