import Phaser from 'phaser';
import { DEPTH } from '@/config/game';
import { TEX } from '@/core/textures';
import type { GameScene } from '@/scenes/GameScene';

/** Floor spikes. Overlapping them kills the player. */
export class Spikes extends Phaser.Physics.Arcade.Image {
  declare body: Phaser.Physics.Arcade.StaticBody;

  constructor(scene: GameScene, x: number, y: number) {
    super(scene, x, y, TEX.spike);
    scene.add.existing(this);
    scene.physics.add.existing(this, true);
    this.setDepth(DEPTH.hazards);

    // Cover the visible spike points as well as their base.
    this.body.setSize(28, 20);
    this.body.setOffset(2, 12);
    scene.groups.hazards.add(this);
  }
}
