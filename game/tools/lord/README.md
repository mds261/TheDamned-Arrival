# The Vampire Lord

These scripts turned `g/lord.glb`, a model without a skeleton, into `game/assets/actors/lord.js` and its three picture sheets. The source file is not in this repository. Run them from a work folder that holds this repository as `repo/`.

1. `unpack.mjs` writes the model's points, triangles and two pictures to `out/`.
2. `topo.py` joins the points that share a place and prints what the mesh is made of.
3. `rig.py` holds his 39 joints, spreads their weights over the skin like heat from the nearest bone, marks where the wings are thin enough to let light through, and writes `lord.js`.
4. `sheets.py` writes colour, glow, roughness, metal and relief at 2048 and 1024.

His poses, the wing beat and the hanging chains are in `game/src/lord.js`. The game fetches him only for the abandoned house.

Python packages: numpy, opencv-python.
Node package: three, from `game/node_modules`.
