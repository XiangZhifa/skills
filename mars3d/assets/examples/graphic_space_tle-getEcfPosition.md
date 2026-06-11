# 卫星过境分析

> **分类路径**: 矢量数据 > 卫星场景对象  
> **Main 路径**: `graphic/space/tle-getEcfPosition`  
> **缩略图**: `graphic-space-tle-getEcfPosition.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, mars3d-space |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7796 |
| `index.tsx` | 3411 |
| `index.vue` | 2969 |
| `map.js` | 8587 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

let tleArr
let drawGraphic
let tableList = []

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 21.105826, lng: 108.202174, alt: 4426845, heading: 0, pitch: -77 },
    cameraController: {
      constrainedAxis: false // 解除在南北极区域鼠标操作限制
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

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  queryTleChinaApiData()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 访问后端接口，取数据
function queryTleChinaApiData() {
  mars3d.Util.fetchJson({ url: "//data.mars3d.cn/file/apidemo/tle-china.json" })
    .then(function (data) {
      tleArr = data.data
      console.log("卫星数量：" + tleArr.length)
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

// 框选查询 矩形

export function drawRectangle() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    allowDrillPick: true,
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff"
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}

// 框选查询   多边
export function drawPolygon() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "polygon",
    allowDrillPick: true,
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff"
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}

// 框选查询   圆
export function drawCircle() {
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "circle",
    allowDrillPick: true,
    style: {
      color: "#ffff00",
      opacity: 0.2,
      outline: true,
      outlineColor: "#ffffff"
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}

export function drawClear() {
  map.graphicLayer.clear()
  drawGraphic = null
}

// 清除效果
export function clearResult() {
  tableList = []
  map.graphicLayer.clear()
}

//= ===============卫星过境===================================

// 颜色
const pointClr = Cesium.Color.fromCssColorString("#ff0000").withAlpha(0.7)
/**
 *
 * @export
 * @param {time} startTimes 开始时间
 * @param {time} endTimes 结束时间
 * @returns {void}
 */
export function startFX(startTimes, endTimes) {
  if (!drawGraphic) {
    globalMsg("请先在图上绘制区域")
    return
  }

  // 范围相关信息
  const options = {
    startTimes: startTimes,
    endTimes: endTimes,
    graphic: drawGraphic
  }

  // 分析卫星位置
  const newSatelliteArr = [] // 存储飞过指定范围的卫星的数据
  for (let ind = 0; ind < tleArr.length; ind++) {
    const item = tleArr[ind]
    const arr = fxOneSatellite(item, options)

    if (arr.length === 0) {
      continue
    }

    item.inAreaPath = arr
    newSatelliteArr.push(item)
  }

  showResult(newSatelliteArr)
}

function fxOneSatellite(item, options) {
  const inAreaPath = []
  let lastObj = null

  const graphic = options.graphic
  const startTimes = options.startTimes
  const endTimes = options.endTimes
  const step = 10 * 1000 // 插值数

  let nowTime = startTimes

  let position
  while (nowTime <= endTimes) {
    // 根据时间计算卫星的位置
    const position = mars3d.Tle.getEcfPosition(item.tle1, item.tle2, nowTime)
    if (!position) {
      break
    }
    // 显示点[参考比较结果是否正确]
    // let timeStr = new Date(nowTime).format("yyyy-MM-dd HH:mm:ss")
    const pointPrimitive = new mars3d.graphic.PointPrimitive({
      position: position,
      style: {
        color: pointClr,
        pixelSize: 3
      },
      attr: item
      // tooltip: `编号：${item.norad} <br />卫星：${item.name} <br />时间：${timeStr}`
    })
    map.graphicLayer.addGraphic(pointPrimitive)

    // 判断是卫星否在缓冲区内
    const isInPoly = graphic.isInPoly(position)

    // console.log(`${item.name},时间：${timeStr},结果：${isInPoly}`);

    if (lastObj && !lastObj.isInPoly && isInPoly) {
      // 表示进入范围
      inAreaPath.push({
        lastPosition: lastObj.position,
        lastTime: lastObj.time,
        time: nowTime,
        position: position,
        inOrOut: "in"
      })
    }

    if (lastObj && lastObj.isInPoly && !isInPoly) {
      // 表示出范围
      inAreaPath.push({
        position: position,
        lastPosition: lastObj.position,
        lastTime: lastObj.time,
        time: nowTime,
        inOrOut: "out"
      })
      break
    }

    lastObj = {
      position: position,
      isInPoly: isInPoly,
      time: nowTime
    }
    nowTime += step
  }

  if (lastObj && lastObj.isInPoly) {
    // 表示出范围
    inAreaPath.push({
      position: position,
      lastPosition: lastObj.position,
      lastTime: lastObj.time,
      time: nowTime,
      inOrOut: "out"
    })
  }

  return inAreaPath
}

//= ====================结果展示==================================

function showResult(newSatelliteArr) {
  // 显示卫星条带

  for (let ind = 0; ind < newSatelliteArr.length; ind++) {
    const item = newSatelliteArr[ind]
    const inAreaPath = item.inAreaPath
    if (inAreaPath.length < 2) {
      continue
    }

    let index = 0
    if (inAreaPath[0].inOrOut === "out") {
      // 保证从进入 开始计算
      index = 1
    }

    for (let i = index; i < inAreaPath.length; i = i + 2) {
      const positions = []
      let inTime
      let outTime
      if (inAreaPath[i].inOrOut === "in" && inAreaPath[i + 1].inOrOut === "out") {
        const inAttr = inAreaPath[i]
        const outAttr = inAreaPath[i + 1]
        if (inAttr?.lastPosition) {
          inTime = mars3d.Util.formatDate(new Date(inAttr.lastTime), "yyyy-M-d HH:mm:ss")
          positions.push(inAttr.lastPosition)
        }
        if (outAttr?.position) {
          positions.push(outAttr.position)
          outTime = mars3d.Util.formatDate(new Date(outAttr.time), "yyyy-M-d HH:mm:ss")
        }
        if (positions.length > 1) {
          const data = {
            positions: positions,
            name: item.name,
            inTime: inTime,
            outTime: outTime,
            often: mars3d.Util.formatTime((outAttr.time - inAttr.lastTime) / 1000),
            distance: mars3d.MeasureUtil.formatDistance(Cesium.Cartesian3.distance(positions[1], positions[0]))
          }
          tableList.push(data)

          eventTarget.fire("dataList", { tableList })

          showCorridor(data)
        }
      }
    }
  }

  globalMsg("分析完成，共" + tableList.length + "条过境记录")
}


function showCorridor(data) {
  const graphic = new mars3d.graphic.CorridorPrimitive({
    positions: data.positions,
    style: {
      width: 6000,
      cornerType: Cesium.CornerType.MITERED, // 指定转角处样式
      color: "#00ff00"
    }
  })
  map.graphicLayer.addGraphic(graphic)

  const inthtml =
    '<table style="width:280px;">' +
    '<tr><th scope="col" colspan="4"  style="text-align:center;font-size:15px;">信息</th></tr>' +
    "<tr><td >卫星名称：</td><td >" +
    data.name +
    " </td></tr>" +
    "<tr><td >进入时间：</td><td >" +
    data.inTime +
    " </td></tr>" +
    "<tr><td >飞出时间：</td><td >" +
    data.outTime +
    " </td></tr>" +
    "<tr><td >过境时长：</td><td >" +
    data.often +
    " </td></tr>" +
    "<tr><td >过境距离：</td><td >" +
    data.distance +
    " </td></tr>" +
    "</table>"
  graphic.bindPopup(inthtml)

  data._graphic = graphic
}

```


## index.html

```html
<!-- 2017-12-4 14:24:12 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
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
    <title>卫星过境分析 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,jedate,web-icons,bootstrap,bootstrap-table,layer,toastr,nprogress,haoutil,mars3d,mars3d-space"
    ></script>
    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">过境区域：</td>
          <td>
            <input type="button" class="btn btn-primary" value="框选" id="drawRectangle" />
            <input type="button" class="btn btn-primary" value="圆形" id="drawCircle" />
            <input type="button" class="btn btn-primary" value="多边形" id="drawPolygon" />
            <input type="button" class="btn btn-primary" value="清除" id="drawClear" />
          </td>
        </tr>

        <tr>
          <td class="nametd">开始时间：</td>
          <td>
            <input type="text" class="form-control" id="txtStartTime" placeholder="YYYY-MM-DD" />
          </td>
        </tr>
        <tr>
          <td class="nametd">结束时间：</td>
          <td>
            <input type="text" class="form-control" id="txtEndTime" placeholder="YYYY-MM-DD" />
          </td>
        </tr>
        <tr>
          <td class="nametd"></td>
          <td>
            <input type="button" class="btn btn-primary" value="开始分析" onclick="startAnalysis()" />
            <input type="button" class="btn btn-primary" value="清除" onclick="clearRst()" />
          </td>
        </tr>
      </table>

      <table id="table"></table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let $table

      eventTarget.on("dataList", (e) => {
        // pathData.value = e.tableList
        $table.bootstrapTable("load", e.tableList)
        console.log("data", e.tableList)
      })

      function initUI(options) {
        //加载示例数据
        // eslint-disable-next-line prettier/prettier
        // let hostiryData = {"startDate":"2021-05-31 19:56:18","endDate":"2021-05-31 20:56:18","geojson":{"type":"Feature","properties":{"id":"M-676224DB-E1C7-492B-BD4F-11245263E921","type":"rectangle","style":{"color":"#ffff00","opacity":0.2,"outline":true,"outlineColor":"#ffffff","materialType":"Color","clampToGround":false,"height":-1253.05}},"geometry":{"type":"Polygon","coordinates":[[[76.021252,46.81116,-1253.1],[152.705424,1.598719,-7200.1]]]}}}
        // $('#txtStartTime').val(hostiryData.startDate) //开始时间
        // $('#txtEndTime').val(hostiryData.endDate) //结束时间
        // drawGraphic = map.graphicLayer.loadGeoJSON(hostiryData.geojson)[0]
        init()
      }

      function init() {
        // eslint-disable-next-line no-undef
        jeDate("#txtStartTime", {
          theme: {
            bgcolor: "#135b91",
            pnColor: "#00CCFF"
          },
          format: "YYYY-MM-DD hh:mm:ss",
          zIndex: 20210825
        })
        // eslint-disable-next-line no-undef
        jeDate("#txtEndTime", {
          theme: {
            bgcolor: "#135b91",
            pnColor: "#00CCFF"
          },
          format: "YYYY-MM-DD hh:mm:ss",
          zIndex: 20210825
        })

        let now = Cesium.JulianDate.toDate(map.clock.currentTime)
        $("#txtStartTime").val(now.format("yyyy-MM-dd HH:mm:ss"))

        now.setMinutes(now.getMinutes() + 60)
        $("#txtEndTime").val(now.format("yyyy-MM-dd HH:mm:ss"))

        //框选查询 矩形
        $("#drawRectangle").click(function () {
          drawRectangle()
        })
        //框选查询   多边
        $("#drawPolygon").click(function () {
          drawPolygon()
        })
        //框选查询   圆
        $("#drawCircle").click(function () {
          drawCircle()
        })

        $("#drawClear").click(function () {
          clearRst()
        })

        $table = $("#table")
        $table.bootstrapTable({
          height: 300,
          singleSelect: true, //单选
          pagination: false,
          iconsPrefix: "fa",
          columns: [
            {
              field: "name",
              title: "卫星名称",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "inTime",
              title: "进入时间",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "outTime",
              title: "飞出时间",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "often",
              title: "飞行时长",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "distance",
              title: "飞行距离",
              sortable: true,
              editable: false,
              align: "left"
            }
          ],
          onClickRow: function (item, $element, field) {
            let graphic = item._graphic
            if (graphic == null) {
              // eslint-disable-next-line no-undef
              toastr.warning(item.name + " 无经纬度坐标信息！")
              return
            }
            graphic.flyTo()
          }
        })
      }

      function startAnalysis() {
        let startDate = new Date($("#txtStartTime").val()) //开始时间
        let endDate = new Date($("#txtEndTime").val()) //结束时间

        let startTimes = startDate.getTime()
        let endTimes = endDate.getTime()

        startFX(startTimes, endTimes)
      }

      //清除效果
      function clearRst() {
        $table.bootstrapTable("load", [])
        clearResult()
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsDatePicker, MarsPannel, MarsTable } from "@mars/components/MarsUI"
import { Space } from "antd"
import dayjs from "dayjs"
import { useMemo, useState } from "react"
import * as mapWork from "./map.js"
import moment from "moment"

const columns = [
  {
    title: "卫星名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "进入时间",
    dataIndex: "inTime",
    key: "inTime"
  },
  {
    title: "飞出时间",
    dataIndex: "outTime",
    key: "outTime"
  },
  {
    title: "飞行时长",
    dataIndex: "often",
    key: "often"
  },
  {
    title: "飞行距离",
    dataIndex: "distance",
    key: "distance"
  }
]

function UIComponent() {
  const [startTime, setStartTime] = useState(dayjs().format("YYYY-MM-DD HH:mm:ss")) // 开始时间
  const [endTime, setEndTime] = useState(dayjs().add(60, "minute").format("YYYY-MM-DD HH:mm:ss")) // 结束时间
  const [pathData, setPathData] = useState([]) // 路径信息

  //   开始分析
  const startFX = () => {
    const startTimes = dayjs(startTime).valueOf()
    const endTimes = dayjs(endTime).valueOf()
    mapWork.startFX(startTimes, endTimes)
  }

  useMemo(() => {
    mapWork.eventTarget.on("dataList", (e: any) => {
      const tableData = []
      e.tableList.forEach((item, index) => {
        tableData.push({
          key: index,
          name: item.name,
          inTime: item.inTime,
          outTime: item.outTime,
          often: item.often,
          distance: item.distance
        })
      })

      setPathData(tableData)
    })
  }, [])

  const onChangeStartTime = (time: any) => {
    setStartTime(time)
  }

  const onChangeEndTime = (time: any) => {
    setEndTime(time)
  }

  const clearResult = () => {
    setPathData([])
    mapWork.clearResult()
  }

  return (
    <MarsPannel visible={true} top={10} right={10}>
      <div className="f-mb">
        <Space>
          <span>过境区域:</span>
          <MarsButton onClick={() => mapWork.drawRectangle()}>框选</MarsButton>
          <MarsButton onClick={() => mapWork.drawCircle()}>圆形</MarsButton>
          <MarsButton onClick={() => mapWork.drawPolygon()}>多边形</MarsButton>
          <MarsButton onClick={() => mapWork.drawClear()}>清除</MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>开始时间:</span>
          <MarsDatePicker
            defaultValue={moment(startTime, "YYYY-MM-DD HH:mm:ss")}
            format="YYYY-MM-DD HH:mm:ss"
            onChange={onChangeStartTime}
          ></MarsDatePicker>
        </Space>
      </div>

      <div className="f-mb">
        <Space>
          <span>结束时间:</span>
          <MarsDatePicker
            defaultValue={moment(endTime, "YYYY-MM-DD HH:mm:ss")}
            format="YYYY-MM-DD HH:mm:ss"
            onChange={onChangeEndTime}
          ></MarsDatePicker>
        </Space>
      </div>

      <div className="f-tac f-mb">
        <Space>
          <MarsButton onClick={startFX}>开始分析</MarsButton>
          <MarsButton onClick={clearResult}>清除</MarsButton>
        </Space>
      </div>

      <MarsTable pagination={{ pageSize: 5 }} dataSource={pathData} columns={columns}></MarsTable>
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
        <span class="mars-pannel-item-label">过境区域:</span>
        <mars-button @click="drawRectangle">框选</mars-button>
        <mars-button @click="drawCircle">圆形</mars-button>
        <mars-button @click="drawPolygon">多边形</mars-button>
        <mars-button @click="drawClear">清除</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">开始时间:</span>
        <mars-date-picker v-model:value="startTime" format="YYYY-MM-DD HH:mm:ss" :show-time="{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">结束时间:</span>
        <mars-date-picker v-model:value="endTime" format="YYYY-MM-DD HH:mm:ss" :show-time="{ defaultValue: dayjs('00:00:00', 'HH:mm:ss') }" />
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label"></span>
        <mars-button @click="startFX">开始分析</mars-button>
        <mars-button @click="clearResult">清除</mars-button>
      </a-space>
    </div>

    <mars-table size="small" :pagination="{ pageSize: 5 }" :columns="columns" :data-source="pathData">
      <template #bodyCell="{ column, text }">
        <template v-if="column.dataIndex === 'name'">
          <a>{{ text }}</a>
        </template>
      </template>
    </mars-table>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import dayjs, { Dayjs } from "dayjs"
import * as mapWork from "./map.js"

const columns = [
  {
    title: "卫星名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "进入时间",
    dataIndex: "inTime",
    key: "inTime"
  },
  {
    title: "飞出时间",
    dataIndex: "outTime",
    key: "outTime"
  },
  {
    title: "飞行时长",
    dataIndex: "often",
    key: "often"
  },
  {
    title: "飞行距离",
    dataIndex: "distance",
    key: "distance"
  }
]

const startTime = ref<Dayjs>(dayjs())
const endTime = ref<Dayjs>(dayjs().add(60, "minute"))
const pathData = ref([])

mapWork.eventTarget.on("dataList", (e: any) => {
  pathData.value = e.tableList
})

// 框选查询 矩形
const drawRectangle = () => {
  mapWork.drawRectangle()
}
// 框选查询   多边
const drawPolygon = () => {
  mapWork.drawPolygon()
}
// 框选查询   圆
const drawCircle = () => {
  mapWork.drawCircle()
}

const drawClear = () => {
  mapWork.drawClear()
}

const clearResult = () => {
  pathData.value = []
  mapWork.clearResult()
}

const startFX = () => {
  const startTimes = dayjs(startTime.value).valueOf()
  const endTimes = dayjs(endTime.value).valueOf()
  mapWork.startFX(startTimes, endTimes)
}
</script>

```

