/* mobility.js — how the people of an era move. One controller for all of them (move in sim.js, climb.js); an era only brings numbers, laid over the common ones (TUNE). A world takes its set when it is made (World.mob), so nothing is left behind on another map, and a map without an era moves exactly as before.
   What the numbers beyond TUNE mean. Left out, nothing happens:
     tacUp    seconds until the sprint has reached its full speed
     tacUse   share of the sprint's store a jump and a slide take (jump, slide)
     jumpLo   the jump that is left when the store is empty
     slideK   how a slide takes its speed from the run into it: [added, least, most]
     slideTire what a slide loses for each one shortly before it, and how long that is remembered: [share, seconds]
     reach    highest edge that is pulled up to with two hands · climbK share of the usual time for two-handed climbs
   A later thing (magnetic soles, a burst to the side) would be one more block here and one more state in move(); nothing of it is in the game. */
export const eras = (TUNE) => ({
  /* NEXUS: a powered frame round legs and arms. It lends strength, not wings: gravity is the same, there is one jump, and the sprint has an end */
  nexus: Object.assign(Object.create(TUNE), { era: 'nexus', accel: 13.8, turn: .6, tac: 1.39, tacUp: .32, tacT: 4.6, tacW: .5, tacR: 3.2, jump: 7.6, jumpLo: 6.7, air: 2.7, airCap: 1.25, slideT: .82, slideFric: 1.6, slideCd: .6, slideV: 11.4, slideK: [2.2, 9.4, 11.8], slideTire: [.16, 2.4], tacUse: [.07, .1], reach: 2.7, climbK: .8, supCd: 1.1 }),
  /* 1939 to 1945: boots, wool, webbing and a rifle of four kilograms. He gets going a little later, sprints for a shorter time and jumps as a man jumps; throwing himself down replaces the long slide. The ordinary walk is only a trifle slower: this is an arena, not a march.
     load: what he carries counts (class of weight of the weapon, legacy_data.js): share of start-up, length of the sprint, recovery */
  ww2: Object.assign(Object.create(TUNE), { era: 'ww2', walk: 6.3, crouch: 2.85, prone: 1.5, accel: 9.7, fric: 8.6, tac: 1.24, tacUp: .5, tacT: 3.2, tacW: .8, tacR: 3.6, jump: 6.45, jumpLo: 5.7, air: 1.8, airCap: 1.03, slideV: 8.6, slideT: .42, slideFric: 2.6, slideCd: .9, slideK: [.9, 6.8, 8.8], slideTire: [.2, 2.6], tacUse: [.1, .12], reach: 2.2, climbK: 1.08, supCd: 2, load: { 1: [1.06, 1.15, 1.1], 2: [1, 1, 1], 3: [.92, .85, .92], 4: [.84, .7, .84] } })
});
