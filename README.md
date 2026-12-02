# NACHTWERK — Between Code & Power

**A cinematic 3D personal portfolio** of **Ridwan Y. Kulu** — Backend Developer & DCS Turbine Operator at PLTU Sulbagut-1, Gorontalo, Indonesia.

The visitor explores a procedurally-built coal-fired steam power plant (PLTU) at night, driven by scroll storytelling across six chapters:

1. **The Entrance** — hero over the night complex, live-style turbine HUD
2. **The Operator** — profile, education, DCS operator duties
3. **The Toolkit** — skill meters styled as an industrial control panel
4. **Selected Work** — editorial project cards (Komik.RK, Fuzzy ISPA research)
5. **The Journey** — pipeline-style timeline 2007 → present
6. **Afterlight** — closing quote, contact links, CV download

## Highlights

- Fully procedural power plant: boiler tower, aviation-striped chimney, cooling tower (lathe geometry), turbine hall, substation with transformers, pipe rack, tanks, conveyor, sodium street lamps
- Canvas-generated industrial textures (concrete grunge, corrugated siding, riveted panels, hazard stripes)
- Scroll-driven cinematic camera with desktop & mobile paths, damped easing
- Steam particle plumes, blinking aviation beacons, gradient night sky shader, bloom post-processing (desktop)
- WebGL detection + photographic fallback, reduced-motion support, mobile quality tier

## Stack

React (CRA) · Three.js · React Three Fiber · @react-three/drei · @react-three/postprocessing · Tailwind CSS · Framer Motion

## Run

```bash
cd frontend
yarn install
yarn start
```

Portfolio data source: https://rkulu.page — all content (photo, CV, projects, skills) is the owner's original data.
