# Aiming: the world keeps its size

Version 4.06, ARENA FPS and the firing range. REALISM LEGACY is a separate page and was not touched.

## The rule

- Raising a gun moves the gun, never the world. The width of view while aiming is the one chosen in the settings.
- Only a sight that magnifies makes anything larger, inside its own glass, by the number written on it. Nothing is added on top of that.
- Sprinting still widens the view by 5% from the hip, as before. Raising the gun ends it.

## What was wrong before

Every gun narrowed the whole view while aiming, and a scope's picture was enlarged on top of that. A 3× sight therefore showed more than 3×, and an iron sight worked like a small telescope.

## What you will notice

- Scopes look weaker than before, because they now show exactly their number.
- Turning with an iron sight or a red dot is as fast as from the hip. It used to be slowed to 72% without saying so. Behind a scope the view turns slower the stronger it is (magnification to the power of -0.75), and it changes gradually on the way up. Your own "aiming sensitivity" setting is applied on top.
- The gun looks as large at the eye as it did.

## How it was checked

`python3 frontend/tests/arena_ads_test.py [url] [folder for pictures]`, 17 checks, none failed:

- all 437 guns: view equally wide from the hip, halfway and at the sight; two points in the distance stay where they were; the sight stands in the middle
- 42 optics, 1× to 12×: each shows its own number; changing from 3× to a red dot to iron sights removes the magnification at once
- all 22 aftermarket kits
- firing, jumping, walking, reloading and changing one's mind halfway
- a telephone held flat and upright, and four levels of the graphics settings, with a wider view chosen

Recoil, damage, spread and the time it takes to raise a gun were not changed.

## Limits

- Akita Akimbo is a pair of guns and has no aiming.
- The checks ran in an emulated browser with a stepped clock. How it feels in the hand, and on a real phone or in Safari, was not tried.
- Nine pairs of gun and optic (of 5,758) have something close to the line of sight, among them FTAC Siege and Needlework S7. The same nine were there before this version.
