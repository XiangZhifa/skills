# 高德路径规划查询(多条)

> **分类路径**: 矢量图层 > 矢量服务查询  
> **Main 路径**: `query/gaodeRouteList`  
> **缩略图**: `query-gaodeRouteList.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6688 |
| `index.tsx` | 4103 |
| `index.vue` | 3454 |
| `map.js` | 7026 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let routeLayer
let gaodeRoute

// 当前页面业务相关
let startGraphic
let endPointArr
let poiLayer
let queryGaodePOI

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.812769, lng: 117.250545, alt: 18500, heading: 358, pitch: -81 }
  }
}

// 自定义事件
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

  queryGaodePOI = new mars3d.query.GaodePOI({})

  // 创建矢量数据图层
  poiLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(poiLayer)

  poiLayer.bindPopup(function (event) {
    const item = event.graphic.attr

    let inHtml = '<div class="mars3d-template-titile">' + item.name + '</div><div class="mars3d-template-content" >'

    const type = String(item.type).trim()
    if (type) {
      inHtml += "<div><label>类别</label>" + type + "</div>"
    }

    const xzqh = String(item.xzqh).trim()
    if (xzqh) {
      inHtml += "<div><label>区域</label>" + xzqh + "</div>"
    }

    const tel = String(item.tel).trim()
    if (tel) {
      inHtml += "<div><label>电话</label>" + tel + "</div>"
    }

    if (item.address) {
      const address = item.address.trim()
      inHtml += "<div><label>地址</label>" + address + "</div>"
    }
    inHtml += "</div>"
    return inHtml
  })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 起点
export function startPoint() {
  if (startGraphic) {
    startGraphic.remove()
    startGraphic = null
  }
  routeLayer.clear()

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

      return point.lng + "," + point.lat
    })
}

// 终点
export function endPoint() {
  showLoading()
  routeLayer.clear()
  poiLayer.clear()
  endPointArr = null

  const extent = map.getExtent() // 当前视域内

  queryGaodePOI.queryPolygon({
    text: "企业",
    polygon: [
      [extent.xmin, extent.ymin],
      [extent.xmin, extent.ymax],
      [extent.xmax, extent.ymax],
      [extent.xmax, extent.ymin]
    ],
    page: 0,
    count: 10,
    success: function (res) {
      hideLoading()

      const count = res.count
      eventTarget.fire("end", { count })

      addEndPointEntity(res.list)
    },
    error: function (msg) {
      globalMsg(msg)
      hideLoading()
    }
  })
}

// 开始分析
export function btnAnalyse(type, count) {
  if (!startGraphic || !endPointArr || endPointArr.length === 0) {
    globalMsg("请设置起点和查询目的地")
    return
  }
  showLoading()

  queryRoute(type)
}

function queryRoute(type) {
  const startPoint = startGraphic.coordinate
  const points = []

  endPointArr.forEach((item) => {
    points.push([startPoint, [item.x, item.y]])
  })

  gaodeRoute.queryArr({
    type: Number(type), // GaodeRouteType枚举类型
    points: points,
    success: function (data) {
      hideLoading()

      showRouteResult(data)
    },
    error: function (msg) {
      hideLoading()
      globalAlert(msg)
    }
  })
}

function showRouteResult(data) {
  for (let i = 0; i < data.length; i++) {
    const item = data[i]
    if (!item) {
      continue
    }

    const lnglats = item.points
    if (!lnglats || lnglats.length < 1) {
      continue
    }

    const name = endPointArr[i].name

    const time = mars3d.Util.formatTime(item.allDuration)
    const distance = mars3d.MeasureUtil.formatDistance(item.allDistance)
    const html = "目的地：" + name + "<br/>总距离：" + distance + "<br/>所需时间：" + time + ""

    const graphic = new mars3d.graphic.PolylineEntity({
      positions: lnglats,
      style: {
        clampToGround: true,
        material: Cesium.Color.fromRandom({
          alpha: 0.7
        }),
        width: 4
      },
      popup: html
    })
    routeLayer.addGraphic(graphic)

    graphic.entityGraphic.material_old = graphic.entityGraphic.material
    graphic.entityGraphic.width_old = graphic.entityGraphic.width

    const id = graphic.id
    eventTarget.fire("analyse", { i, name, distance, time, id })
  }
}

// 终点的POI查询
function addEndPointEntity(arr) {
  console.log("查询数据结果", arr)

  endPointArr = arr

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]

    const graphic = new mars3d.graphic.BillboardEntity({
      position: Cesium.Cartesian3.fromDegrees(item.x, item.y),
      style: {
        image: "img/marker/route-end.png",
        scale: 1,
        clampToGround: true, // 贴地
        label: {
          text: item.name,
          font: "20px 楷体",
          color: Cesium.Color.AZURE,
          outline: true,
          outlineColor: Cesium.Color.BLACK,
          outlineWidth: 2,
          horizontalOrigin: Cesium.HorizontalOrigin.CENTER,
          verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
          pixelOffset: new Cesium.Cartesian2(0, -30), // 偏移量
          distanceDisplayCondition: new Cesium.DistanceDisplayCondition(0.0, 200000),
          clampToGround: true // 贴地
        }
      },
      attr: item
    })
    poiLayer.addGraphic(graphic)
  }
}

let lastRoute
export function centerAtRoute(id) {
  const graphic = routeLayer.getGraphicById(id)

  if (lastRoute) {
    lastRoute.entityGraphic.material = lastRoute.entityGraphic.material_old
    lastRoute.entityGraphic.width = lastRoute.entityGraphic.width_old
  }

  // 动画线材质
  graphic.entityGraphic.width = 5
  graphic.entityGraphic.material = mars3d.MaterialUtil.createMaterialProperty(mars3d.MaterialType.LineFlow, {
    color: Cesium.Color.CHARTREUSE,
    image: "img/textures/line-color-yellow.png",
    speed: 20
  })

  map.flyToGraphic(graphic)

  lastRoute = graphic
}

// 清除按钮
export function removeAll() {
  if (startGraphic) {
    startGraphic.remove()
    startGraphic = null
  }
  routeLayer.clear()
  poiLayer.clear()
  endPointArr = null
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
    <title>高德路径规划查询(多条) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-table,layer,haoutil,mars3d"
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
          <td>查询POI点,共<span style="color: red" id="count">0</span>条</td>
          <td>
            <input type="button" class="btn btn-primary" value="查询" id="endPoint" />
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

    <div id="resultView" class="infoview" style="top: 250px; display: none; word-break: break-all; width: 400px">
      <table id="table"></table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      //当前页面业务相关
      let selectWay
      let start
      let count
      let $table
      let dataSource = []

      function initUI(options) {
        $table = $("#table")
        $table.bootstrapTable({
          height: 300,
          singleSelect: true, //单选
          pagination: false,
          iconsPrefix: "fa",
          columns: [
            {
              field: "index",
              title: "序号",
              sortable: true,
              editable: false,
              align: "left",
              formatter: function (value, row, index) {
                return index + 1
              }
            },
            {
              field: "name",
              title: "目的地",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "allDistance",
              title: "总距离",
              sortable: true,
              editable: false,
              align: "left"
            },
            {
              field: "allDuration",
              title: "时间",
              sortable: true,
              editable: false,
              align: "left"
            }
          ],
          onClickRow: function (item, $element, field) {
            centerAtRoute(item.graphic)
          }
        })

        $("#queryType").change(function () {
          selectWay = Number($("#queryType").val())
          dataSource = []
          if (start && count != 0) {
            $("#resultView").show()
            selectWay = Number($("#queryType").val())
            btnAnalyse(selectWay, count)
          }
        })

        $("#startPoint").click(function () {
          startPoint().then(function (res) {
            start = res
            $("#startIpt").val(start)
          })
        })

        $("#endPoint").click(function () {
          endPoint()
        })

        //开始分析
        $("#FX").click(function () {
          if (start && count) {
            $("#resultView").show()
            selectWay = Number($("#queryType").val())
          }
          btnAnalyse(selectWay, count)
        })

        $("#clear").click(function () {
          removeAll()
          start = ""
          end = ""
          dataSource = []
          count = ""
          $("#startIpt").val("")
          $("#endIpt").val("")

          $("#resultView").hide()
          $("#count").html("0")
        })
      }

      eventTarget.on("end", (event) => {
        count = event.count
        $("#count").html(count)
      })

      eventTarget.on("analyse", (event) => {
        $("#resultView").show()
        dataSource.push({
          key: event.i,
          index: event.i + 1,
          name: event.name,
          allDistance: event.distance,
          allDuration: event.time,
          graphic: event.id
        })

        $table.bootstrapTable("load", dataSource)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { useState, useEffect, useRef } from "react"
import { setAutoHeight } from "@mars/utils/mars-util"
import * as mapWork from "./map.js"
import { MarsSelect, MarsInput, MarsFormItem, MarsPannel, MarsButton, MarsTable } from "@mars/components/MarsUI"
import { Space } from "antd"

const columns = [
  {
    title: "序号",
    dataIndex: "index",
    key: "index",
    width: 50
  },
  {
    title: "名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "总距离",
    dataIndex: "length",
    key: "length"
  },
  {
    title: "时间",
    dataIndex: "time",
    key: "time"
  }
]

let tableData = []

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

function UIComponent() {
  const [startNumber, setStartValue] = useState("")
  const [countNumber, setEndtValue] = useState(0)
  const [seltValue, setselctValue] = useState("1") // 出行方式
  const [dataSource, stateDataSource] = useState([]) // 表格数据

  useEffect(() => {
    mapWork.eventTarget.on("end", (event: any) => {
      setEndtValue(event.count)
    })
    mapWork.eventTarget.on("analyse", (event: any) => {
      tableData.push({
        key: event.i,
        index: event.i + 1,
        name: event.name,
        length: event.distance,
        time: event.time,
        graphic: event.id
      })
      stateDataSource(tableData)
    })
  }, [])

  // 自适应高度
  const tableScrollHeight = useRef(0)
  setAutoHeight((height) => {
    tableScrollHeight.current = height
  }, 350)

  return (
    <MarsPannel visible={true} right="10" width={"295px"} top="10">
      <MarsFormItem label="方式">
        <MarsSelect
          defaultValue={seltValue}
          options={selectWayOptions}
          onChange={(data) => {
            if (startNumber && countNumber !== 0) {
              tableData = []
              stateDataSource([])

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
              const startPoint: string = await mapWork.startPoint()
              setStartValue(startPoint)
            }}
          >
            选点
          </MarsButton>
        </Space>
      </MarsFormItem>
      <MarsFormItem label="终点">
        <Space>
          <span>
            共<span style={{ color: "red" }}>{countNumber}</span>条POI点
          </span>
          <MarsButton onClick={() => mapWork.endPoint()}>查询</MarsButton>
        </Space>
      </MarsFormItem>
      <div className="f-tac">
        <Space>
          <MarsButton
            onClick={() => {
              tableData = []
              stateDataSource([])

              mapWork.btnAnalyse(seltValue, countNumber)
            }}
          >
            开始分析
          </MarsButton>
          <MarsButton
            onClick={() => {
              mapWork.removeAll()

              tableData = []
              stateDataSource([])

              setStartValue("")
              setEndtValue(0)
            }}
          >
            清除
          </MarsButton>
        </Space>
      </div>

      <div style={{ display: dataSource.length ? "block" : "none" }}>
        <MarsTable
          columns={columns}
          dataSource={dataSource}
          {...{ scroll: { y: tableScrollHeight.current }, pagination: false, bordered: true, size: "small" }}
          onRow={(record) => {
            return {
              onClick: () => {
                mapWork.centerAtRoute(record.graphic)
              } // 点击行
            }
          }}
        />
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <a-form>
      <a-form-item label="方式">
        <mars-select class="selectWidth" v-model:value="selectWay" :options="selectWayOptions" @change="onHiddenRoam"> </mars-select>
      </a-form-item>

      <a-form-item label="起点">
        <a-space>
          <mars-input class="inputWidth" v-model:value="strat" disabled></mars-input>
          <mars-button @click="startPoint">选点</mars-button>
        </a-space>
      </a-form-item>
      <a-form-item label="终点">
        <a-space>
          <p class="inputWidth">
            共<span style="color: red">{{ count }}</span
            >条POI点
          </p>
          <mars-button @click="endPoint">查询</mars-button>
        </a-space>
      </a-form-item>

      <div class="f-tac">
        <a-space>
          <mars-button @click="btnAnalyse">开始分析</mars-button>
          <mars-button @click="removeAll">清除</mars-button>
        </a-space>
      </div>

      <div v-show="dataSource.length > 0">
        <mars-table
          :pagination="false"
          :dataSource="dataSource"
          :columns="columns"
          :custom-row="customRow"
          size="small"
          bordered
          :scroll="{ y: 300 }"
        ></mars-table>
      </div>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

interface DataItem {
  key: number
  index: number
  name: string
  length: number
  time: string
  graphic: any
}

const strat = ref("")
const count = ref(0)
const selectWay = ref("1")

// 表格数据
const dataSource = ref<any[]>([])
const columns = [
  {
    title: "序号",
    dataIndex: "index",
    key: "index",
    width: 50
  },
  {
    title: "名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "总距离",
    dataIndex: "length",
    key: "length"
  },
  {
    title: "时间",
    dataIndex: "time",
    key: "time"
  }
]

const customRow = (record: DataItem) => {
  return {
    onClick: () => {
      mapWork.centerAtRoute(record.graphic)
    }
  }
}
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

// 起点
const startPoint = async () => {
  const stratPoint: any = await mapWork.startPoint()
  strat.value = stratPoint
}

// 终点POI
const endPoint = () => {
  mapWork.endPoint()
}

mapWork.eventTarget.on("end", (event: any) => {
  count.value = event.count
})

const onHiddenRoam = (data) => {
  if (strat.value && count.value !== 0) {
    btnAnalyse()
  }
}
// 开始分析
const btnAnalyse = () => {
  dataSource.value = []
  mapWork.btnAnalyse(selectWay.value, count.value)
}

mapWork.eventTarget.on("analyse", (event: any) => {
  dataSource.value.push({
    key: event.i,
    index: event.i + 1,
    name: event.name,
    length: event.distance,
    time: event.time,
    graphic: event.id
  })
})

// 清除数据
const removeAll = () => {
  mapWork.removeAll()
  dataSource.value = []
  strat.value = ""
  count.value = 0
}
</script>
<style scoped lang="less">
.selectWidth {
  width: 210px;
}
.inputWidth {
  width: 150px;
}
</style>

```

