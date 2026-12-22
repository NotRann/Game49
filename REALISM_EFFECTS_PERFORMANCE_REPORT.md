# Realism — Effects Performance

**Measured:** only functional smoke in headless Chromium with SwiftShader (software GL) on a 1100×620 viewport. One explosion + one impact produced 42 particles, 0 dropped, peak 42, no page errors. Software-GL timings are not representative and are not reported as performance.
**By design (not measured):** hard particle caps 120/260/450 (low/med/high); default low on touch; off-screen culling; decal canvas at half resolution refreshed at most every 6th frame and only when dirty; scorch marks fade once a cap is exceeded.
**Not done:** any real-device or mobile-GPU measurement, long-session memory test, stress with many simultaneous explosions. Treat mobile performance as **unknown**.
