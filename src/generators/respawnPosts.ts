import * as THREE from 'three';
import type { ShardWorld } from '@wildshard/sdk/scene/author';
import { haPort } from './haPorts.ts';
import { SPAWN } from './layout.ts';

/** HOST-AUDIT HA29 (switch `respawn`): a fight's retry post in `world/waypoints`, where its encounter's `respawn` stood
 *  (the road head, on the ground), so the encounter names no `respawn`. The pans fight writes first, then the canyon's,
 *  the order the build wrote the posts from the rows. Off: nothing (the build derives the posts from the rows). */
export function respawnPost(world: ShardWorld, encounter: string): void {
  if (!haPort('respawn')) return;
  const post = new THREE.Object3D();
  post.position.set(SPAWN.x, 0, SPAWN.z);
  post.rotation.y = SPAWN.yaw;
  world.scene.add(post);
  world.waypoint(`${encounter}.respawn`, post, { kind: 'respawn', encounter });
}
