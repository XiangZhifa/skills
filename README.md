# open-skills

> A curated collection of open, task-driven **WebGIS development skills** — production-grade knowledge packs for AI coding agents and human engineers working with 2D / 3D map platforms.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-XiangZhifa%2Fskills-181717?logo=github)](https://github.com/XiangZhifa/skills)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?logo=leaflet)](./skills/leaflet/SKILL.md)
[![Mars3D](https://img.shields.io/badge/Mars3D-V3.11.3-2E86DE)](./skills/mars3d/SKILL.md)
[![skills.sh](https://skills.sh/b/XiangZhifa/skills)](https://skills.sh/XiangZhifa/skills)

[中文文档](./README.zh-CN.md) · [English](./README.md)

---

## What is this?

`open-skills` is a **versioned, offline-first knowledge library** for WebGIS development. Each skill is a self-contained directory that bundles:

- **Entry-point `SKILL.md`** — trigger keywords, scope, quick-start, and a precise task index.
- **Task guides** — beginner → intermediate → advanced walkthroughs with runnable snippets.
- **Examples** — minimal, copy-pasteable HTML / JS code that produces a working result.
- **API reference** — searchable documentation excerpts (no live network calls needed).
- **Pitfall notes** — the silent failures and version traps that bite you in production.

Every skill follows the [Agent Skills](https://agentskills.io) convention so any compatible AI agent (Claude Code, OpenCode, Cursor, etc.) can pick it up automatically and answer WebGIS questions with grounded, up-to-date context.

---

## Available Skills

| Skill                                              | Platform                       | Version  | Highlights                                                                                 |
|----------------------------------------------------|--------------------------------|----------|--------------------------------------------------------------------------------------------|
| [`leaflet/`](./skills/leaflet/SKILL.md)            | Leaflet (2D Web map)           | 1.9.4    | Map basics, layers, GeoJSON, custom CRS, custom Layer/Control/Handler, ~30 plugin categories |
| [`mars3d/`](./skills/mars3d/SKILL.md)              | Mars3D (3D WebGIS on Cesium)   | V3.11.3  | 400+ class docs, 408 cataloged examples, scenario-driven API lookup & code generation      |

---

## Quick Start

### Install with the `skills` CLI (recommended)

The fastest way to grab these skills is the [`npx skills`](https://www.skills.sh/) CLI:

```bash
# Install all skills from this repo
npx skills add XiangZhifa/skills

# Or install a single skill
npx skills add XiangZhifa/skills --skill leaflet
npx skills add XiangZhifa/skills --skill mars3d
```

The CLI auto-detects which coding agents you have installed (Claude Code, OpenCode, Cursor, Codex, GitHub Copilot, …) and installs the skills into the right directories. Anonymous install counts feed the [skills.sh leaderboard](https://skills.sh/XiangZhifa/skills).

### For AI Agents

Drop the whole repository into your agent's skills directory, or add the repo path to your agent's skill loader. The agent will then auto-discover `skills/leaflet/SKILL.md` and `skills/mars3d/SKILL.md` and route queries to the right skill based on trigger keywords (`leaflet`, `L.map`, `mars3d`, `三维地图`, etc.).

### For Humans

Open any `SKILL.md` in the skill directory — it is the single entry point. From there:

1. Skim the **Task index** table to find the topic you need.
2. Open the corresponding file in `tasks/`, `plugins/`, or `examples/`.
3. Copy the snippet, adapt the coordinates / data / style, ship it.

#### Example — first Leaflet map (see [`skills/leaflet/examples/01-first-map.html`](./skills/leaflet/examples/01-first-map.html))

```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<div id="map" style="height: 400px"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
  const map = L.map('map').setView([51.505, -0.09], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
  }).addTo(map);
</script>
```

#### Example — Mars3D basic map (see [`skills/mars3d/assets/code-templates/01-basic-map.html`](./skills/mars3d/assets/code-templates/01-basic-map.html))

```html
<link href="https://cdn.jsdelivr.net/npm/mars3d@3.11.3/dist/mars3d.css" rel="stylesheet" />
<div id="mars3dContainer" style="height: 600px;"></div>
<script src="https://cdn.jsdelivr.net/npm/mars3d@3.11.3/dist/mars3d.js"></script>
<script>
  const map = new mars3d.Map('mars3dContainer', {
    scene: {
      center: { lat: 30.6, lng: 114.3, alt: 200000, heading: 0, pitch: -45 }
    },
    basemaps: [{ name: 'OSM', type: 'osm', layer: 'https://tile.openstreetmap.org/' }]
  });
</script>
```

---

## Repository Layout

```
open-skills/
├── README.md              ← you are here (English, default)
├── README.zh-CN.md        ← 中文版说明
├── LICENSE                ← MIT
├── skills.sh.json         ← leaderboard grouping manifest for skills.sh
│
└── skills/                ← canonical location for the npx skills CLI auto-discovery
    ├── leaflet/           ← Skill: Leaflet 1.9.4 (2D maps)
    │   ├── SKILL.md       ←   entry point, trigger keywords, task index
    │   ├── tasks/         ←   9 task guides (01-setup → 09-best-practices)
    │   ├── examples/      ←   8 runnable HTML examples
    │   ├── plugins/       ←   2 plugin guides (10 core + 27 others)
    │   ├── reference/     ←   API cheatsheet (alphabetical class index, factory funcs, …)
    │   └── assets/docs/   ←   300+ plugin documentation files (markdown)
    │
    └── mars3d/            ← Skill: Mars3D V3.11.3 (3D WebGIS)
        ├── SKILL.md       ←   entry point, scenario templates, scripts
        ├── package.json   ←   CLI: build / query / search / find-example
        ├── scripts/       ←   mars3d-tools.js, copy-dts.js, sync-watcher.js
        ├── references/    ←   mars3d.d.ts, class index
        ├── assets/
        │   ├── docs/      ←   400+ class HTML documentation
        │   ├── examples/  ←   408 indexed runnable examples
        │   ├── code-templates/←   10 starter templates
        │   └── diagrams/  ←   architecture.svg
        └── tests/         ←   smoke tests for the CLI
```

---

## How a Skill is Organized

Every skill follows the same skeleton so you can move between them quickly:

```
SKILL.md       →   when to use, scope, triggers, quick start, task index
tasks/         →   progressive tutorials (初/中/高 — beginner / mid / advanced)
examples/      →   minimal, complete, runnable HTML files
plugins/       →   curated plugin catalog (for pluggable ecosystems)
reference/     →   API lookups (cheatsheets, alphabetical index, lookup tables)
assets/docs/   →   deep-dive markdown documentation per topic
```

Use the task index in `SKILL.md` to jump to the right file. The skill design is **load-on-demand** — only the files you open enter your context window.

---

## When NOT to Use These Skills

| If you need…                                  | Use a different skill / tool                       |
|-----------------------------------------------|----------------------------------------------------|
| Leaflet 2.0.0-alpha (ESM + named imports)     | A dedicated Leaflet 2.x skill (not in this repo)   |
| Cesium, Mapbox GL, OpenLayers, MapLibre       | Their respective official skills                  |
| Pure server-side GIS (geopandas, PostGIS)     | A GIS backend skill, not a web-mapping one         |
| No-code map builders (Kepler.gl, Felt)        | Those products' own docs                           |

---

## Contributing

Contributions are welcome. To add a new skill:

1. Create a top-level directory under `skills/`, e.g. `skills/<skill-name>/` (the layout the `npx skills` CLI auto-discovers).
2. Add `<skill-name>/SKILL.md` with the standard frontmatter (name, description with trigger keywords, license, metadata, version) and the same skeleton: tasks / examples / reference / assets.
3. Add a row to the **Available Skills** table in both `README.md` and `README.zh-CN.md`.
4. Run any smoke tests in the skill and verify examples open directly in a browser without a build step.
5. Open a PR with a short rationale.

Keep skills **deterministic and offline**: every example must run from `file://` (no private CDN keys, no auth), and every code block must be copy-pasteable.

---

## License

[MIT](./LICENSE) © 2026 XiangZhifa.

Individual skills may pin to upstream library versions; check the `version` field in each `SKILL.md` for the exact API surface the skill documents.
