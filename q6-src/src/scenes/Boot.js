import Phaser from 'phaser';
export class Boot extends Phaser.Scene {
  constructor() { super('Boot'); }
  create() {
    this.cameras.main.setBackgroundColor('#07080c');
    const b = document.getElementById('q6boot'); if (b) { b.style.transition = 'opacity .4s'; b.style.opacity = 0; setTimeout(() => b.remove(), 450); }
    this.scene.start('Preload');
  }
}
