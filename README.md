# Evolution Under Stress

Open `Open-Lab.html` in a current desktop browser. To serve the modular source instead, run `python3 -m http.server 8080` in this folder and open `http://localhost:8080`.

## Experiment

Set drought intensity to zero and play to tick 180. The experimental and control curves should coincide.

Mobile agents forage on a toroidal resource grid. Exploration affects movement, food intake and energy costs. High-energy agents reproduce; offspring inherit a bounded perturbed trait. A drought slows regrowth during ticks 75–120. Both arms share a seed; their streams can diverge after their trajectories split.

The rules are abstract and parameters are dimensionless. The runs illustrate model behaviour. Selection claims need replicate seeds, a neutral baseline and sensitivity analysis.

## Architecture

```mermaid
flowchart LR
  Settings --> Model
  Model --> Readouts
  Model --> Charts
  Model --> Export["CSV export"]
  Settings --> Storage["Local preferences"]
```

- `model.js` implements the deterministic simulation or replay.
- `app.js` maps controls to model inputs and model output to the experiment’s plots and metrics.
- `lab.js` supplies Canvas plot coordinates, local preference persistence, play controls where relevant and CSV export.
- `index.html` and `style.css` provide the modular interface. `Open-Lab.html` is the standalone release.
- No runtime dependencies, packages, external visual assets or API keys are needed.

## Verification

Set drought intensity to zero and play to tick 180. The experimental and control curves should coincide. Run `node --test` using Node.js 22 or newer to check model invariants. CSV results are data produced by the current run, and local storage saves only numerical settings where the browser grants access.

## Research foundations

[Mesa](https://github.com/mesa/mesa) · [Avida](https://github.com/devosoft/avida) · [Lenia](https://github.com/Chakazul/Lenia)

The project uses original JavaScript and attributes upstream research and implementation ideas. It does not redistribute upstream source.

## Roadmap

Add neutral-trait controls and replicate-seed population recovery estimates.
