# 模型淹没分析

> **分类路径**: 3DTiles三维模型 > 模型相关分析  
> **Main 路径**: `thing/tileset/tilesetFlood`  
> **缩略图**: `thing-tileset-tilesetFlood.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6746 |
| `index.tsx` | 4457 |
| `index.vue` | 4263 |
| `map.js` | 4314 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中
export const mapOptions = {
  scene: {
    center: { lat: 31.797067, lng: 117.21963, alt: 1512, heading: 360, pitch: -36 }
  }
}

export let tilesetLayer

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  globalNotify(
    "已知问题提示",
    `(1) 对3dtiles数据有要求，仅适用于无自带着色器的纹理格式模型。
     (2) 目前不支持所有3dtile数据，请替换url进行自测`
  )

  showTehDemo()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function showTehDemo() {
  // 加模型
  tilesetLayer = new mars3d.layer.TilesetLayer({
    name: "合肥天鹅湖",
    type: "3dtiles",
    url: "//data.mars3d.cn/3dtiles/qx-teh/tileset.json",
    position: { lng: 117.218434, lat: 31.81807, alt: 163 },
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    dynamicScreenSpaceError: true,
    cullWithChildrenBounds: false,
    skipLevelOfDetail: true,
    preferLeaves: true
  })
  map.addLayer(tilesetLayer)

  // 会执行多次，重新加载一次完成后都会回调
  // tilesetLayer.on(mars3d.EventType.allTilesLoaded, function (event) {
  //   console.log("触发allTilesLoaded事件", event)
  // })

  // 模型淹没处理类
  const tilesetFlood = tilesetLayer.flood

  tilesetFlood.on(mars3d.EventType.start, function (e) {
    console.log("开始分析", e)
  })
  tilesetFlood.on(mars3d.EventType.change, function (e) {
    const height = e.height
    eventTarget.fire("heightChange", { height })
  })
  tilesetFlood.on(mars3d.EventType.end, function (e) {
    console.log("结束分析", e)
  })
}

// 高度选择
export function onChangeHeight(height) {
  tilesetLayer.flood.height = height
}

// 修改分析方式
export function changeFloodType(val) {
  if (val === "1") {
    tilesetLayer.flood.floodAll = true
  } else {
    tilesetLayer.flood.floodAll = false
  }
}

// 绘制矩形
export function btnDrawExtent() {
  stop()
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#007be6",
      opacity: 0.2,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.getOutlinePositions(false)

      tilesetLayer.flood.addArea(positions)
    }
  })
}
// 绘制多边形
export function btnDraw() {
  stop()
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#007be6",
      opacity: 0.5,
      outline: false
    },
    success: function (graphic) {
      // 绘制成功后回调
      const positions = graphic.positionsShow

      tilesetLayer.flood.addArea(positions)

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标
    }
  })
}

// 开始分析
export function begin(data) {
  if (!tilesetLayer.flood.floodAll && tilesetLayer.flood.length === 0) {
    globalMsg("请首先绘制分析区域！")
    return false
  }
  map.graphicLayer.clear()

  const minValue = Number(data.minHeight)
  const maxValue = Number(data.maxHeight)
  const speed = Number(data.speed)
  if (minValue <= 27) {
    globalMsg("最低海拔过低，请耐心等候几秒")
  }
  if (minValue > maxValue) {
    globalMsg("当前最低海拔高于最高海拔")
    return false
  }

  console.log("当前参数", { minHeight: minValue, maxHeight: maxValue })

  tilesetLayer.flood.setOptions({
    minHeight: minValue,
    maxHeight: maxValue,
    speed: speed
  })

  tilesetLayer.flood.start()
  return true
}

export function stop() {
  tilesetLayer.flood.clear()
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
    <title>模型淹没分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table id="paramView" class="mars-table">
        <tr>
          <td class="nametd">分析方式</td>
          <td>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="rdoFloodType1" name="rdoFloodType" value="1" />
              <label for="rdoFloodType1">整体淹没 </label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="rdoFloodType2" name="rdoFloodType" value="2" checked />
              <label for="rdoFloodType2">局部淹没</label>
            </div>
          </td>
        </tr>
        <tr id="viewJBFX">
          <td class="nametd">分析区域</td>
          <td>
            <input type="button" class="btn btn-primary" value="绘制矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="绘制多边形" id="btnDraw" />
          </td>
        </tr>
        <tr>
          <td class="nametd">最低海拔(米)</td>
          <td>
            <input id="minHeight" value="26" type="number" class="form-control" />
          </td>
        </tr>
        <tr>
          <td class="nametd">最高海拔(米)</td>
          <td>
            <input id="maxHeight" value="200" type="number" class="form-control" />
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
          <input id="range_currHeight" title="高度" type="range" min="0" max="50" step="0.1" value="0" />
        </div>
        <div class="rowview clearfix"><span>当前高度:</span><span id="lbl_nowHeight"></span></div>

        <input id="btn_start" type="button" class="btn btn-primary" value="暂停" />
        <button type="button" id="clearWJ" class="btn btn-danger">返回</button>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 播放暂停按钮
        $("#btn_start").click(function () {
          if (tilesetLayer.flood.isStart) {
            tilesetLayer.flood.stop()
            $("#btn_start").val("自动播放")
          } else {
            tilesetLayer.flood.start()
            $("#btn_start").val("暂停")
          }
        })

        // 改变分析方式
        $('input:radio[name="rdoFloodType"]').change(function () {
          if ($(this).val() === "1") {
            $("#viewJBFX").hide()
          } else {
            $("#viewJBFX").show()
          }
          changeFloodType($(this).val())
        })

        // 绘制分析区域
        $("#btnDraw").click(function () {
          btnDraw()
        })
        $("#btnDrawExtent").click(function () {
          btnDrawExtent()
        })

        // 开始分析按钮
        $("#begin").click(function () {
          const minHeight = $("#minHeight").val()
          const maxHeight = $("#maxHeight").val()

          begin({
            minHeight: minHeight,
            maxHeight: maxHeight,
            speed: $("#speed").val()
          })

          $("#range_currHeight").attr("min", minHeight)
          $("#range_currHeight").attr("max", maxHeight)

          $("#range_currHeight").val(minHeight).change()
          $("#lbl_nowHeight").html(Math.ceil(minHeight))
        })

        //滑动条
        $("#range_currHeight").range({
          onChange: function (value, bfb) {
            // 改变淹没的高度
            onChangeHeight(value)
            // 改变滑动条的数据
            $("#range_currHeight").val(value).change()
            $("#lbl_nowHeight").html(Math.ceil(value))
          }
        })

        $("#clearWJ").click(function () {
          $("#resultView").hide()
          $("#paramView").show()
          $("#btn_start").val("暂停")
          stop()
        })
      }

      // 监听到高度发生变化
      eventTarget.on("heightChange", (e) => {
        $("#range_currHeight").val(e.height)
        $("#lbl_nowHeight").html(Math.ceil(e.height))
        $("#paramView").hide()
        $("#resultView").show()
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsForm, MarsFormItem, MarsGui, MarsPannel, MarsSlider } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useCallback, useEffect, useRef, useState } from "react"

function UIComponent(props) {
  const marsGuiRef = useRef<any>()
  const [isShowUi, stateShowUi] = useState(true) // 显示调整参数面板
  const [isStart, stateStart] = useState(true) // 界面显示文字 - 播放
  const [heightSelect, stateHeightSele] = useState({
    min: 26,
    max: 200,
    speed: 10,
    value: 26
  }) // 高度选择滑动条的数据

  const changeHeightSelect = useCallback(
    (data = 0) => {
      stateHeightSele({
        max: marsGuiRef.current.getValues().maxHeight,
        min: marsGuiRef.current.getValues().minHeight,
        speed: marsGuiRef.current.getValues().speed,
        value: data
      })
    },
    [marsGuiRef]
  )

  useEffect(() => {
    mapWork.eventTarget.on("heightChange", (e: any) => {
      changeHeightSelect(Math.ceil(e.height))
    })
  }, [changeHeightSelect])

  const options: GuiItem[] = [
    {
      type: "radio",
      field: "way",
      label: "分析方式",
      value: "2",
      options: [
        {
          label: "整体淹没",
          value: "1"
        },
        {
          label: "局部淹没",
          value: "2"
        }
      ],
      change(data) {
        mapWork.changeFloodType(data)
      }
    },
    {
      type: "custom",
      label: "分析区域",
      element: (
        <Space>
          <MarsButton onClick={() => mapWork.btnDrawExtent()}> 绘制矩形</MarsButton>
          <MarsButton onClick={() => mapWork.btnDraw()}> 绘制多边形</MarsButton>
        </Space>
      ),
      show(data) {
        return data.way === "2"
      }
    },
    {
      type: "number",
      field: "minHeight",
      label: "最低海拔（米）",
      value: 26,
      step: 1,
      change(data) {
        changeHeightSelect()
      }
    },
    {
      type: "number",
      field: "maxHeight",
      label: "最高海拔（米）",
      value: 200,
      step: 1,
      change(data) {
        changeHeightSelect()
      }
    },
    {
      type: "number",
      field: "speed",
      label: "淹没速度（米/秒）",
      value: 10,
      step: 1,
      change(data) {
        changeHeightSelect()
      }
    }
  ]

  return (
    <MarsPannel visible={true} right="10" top="10" width={360}>
      <div style={{ display: isShowUi ? "block" : "none" }}>
        <MarsGui
          ref={marsGuiRef}
          options={options}
          formProps={{
            labelCol: { span: 10 }
          }}
        ></MarsGui>
        <div className="f-tac">
          <MarsButton
            onClick={() => {
              const show = mapWork.begin(marsGuiRef.current.getValues())
              stateShowUi(!show)
            }}
          >
            开始分析
          </MarsButton>
        </div>
      </div>

      <div style={{ display: !isShowUi ? "block" : "none", width: "320PX" }}>
        <MarsForm>
          <MarsFormItem label="高度选择">
            <MarsSlider
              {...heightSelect}
              onChange={(data: number) => {
                changeHeightSelect(data)
              }}
            ></MarsSlider>
          </MarsFormItem>

          <MarsFormItem label="当前高度">{heightSelect.value}</MarsFormItem>

          <div className="f-tac">
            <Space>
              <MarsButton
                onClick={() => {
                  if (!isStart) {
                    mapWork.tilesetLayer.flood.start()
                  } else {
                    mapWork.tilesetLayer.flood.stop()
                  }

                  stateStart(!isStart)
                }}
              >
                {isStart ? "暂停" : "播放"}
              </MarsButton>
              <MarsButton
                onClick={() => {
                  mapWork.stop()
                  stateShowUi(true)
                  stateStart(true)
                }}
              >
                返回
              </MarsButton>
            </Space>
          </div>
        </MarsForm>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div v-if="!isShow">
      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">分析方式:</span>
          <a-radio-group v-model:value="formState.radio" @change="changeFloodType">
            <a-radio value="1">整体淹没</a-radio>
            <a-radio value="2">局部淹没</a-radio>
          </a-radio-group>
        </a-space>
      </div>

      <div class="f-mb" v-if="formState.radio === '2'">
        <a-space>
          <span class="mars-pannel-item-label">分析区域:</span>
          <mars-button @click="btnDrawExtent">绘制矩形</mars-button>
          <mars-button @click="btnDraw">绘制多边形</mars-button>
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">最低海拔（米）:</span>
          <mars-input-number v-model:value="formState.minHeight" :step="1" />
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">最高海拔（米）:</span>
          <mars-input-number v-model:value="formState.maxHeight" :step="1" />
        </a-space>
      </div>

      <div class="f-mb">
        <a-space>
          <span class="mars-pannel-item-label">淹没速度（米/秒）:</span>
          <mars-input-number v-model:value="formState.speed" :step="1" />
        </a-space>
      </div>

      <div class="f-tac">
        <mars-button @click="begin">开始分析</mars-button>
      </div>
    </div>

    <div v-else>
      <a-row :gutter="[2, 10]">
        <a-col :span="6">
          <a-form-item label="高度选择:" />
        </a-col>
        <a-col :span="18">
          <a-slider
            tooltipPlacement="bottom"
            v-model:value="formState.height"
            @change="onChangeHeight()"
            :min="formState.minHeight"
            :max="formState.maxHeight"
            :step="1"
          />
        </a-col>
      </a-row>

      <div class="f-mb">
        <a-row :gutter="[2, 10]">
          <a-col :span="6">
            <a-form-item label="当前高度:" />
          </a-col>
          <a-col :span="18">
            <a-form-item>{{ formState.height }}</a-form-item>
          </a-col>
        </a-row>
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
import { onMounted, reactive, ref } from "vue"
import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  radio: string
  minHeight: number
  maxHeight: number
  speed: number
  height: number
}

const labelCol = { span: 8 }
const labelAlign = "left"
const isStart = ref(true) // 开始播放
const isShow = ref(false) // 显示进度面板

const formState: UnwrapRef<FormState> = reactive({
  radio: "2",
  minHeight: 26,
  maxHeight: 200,
  speed: 10,
  height: 0
})

// 监听到高度发生变化
mapWork.eventTarget.on("heightChange", (e: any) => {
  isShow.value = true
  formState.height = Math.ceil(e.height)
})

// 高度改变
const onChangeHeight = () => {
  mapWork.onChangeHeight(formState.height)
}

// 默认自动播放
const startPlay = () => {
  if (!isStart.value) {
    mapWork.tilesetLayer.flood.start()
  } else {
    mapWork.tilesetLayer.flood.stop()
  }
  isStart.value = !isStart.value
}

const goBack = () => {
  mapWork.stop()

  isShow.value = false
  isStart.value = true
}

// 修改分析方式
const changeFloodType = () => {
  mapWork.changeFloodType(formState.radio)
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent()
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw()
}

// 开始淹没
const begin = () => {
  mapWork.begin(formState)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 200px;
}

.mars-pannel-item-label {
  width: 122px;
}
</style>

```

