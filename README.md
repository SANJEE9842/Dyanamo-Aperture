# DYNAMO APERTURE

An HTML5 Canvas arcade game with a neon hydro-turbine theme. Open `index.html` in a browser or serve the project directory with a local static server.

## Running locally

For the most consistent browser experience, serve the project directory:

```text
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Controls

- **Mouse / touch:** capture a charge block
- **Mouse wheel / W-S / arrow up/down:** adjust the iris aperture
- **Space:** shutter capture
- **R:** purge the held charge
- **Map:** phase selection and saved progress

## Touch and mouse

On touch devices, drag around the arena and tap controls to play. Mouse movement aims the reticle, and mouse wheel input adjusts the iris.

Progress is stored locally in the browser and is not synced across devices.

## Troubleshooting

If controls or progress appear stale, hard-refresh the page and verify that the browser permits local storage. A private or restricted browsing mode may prevent saves.
