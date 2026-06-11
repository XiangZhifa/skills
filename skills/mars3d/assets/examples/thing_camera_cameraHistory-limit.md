# 限定视角范围

> **分类路径**: 地球场景控制 > 相机及视角控制  
> **Main 路径**: `thing/camera/cameraHistory-limit`  
> **缩略图**: `thing-camera-cameraHistory-limit.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2920 |
| `index.tsx` | 852 |
| `index.vue` | 812 |
| `map.js` | 1210 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let cameraHistory

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  cameraHistory = new mars3d.thing.CameraHistory({
    limit: {
      // 限定视角范围
      position: Cesium.Cartesian3.fromDegrees(117.27462, 31.864196, 34.85),
      radius: 5000.0,
      debugExtent: true
    },
    maxCacheCount: 999
  })
  map.addThing(cameraHistory)

  cameraHistory.on(mars3d.EventType.change, function (event) {
    // 触发自定义事件
    const count = event.count
    eventTarget.fire("changeCamera", { count })
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 是否开启限定范围
export function chkUnderground(val) {
  cameraHistory.debugExtent = val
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
    <title>限定视角范围 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .count {
        color: #ffff00;
        margin: 0 3px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkUnderground" class="styled" type="checkbox" checked />
        <label for="chkUnderground"> 显示限定范围 </label>
      </div>

      <div>当前共有<span id="lblAll" class="count">0</span>条视角记录</div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#chkUnderground").change(function () {
          let val = $(this).is(":checked")
          chkUnderground(val)
        })
      }

      // 触发自定义事件，接收数据
      eventTarget.on("changeCamera", function (event) {
        $("#lblAll").html(event.count)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState, useMemo } from "react"
import * as mapWork from "./map.js"
import { MarsCheckbox, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [allLength, setAllLength] = useState(0)

  useMemo(() => {
    mapWork.eventTarget.on("changeCamera", (event: any) => {
      setAllLength(event.count)
    })
  }, [])

  return (
    <MarsPannel visible={true} right="10" top="10" width={170} height={64}>
      <Space wrap>
        <MarsCheckbox
          defaultChecked
          onChange={(data) => {
            mapWork.chkUnderground(data.target.checked)
          }}
        >
          显示限定范围
        </MarsCheckbox>
        <p>当前共有{allLength}条视角记录</p>
      </Space>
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
      <a-checkbox v-model:checked="formState.chkUnderground" @change="chkUnderground"> 显示限定范围 </a-checkbox>
    </div>

    <div>
      <p>当前共有{{ formState.allLength }}条视角记录</p>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive } from "vue"
import * as mapWork from "./map.js"

const formState = reactive({
  allLength: 0,
  chkUnderground: true
})
// 触发自定义事件，接收数据
mapWork.eventTarget.on("changeCamera", function (event: any) {
  formState.allLength = event.count
})

const chkUnderground = () => {
  mapWork.chkUnderground(formState.chkUnderground)
}
</script>
<style scoped lang="less"></style>

```

