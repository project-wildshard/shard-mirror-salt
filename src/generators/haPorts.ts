// HOST-AUDIT Z step (lane zones-small): each port off an engine host onto its generic row is built and proven behind a
// switch, so main keeps building on the pinned sdk until the engine and format that read the new rows are live. A switch
// is on when `WS_HA_PORTS` (comma separated) names it, or when it is in ON below. ON grows at the pin that carries its
// reader.
export type HaPort = 'respawn';

const ON: ReadonlySet<HaPort> = new Set<HaPort>(['respawn']);

/** Whether a HOST-AUDIT port is switched on for this build. */
export function haPort(port: HaPort): boolean {
  if (ON.has(port)) return true;
  const { WS_HA_PORTS: named = '' } = process.env;
  return named.split(',').map(name => name.trim()).includes(port);
}
