# 雪天气

> **分类路径**: 地球场景控制 > 各种特效  
> **Main 路径**: `effect/snow`  
> **缩略图**: `effect-snow.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3803 |
| `index.tsx` | 1213 |
| `index.vue` | 1442 |
| `map.js` | 1879 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let snowEffect
let snowCover

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 33.591015, lng: 119.032697, alt: 73, heading: 343, pitch: -21 },
    globe: {
      depthTestAgainstTerrain: true
    }
  }
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 雾化效果
  map.scene.fog.density = 0.001
  map.scene.fog.minimumBrightness = 0.8

  // 添加参考三维模型
  const tiles3dLayer = new mars3d.layer.TilesetLayer({
    url: "//data.mars3d.cn/3dtiles/qx-simiao/tileset.json",
    position: { alt: 80.6 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false
  })
  map.addLayer(tiles3dLayer)

  snowEffect = new mars3d.effect.SnowEffect({
    speed: 20
  })
  map.addEffect(snowEffect)

  snowCover = new mars3d.effect.SnowCoverEffect({
    maxHeight: 8000, // 大于此高度后不显示
    alpha: 0.6
  })
  map.addEffect(snowCover)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 是否开启下雪效果
export function setSnow(val) {
  snowEffect.enabled = val
}

// 速度
export function setSpeed(value) {
  snowEffect.speed = value
}

// 是否开启积雪效果
export function setCover(val) {
  snowCover.enabled = val
}

// 积雪厚度
export function setAlpha(value) {
  snowCover.alpha = value
}

```


## index.html

```html
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
    <meta name="author" content="火星科技 http://mars3d.cn " />
    <meta name="apple-touch-fullscreen" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black" />
    <meta name="format-detection" content="telephone=no" />
    <meta name="x5-fullscreen" content="true" />
    <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />
    <!-- 标题及搜索关键字 -->
    <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
    <meta
      name="description"
      content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS"
    />

    <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
    <title>雪天气 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkSnow" class="styled" type="checkbox" checked />
              <label for="chkSnow"> 下雪效果 </label>
            </div>
          </td>
          <td>速度</td>
          <td>
            <input id="snowSpeed" />
          </td>
        </tr>
        <tr>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkSnowCover" class="styled" type="checkbox" checked />
              <label for="chkSnowCover"> 积雪效果 </label>
            </div>
          </td>
          <td>积雪程度</td>
          <td>
            <input id="alpha" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#chkSnow").change(function () {
          let val = $(this).is(":checked")
          setSnow(val)
        })

        $("#snowSpeed")
          .slider({ min: 1, max: 100, step: 1, value: 20 })
          .on("change", (e) => {
            if (e?.value) {
              setSpeed(e.value.newValue)
            }
          })

        //====================地面积雪效果=====================

        $("#chkSnowCover").change(function () {
          let val = $(this).is(":checked")
          setCover(val)
        })

        $("#alpha")
          .slider({ min: 0.0, max: 1.0, step: 0.1, value: 0.6 })
          .on("change", (e) => {
            if (e?.value) {
              setAlpha(e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { MarsPannel, MarsCheckbox, MarsForm, MarsFormItem, MarsSlider } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent() {
  return (
    <MarsPannel visible={true} width={380} right={10} top={10}>
      <MarsForm>
        <MarsFormItem>
          <Space>
            <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.setSnow(e.target.checked)}>
              下雪效果：
            </MarsCheckbox>
            下雪速度
            <MarsSlider onChange={(e) => mapWork.setSpeed(e)} min={1} max={100} defaultValue={20} style={{ width: "160px" }}></MarsSlider>
          </Space>
        </MarsFormItem>
        <MarsFormItem>
          <Space>
            <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.setCover(e.target.checked)}>
              积雪效果：
            </MarsCheckbox>
            积雪程度
            <MarsSlider onChange={(e) => mapWork.setAlpha(e)} min={0} max={1} defaultValue={0.6} step={0.1} style={{ width: "160px" }}></MarsSlider>
          </Space>
        </MarsFormItem>
      </MarsForm>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="f-mb">
      <a-space>
        <a-checkbox @change="onChangeSnowState" v-model:checked="formState.enabledSnow">下雪效果：</a-checkbox>
        <span>下雪速度</span>
        <mars-slider @change="onChangeSpeed" v-model:value="formState.speed" :min="1" :max="100" />
      </a-space>
    </div>

    <div>
      <a-space>
        <a-checkbox @change="onChangeCoverState" v-model:checked="formState.enabledCover">积雪效果：</a-checkbox>
        <span>积雪程度</span>
        <mars-slider @change="onChangeAlpha" v-model:value="formState.alpha" :min="0" :max="1" :step="0.1" />
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import * as mapWork from "./map.js"

const formState = reactive({
  enabledSnow: true,
  enabledCover: true,
  speed: 20,
  alpha: 0.6
})

// 下雪速度
const onChangeSpeed = () => {
  mapWork.setSpeed(formState.speed)
}

// 积雪厚度
const onChangeAlpha = () => {
  mapWork.setAlpha(formState.alpha)
}

// 是否开启下雪效果
const onChangeSnowState = () => {
  mapWork.setSnow(formState.enabledSnow)
}

// 是否开启积雪效果
const onChangeCoverState = () => {
  mapWork.setCover(formState.enabledCover)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 146px;
}
</style>

```

