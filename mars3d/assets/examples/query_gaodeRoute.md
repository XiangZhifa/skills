# 高德路径规划查询

> **分类路径**: 矢量图层 > 矢量服务查询  
> **Main 路径**: `query/gaodeRoute`  
> **缩略图**: `query-gaodeRoute.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5271 |
| `index.tsx` | 3402 |
| `index.vue` | 3061 |
| `map.js` | 4775 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let routeLayer // 矢量数据图层
let gaodeRoute // 高德 路径规划

// 当前页面业务相关
let startGraphic, endGraphic

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.797919, lng: 117.281329, alt: 36236, heading: 358, pitch: -81 }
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

  // 创建矢量数据图层
  routeLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(routeLayer)

  gaodeRoute = new mars3d.query.GaodeRoute({})
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 开始分析按钮
export function btnAnalyse(type) {
  if (!startGraphic || !endGraphic) {
    globalMsg("请设置起点和终点")
    return
  }
  queryRoute(type)
}

// 清除按钮
export function removeAll() {
  if (startGraphic) {
    startGraphic.remove()
    startGraphic = null
  }
  if (endGraphic) {
    endGraphic.remove()
    endGraphic = null
  }

  routeLayer.clear()
}

/**
 * 起点按钮
 *
 * @export
 * @param {string} type 不同方式路线查询
 * @returns {string}
 */
export function startPoint(type) {
  if (startGraphic) {
    startGraphic.remove()
    startGraphic = null
  }

  return map.graphicLayer
    .startDraw({
      type: "billboard",
      style: {
        image: "img/marker/route-start.png",
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
      }
    })
    .then((graphic) => {
      startGraphic = graphic
      const point = graphic.point
      point.format()
      // 触发自定义事件，改变输入框的值
      queryRoute(type)

      return point.lng + "," + point.lat
    })
}

/**
 * 终点按钮
 *
 * @export
 * @param {string} type 不同方式路线查询
 * @returns {string}
 */
export function endPoint(type) {
  if (endGraphic) {
    endGraphic.remove()
    endGraphic = null
  }

  return map.graphicLayer
    .startDraw({
      type: "billboard",
      style: {
        image: "img/marker/route-end.png",
        horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM
      }
    })
    .then((graphic) => {
      endGraphic = graphic
      const point = graphic.point
      point.format()
      queryRoute(type)

      return point.lng + "," + point.lat
    })
}

function queryRoute(type) {
  if (!startGraphic || !endGraphic) {
    return
  }

  routeLayer.clear()
  showLoading()

  gaodeRoute.query({
    type: Number(type),
    points: [startGraphic.coordinate, endGraphic.coordinate],
    success: function (data) {
      hideLoading()
      const firstItem = data.paths[0]
      const points = firstItem.points
      if (!points || points.length < 1) {
        return
      }

      const time = mars3d.Util.formatTime(firstItem.allDuration)
      const distance = mars3d.MeasureUtil.formatDistance(firstItem.allDistance)
      const html = "<div>总距离：" + distance + "<br/>所需时间：" + time + "</div>"

      const graphic = new mars3d.graphic.PolylineEntity({
        positions: points,
        style: {
          clampToGround: true,
          material: Cesium.Color.AQUA.withAlpha(0.8),
          width: 5
        },
        attr: firstItem,
        popup: html
      })
      routeLayer.addGraphic(graphic)

      const allTime = mars3d.Util.formatTime(firstItem.allDuration)
      const allDistance = mars3d.MeasureUtil.formatDistance(firstItem.allDistance)
      let dhHtml = ""
      for (let i = 0; i < firstItem.steps.length; i++) {
        const item = firstItem.steps[i]
        dhHtml += item.instruction + "；"
      }

      eventTarget.fire("analyse", { allTime, allDistance, dhHtml })
    },
    error: function (msg) {
      hideLoading()
      globalAlert(msg)
    }
  })
}

// 点击保存GeoJSON
export function saveGeoJSON() {
  if (routeLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  const geojson = routeLayer.toGeoJSON()
  mars3d.Util.downloadFile("导航路径.json", JSON.stringify(geojson))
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
    <title>高德路径规划查询 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,toastr,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td>方式</td>
          <td colspan="2">
            <select id="queryType" class="selectpicker form-control">
              <option value="1" selected="selected">步行路线查询</option>
              <!-- <option value="2">骑行路线查询</option> -->
              <option value="3">驾车路线查询</option>
            </select>
          </td>
        </tr>
        <tr>
          <td>起点</td>
          <td>
            <input id="startIpt" type="text" value="" class="form-control" style="width: 200px" />
          </td>
          <td>
            <input type="button" class="btn btn-primary" value="选点" id="startPoint" />
          </td>
        </tr>
        <tr>
          <td>终点：</td>
          <td>
            <input id="endIpt" type="text" value="" class="form-control" style="width: 200px" />
          </td>
          <td>
            <input type="button" class="btn btn-primary" value="选点" id="endPoint" />
          </td>
        </tr>
        <tr>
          <td></td>
          <td colspan="3">
            <input type="button" class="btn btn-primary" value="开始分析" id="FX" />
            <input type="button" class="btn btn-primary" value="清除" id="clear" />
          </td>
        </tr>
      </table>
    </div>

    <div class="infoview result" style="top: 250px; display: none; word-break: break-all; width: 300px">
      总距离：<span id="allDiatance" style="color: #cad1d1"></span><br />
      预计时间：<span id="useTime" style="color: #cad1d1"></span><br />
      导航：<span id="dh" style="color: #cad1d1"></span><br />
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let selectWay
      let start
      let end
      function initUI(options) {
        $("#queryType").change(function () {
          selectWay = Number($("#queryType").val())
          if (start && end) {
            btnAnalyse(selectWay)
          }
        })

        $("#startPoint").click(function () {
          selectWay = Number($("#queryType").val()) //GaodeRouteType枚举类型
          startPoint(selectWay).then(function (res) {
            start = res
            $("#startIpt").val(start)
          })
        })

        $("#endPoint").click(function () {
          selectWay = Number($("#queryType").val())
          endPoint(selectWay).then(function (res) {
            end = res
            $("#endIpt").val(end)
          })
        })

        //开始分析
        $("#FX").click(function () {
          selectWay = Number($("#queryType").val())
          btnAnalyse(selectWay)
        })

        $("#clear").click(function () {
          $("#startIpt").val("")
          $("#endIpt").val("")

          $(".result").hide()

          removeAll()
          start = ""
          end = ""
        })
      }

      eventTarget.on("analyse", function (event) {
        $(".result").show()
        $("#useTime").html(event.allTime)
        $("#allDiatance").html(event.allDistance)
        $("#dh").html(event.dhHtml)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState, useEffect } from "react"
import * as mapWork from "./map.js"
import { MarsSelect, MarsInput, MarsFormItem, MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"

function UIComponent(props) {
  const [startNumber, setStartValue] = useState("")
  const [endNumber, setEndtValue] = useState("")
  const [seltValue, setselctValue] = useState("1")

  const [roamValue, setRoamVlaue] = useState({
    allDiatance: "",
    useTime: "",
    routePath: ""
  })

  useEffect(() => {
    mapWork.eventTarget.on("analyse", function (event: any) {
      setRoamVlaue({ useTime: event.allTime, allDiatance: event.allDistance, routePath: event.dhHtml })
    })
  }, [])

  // 下拉菜单
  const selectWayOptions = [
    {
      // 1-步行路线
      value: "1",
      label: "步行路线查询"
    },
    {
      // 2-行车路线
      value: "3",
      label: "驾车路线查询"
    }
  ]

  return (
    <MarsPannel visible={true} right="10" width={"295px"} top="10">
      <MarsFormItem label="方式">
        <MarsSelect
          defaultValue={seltValue}
          options={selectWayOptions}
          onChange={(data) => {
            if (startNumber && endNumber) {
              mapWork.btnAnalyse(data)
            }
            setselctValue(data)
          }}
        ></MarsSelect>
      </MarsFormItem>
      <MarsFormItem label="起点">
        <Space>
          <MarsInput value={startNumber} disabled></MarsInput>
          <MarsButton
            onClick={async () => {
              const startPoint: string = await mapWork.startPoint(seltValue)
              setStartValue(startPoint)
            }}
          >
            选点
          </MarsButton>
        </Space>
      </MarsFormItem>
      <MarsFormItem label="终点">
        <Space>
          <MarsInput value={endNumber} disabled></MarsInput>
          <MarsButton
            onClick={async () => {
              const endPoint: string = await mapWork.endPoint(seltValue)
              setEndtValue(endPoint)
            }}
          >
            选点
          </MarsButton>
        </Space>
      </MarsFormItem>
      <div className="f-tac">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.btnAnalyse(seltValue)
            }}
          >
            开始分析
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.removeAll()

              setStartValue("")
              setEndtValue("")
              setRoamVlaue({ useTime: "", allDiatance: "", routePath: "" })
            }}
          >
            清除
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.saveGeoJSON()
            }}
          >
            保存GeoJSON
          </MarsButton>
        </Space>
      </div>
      <div className="f-push-20-t" style={{ display: roamValue.allDiatance ? "" : "none" }}>
        <p style={{ color: "#cad1d1" }}>总距离：{roamValue.allDiatance}</p>
        <p style={{ color: "#cad1d1" }}>预计时间：{roamValue.useTime}</p>
        <p className="f-lhn" style={{ color: "#cad1d1" }}>
          导航：{roamValue.routePath}
        </p>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog right="10" :visible="true">
    <a-form>
      <a-form-item label="方式">
        <mars-select v-model:value="selectWay" :options="selectWayOptions" @change="onHiddenRoam"> </mars-select>
      </a-form-item>

      <a-form-item label="起点">
        <a-space>
          <mars-input v-model:value="strat" disabled></mars-input>
          <mars-button @click="startPoint">选点</mars-button>
        </a-space>
      </a-form-item>
      <a-form-item label="终点">
        <a-space>
          <mars-input v-model:value="end" disabled></mars-input>
          <mars-button @click="endPoint">选点</mars-button>
        </a-space>
      </a-form-item>

      <a-space>
        <mars-button @click="btnAnalyse">开始分析</mars-button>
        <mars-button @click="removeAll">清除</mars-button>
        <mars-button @click="saveGeoJSON">保存GeoJSON</mars-button>
      </a-space>

      <div v-if="allDiatance" class="showRoam">
        <p style="color: #cad1d1">总距离：{{ allDiatance }}</p>
        <p style="color: #cad1d1">预计时间：{{ useTime }}</p>
        <p style="color: #cad1d1">导航：{{ routePath }}</p>
      </div>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

const strat = ref("")
const end = ref("")
const selectWay = ref("1")
const allDiatance = ref("")
const useTime = ref("")
const routePath = ref("")

// 下拉菜单
const selectWayOptions = ref([
  {
    // 1-步行路线
    value: "1",
    label: "步行路线查询"
  },
  {
    // 2-行车路线
    value: "3",
    label: "驾车路线查询"
  }
])

const onHiddenRoam = () => {
  if (strat.value && end.value) {
    mapWork.btnAnalyse(selectWay.value)
  }
}
mapWork.eventTarget.on("analyse", function (event: any) {
  useTime.value = event.allTime
  allDiatance.value = event.allDistance
  routePath.value = event.dhHtml
})

// 起点
const startPoint = async () => {
  strat.value = await mapWork.startPoint(selectWay.value)
}

// 终点
const endPoint = async () => {
  end.value = await mapWork.endPoint(selectWay.value)
}

// 开始分析
const btnAnalyse = () => {
  mapWork.btnAnalyse(selectWay.value)
}

// 清除数据
const removeAll = () => {
  mapWork.removeAll()
  strat.value = ""
  end.value = ""
  allDiatance.value = ""
  useTime.value = ""
  routePath.value = ""
}

// 保存GeoJSON
const saveGeoJSON = () => {
  mapWork.saveGeoJSON()
}
</script>

<style lang="less">
// 原本加在mars-dialog上的，但是会造成dialog宽度过大，所以将这个样式从dialog上移除
.gaodeRoutePannel {
  right: 10px !important;
  top: 10px !important;
  max-height: calc(100% - 51px) !important;
  overflow: auto !important;
}
</style>
<style scoped lang="less">
.showRoam {
  top: 250px;
  word-break: break-all;
  width: 290px;
  padding: 5px;
  line-height: 25px;
}
.ant-select {
  width: 250px;
}
</style>

```

