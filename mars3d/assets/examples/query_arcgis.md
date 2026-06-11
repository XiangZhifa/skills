# ArcGIS Server矢量服务查询

> **分类路径**: 矢量图层 > 矢量服务查询  
> **Main 路径**: `query/arcgis`  
> **缩略图**: `query-arcgis.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7116 |
| `index.tsx` | 3855 |
| `index.vue` | 4085 |
| `map.js` | 4901 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let queryMapserver
let geoJsonLayer
let drawGraphic

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.79536, lng: 117.255222, alt: 16294, heading: 358, pitch: -76 }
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

  showGeoJsonLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function query(keyWords) {
  queryMapserver.query({
    column: "项目名称",
    text: keyWords,
    graphic: drawGraphic,
    success: (result) => {
      if (result.count === 0) {
        globalMsg("未查询到相关记录！")
        geoJsonLayer.load({ data: { features: null } })
        return
      }

      eventTarget.fire("result", { result })
      geoJsonLayer.load({ data: result.geojson })
    },
    error: (error, msg) => {
      console.log("服务访问错误", error)
      globalAlert(msg, "服务访问错误")
    }
  })
}

function showGeoJsonLayer() {
  queryMapserver = new mars3d.query.QueryArcServer({
    url: "//server.mars3d.cn/arcgis/rest/services/mars/hfghss/MapServer/2",
    popup: "all",
    pageSize: 6
  })

  // 用于显示查询结果（geojson）的图层
  geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    symbol: {
      styleOptions: {
        image: "img/marker/mark-blue.png",
        scale: 1,
        scaleByDistance: true,
        scaleByDistance_far: 20000,
        scaleByDistance_farValue: 0.5,
        scaleByDistance_near: 1000,
        scaleByDistance_nearValue: 1,
        clampToGround: true,
        highlight: { type: "click", image: "img/marker/mark-red.png" },
        label: {
          text: "{项目名称}",
          font_size: 25,
          color: "#ffffff",
          outline: true,
          outlineColor: "#000000",
          pixelOffsetY: -25,
          scaleByDistance: true,
          scaleByDistance_far: 80000,
          scaleByDistance_farValue: 0.5,
          scaleByDistance_near: 1000,
          scaleByDistance_nearValue: 1,
          distanceDisplayCondition: true,
          distanceDisplayCondition_far: 80000,
          distanceDisplayCondition_near: 0
        }
      }
    },
    popup: "all"
  })
  map.addLayer(geoJsonLayer)

  geoJsonLayer.on(mars3d.EventType.load, function (event) {
    const list = event.list
    eventTarget.fire("beforUI", { list })
  })
}

// 框选查询 矩形
export function drawRectangle() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#00FF00",
      opacity: 0.3,
      outline: true,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic

      console.log("框选矩形：", drawGraphic.toGeoJSON({ outline: true }))
    }
  })
}

// 框选查询   圆
export function drawCircle() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "circle",
    style: {
      color: "#00FF00",
      opacity: 0.3,
      outline: true,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic
      console.log("框选圆：", drawGraphic.toGeoJSON({ outline: true }))
    }
  })
}

// 框选查询   多边行
export function drawPolygon() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#00FF00",
      opacity: 0.3,
      outline: true,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic
      console.log("框选多边行：", drawGraphic.toGeoJSON())
    }
  })
}

export function flyToGraphic(graphic) {
  graphic.openHighlight()
  graphic.flyTo({
    radius: 1000, // 点数据：radius控制视距距离
    scale: 1.5, // 线面数据：scale控制边界的放大比例
    complete: () => {
      graphic.openPopup()
    }
  })
}

export function clearAll() {
  drawGraphic = null
  map.graphicLayer.clear()
  geoJsonLayer.clear()
}

// 首页
export function showFirstPage() {
  queryMapserver.showFirstPage()
}
// 上一页
export function showPretPage() {
  queryMapserver.showPretPage()
}
// 下一页
export function showNextPage() {
  queryMapserver.showNextPage()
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
    <title>ArcGIS Server矢量服务查询 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-table,bootstrap-checkbox,layer,toastr,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .querybar-page {
        margin: 10px 0 0 0;
        font-size: 12px;
      }

      .querybar-ye a {
        text-decoration: none;
        padding: 4px 6px;
        color: #fff;
        border: solid 1px #ccc;
        margin-right: 4px;
      }

      .querybar-ye a:hover {
        color: #fff;
        border-color: #dcdcdc;
      }

      .querybar-fl {
        float: left;
      }

      .querybar-fr {
        float: right;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">名称：</td>
          <td>
            <input id="queryText" type="text" placeholder="请输入查询关键字" value="" class="form-control" />
          </td>
        </tr>
        <tr>
          <td class="nametd">范围：</td>
          <td>
            <input type="button" class="btn btn-primary" value="框选范围" id="drawRectangle" onclick="drawRectangle()" />
            <input type="button" class="btn btn-primary" value="圆形范围" id="drawCircle" onclick="drawCircle()" />
            <input type="button" class="btn btn-primary" value="多边形范围" id="drawPolygon" onclick="drawPolygon()" />
          </td>
        </tr>
        <tr>
          <td class="nametd">范围：</td>
          <td>
            <input type="button" class="btn btn-primary" value="查询" id="query" />
            <input type="button" class="btn btn-primary" value="清除" id="removeAll" />
          </td>
        </tr>
      </table>

      <div id="resultView" style="max-width: 500px; display: none">
        <table id="table" style="table-layout: fixed; word-break: break-all"></table>

        <div class="querybar-page">
          <div class="querybar-fl">找到<strong id="lbl-allCount">0</strong>条结果</div>
          <div class="querybar-ye querybar-fr">
            <span id="lbl-pageIndex">1</span>/<span id="lbl-allPage">1</span>页 <a href="javascript:showFirstPage()">首页</a>
            <a href="javascript:showPretPage()">&lt;</a>
            <a href="javascript:showNextPage()">&gt;</a>
          </div>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let $table

      function initUI(options) {
        $("#removeAll").click(function () {
          clearAll()
          $("#resultView").hide()
        })

        $("#query").click(function () {
          $("#resultView").hide()
          let queryVal = $.trim($("#queryText").val())
          query(queryVal)
        })

        $table = $("#table")
        $table.bootstrapTable({
          singleSelect: true, //单选
          iconsPrefix: "fa",
          pagination: false,
          columns: [
            {
              title: "", //序号
              sortable: false,
              align: "index",
              width: 50,
              formatter: function (value, row, index) {
                return index + 1
              }
            },
            {
              field: "name",
              title: "项目名称",
              sortable: true,
              align: "name",
              width: 100
            },
            {
              field: "type",
              title: "类型",
              sortable: true,
              align: "type",
              width: 100
            },
            {
              field: "address",
              title: "具体位置",
              align: "center",
              sortable: true,
              formatter: function (value, row) {
                if (value) {
                  return value
                } else {
                  return ""
                }
              }
            }
          ],
          onClickRow: function (item, $element, field) {
            let graphic = item.graphic
            if (graphic == null) {
              toastr.warning(item.name + " 无经纬度坐标信息！")
              return
            }
            graphic.openHighlight()

            graphic.flyTo({
              radius: 1000, //点数据：radius控制视距距离
              scale: 1.5, //线面数据：scale控制边界的放大比例
              complete: () => {
                graphic.openPopup()
              }
            })
          }
        })
      }

      eventTarget.on("beforUI", (event) => {
        const dataSource = []
        event.list.forEach((item, index) => {
          dataSource.push({ key: index, name: item["项目名称"], type: item["设施类型"], address: item["具体位置"], graphic: item.graphic })
        })
        $table.bootstrapTable("load", dataSource)
        $("#resultView").show()
      })

      eventTarget.on("result", (e) => {
        $("#lbl-allCount").html(e.result.allCount)
        $("#lbl-allPage").html(e.result.allPage)
        $("#lbl-pageIndex").html(e.result.pageIndex)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsTable, MarsGui, $message, MarsInput } from "@mars/components/MarsUI"
import { useCallback, useMemo, useState } from "react"
import { Space } from "antd"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/MarsUI"
const columns = [
  {
    title: "名称",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type",
    width: 60,
    align: "center"
  },
  {
    title: "地址",
    dataIndex: "address",
    key: "address",
    align: "center",
    ellipsis: true
  }
]

let keyWords: string = ""
let resultData = []

// 查询数据
const query = () => {
  mapWork.query(keyWords)
}

const customRow = (record: any) => {
  return {
    onClick: () => {
      if (record.graphic == null) {
        $message(record.name + " 无经纬度坐标信息！")
        return
      }
      mapWork.flyToGraphic(record.graphic)
    }
  }
}

function UIComponent() {
  const [tableData, setTableData] = useState([])

  // 清除数据
  const removeAll = useCallback(() => {
    resultData = []
    setTableData([])
    mapWork.clearAll()
  }, [])

  const [allLength, setAllLength] = useState(0)
  const [allPage, setAllPage] = useState(0)
  const [nowPage, setNowPage] = useState(0)

  useMemo(() => {
    mapWork.eventTarget.on("beforUI", function (event: any) {
      resultData = []
      setTableData([])
      event.list.forEach((item: any, index: number) => {
        resultData.push({ key: index, name: item["项目名称"], type: item["设施类型"], address: item["具体位置"], graphic: item.graphic })
      })
      setTableData(resultData)
    })

    mapWork.eventTarget.on("result", (e: any) => {
      setAllLength(e.result.allCount)
      setAllPage(e.result.allPage)
      setNowPage(e.result.pageIndex)
    })
  }, [])

  // 关键字查询
  const keyWordsChange = (item) => {
    keyWords = item.target.value
  }

  const options: GuiItem[] = [
    {
      type: "custom",
      label: "范围",
      element: (
        <Space>
          <MarsButton onClick={() => mapWork.drawRectangle()}>框选范围</MarsButton>
          <MarsButton onClick={() => mapWork.drawCircle()}>圆形范围</MarsButton>
          <MarsButton onClick={() => mapWork.drawPolygon()}>多边形范围</MarsButton>
        </Space>
      )
    },
    {
      type: "custom",
      label: "操作",
      element: (
        <Space>
          <MarsButton onClick={query}>查询</MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      )
    }
  ]

  return (
    <MarsPannel visible={true} right={10} top={10} width={380}>
      <div className="f-mb ">
        <Space>
          <span className="mars-pannel-item-label">名称:</span>
          <MarsInput placeholder="请输入关键字查询" onChange={keyWordsChange}></MarsInput>
        </Space>
      </div>

      <MarsGui options={options}></MarsGui>
      {tableData.length > 0 ? (
        <div className="table-view">
          {/* @ts-ignore */}
          <MarsTable pagination={false} dataSource={tableData} columns={columns} bordered onRow={customRow} size="small"></MarsTable>
          <div className="f-pt">
            <Space>
              <span>找到{allLength}条结果</span>第{nowPage}/{allPage}页<MarsButton onClick={() => mapWork.showFirstPage()}>首页</MarsButton>
              <MarsButton onClick={() => mapWork.showPretPage()}>&lt;</MarsButton>
              <MarsButton onClick={() => mapWork.showNextPage()}>&gt;</MarsButton>
            </Space>
          </div>
        </div>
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
  <mars-dialog :visible="true" right="10" top="10" width="360">
    <div class="arcgis-contain">
      <a-form>
        <div class="f-mb">
          <a-space>
            <span>名称</span>
            <mars-input class="inputServe" v-model:value="serverName" placeholder="请输入查询关键字"></mars-input>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <span>范围</span>
            <mars-button @click="drawRectangle"> 框选范围 </mars-button>
            <mars-button @click="drawCircle">圆形范围</mars-button>
            <mars-button @click="drawPolygon">多边形范围</mars-button>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <span>操作</span>
            <mars-button @click="query">查询</mars-button>
            <mars-button @click="removeAll">清除</mars-button>
          </a-space>
        </div>

        <div v-show="show">
          <div class="f-mb">
            <mars-table :pagination="false" :dataSource="dataSource" :columns="columns" :custom-row="customRow" size="small" bordered />
          </div>
          <div class="f-mb querybar-fr">
            <a-space>
              <span>找到{{ allLength }}条结果</span>
              第{{ nowPage }}/{{ allPage }}页
              <mars-button class="button" @click="showFirstPage">首页</mars-button>
              <mars-button class="button" @click="showPretPage">&lt;</mars-button>
              <mars-button class="button" @click="showNextPage">&gt;</mars-button>
            </a-space>
          </div>
        </div>
      </a-form>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref, toRaw, computed } from "vue"
import * as mapWork from "./map.js"
import { $message } from "@mars/components/mars-ui/index"

interface DataItem {
  key: number
  name: string
  age: number
  address: string
  graphic: any
}

const serverName = ref("")
const allLength = ref(0)
const nowPage = ref(0)
const allPage = ref(0)
const show = computed(() => dataSource.value.length > 0)

// 表格数据
const dataSource = ref([])

const columns = ref([
  {
    title: "名称",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type",
    align: "center",
    width: 50
  },
  {
    title: "地址",
    dataIndex: "address",
    key: "address",
    align: "center"
  }
])

mapWork.eventTarget.on("beforUI", function (event: any) {
  dataSource.value = []
  event.list.forEach((item: any, index: number) => {
    dataSource.value.push({ key: index, name: item["项目名称"], type: item["设施类型"], address: item["具体位置"], graphic: item.graphic })
  })
})

mapWork.eventTarget.on("result", (e: any) => {
  allLength.value = e.result.allCount
  allPage.value = e.result.allPage
  nowPage.value = e.result.pageIndex
})

const customRow = (record: DataItem) => {
  return {
    onClick: () => {
      if (record.graphic == null) {
        $message(record.name + " 无经纬度坐标信息！")
        return
      }
      mapWork.flyToGraphic(toRaw(record.graphic))
    }
  }
}

// 绘制范围
const drawRectangle = () => {
  mapWork.drawRectangle()
}

const drawCircle = () => {
  mapWork.drawCircle()
}

const drawPolygon = () => {
  mapWork.drawPolygon()
}

// 查询数据
const query = () => {
  mapWork.query(toRaw(serverName.value))
}

// 清除数据
const removeAll = () => {
  dataSource.value = []
  mapWork.clearAll()
}

// 操作查询的数据
const showFirstPage = () => {
  mapWork.showFirstPage()
}

const showPretPage = () => {
  mapWork.showPretPage()
}

const showNextPage = () => {
  mapWork.showNextPage()
}
</script>
<style scoped lang="less">
.inputServe {
  width: 250px;
}
.querybar-fr {
  position: relative;
  bottom: 3px;
  right: -6px;
}
.arcgis-contain {
  width: 322px;
}
</style>

```

