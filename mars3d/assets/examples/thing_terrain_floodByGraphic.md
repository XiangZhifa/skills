# 淹没分析(矢量面)

> **分类路径**: 空间分析 > 综合空间分析  
> **Main 路径**: `thing/terrain/floodByGraphic`  
> **缩略图**: `thing-terrain-floodByGraphic.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6034 |
| `index.less` | 36 |
| `index.tsx` | 4367 |
| `index.vue` | 3643 |
| `map.js` | 3737 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let floodByGraphic
let drawPotions

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 基于polygon矢量面抬高模拟，只支持单个区域
  floodByGraphic = new mars3d.thing.FloodByGraphic({
    // perPositionHeight: true, // 是否每个分析点高度都不一样
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: false
    }
  })
  map.addThing(floodByGraphic)

  floodByGraphic.on(mars3d.EventType.start, function (e) {
    console.log("开始分析", e)
  })
  floodByGraphic.on(mars3d.EventType.change, function (e) {
    const height = e.height
    eventTarget.fire("heightChange", { height })
  })
  floodByGraphic.on(mars3d.EventType.end, function (e) {
    console.log("结束分析", e)
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  clearDraw()
  floodByGraphic.remove()
  floodByGraphic = null

  map = null
}

// 绘制矩形
export function btnDrawExtent(callback) {
  clearDraw()

  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.8,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)

      // 区域
      drawPotions = positions

      if (floodByGraphic.options.perPositionHeight) {
        // eslint-disable-next-line
        callback(-100, 100)
      } else {
        showLoading()
        // 求最大、最小高度值
        mars3d.PolyUtil.getHeightRange(positions, map.scene).then((result) => {
          hideLoading()
          callback(result.minHeight, result.maxHeight)
        })
      }
    }
  })
}
// 绘制多边形
export function btnDraw(callback) {
  clearDraw()

  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: false
    },
    success: function (graphic) {
      const positions = graphic.positionsShow

      drawPotions = positions

      if (floodByGraphic.options.perPositionHeight) {
        // eslint-disable-next-line
        callback(-100, 100)
      } else {
        showLoading()
        // 求最大、最小高度值
        mars3d.PolyUtil.getHeightRange(positions, map.scene).then((result) => {
          hideLoading()
          callback(result.minHeight, result.maxHeight)
        })
      }
    }
  })
}

export function clearDraw() {
  drawPotions = null
  map.graphicLayer.clear()

  if (floodByGraphic) {
    floodByGraphic.clear()
  }
}

// 开始分析
export function begin(data, callback) {
  if (drawPotions == null) {
    globalMsg("请首先绘制分析区域！")
    return
  }
  map.graphicLayer.clear()

  floodByGraphic.setOptions({
    positions: drawPotions,
    minHeight: Number(data.minHeight),
    maxHeight: Number(data.maxHeight),
    speed: Number(data.speed)
  })
  floodByGraphic.start()

  callback()
}

// 高度选择
export function onChangeHeight(height) {
  floodByGraphic.height = height
}

// 自动播放
export function startPlay() {
  if (floodByGraphic.isStart) {
    floodByGraphic.stop()
  } else {
    floodByGraphic.start()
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
    <title>淹没分析(矢量面) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,font-awesome,bootstrap,layer,haoutil,mars3d"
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
            <button type="button" id="btnDrawExtent" class="btn btn-default">绘制矩形</button>
            <button type="button" id="btnDraw" class="btn btn-default">绘制多边形</button>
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
            <input id="speed" value="10" type="number" class="form-control" />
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
        <button type="button" id="clear" class="btn btn-danger">返回</button>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 添加多边形
        $("#btnDraw").click(function () {
          btnDraw((min, max) => {
            $("#minHeight").val(Math.ceil(min))
            $("#maxHeight").val(Math.floor(max))
          })
        })

        // 添加矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent((min, max) => {
            $("#minHeight").val(Math.ceil(min))
            $("#maxHeight").val(Math.floor(max))
          })
        })

        // 返回按钮
        $("#clear").click(function () {
          $("#resultView").hide()
          $("#paramView").show()
          $("#btn_start").val("自动播放")

          $("#minHeight").val("")
          $("#maxHeight").val("")

          clearDraw()
        })

        $("#begin").click(function () {
          begin(
            {
              minHeight: Number($("#minHeight").val()),
              maxHeight: Number($("#maxHeight").val()),
              speed: Number($("#speed").val())
            },
            () => {
              $("#paramView").hide()
              $("#resultView").show()
            }
          )
          $("#range_currHeight").attr("min", Number($("#minHeight").val()))
          $("#range_currHeight").attr("max", Number($("#maxHeight").val()))
        })

        //滑动条 高度选择
        $("#range_currHeight").range({
          onChange: function (value, bfb) {
            onChangeHeight(value)

            $("#lbl_nowHeight").html(value.toFixed(1))
            $("#btn_start").val("自动播放")
          }
        })

        $("#btn_start").click(function () {
          if (floodByGraphic.isStart) {
            floodByGraphic.stop()
            $("#btn_start").val("自动播放")
          } else {
            floodByGraphic.start()
            $("#btn_start").val("暂停")
          }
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
import { MarsButton, MarsGui, MarsPannel, MarsSlider } from "@mars/components/MarsUI"
import { useCallback, useMemo, useRef, useState } from "react"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import "./index.less"

function UIComponent(props) {
  const [isShow, stateShow] = useState(true)
  const [isStart, stateStart] = useState(true)

  const changeHeightSelect = useCallback((min: number, max: number) => {
    marsGuiRef.current.updateField("minHeight", Math.ceil(min))
    marsGuiRef.current.updateField("maxHeight", Math.ceil(max))
    setParams({ minHeight: Math.ceil(min), maxHeight: Math.ceil(max) })
  }, [])

  useMemo(() => {
    mapWork.eventTarget.on("heightChange", (e: any) => {
      setSliderVlaue(Math.ceil(e.height))
    })
  }, [])

  const marsGuiRef = useRef<any>()
  const options: GuiItem[] = [
    {
      type: "custom",
      label: "分析区域",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.btnDrawExtent((min: number, max: number) => changeHeightSelect(min, max))
            }}
          >
            绘制矩形
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.btnDraw((min: number, max: number) => changeHeightSelect(min, max))
            }}
          >
            绘制多边形
          </MarsButton>
        </Space>
      )
    },
    {
      type: "number",
      field: "minHeight",
      label: "最低海拔",
      extra: "米",
      value: 0,
      step: 1,
      change(value) {
        setParams({ minHeight: Math.ceil(value), maxHeight: marsGuiRef.current.getValue("maxHeight") })
      }
    },
    {
      type: "number",
      field: "maxHeight",
      label: "最高海拔",
      extra: "米",
      value: 0,
      step: 1,
      change(value) {
        setParams({ minHeight: marsGuiRef.current.getValue("minHeight"), maxHeight: Math.ceil(value) })
      }
    },
    {
      type: "number",
      field: "speed",
      label: "淹没速度",
      extra: "(米/秒)",
      value: 10,
      step: 1
    },
    {
      type: "custom",
      label: "",
      element: (
        <div className="f-tac">
          <MarsButton
            onClick={() => {
              mapWork.begin(marsGuiRef.current.getValues(), () => {
                stateShow(false)
              })
            }}
          >
            开始分析
          </MarsButton>
        </div>
      )
    }
  ]

  const [sliderParams, setParams] = useState({ minHeight: 0, maxHeight: 0 })
  const [sliderValue, setSliderVlaue] = useState(0)

  // 高度发生改变
  const onChangeHeight = (val: number) => {
    setSliderVlaue(val)
  }

  return (
    <MarsPannel visible={true} right="10" top="10" width={280}>
      {isShow ? (
        <MarsGui
          ref={marsGuiRef}
          options={options}
          formProps={{
            labelCol: { span: 6 }
          }}
        ></MarsGui>
      ) : (
        <>
          <div>
            <Space>
              <span>高度选择</span>
              <MarsSlider
                {...{ min: sliderParams.minHeight, max: sliderParams.maxHeight, value: sliderValue }}
                onChange={onChangeHeight}
              ></MarsSlider>
            </Space>

            <div className="f-mb f-pt">
              <span>当前高度:{sliderValue}</span>
            </div>

            <div className="f-tac">
              <Space>
                <MarsButton
                  onClick={() => {
                    mapWork.startPlay()
                    stateStart(!isStart)
                  }}
                >
                  {isStart ? "暂停" : "播放"}
                </MarsButton>
                <MarsButton
                  onClick={() => {
                    mapWork.clearDraw()

                    setSliderVlaue(0)
                    stateShow(true)
                    stateStart(true)
                  }}
                >
                  返回
                </MarsButton>
              </Space>
            </div>
          </div>
        </>
      )}
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <div v-show="!isShow">
      <div class="f-mb">
        <a-space>
          <span>分析区域</span>
          <mars-button @click="btnDrawExtent">绘制矩形</mars-button>
          <mars-button @click="btnDraw">绘制多边形</mars-button>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">最低海拔</span>
          <mars-input-number v-model:value="formState.minHeight" :step="1" />
          <span>（米）</span>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">最高海拔</span>
          <mars-input-number v-model:value="formState.maxHeight" :step="1" />
          <span>（米）</span>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">淹没速度</span>
          <mars-input-number v-model:value="formState.speed" :step="1" />
          <div class="miles-second">（米/秒）</div>
        </a-space>
      </div>

      <div class="f-tac">
        <mars-button @click="begin">开始分析</mars-button>
      </div>
    </div>

    <div v-show="isShow">
      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">高度选择</span>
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
        <span>当前高度:{{ formState.height }}</span>
      </div>

      <div class="f-tac">
        <a-space>
          <mars-button @click="startPlay">{{ isStart ? "暂停" : "播放" }}</mars-button>
          <mars-button @click="goBack">返回</mars-button>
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
  minHeight: any
  maxHeight: any
  speed: number
  height: number
}

const formState: UnwrapRef<FormState> = reactive({
  minHeight: 0,
  maxHeight: 0,
  speed: 10,
  height: 0
})

const isStart = ref(true)
const isShow = ref(false)

// 监听到高度发生变化
mapWork.eventTarget.on("heightChange", (e: any) => {
  formState.height = Math.ceil(e.height)
})
// 高度改变
const onChangeHeight = () => {
  mapWork.onChangeHeight(formState.height)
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
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent((min: any, max: any) => {
    formState.minHeight = Math.ceil(min)
    formState.maxHeight = Math.ceil(max)
  })
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw((min: any, max: any) => {
    formState.minHeight = Math.ceil(min)
    formState.maxHeight = Math.ceil(max)
  })
}

// 开始淹没
const begin = () => {
  mapWork.begin(formState, () => {
    isShow.value = true
  })
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 140px;
}
.miles-second {
  width: 120px !important;
}
</style>

```

