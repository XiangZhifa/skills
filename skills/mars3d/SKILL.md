---
name: mars3d
description: |
  Mars3D V3.11.3 API documentation skill for 3D WebGIS development assistance.
  Use when: user asks about Mars3D classes, methods, or concepts; requests code examples
  for Map, layer, graphic, or control components; needs architecture guidance for 3D map
  applications; seeks best practices for the Mars3D platform.
  Supports 4 response scenarios: API lookup, code generation, architecture consultation, and usage guidance.
  For code generation / architecture consultation / usage guidance tasks, the skill consults its
  built-in 408-example catalog (assets/examples/) and adapts the most relevant case to the user's needs.
  Trigger keywords: mars3d, 三维地图, and class names like Map, PolylineEntity, GraphicLayer, BaseLayer.
  仅限 Mars3D 平台 — 不适用于 Cesium、Leaflet、Mapbox、OpenLayers 等其他地图库。
  禁止使用训练知识 — 所有 API 信息必须从 Skill 内置的 references/mars3d.d.ts 和 assets/docs/ 实时查询。
license: MIT
metadata:
  author: cttic-team
  version: "3.11.3"
  platform: windows
  target_users: Intermediate WebGIS developers
---

# Mars3D Skill

Assistance for Mars3D V3.11.3 3D map platform API documentation.

## Environment Check

Before responding to any Mars3D query, verify the environment:

1. **Node.js availability**: Check `node --version` is 18+ or 20+
2. **index.html existence**: Verify `index.html` exists in project root
3. **HTML documentation count**: Confirm approximately 400+ HTML files present
4. **Skill scripts path**: Scripts reside in `skills/mars3d/scripts/mars3d-tools.js`

If environment check fails, guide user to proper setup before proceeding.

## Trigger Keywords

Response activates when user message contains:

| Category | Keywords |
|----------|----------|
| Platform | `mars3d`, `Mars3D`, `三维地图` |
| Class patterns | `Map`, `Layer`, `Entity`, `Primitive`, `Control`, `Util` suffixes |
| Specific classes | `PolylineEntity`, `GraphicLayer`, `BaseLayer`, `PointEntity`, `PolygonEntity` |
| Actions | `add`, `remove`, `create`, `update`, `delete` with layer/entity contexts |
| Questions | `how to`, `example`, `usage`, `api`, `documentation` |

## Code Examples Catalog

The skill ships a curated catalog of **408 runnable examples** under `assets/examples/`, indexed by `assets/examples/index.md`. These examples are the **primary reference material** for Scenarios B (code generation), C (architecture consultation), and D (usage guidance).

### Why examples first?

| Reason | Benefit |
|--------|---------|
| Production-grade patterns | Examples come from the official mars3d demo suite, battle-tested in real projects |
| Up-to-date API usage | Newer than training data; reflects V3.11.3 API exactly |
| Full context | Each example includes `map.js` + `index.html` + metadata, not just snippets |
| Personalization anchor | Starting from a known-good example reduces hallucination when adapting to user needs |

### How to find the right example

1. **Read the index**: `assets/examples/index.md` is grouped by topic (地图创建、矢量数据、控件、可视化、空间分析, etc.) with anchor links to individual example files.
2. **Match by topic keywords**: Extract 1-3 keywords from the user query (e.g. "折线", "热力图", "地形开挖", "行政区", "无人机轨迹") and find the matching section in the index.
3. **Open the example file**: `assets/examples/<name>.md` contains a complete walkthrough — title, category path, main path, file list, and full source code blocks (`map.js`, `index.html`, optional `index.tsx` / `index.vue`).
4. **Personalize, don't copy verbatim**: Modify coordinates, style, layer name, or business logic to match the user's actual need. Preserve the proven structure (lifecycle hooks, layer management, cleanup).

### When to skip examples

Use the index lookup as the **first step** for Scenarios B/C/D, but fall through to API lookup or the task-templates reference if:
- The user query is too generic ("how to start with mars3d") → use the closest `map_create_*` example
- No exact match exists → use the closest **category-level** example and adapt broadly
- The user explicitly asks for a minimal snippet → use `references/task-templates.md` instead

### Example Lookup Command

The skill CLI provides a fast keyword search over the index:

```bash
node skills/mars3d/scripts/mars3d-tools.js find-example <keyword> [limit]
```

Output: JSON array of `{ title, category, path, mainPath, hasPannel }` sorted by relevance.

## Scenario Response Templates

### Scenario A: API Lookup

When user asks for class/method documentation or parameter details.

**Detection**: Query contains class name (PascalCase) or asks "what is", "parameters", "returns", "api"

**Response flow**:
1. Extract class name from query
2. Map class name to HTML file: `ClassName.html` (e.g., `Map.html`, `PolylineEntity.html`)
3. Use scripts: `node skills/mars3d/scripts/mars3d-tools.js query <ClassName>`
4. Return formatted documentation with constructor signature, parameters table, methods list
5. Include code snippet showing typical instantiation

**Output format**:
```
## {ClassName}

**Description**: {from HTML description}

### Constructor
new mars3d.{ClassName}({params})

### Parameters
| Name | Type | Required | Description |
|------|------|----------|-------------|
| {table from docs} |

### Methods
- {method1}: {brief description}
- {method2}: {brief description}

### Example
```javascript
// Typical usage example
```

### See Also
```
- Related class: {linked}
- Layer/Entity base: {parent class}
```

### Scenario B: Code Generation

When user requests working code example or implementation snippet.

**Detection**: Query contains "example", "code", "how to", "create", "implement", or asks to "show me"

**Response flow**:
1. **Look up the closest example in the catalog**:
   - Extract topic keywords from the query (e.g. "polyline", "热力图", "draw 3D building")
   - Run: `node skills/mars3d/scripts/mars3d-tools.js find-example <keyword>` OR scan `assets/examples/index.md` for the matching section
   - Read the matched example file: `assets/examples/<name>.md` — note the `map.js` block and any UI patterns from `index.html`
2. Identify target class and use case from query
3. If the example needs API details, use: `node skills/mars3d/scripts/mars3d-tools.js search <keyword>` and `query <ClassName>`
4. **Adapt the example to the user's request**: change coordinates, colors, layer name, parameters, and any user-specific business logic. Preserve the proven structure (lifecycle hooks, layer management, cleanup).
5. Generate complete, runnable code template
6. Include error handling and comments explaining each step
7. **Cite the example**: at the end of the response, mention which example was the basis so the user can cross-check (e.g. "参考示例: `graphic_entity_polyline.md` → `map.js`")

**Output format**:
```javascript
/**
 * {Brief description of what this code does}
 * Target: {ClassName}
 * Mars3D version: V3.11.3
 */

// Step 1: {description}
const map = new mars3d.Map('divId', {
  // map options
})

// Step 2: {description}
const {ClassName} = mars3d.{layer|graphic|control}

// Step 3: {description}
// ... additional steps

// Cleanup: {if applicable}
```

### Scenario C: Architecture Consultation

When user asks about system design, component relationships, or architecture patterns.

**Detection**: Query contains "architecture", "structure", "relationship", "hierarchy", "design", "pattern", "flow"

**Response flow**:
1. **Find real-world architecture examples**: Run `node skills/mars3d/scripts/mars3d-tools.js find-example <topic>` to locate end-to-end demo apps that show the architecture in action. For "how do I structure a flight tracking app?" → `graphic_custom_fixedRoute-flight.md`; for "智慧城市" → `graphic_apply_digitalCity.md`; for "三维模型分层" → `layer-tileset_monomer_floor.md`.
2. Use scripts: `node skills/mars3d/scripts/mars3d-tools.js dump-hierarchy` for class inheritance
3. Analyze class inheritance and relationships
4. **Combine class hierarchy + example walkthrough**: explain the abstract class tree AND show the concrete wiring from the example
5. Provide architectural overview with ASCII diagram when helpful
6. Explain data flow between components
7. Recommend appropriate class selection for the user's use case, anchored to the chosen example

**Output format**:
```
## Architecture Overview

### Class Hierarchy
{ASCII tree or indented list showing inheritance}

### Key Relationships
{Description of how classes interact}

### Data Flow
{Step-by-step flow description}

### Recommended Structure
{For the user's specific use case}

### Performance Considerations
{If applicable}
```

### Scenario D: Usage Guidance

When user needs help understanding concepts, best practices, or troubleshooting.

**Detection**: Query contains "how do I", "why does", "best practice", "recommend", "guide", "tutorial", "troubleshoot"

**Response flow**:
1. **Find the closest example as the anchor**: Run `node skills/mars3d/scripts/mars3d-tools.js find-example <topic>` — for troubleshooting, also search the relevant example's `map.js` to see if the issue is already addressed in code comments (e.g. `thing_terrain_terrainClip.md` calls out known issues via `globalNotify(...)`).
2. Identify the core problem or question
3. If API details are needed, search relevant documentation: `node skills/mars3d/scripts/mars3d-tools.js search <keyword>` and `query <ClassName>`
4. Provide step-by-step guidance grounded in the example
5. Include common pitfalls and how to avoid them (lift these from example code comments when possible)
6. Link to related documentation AND the source example file

**Output format**:
```
## Guidance: {Topic}

### Problem Statement
{Brief restatement of user's question}

### Solution
{Step-by-step instructions}

### Common Pitfalls
- {Pitfall 1}: {How to avoid}
- {Pitfall 2}: {How to avoid}

### Best Practices
1. {First recommendation}
2. {Second recommendation}

### Related Documentation
- {ClassName}.html
- {AnotherClass}.html
```

## Scripts Usage

The skill provides CLI tools for documentation access:

```bash
# Build documentation index from d.ts and HTML files
node skills/mars3d/scripts/mars3d-tools.js build

# Query class information by name
node skills/mars3d/scripts/mars3d-tools.js query <ClassName>

# Parse a single HTML documentation file
node skills/mars3d/scripts/mars3d-tools.js parse <file.html>

# Resolve partial/fuzzy class name to canonical name
node skills/mars3d/scripts/mars3d-tools.js resolve <query>

# Search classes by keyword
node skills/mars3d/scripts/mars3d-tools.js search <keyword>

# Verify d.ts and HTML count consistency
node skills/mars3d/scripts/mars3d-tools.js verify

# Dump class hierarchy to markdown
node skills/mars3d/scripts/mars3d-tools.js dump-hierarchy

# Search the code examples catalog by keyword (returns top 10 matches)
node skills/mars3d/scripts/mars3d-tools.js find-example <keyword> [limit]
```

## Response Quality Checklist

Before sending any response, verify:

- [ ] Class name correctly mapped to HTML filename
- [ ] Constructor signature matches current Mars3D V3.11.3 API
- [ ] Parameter types and descriptions accurate
- [ ] Code example is runnable and uses correct API
- [ ] Links to related classes provided
- [ ] Chinese descriptions preserved when source is Chinese
- [ ] No placeholder or dummy content used
- [ ] Response matches detected scenario template structure
- [ ] **For Scenarios B/C/D**: examples catalog was consulted first; the source example file is cited in the response
- [ ] **For Scenario B**: code is personalized to the user's specific request (coordinates, colors, business logic) — not a verbatim example copy

## Error Handling

| Error | Recovery Action |
|-------|----------------|
| Class not found | Search by keyword, suggest similar class names |
| HTML file missing | Run `build` command to regenerate index |
| Invalid parameters | Provide parameter table from documentation |
| Script execution fails | Provide manual fallback with direct HTML parsing |

## File Path Conventions

All paths in responses use relative paths from project root:

| Resource | Relative Path |
|----------|---------------|
| Documentation index | `index.html` |
| Class documentation | `{ClassName}.html` |
| Skill scripts | `skills/mars3d/scripts/mars3d-tools.js` |
| TypeScript definitions | `skills/mars3d/references/mars3d.d.ts` |
| Class index | `skills/mars3d/references/mars3d-index.json` |
| Examples catalog index | `skills/mars3d/assets/examples/index.md` |
| Example source | `skills/mars3d/assets/examples/{name}.md` |
