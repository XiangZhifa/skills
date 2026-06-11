# 日照分析

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/analysis/shadows`  
> **缩略图**: `thing-analysis-shadows.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4903 |
| `index.tsx` | 2569 |
| `index.vue` | 1844 |
| `map.js` | 2466 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let shadows

export const mapOptions = {
  scene: {
    center: { lat: 33.596051, lng: 119.031383, alt: 359, heading: 180, pitch: -43 },
    fxaa: true,
    globe: {
      baseColor: "#000"
    }
  }
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  globalNotify("已知问题提示", `模型上日照阴影可能存在锯齿。`)

  // let imageryLayer = map.scene.imageryLayers.get(0)
  // imageryLayer.dayAlpha = 0.1  //白天图层透明值
  // imageryLayer.nightAlpha = 1.0 //夜晚图层透明值

  // 加个模型
  const tilesetLayer = new mars3d.layer.TilesetLayer({
    url: "//data.mars3d.cn/3dtiles/qx-simiao/tileset.json",
    position: { alt: 80.6 },
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    shadows: Cesium.ShadowMode.ENABLED
  })
  map.addLayer(tilesetLayer)

  shadows = new mars3d.thing.Shadows({
    multiplier: 1600
  })
  map.addThing(shadows)

  shadows.on(mars3d.EventType.change, function () {
    const shadowTime = shadows.time
    eventTarget.fire("changeShadows", { shadowTime })
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function stopPlay() {
  if (shadows && shadows.isStart) {
    shadows.pause()
  }
}

/**
 * 开始播放
 *
 * @export
 * @param {*} date 年月日
 * @param {number} hours 小时
 * @param {number} minutes 分钟
 */
export function startPlay(date, hours, minutes) {
  const currentTime = setShadows(date, hours, minutes)
  const startDate = new Date(date + " 00:00:00")
  const endDate = new Date(date + " 23:59:59")

  shadows.start(startDate, endDate, currentTime)
}

/**
 * 修改shadows 当前时间
 *
 * @export
 * @param {*} date 年月日
 * @param {number} hours 小时
 * @param {number} minutes 分钟
 */
export function setShadows(date, hours, minutes) {
  const dateTime = new Date(`${date} ${hours}:${minutes}:00`)
  shadows.time = dateTime

  return dateTime
}

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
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
    <title>日照分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,jedate,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>
    <div class="infoview">
      <div class="rowview clearfix">
        <span>日期选择:</span>
        <input type="text" class="form-control" id="txt_rzfx_Date" placeholder="YYYY-MM-DD" readonly />
      </div>
      <div class="rowview clearfix">
        <span>时间选择:</span>
        <input id="range_ksy_currTime" title="时间" type="range" min="0" max="1440" step="1" value="420" />
      </div>
      <div class="rowview clearfix"><span>当前时间:</span><span id="lbl_rzfx_nowTime"></span></div>
      <div class="rowview clearfix center">
        <input id="btn_rzfx_btn_rzfx_pause" type="button" class="btn btn-primary" value="播放" />
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //绑定UI控件相关默认值及事件
        let today = new Date().format("yyyy-MM-dd")
        $("#txt_rzfx_Date").val(today)

        // 日期控件
        this.jeDate("#txt_rzfx_Date", {
          theme: { bgcolor: "#135b91", pnColor: "#00CCFF" },
          format: "YYYY-MM-DD"
        })

        let value = Number($("#range_ksy_currTime").val())
        let hours = Number.parseInt(value / 60)
        let minutes = Number.parseInt(value % 60)

        const dateTime = setShadows(today, hours, minutes)
        $("#lbl_rzfx_nowTime").html(dateTime.format("MM月dd日 HH:mm"))

        //滑动条 时间选择
        $("#range_ksy_currTime").range({
          onChange: function (value, bfb) {
            let date = $("#txt_rzfx_Date").val()
            let hours = Number.parseInt(value / 60)
            let minutes = Number.parseInt(value % 60)
            // setShadows(date, hours, minutes)
            const dateTime = setShadows(today, hours, minutes)
            $("#lbl_rzfx_nowTime").html(dateTime.format("MM月dd日 HH:mm"))

            $("#btn_rzfx_btn_rzfx_pause").val("播放")
          }
        })

        $("#btn_rzfx_btn_rzfx_pause").click(function () {
          if (shadows.isStart) {
            shadows.pause()
            $("#btn_rzfx_btn_rzfx_pause").val("播放")
          } else {
            let value = Number($("#range_ksy_currTime").val())
            let date = $("#txt_rzfx_Date").val()
            let hours = Number.parseInt(value / 60)
            let minutes = Number.parseInt(value % 60)
            startPlay(date, hours, minutes)

            $("#btn_rzfx_btn_rzfx_pause").val("暂停")
          }
        })
      }

      eventTarget.on("changeShadows", (event) => {
        const date = event.shadowTime
        let currTime = date.getHours() * 60 + date.getMinutes()
        $("#range_ksy_currTime").val(currTime).change()

        $("#lbl_rzfx_nowTime").html(date.format("MM月dd日 HH:mm"))
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsDatePicker, MarsFormItem, MarsPannel, MarsSlider } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useEffect, useMemo, useState } from "react"
import * as mapWork from "./map.js"
import type { Moment } from "moment"
import moment from "moment" // antd的时间格式
import dayjs from "dayjs" // 我们处理数据所用的时间格式

function UIComponent() {
  const [timeVal, stateTimeVal] = useState(420) // 时间
  const [currDate, stateCurrDate] = useState(dayjs().format("YYYY-MM-DD")) // 日期
  const [hours, stateHours] = useState(Math.floor(timeVal / 60)) // 小时
  const [minutes, stateMinutes] = useState(Math.floor(timeVal % 60)) // 分钟

  useEffect(() => {
    stateHours(Math.floor(timeVal / 60))
    stateMinutes(Math.floor(timeVal % 60))
  }, [timeVal])

  useEffect(() => {
    mapWork.setShadows(currDate, hours, minutes)
  }, [])

  useMemo(() => {
    mapWork.eventTarget.on("changeShadows", (event: any) => {
      const date = event.shadowTime
      stateTimeVal(date.getHours() * 60 + date.getMinutes())
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} top={10} right={10}>
        <MarsFormItem label="日期选择">
          <MarsDatePicker
            defaultValue={moment(new Date(), "YYYY-MM-DD")}
            onChange={(date: Moment, dateString: string) => {
              stateCurrDate(dayjs(dateString).format("YYYY-MM-DD")) // 修改所选日期
            }}
          ></MarsDatePicker>
        </MarsFormItem>

        <MarsFormItem label="时间选择">
          <MarsSlider
            {...{ min: 0, max: 1440, step: 1, value: timeVal }}
            onChange={(data) => {
              stateTimeVal(data)

              mapWork.setShadows(currDate, hours, minutes)
            }}
          ></MarsSlider>
        </MarsFormItem>

        <MarsFormItem label="当前时间">
          {currDate} {hours} 时 {minutes}分
        </MarsFormItem>

        <MarsFormItem label="当前时间">
          <Space>
            <MarsButton
              onClick={() => {
                mapWork.startPlay(currDate, hours, minutes)
              }}
            >
              播放
            </MarsButton>
            <MarsButton
              onClick={() => {
                mapWork.stopPlay()
              }}
            >
              暂停
            </MarsButton>
          </Space>
        </MarsFormItem>
      </MarsPannel>
    </>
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
        <span>日期选择:</span>
        <mars-date-picker v-model:value="currDate" valueFormat="YYYY-MM-DD" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>时间选择:</span>
        <mars-slider @change="timeChange" v-model:value="timeVal" :min="0" :max="1440" :step="1" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>当前时间:</span>
        <span>{{ currDate }} {{ hours }} 时 {{ minutes }}分</span>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>自动播放:</span>
        <mars-button @click="startPlay">播放</mars-button>
        <mars-button @click="stopPlay">暂停</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue"
import dayjs from "dayjs"
import * as mapWork from "./map.js"

const currDate = ref<string>(dayjs().format("YYYY-MM-DD"))
const timeVal = ref<number>(420)

const hours = computed(() => Math.floor(timeVal.value / 60))
const minutes = computed(() => Math.floor(timeVal.value % 60))

mapWork.eventTarget.on("changeShadows", (event: any) => {
  const date = event.shadowTime
  timeVal.value = date.getHours() * 60 + date.getMinutes()
})

onMounted(() => {
  timeChange()
})

const timeChange = () => {
  mapWork.setShadows(currDate.value, hours.value, minutes.value)
}

const startPlay = () => {
  mapWork.startPlay(currDate.value, hours.value, minutes.value)
}
const stopPlay = () => {
  mapWork.stopPlay()
}
</script>
<style scoped lang="less">
.mars-pannel-item-label {
  width: 55px;
}
.ant-slider {
  width: 128px;
}
</style>

```

