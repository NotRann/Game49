# Audio performance

Measured in this development container (2 shared cores, no real device):

- One gunshot: about 10–17 ms to draw, once. One part sound: about 3 ms. Shots are drawn ahead in slices with 12 ms pauses when a weapon is picked up; part sounds on first use.
- At most 26 voices, at most 7 gunshots at once. The player's own shot always wins; cloth and steps give way first.
- Up to 8 weapons stay in memory; the test stays under 14 MB.
- No download: 0 bytes of audio files.

Not measured: frame time and battery on a real phone.
