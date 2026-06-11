# 时钟控制

> **分类路径**: 控件 > 支持的控件  
> **Main 路径**: `control/basis/clockAnimate`  
> **缩略图**: `control-basis-clockAnimate.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 1932 |
| `index.tsx` | 2496 |
| `index.vue` | 2228 |
| `map.js` | 1998 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 事件对象，用于抛出事件给面板
export const eventTarget = new mars3d.BaseClass()

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = function (option) {
  option.control = {
    timeline: true,
    clockAnimate: false,
    distanceLegend: { left: "100px", bottom: "27px" }
  }
  return option
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 时钟控制（可替代cesium本身的animation）
  const clockAnimate = new mars3d.control.ClockAnimate({
    format: "yyyy-MM-dd HH:mm:ss"
  })
  map.addControl(clockAnimate)

  clockAnimate.on(mars3d.EventType.click, function (event) {
    if (event.targetType === "label") {
      console.log("单击了时间文本区域", event)
      const startTime = Cesium.JulianDate.toDate(map.clock.startTime)
      const stopTime = Cesium.JulianDate.toDate(map.clock.stopTime)
      const currentTime = Cesium.JulianDate.toDate(map.clock.currentTime)

      eventTarget.fire("clickShowClockAnimate", { startTime, stopTime, currentTime })
    }
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function setCurrentTime(currentTime) {
  map.clock.currentTime = Cesium.JulianDate.fromDate(new Date(currentTime))
}

export function setClockAnimateTime(startTimes, stopTimes) {
  const startTime = Cesium.JulianDate.fromDate(new Date(startTimes))
  const stopTime = Cesium.JulianDate.fromDate(new Date(stopTimes))

  if (map.controls.timeline) {
    map.controls.timeline.zoomTo(startTime, stopTime)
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
    <title>时钟控制 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/" include="jquery,layer,toastr,layer,haoutil,mars3d"></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsDatePicker, MarsForm, MarsFormItem, MarsIcon, MarsPannel } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { DatePicker } from "antd"
import dayjs, { Dayjs } from "dayjs"
import { useCallback, useMemo, useState } from "react"
import moment from "moment"

const { RangePicker } = DatePicker
const nowDate = dayjs().format("YYYY-MM-DD HH:mm:ss")

function UIComponent() {
  const [currrentTime, setCurrrentTime] = useState(nowDate)
  const [showPannel, setShowPannel] = useState(false)
  const [nowTimeScope, setNowTimeScope] = useState([nowDate, nowDate])

  useMemo(() => {
    mapWork.eventTarget.on("clickShowClockAnimate", (e: any) => {
      setShowPannel(true)
      setCurrrentTime(nowDate)
      setNowTimeScope([nowDate, nowDate])
    })
  }, [])

  const updateTime = useCallback((dateString) => {
    setNowTimeScope(dateString)
    mapWork.setClockAnimateTime(dateString[0], dateString[1])
  }, [])

  const updateCurrrentTime = useCallback((dateString) => {
    mapWork.setCurrentTime(dateString)
    setCurrrentTime(dateString)
  }, [])

  return (
    <MarsPannel visible={showPannel} left={60} bottom={50}>
      <MarsForm>
        <MarsFormItem>
          <MarsIcon
            icon="close"
            width="24"
            style={{
              position: "absolute",
              right: "0",
              top: "0",
              cursor: "pointer"
            }}
            onClick={() => {
              setShowPannel(false)
            }}
          ></MarsIcon>
        </MarsFormItem>
        <MarsFormItem label="当前时间：">
          <MarsDatePicker
            defaultValue={moment(currrentTime, "YYYY-MM-DD HH:mm:ss")}
            onChange={(value, dateString) => {
              updateCurrrentTime(dateString)
            }}
            format="YYYY-MM-DD HH:mm:ss"
            show-time={{ defaultValue: dayjs("00:00:00", "HH:mm:ss") }}
          ></MarsDatePicker>
        </MarsFormItem>
        <MarsFormItem label="时间范围：">
          <RangePicker
            defaultValue={[moment(nowTimeScope[0], "YYYY-MM-DD HH:mm:ss"), moment(nowTimeScope[1], "YYYY-MM-DD HH:mm:ss")]}
            onChange={(value, dateString) => {
              updateTime(dateString)
            }}
            format="YYYY-MM-DD HH:mm:ss"
          ></RangePicker>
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
  <mars-dialog :visible="showClockAnimate" left="60" bottom="50">
    <p class="closePannel f-mb">
      <mars-icon icon="close" width="14" @click="onClickHiddenTime" />
    </p>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">当前时间：</span>
        <mars-date-picker
          style="width: 170px"
          v-model:value="currrentTime"
          format="YYYY-MM-DD HH:mm:ss"
          :show-time="{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }"
          @change="onChangeCurrentTime"
        />
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">时间范围：</span>
        <mars-range-picker
          v-model:value="nowTimeScope"
          :show-time="{ format: 'HH:mm' }"
          format="YYYY-MM-DD HH:mm"
          :placeholder="['开始时间', '结束时间']"
          @change="onRangeChange"
        />
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import dayjs, { Dayjs } from "dayjs"

import * as mapWork from "./map.js"

const showClockAnimate = ref<boolean>(false)
const nowTimeScope = ref<[Dayjs, Dayjs]>()
const currrentTime = ref<Dayjs>()

mapWork.eventTarget.on("clickShowClockAnimate", (e: any) => {
  showClockAnimate.value = !showClockAnimate.value

  nowTimeScope.value = [dayjs(e.startTime), dayjs(e.stopTime)]
  currrentTime.value = dayjs(e.currentTime)
})
const onClickHiddenTime = () => {
  showClockAnimate.value = false
}
const onRangeChange = (value: [Dayjs, Dayjs], dateString: [string, string]) => {
  mapWork.setClockAnimateTime(dateString[0], dateString[1])
}
const onChangeCurrentTime = (value: Dayjs) => {
  mapWork.setCurrentTime(value)
}
</script>

<style>
.infoView {
  overflow-x: hidden;
  top: calc(100% - 195px) !important;
  right: calc(100% - 415px) !important;
}
</style>

<style lang="less" scoped>

// .closePannel {
//   display: flex;
//   justify-content: flex-end;
// }
// :deep(.ant-select-dropdown) {
//   background-color: #3f5563c4 !important;
// }
// :deep(.ant-picker) {
//   width: 300px;
// }
</style>

```

