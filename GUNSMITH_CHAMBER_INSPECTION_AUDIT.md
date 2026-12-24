# Chamber inspection — where each answer is

The five reports asked for with the chamber inspection are covered by documents that are written from the running game:

| Asked for | Where |
|---|---|
| Audit of the chamber view per mechanism | GUNSMITH_INSPECTION.md, GUNSMITH_MECHANISM.md |
| Live ammunition in magazine and chamber | GUNSMITH_INSPECT_AMMO_STATE.md, GUNSMITH_AMMUNITION_AUDIT.md |
| Coverage per weapon | GUNSMITH_INSPECTION.md (one row per gun) |
| States: loaded, empty, partly used, locked open, broken off | GUNSMITH_INSPECT_AMMO_STATE.md; tests `gunsmith_inspect_test.py`, `mechanism_test.py` |
| Visual check | still pictures only. No film was judged by a person, no real phone was used |

The cartridge in the chamber is the same object that firing and reloading use. Inspecting never changes a count.
