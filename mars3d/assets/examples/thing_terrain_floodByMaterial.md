# 淹没分析（globe材质）

> **分类路径**: 三维地形 > 地形相关分析  
> **Main 路径**: `thing/terrain/floodByMaterial`  
> **缩略图**: `thing-terrain-floodByMaterial.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6672 |
| `index.less` | 36 |
| `index.tsx` | 4528 |
| `index.vue` | 4312 |
| `map.js` | 3727 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let floodByMaterial

export const mapOptions = {
  scene: {
    showSun: false,
    showMoon: false,
    showSkyBox: false,
    showSkyAtmosphere: false,
    fog: false,
    globe: {
      showGroundAtmosphere: false,
      enableLighting: false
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

  // 基于地球材质，可以多个区域
  floodByMaterial = new mars3d.thing.FloodByMaterial({
    color: "rgba(0, 123, 230, 0.5)" // 淹没颜色
  })
  map.addThing(floodByMaterial)

  floodByMaterial.on(mars3d.EventType.start, function (e) {
    console.log("开始分析", e)
  })

  floodByMaterial.on(mars3d.EventType.change, function (e) {
    const height = e.height
    eventTarget.fire("heightChange", { height })
  })

  floodByMaterial.on(mars3d.EventType.end, function (e) {
    console.log("结束分析", e)
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 绘制矩形
export function btnDrawExtent(callback) {
  clearDraw()

  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "rgba(0, 123, 230, 0.5)"
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)

      // 更新最大、最小高度值
      updateHeightRange(positions, callback)

      // 区域
      floodByMaterial.addArea(positions)
    }
  })
}

// 绘制多边形
export function btnDraw(callback) {
  clearDraw()

  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "rgba(0, 123, 230, 0.5)",
      outline: false
    },
    success: function (graphic) {
      const positions = graphic.positionsShow

      // 更新最大、最小高度值
      updateHeightRange(positions, callback)
      floodByMaterial.addArea(positions)
    }
  })
}

// 求最大、最小高度值
function updateHeightRange(positions, callback) {
  showLoading()

  mars3d.PolyUtil.getHeightRange(positions, map.scene).then((result) => {
    const minHeight = Math.ceil(result.minHeight)
    const maxHeight = Math.floor(result.maxHeight)

    callback(minHeight, maxHeight)
    hideLoading()
  })
}

// 开始分析
export function begin(data) {
  if (floodByMaterial.length === 0) {
    globalMsg("请首先绘制分析区域！")
    return
  }
  map.graphicLayer.clear()

  const minValue = Number(data.minHeight)
  const maxValue = Number(data.maxHeight)
  const speed = Number(data.speed)

  floodByMaterial.setOptions({
    minHeight: minValue,
    maxHeight: maxValue,
    speed: speed
  })
  floodByMaterial.start()
}

// 高度选择
export function onChangeHeight(height) {
  floodByMaterial.height = height
}

// 颜色发生改变
export function onChangeColor(color) {
  floodByMaterial.color = color
}

// 自动播放
export function startPlay() {
  if (floodByMaterial.isStart) {
    floodByMaterial.stop()
  } else {
    floodByMaterial.start()
  }
}

// 是否显示非淹没区域
export function onChangeElse(val) {
  floodByMaterial.showElseArea = val
}

export function clearDraw() {
  floodByMaterial.clear()
  map.graphicLayer.clear()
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
    <title>淹没分析（globe材质） | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table id="paramView" class="mars-table">
        <tr>
          <td class="nametd">分析区域</td>
          <td>
            <button type="button" id="btnDrawExtent" class="btn btn-default">添加矩形</button>
            <button type="button" id="btnDraw" class="btn btn-default">添加多边形</button>
            <button type="button" id="clearDraw" class="btn btn-default">清除</button>
          </td>
        </tr>
        <tr>
          <td class="nametd">最低海拔(米)</td>
          <td>
            <input id="minHeight" value="" type="number" class="form-control" />
          </td>
        </tr>
        <tr>
          <td class="nametd">最高海拔(米)</td>
          <td>
            <input id="maxHeight" value="" type="number" class="form-control" />
          </td>
        </tr>
        <tr>
          <td class="nametd">淹没速度(米/秒)</td>
          <td>
            <input id="speed" value="80" type="number" class="form-control" />
          </td>
        </tr>
        <tr>
          <td colspan="2">
            <button type="button" id="begin" class="btn btn-primary">开始分析</button>
          </td>
        </tr>
      </table>

      <div id="resultView" style="display: none; text-align: left">
        <div class="rowview clearfix">
          <span>高度选择:</span>
          <input id="range_currHeight" title="时间" type="range" min="0" max="1000" step="0.1" value="0" />
        </div>
        <div class="rowview clearfix"><span>当前高度:</span><span id="lbl_nowHeight"></span></div>

        <input id="btn_start" type="button" class="btn btn-primary" value="暂停" />
        <button type="button" id="clear" class="btn btn-primary">返回</button>

        <div class="checkbox checkbox-info checkbox-inline">
          <input type="checkbox" id="showElse" value="this" name="jiaodu" checked />
          <label for="showElse">显示非淹没区域</label>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 绘制多边形
        $("#btnDraw").click(function () {
          btnDraw((min, max) => {
            $("#minHeight").val(Math.ceil(min))
            $("#maxHeight").val(Math.ceil(max))
          })
        })

        // 绘制矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent((min, max) => {
            $("#minHeight").val(min)
            $("#maxHeight").val(max)
          })
        })

        $("#clearDraw").click(function () {
          clearDraw()

          $("#minHeight").val("")
          $("#maxHeight").val("")
        })

        $("#begin").click(function () {
          begin({
            minHeight: Number($("#minHeight").val()),
            maxHeight: Number($("#maxHeight").val()),
            speed: Number($("#speed").val())
          })

          $("#range_currHeight").attr("min", Number($("#minHeight").val()))
          $("#range_currHeight").attr("max", Number($("#maxHeight").val()))

          $("#paramView").hide()
          $("#resultView").show()
        })

        //滑动条  高度改变
        $("#range_currHeight").range({
          onChange: function (value, bfb) {
            $("#lbl_nowHeight").html(value.toFixed(1))
            $("#btn_start").val("自动播放")
          }
        })

        $("#btn_start").click(function () {
          if (floodByMaterial.isStart) {
            floodByMaterial.stop()
            $("#btn_start").val("自动播放")
          } else {
            floodByMaterial.start()
            $("#btn_start").val("暂停")
          }
        })

        // 返回按钮
        $("#clear").click(function () {
          $("#resultView").hide()
          $("#paramView").show()
          $("#btn_start").val("自动播放")

          $("#showElse").prop("checked", true)
          $("#minHeight").val("")
          $("#maxHeight").val("")

          // 清除按钮自动点击
          $("#clearDraw").click()
        })

        // 是否显示非淹没区域
        $("#showElse").change(function () {
          let val = $(this).is(":checked")
          onChangeElse(val)
        })
      }

      // 监听到高度发生变化
      eventTarget.on("heightChange", (e) => {
        $("#range_currHeight").val(e.height).change()
        $("#lbl_nowHeight").html(e.height.toFixed(1))
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsCheckbox, MarsInputNumber, MarsSlider, MarsGui } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useState, useMemo } from "react"
import * as mapWork from "./map.js"
import "./index.less"

let minH = 0
let maxH = 0
let floodByMaterial: any
function UIComponent() {
  const [floodParams, setVlaue] = useState({
    minHeight: 0,
    maxHeight: 0,
    height: 0
  })

  const [isStart, setIsStart] = useState(true)

  const [speed, setSpeed] = useState(80)

  useMemo(() => {
    mapWork.eventTarget.on("heightChange", (e: any) => {
      setVlaue({ ...floodParams, minHeight: minH, maxHeight: maxH, height: Math.ceil(e.height) })
    })
  }, [])

  // 绘制矩形
  const drawExtent = () => {
    mapWork.btnDrawExtent((min: number, max: number) => {
      if (floodByMaterial) {
        min = Math.min(min, floodParams.minHeight)
        max = Math.max(max, floodParams.maxHeight)
      }
      minH = min
      maxH = max
      setVlaue({ ...floodParams, minHeight: min, maxHeight: max })
    })
  }

  // 绘制多边形
  const drawPolygon = () => {
    mapWork.btnDraw((min: number, max: number) => {
      maxH = Math.ceil(max)
      minH = Math.ceil(min)
      setVlaue({ ...floodParams, minHeight: Math.ceil(min), maxHeight: Math.ceil(max) })
    })
  }

  // 速度发生改变
  const onChangeSpeed = (val: number) => {
    setSpeed(val)
  }

  // 高度发生改变
  const onChangeHeight = (val: number) => {
    setVlaue({ ...floodParams, minHeight: minH, maxHeight: maxH, height: val })
    mapWork.onChangeHeight(val)
  }

  // 清除
  const removeAll = () => {
    mapWork.clearDraw()
    setVlaue({ ...floodParams, minHeight: 0, maxHeight: 0 })
  }

  // 开始分析
  const begin = () => {
    mapWork.begin({ ...floodParams, speed: speed })
  }

  // 默认自动播放
  const startPlay = () => {
    if (isStart) {
      setIsStart(false)
    } else {
      setIsStart(true)
    }

    mapWork.startPlay()
  }

  // 返回
  const goBack = () => {
    mapWork.clearDraw()
    setVlaue({
      minHeight: 0,
      maxHeight: 0,
      height: 0
    })
    setSpeed(80)
    setIsStart(true)
  }

  return (
    <MarsPannel visible={true} top={10} right={10}>
      {floodParams.height === 0 ? (
        <>
          <div className="f-mb">
            <Space>
              <span>分析区域</span>
              <MarsButton onClick={drawExtent}>绘制矩形</MarsButton>
              <MarsButton onClick={drawPolygon}>绘制多边形</MarsButton>
              <MarsButton onClick={removeAll}>清除</MarsButton>
            </Space>
          </div>
          <div className="f-mb">
            <Space>
              <span>最低海拔</span>
              <MarsInputNumber value={floodParams.minHeight} />米
            </Space>
          </div>
          <div className="f-mb">
            <Space>
              <span>最高海拔</span>
              <MarsInputNumber value={floodParams.maxHeight} />米
            </Space>
          </div>
          <div className="f-mb">
            <Space>
              <span>淹没速度</span>
              <MarsInputNumber value={speed} onChange={onChangeSpeed} />
              米/秒
            </Space>
          </div>
          <div className="f-tac">
            <MarsButton onClick={begin}>开始分析</MarsButton>
          </div>
        </>
      ) : (
        ""
      )}

      {floodParams.height !== 0 ? (
        <>
          <div>
            <Space>
              <span>高度选择</span>
              <MarsSlider min={floodParams.minHeight} max={floodParams.maxHeight} value={floodParams.height} onChange={onChangeHeight}></MarsSlider>
            </Space>

            <div className="f-mb f-pt">
              <span>当前高度:{floodParams.height}</span>
            </div>

            <div>
              <Space>
                <MarsButton onClick={startPlay}>{isStart ? "暂停" : "播放"}</MarsButton>
                <MarsButton onClick={goBack}>返回</MarsButton>
                <MarsCheckbox defaultChecked={true} onChange={(e) => mapWork.onChangeElse(e.target.checked)}>
                  显示非淹没区域
                </MarsCheckbox>
              </Space>
            </div>
          </div>
        </>
      ) : (
        ""
      )}
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="350">
    <div v-show="!isShow">
      <div class="f-mb">
        <a-space>
          <span>分析区域</span>
          <mars-button @click="btnDrawExtent">绘制矩形</mars-button>
          <mars-button @click="btnDraw">绘制多边形</mars-button>
          <mars-button @click="clearDraw">清除</mars-button>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>最低海拔</span>
          <mars-input-number v-model:value="formState.minHeight" :step="1" />米
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>最高海拔</span>
          <mars-input-number v-model:value="formState.maxHeight" :step="1" />米
        </a-space>
      </div>
      <div class="f-mb">
        <a-space>
          <span>淹没速度</span>
          <mars-input-number v-model:value="formState.speed" :step="1" />米/秒
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>淹没颜色:</span>
          <mars-color-picker v-model:value="floodColor" @change="onChangeColor" />
        </a-space>
      </div>

      <div class="f-tac">
        <mars-button @click="begin">开始分析</mars-button>
      </div>
    </div>

    <div v-show="isShow">
      <div class="f-mb">
        <a-space>
          <span>高度选择</span>
          <a-slider
            tooltipPlacement="bottom"
            v-model:value="formState.height"
            @change="onChangeHeight()"
            :min="formState.minHeight"
            :max="formState.maxHeight"
            :step="1"
          />
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span>淹没颜色:</span>
          <mars-color-picker v-model:value="floodColor" @change="onChangeColor" />
          <span>当前高度:{{ formState.height }}</span>
        </a-space>
      </div>

      <div class="f-tac">
        <a-space>
          <mars-button @click="startPlay">{{ isStart ? "暂停" : "播放" }}</mars-button>
          <mars-button @click="goBack">返回</mars-button>
          <a-checkbox v-model:checked="formState.enabledShowElse" @change="onChangeElse">显示非淹没区域</a-checkbox>
        </a-space>
      </div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  minHeight: number
  maxHeight: number
  speed: number
  height: number
  enabledShowElse: boolean
}

const formState: UnwrapRef<FormState> = reactive({
  minHeight: 0,
  maxHeight: 0,
  height: 0,
  speed: 80,
  enabledShowElse: true
})

const isStart = ref(true)
const isShow = ref(false)

const floodColor = ref("rgba(0, 123, 230, 0.5)")

// 监听到高度发生变化
mapWork.eventTarget.on("heightChange", (e: any) => {
  isShow.value = true
  formState.height = Math.ceil(e.height)
})

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent((min: any, max: any) => {
    formState.minHeight = min
    formState.maxHeight = max
  })
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw((min: any, max: any) => {
    formState.minHeight = Math.ceil(min)
    formState.maxHeight = Math.ceil(max)
  })
}
const clearDraw = () => {
  mapWork.clearDraw()

  formState.minHeight = 0
  formState.maxHeight = 0
}

// 开始淹没
const begin = () => {
  mapWork.begin(formState)
}

// 高度改变
const onChangeHeight = () => {
  mapWork.onChangeHeight(formState.height)
}

// 颜色修改
const onChangeColor = (e) => {
  mapWork.onChangeColor(floodColor.value)
}

// 默认自动播放
const startPlay = () => {
  isStart.value = !isStart.value
  mapWork.startPlay()
}

const goBack = () => {
  mapWork.clearDraw()
  formState.minHeight = 0
  formState.maxHeight = 0
  isShow.value = false
  isStart.value = true
  formState.enabledShowElse = true
}

const onChangeElse = () => {
  mapWork.onChangeElse(formState.enabledShowElse)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 200px;
}
</style>

```

