// Single list of everything Preload loads. Add files here only; scenes never call load.* directly.
// paths are relative to q6/ (public/ is copied as-is by Vite).
export const MANIFEST = {
  images: [],            // { key, url }
  spritesheets: [],      // { key, url, frameWidth, frameHeight }
  tilemaps: [],          // { key, url }  (Tiled JSON)
  audio: []              // { key } -> audio/<key>.ogg + audio/<key>.mp3
};
