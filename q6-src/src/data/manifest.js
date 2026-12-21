// Single list of everything Preload loads. Add files here only; scenes never call load.* directly.
// paths are relative to q6/ (public/ is copied as-is by Vite).
const SFX = ['ring', 'shot', 'hit', 'swing', 'pickup', 'alert', 'hurt', 'door', 'click', 'empty', 'ko', 'alarm', 'amb_room', 'amb_rain', 'tape_play', 'dial', 'menu_q6', 'menu_morning', 'menu_final'];
export const MANIFEST = {
  images: [],
  atlases: [{ key: 'chars', png: 'art/chars.png', json: 'art/chars.json' }, { key: 'props', png: 'art/props.png', json: 'art/props.json' }],
  spritesheets: [
    { key: 'tiles_apt', url: 'art/tiles_apt.png', frameWidth: 16, frameHeight: 16 },
    { key: 'tiles_office', url: 'art/tiles_office.png', frameWidth: 16, frameHeight: 16 },
    { key: 'tiles_street', url: 'art/tiles_street.png', frameWidth: 16, frameHeight: 16 }
  ],
  tilemaps: [],
  audio: SFX.map(key => ({ key }))
};
