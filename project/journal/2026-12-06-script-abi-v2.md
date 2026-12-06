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
