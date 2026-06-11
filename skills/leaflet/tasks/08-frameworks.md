# § 8 Framework Integration / 框架集成

> **level:** 中-高
> **目标：** 把 Leaflet 接入 React / Vue / Angular，以及处理 SSR。

---

### 8.1 React: react-leaflet / React 集成

- **level:** 中
- **api:** `<MapContainer>` / `<TileLayer>` / `<Marker>` / `<Popup>` 等
- **depends:** § 1.2
- **snippet:**

```bash
npm install react-leaflet@4 leaflet@1.9.4
# react-leaflet 4 需 React 18+
```

```jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <MapContainer center={[51.505, -0.09]} zoom={13} style={{height: '400px'}}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© OpenStreetMap'
      />
      <Marker position={[51.5, -0.09]}>
        <Popup>Hello from React!</Popup>
      </Marker>
    </MapContainer>
  );
}
```

- **pitfall:**
  - **默认 icon 404**——react-leaflet 项目中同样存在，修复见 `tasks/04-ui-markers.md` § 4.1 方案 2。
  - react-leaflet 4 之后不再支持 v3 之前的 React；老项目注意版本匹配。
  - 想要直接用 `L.*` 命令式 API：用 `useMap()` 拿到 map 实例。
- **related:** § 1.2、§ 4.1
- **reference:** https://react-leaflet.js.org/

---

### 8.2 Vue Integration / Vue 集成

- **level:** 中
- **api:** `@vue-leaflet/vue-leaflet` 或手写 `ref` + `onMounted`
- **depends:** § 1.2
- **snippet (官方 wrapper):**

```bash
npm install @vue-leaflet/vue-leaflet leaflet
```

```vue
<template>
  <LMap :center="[51.505, -0.09]" :zoom="13" style="height:400px">
    <LTileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      attribution="© OpenStreetMap"
    />
    <LMarker :lat-lng="[51.5, -0.09]">
      <LPopup>Hello from Vue!</LPopup>
    </LMarker>
  </LMap>
</template>
```

```js
// 手写（更灵活，绕过 wrapper 版本限制）
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { onMounted, ref } from 'vue';

const mapEl = ref(null);
onMounted(() => {
  const map = L.map(mapEl.value).setView([51.505, -0.09], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);
  L.marker([51.5, -0.09]).addTo(map).bindPopup('Hi');
});
```

- **pitfall:**
  - 同样要修默认 icon 路径（§ 4.1）。
  - Vue 的 reactive 不会自动同步到 Leaflet 实例；改 view / layer 用命令式 API。
- **related:** § 8.1、§ 8.4 SSR
- **reference:** https://vue2-leaflet.netlify.app/（v1） / 手写 vs wrapper 视项目规模

---

### 8.3 Angular: ngx-leaflet / Angular 集成

- **level:** 中
- **api:** `@asymmetrik/ngx-leaflet` + 指令
- **depends:** § 1.2
- **snippet:**

```bash
npm install @asymmetrik/ngx-leaflet leaflet
```

```ts
// app.module.ts
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
@NgModule({ imports: [LeafletModule], ... })
export class AppModule {}
```

```html
<div
  class="map"
  leaflet
  [leafletOptions]="options"
  [leafletLayers]="layers"
  style="height: 400px">
</div>
```

```ts
options = { center: [51.505, -0.09], zoom: 13 };
layers = [
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OSM' })
];
```

- **pitfall:**
  - 同样要修默认 icon 路径（§ 4.1）。
  - Angular Universal（SSR）需要 `isPlatformBrowser` 守卫（见 § 8.4）。
- **related:** § 8.4
- **reference:** https://github.com/Asymmetrik/ngx-leaflet

---

### 8.4 SSR-Safe Leaflet / SSR 安全集成

- **level:** 中
- **api:** 动态 `import()` / 客户端守卫
- **depends:** § 8.1 / § 8.2 / § 8.3
- **snippet (Next.js App Router):**

```tsx
'use client';
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('./Map'), { ssr: false });
export default function Page() { return <Map />; }
```

```tsx
// Map.tsx
import { useEffect, useRef } from 'react';

export default function Map() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let map: import('leaflet').Map;
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      map = L.map(ref.current!).setView([51.505, -0.09], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap'
      }).addTo(map);
    })();
    return () => map?.remove();
  }, []);
  return <div ref={ref} style={{ height: 400 }} />;
}
```

```vue
<!-- Nuxt 3 -->
<template>
  <ClientOnly>
    <div ref="mapEl" style="height:400px"></div>
  </ClientOnly>
</template>
<script setup>
import { ref, onMounted } from 'vue';
const mapEl = ref(null);
onMounted(async () => {
  const L = (await import('leaflet')).default;
  await import('leaflet/dist/leaflet.css');
  L.map(mapEl.value).setView([51.505, -0.09], 13);
});
</script>
```

- **pitfall:**
  - 服务端**没有 `window`**，直接 `import 'leaflet'` 在 SSR 构建期就会炸。**必须**动态 import，且只在 `useEffect` / `onMounted` 触发。
  - 用 `dynamic(..., { ssr: false })` 包一层是 Next.js 官方推荐做法。
  - 别忘了 `map.remove()` 在 `useEffect` 清理函数里释放。
- **related:** § 1.2
- **reference:** https://react-leaflet.js.org/docs/start-introduction/（注意 SSR 章节）
