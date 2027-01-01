/* net_maps.js — where a match between people can be played now: everything that is only ground, walls and doors. Water, weightlessness, the moving train, the flying suits, the cables and the place that falls down need words of their own on the line first */
const OUT = new Set(['orbit', 'thrustyard', 'glitch', 'lowtide', 'floodline', 'pressure', 'undertow', 'deepsignal', 'highwater', 'laststation', 'graveside', 'aftershock', 'skyhook', 'tidecore', 'swarmworks', 'atoll', 'terrace61', 'bullet', 'deepearth']);
export const netMap = (k) => !OUT.has(k);
