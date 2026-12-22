/* Phaser 4.3.0 (pinned, vendored at realism/vendor). Arcade physics will be used for the match scene: the legacy sim is top-down with
 * circle-vs-AABB cover and hitscan/ray projectiles, so Matter.js adds cost with no benefit (see REALISM_PHASER_MIGRATION_AUDIT.md). */
export const config = () => ({
  type: Phaser.AUTO, parent: 'game', backgroundColor: '#0b0f13',
  scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
  render: { antialias: true, roundPixels: true, powerPreference: 'high-performance' },
  input: { activePointers: 4, touch: { capture: true } },     // multi-touch: sticks + buttons simultaneously
  physics: { default: 'arcade', arcade: { debug: false } },
  fps: { target: 60, smoothStep: true },
});
