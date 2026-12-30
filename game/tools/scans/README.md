# Turning a finished 3D model into a hunter

These scripts made the bodies of the Hunter, Mara and Cole from three GLB files without a skeleton. The source files are not in this repository.

Run them from a work folder that holds this repository as `repo/` and the models as `g/hero.glb`, `g/mara.glb` and `g/cole.glb`. Each takes the model's name, for example `python bake.py mara`.

1. `dec.py` and `prep.py` unpack the model, weld it and set its height.
2. `low.py` reduces it to about 56,000 triangles and lays out its texture.
3. `bake.py` copies colour, roughness, metal and fine relief from the full model.
4. `bind.py` fits it to the game's skeleton and closes the coat under each sleeve with `fill.py`. The joints of each body are listed at the top.
5. `ship.py` and `pack.mjs` write the four levels of detail and the texture sheets to `game/assets/actors`.

Python packages: numpy, scipy, trimesh, embreex, xatlas, fast_simplification, DracoPy, numba, PyMaxflow, opencv-python. Node package: meshoptimizer, in `nm/`.

`game/tools/actors` still builds everyone else. Do not run it for `hero`, `mara` or `cole`, or it replaces these bodies.
