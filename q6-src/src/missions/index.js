// Mission modules are loaded on demand (one chunk per mission) so no single file holds the campaign.
const mods = import.meta.glob('./m*.js');
export async function loadMission(id) {
  const f = mods[`./${id}.js`]; if (!f) throw new Error('no mission module for ' + id);
  return (await f()).default;
}
