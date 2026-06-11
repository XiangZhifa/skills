# 视角历史记录

> **分类路径**: 地球场景控制 > 相机及视角控制  
> **Main 路径**: `thing/camera/cameraHistory`  
> **缩略图**: `thing-camera-cameraHistory.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3145 |
| `index.tsx` | 1325 |
| `index.vue` | 1100 |
| `map.js` | 1355 |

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

  cameraHistory = new mars3d.thing.CameraHistory()
  map.addThing(cameraHistory)

  cameraHistory.on(mars3d.EventType.change, function (data) {
    eventTarget.fire("changeCameraHistory", { data })
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 上一条视角
export function lastView() {
  const result = cameraHistory.goLast()

  if (!result) {
    globalMsg("当前已是第一条记录了")
  }
}
// 下一条视角
export function nextView() {
  const result = cameraHistory.goNext()
  if (!result) {
    globalMsg("当前已是最后一条记录了")
  }
}

// 回到当前视角
export function lastOneView() {
  const result = cameraHistory.goNow()
  if (!result) {
    globalMsg("当前已是最后一条记录了")
  }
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
    <title>视角历史记录 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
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
      <div>当前共有<span id="lblAll" class="count">0</span>条视角记录，当前正在第<span id="lblStep" class="count">0</span>条视角</div>

      <input type="button" class="btn btn-primary" id="last" value="上一视图" />
      <input type="button" class="btn btn-primary" id="next" value="下一视图" />
      <input type="button" class="btn btn-primary" id="now" value="回到当前(最后一条)" />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#last").click(function () {
          lastView()
        })

        $("#next").click(function () {
          nextView()
        })

        $("#now").click(function () {
          lastOneView()
        })
      }

      eventTarget.on("changeCameraHistory", function (event) {
        const item = event.data
        $("#lblAll").html(item.count)
        $("#lblStep").html(item.index + 1)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState, useMemo } from "react"
import * as mapWork from "./map.js"
import { MarsButton, MarsPannel } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [allLength, setAllLength] = useState(0)
  const [nowView, setNowView] = useState(0)

  useMemo(() => {
    mapWork.eventTarget.on("changeCameraHistory", (event: any) => {
      const item = event.data

      setAllLength(item.count)
      setNowView(item.index + 1)
    })
  }, [])

  return (
    <MarsPannel visible={true} right="10" top="10">
      <div className="f-mb">
        当前共有{allLength}条视角记录，当前正在第{nowView}条视角
      </div>
      <div className="f-mb">
        <MarsButton
          onClick={() => {
            mapWork.lastOneView()
          }}
        >
          回到当前（最后一条）
        </MarsButton>
      </div>

      <Space>
        <MarsButton
          onClick={() => {
            mapWork.lastView()
          }}
        >
          上一个视图
        </MarsButton>
        <MarsButton
          onClick={() => {
            mapWork.nextView()
          }}
        >
          下一个视图
        </MarsButton>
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
    <p class="f-mb">当前共有{{ formState.allLength }}条视角记录，当前正在第{{ formState.nowView }}条视角</p>
    <div class="f-mb">
      <mars-button @click="lastOneView">回到当前（最后一条）</mars-button>
    </div>
    <div>
      <a-space>
        <mars-button @click="lastView">上一个视图</mars-button>
        <mars-button @click="nextView">下一个视图</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive } from "vue"
import * as mapWork from "./map.js"

const formState = reactive({
  allLength: 0,
  nowView: 0
})
onMounted(() => {
  mapWork.eventTarget.on("changeCameraHistory", function (event: any) {
    const item = event.data
    formState.allLength = item.count
    formState.nowView = item.index + 1
  })
})

const lastView = () => {
  mapWork.lastView()
}
const nextView = () => {
  mapWork.nextView()
}
const lastOneView = () => {
  mapWork.lastOneView()
}
</script>

```

