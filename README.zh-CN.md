# open-skills(开源 Skills 集合)

> 一套面向 WebGIS 开发、**任务驱动**的开源技能包 —— 为 AI 编码代理和人类工程师准备的、可生产落地的二维 / 三维地图平台知识库。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-XiangZhifa%2Fskills-181717?logo=github)](https://github.com/XiangZhifa/skills)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?logo=leaflet)](./skills/leaflet/SKILL.md)
[![Mars3D](https://img.shields.io/badge/Mars3D-V3.11.3-2E86DE)](./skills/mars3d/SKILL.md)
[![skills.sh](https://skills.sh/b/XiangZhifa/skills)](https://skills.sh/XiangZhifa/skills)

[English](./README.md) · [中文文档](./README.zh-CN.md)

---

## 这是什么?

`open-skills` 是一个**版本化、离线优先**的 WebGIS 开发知识库。每个 skill 都是一个自包含的目录,内含:

- **入口文件 `SKILL.md`** — 触发关键词、适用范围、快速上手、精确的任务索引。
- **任务指南** — 从初阶到高阶的渐进式教程,带可运行的代码片段。
- **示例** — 最小化、可直接复制粘贴的 HTML / JS 代码,开箱即用。
- **API 参考** — 可检索的文档摘要(无需联网)。
- **踩坑笔记** — 生产环境中那些让人**默默失败**的版本陷阱。

所有 skill 都遵循 [Agent Skills](https://agentskills.io) 规范,任何兼容的 AI 代理(Claude Code、OpenCode、Cursor 等)都能自动加载,并在回答 WebGIS 问题时提供**有据可查、版本对得上**的上下文。

---

## 已收录的 Skills

| Skill                                              | 平台                          | 版本     | 主要内容                                                                                   |
|----------------------------------------------------|-------------------------------|----------|--------------------------------------------------------------------------------------------|
| [`leaflet/`](./skills/leaflet/SKILL.md)            | Leaflet(二维 Web 地图)        | 1.9.4    | 地图基础、图层、GeoJSON、自定义 CRS、自定义 Layer/Control/Handler、约 30 类插件             |
| [`mars3d/`](./skills/mars3d/SKILL.md)              | Mars3D(基于 Cesium 的三维 GIS) | V3.11.3  | 400+ 类文档、408 个索引化示例、场景化 API 查询 & 代码生成                                  |

---

## 快速上手

### 用 `npx skills` 安装(推荐)

最快的方式是 [`npx skills`](https://www.skills.sh/) CLI:

```bash
# 安装仓库里所有 skill
npx skills add XiangZhifa/skills

# 或单独安装某个 skill
npx skills add XiangZhifa/skills --skill leaflet
npx skills add XiangZhifa/skills --skill mars3d
```

CLI 会自动检测你装了哪些编码代理(Claude Code、OpenCode、Cursor、Codex、GitHub Copilot ……),然后把 skill 装到对应目录。匿名的安装量会进入 [skills.sh 排行榜](https://skills.sh/XiangZhifa/skills)。

### 面向 AI 代理

把整个仓库放进代理的 skills 目录,或把仓库路径加到代理的 skill 加载器里。代理会自动发现 `skills/leaflet/SKILL.md` 和 `skills/mars3d/SKILL.md`,并根据触发关键词(`leaflet`、`L.map`、`mars3d`、`三维地图` 等)把问题路由到合适的 skill。

### 面向人类开发者

打开 skill 目录里的 `SKILL.md` —— 它是唯一的入口。从这里:

1. 先扫一遍**任务索引(Task index)** 表格,定位你要找的主题。
2. 打开对应的 `tasks/`、`plugins/` 或 `examples/` 文件。
3. 复制代码片段,替换坐标 / 数据 / 样式,即可上线。

#### 示例 —— 第一个 Leaflet 地图(完整版见 [`skills/leaflet/examples/01-first-map.html`](./skills/leaflet/examples/01-first-map.html))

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

#### 示例 —— Mars3D 基础地图(完整版见 [`skills/mars3d/assets/code-templates/01-basic-map.html`](./skills/mars3d/assets/code-templates/01-basic-map.html))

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

## 仓库目录结构

```
open-skills/
├── README.md              ← 英文版(默认入口)
├── README.zh-CN.md        ← 你正在读的中文版
├── LICENSE                ← MIT 协议
├── skills.sh.json         ← skills.sh 排行榜分组清单
│
└── skills/                ← npx skills CLI 自动发现的标准位置
    ├── leaflet/           ← Skill: Leaflet 1.9.4(二维地图)
    │   ├── SKILL.md       ←   入口文件,触发关键词,任务索引
    │   ├── tasks/         ←   9 篇任务指南(01-setup → 09-best-practices)
    │   ├── examples/      ←   8 个可运行的 HTML 示例
    │   ├── plugins/       ←   2 篇插件指南(10 核心 + 27 其他)
    │   ├── reference/     ←   API 速查(字母索引、工厂函数、事件类型 ……)
    │   └── assets/docs/   ←   300+ 插件文档(markdown)
    │
    └── mars3d/            ← Skill: Mars3D V3.11.3(三维 WebGIS)
        ├── SKILL.md       ←   入口文件,场景模板,脚本说明
        ├── package.json   ←   命令行:build / query / search / find-example
        ├── scripts/       ←   mars3d-tools.js, copy-dts.js, sync-watcher.js
        ├── references/    ←   mars3d.d.ts, 类索引
        ├── assets/
        │   ├── docs/      ←   400+ 类 HTML 文档
        │   ├── examples/  ←   408 个索引化的可运行示例
        │   ├── code-templates/←   10 个起步模板
        │   └── diagrams/  ←   architecture.svg 架构图
        └── tests/         ←   CLI 烟雾测试
```

---

## Skill 的组织方式

每个 skill 都遵循同一套骨架,方便在不同 skill 之间快速切换:

```
SKILL.md       →   何时使用、适用范围、触发词、快速上手、任务索引
tasks/         →   渐进式教程(初 / 中 / 高)
examples/      →   最小化、完整、可直接运行的 HTML 文件
plugins/       →   精选插件目录(适用于可插拔的生态)
reference/     →   API 速查(cheatsheet、字母索引、查找表)
assets/docs/   ←   每个主题的深度 markdown 文档
```

在 `SKILL.md` 的任务索引里跳转到对应文件即可。Skill 采用**按需加载(load-on-demand)** —— 你只把打开的文件加载进上下文窗口,不会被淹没。

---

## 这些 Skill **不**适用的情况

| 如果你需要……                                | 请用别的 skill / 工具                                  |
|---------------------------------------------|--------------------------------------------------------|
| Leaflet 2.0.0-alpha(ESM + 命名导入)         | 专门的 Leaflet 2.x skill(本仓库暂未收录)              |
| Cesium、Mapbox GL、OpenLayers、MapLibre     | 各自官方的 skill                                       |
| 纯服务端 GIS(geopandas、PostGIS)            | GIS 后端 skill,而非 web 地图 skill                    |
| 无代码地图工具(Kepler.gl、Felt)             | 直接看对应产品的官方文档                               |

---

## 贡献指南

欢迎贡献。新增一个 skill 的步骤:

1. 在 `skills/` 下创建子目录,例如 `skills/<skill-name>/`(这是 `npx skills` CLI 自动发现的标准布局)。
2. 添加 `<skill-name>/SKILL.md`,使用标准 frontmatter(name、带触发关键词的 description、license、metadata、version),以及同样的骨架:tasks / examples / reference / assets。
3. 在 `README.md` 和 `README.zh-CN.md` 的**已收录 Skills** 表格里新增一行。
4. 跑通 skill 自带的烟雾测试,确认示例在浏览器里**无需构建步骤**就能直接打开。
5. 提交 PR,附上简短的修改说明。

请保持 skill 的**确定性 + 离线可跑**:每个示例必须能从 `file://` 直接运行(不依赖私有 CDN key、不依赖登录),每个代码块都必须能直接复制粘贴。

---

## 协议

[MIT](./LICENSE) © 2026 XiangZhifa。

单个 skill 可能锁定到上游库的特定版本,请查看各 `SKILL.md` 中的 `version` 字段以确认其对应的 API 表面。
