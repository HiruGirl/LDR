# Current Lab

A small responsive, dependency-free interactive lesson based on the two circuits in the supplied reference image.

## Run locally

Open `index.html` directly in a browser, or serve this directory with any static file server, for example:

```sh
python3 -m http.server 4173
```

## Interactions

- Switch between conventional-current and electron-flow animation.
- Pause and resume the moving flow dashes.
- Move the ambient-light slider to change the LDR resistance, base voltage, transistor state, and indicator LED.
- The AC-to-DC circuit alternates its displayed half-cycle.

All values are illustrative, for learning only. The mains transformer circuit is a conceptual diagram, not a build guide. Do not experiment with mains voltage; use an isolated, appropriately rated low-voltage supply and qualified supervision for real hardware.
