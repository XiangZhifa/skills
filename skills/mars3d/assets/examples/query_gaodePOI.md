# 高德POI点查询

> **分类路径**: 矢量图层 > 矢量服务查询  
> **Main 路径**: `query/gaodePOI`  
> **缩略图**: `query-gaodePOI.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.css` | 45 |
| `index.html` | 8756 |
| `index.tsx` | 4537 |
| `index.vue` | 4335 |
| `map.js` | 6765 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

let poiLayer
let queryGaodePOI
let drawGraphic // 限定区域
let resultList = [] // 查询结果
let lastQueryOptions // 上一次请求参数，用于 下一页使用
let graphic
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
    const address = String(item.address).trim()
    if (address) {
      inHtml += "<div><label>地址</label>" + address + "</div>"
    }
    inHtml += "</div>"
    return inHtml
  })

  queryGaodePOI = new mars3d.query.GaodePOI()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

/**
 * 查询
 *
 * @export
 * @param {string} radioFanwei 范围选择
 * @param {string} cityShi 城市
 * @param {string} text 关键字
 * @returns {void}
 */
export function query(radioFanwei, cityShi, text) {
  resultList = []
  switch (radioFanwei) {
    case "2": {
      // 当前视角范围
      const extent = map.getExtent()
      loadData(
        {
          page: 0,
          polygon: [
            [extent.xmin, extent.ymin],
            [extent.xmax, extent.ymax]
          ],
          limit: true
        },
        text
      )
      break
    }
    case "3": // 按范围
      if (!drawGraphic) {
        globalMsg("请绘制限定范围！")
        return
      }
      loadData(
        {
          page: 0,
          graphic: drawGraphic,
          limit: true
        },
        text
      )
      break
    default: {
      const dmmc = cityShi
      loadData(
        {
          page: 0,
          city: dmmc,
          citylimit: true
        },
        text
      )
      break
    }
  }
}

function loadData(queryOptions, text) {
  if (!text) {
    globalMsg("请输入 名称 关键字筛选数据！")
    return
  }
  showLoading()

  lastQueryOptions = {
    ...queryOptions,
    count: 25, // count 每页数量
    text: text,
    success: function (res) {
      const data = res.list
      if (data.length <= 1) {
        globalMsg("未搜索到相关数据！")
      }
      resultList = resultList.concat(data)
      addDemoGraphics(data)

      eventTarget.fire("tableData", { data }) // 抛出数据给组件

      hideLoading()
    },
    error: function (msg) {
      globalAlert(msg).hideLoading()
    }
  }
  queryGaodePOI.query(lastQueryOptions)
}

export function clearAll(noClearDraw) {
  lastQueryOptions = null
  resultList = []
  poiLayer.clear()

  if (!noClearDraw) {
    drawGraphic = null
    map.graphicLayer.clear()
  }
}

function addDemoGraphics(arr) {
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]

    graphic = new mars3d.graphic.BillboardEntity({
      position: Cesium.Cartesian3.fromDegrees(item.lng, item.lat),
      style: {
        image: "img/marker/mark-blue.png",
        scale: 1,
        scaleByDistance: true,
        scaleByDistance_far: 20000,
        scaleByDistance_farValue: 0.5,
        scaleByDistance_near: 1000,
        scaleByDistance_nearValue: 1,
        clampToGround: true, // 贴地
        highlight: { type: "click", image: "img/marker/mark-red.png" },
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

    item.graphic = graphic
  }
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

      console.log("矩形：", drawGraphic.toGeoJSON({ outline: true }))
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
      console.log("圆：", drawGraphic.toGeoJSON({ outline: true }))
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
      console.log("多边行：", drawGraphic.toGeoJSON())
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
    <title>高德POI点查询 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-table,bootstrap-checkbox,layer,toastr,haoutil,mars3d"
    ></script>

    <link rel="stylesheet" href="/lib/city-picker/city-picker.css" />
    <script src="/lib/city-picker/city-picker.data.js"></script>
    <script src="/lib/city-picker/city-picker.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .city-picker-span {
        display: block;
        margin: 0 auto;
      }

      .form-control {
        max-width: 80%;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        <div>
          <span>范围：</span>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="queryContent1" name="queryContent" value="1" checked />
            <label for="queryContent1">指定城市</label>
          </div>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="queryContent2" name="queryContent" value="2" />
            <label for="queryContent2">当前视域附近</label>
          </div>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="queryContent3" name="queryContent" value="3" />
            <label for="queryContent3">指定范围</label>
          </div>
        </div>
        <div style="position: relative; margin-top: 10px" class="queryByCity">
          <input id="txtCity" readonly type="text" placeholder="请选择城市" style="width: 100%" />
        </div>
        <div class="queryByDraw" style="display: none; margin-top: 10px; text-align: center">
          <input type="button" class="btn btn-primary" value="框选范围" id="drawRectangle" />
          <input type="button" class="btn btn-primary" value="圆形范围" id="drawCircle" />
          <input type="button" class="btn btn-primary" value="多边形范围" id="drawPolygon" />
        </div>
        <div style="margin-top: 10px">
          <span>关键字：</span><input id="queryText" type="text" placeholder="查询名称或地址" value="" class="form-control" />
        </div>
      </div>

      <div style="margin-top: 10px; margin-bottom: 10px; text-align: center">
        <input type="button" class="btn btn-primary" value="查询" id="query" />
        <input type="button" class="btn btn-primary" value="清除" id="removeAll" />
      </div>

      <div id="resultView" style="max-width: 500px; display: none">
        <table id="table"></table>

        <div>
          <!-- <input type="button" class="btn btn-primary" value="加载更多" id="loadMore" /> -->
          <div style="float: right">
            大约&nbsp;&nbsp;<span style="color: red" id="allcount">0</span>&nbsp;&nbsp;条数据， 已加载&nbsp;&nbsp;<span style="color: red" id="count"
              >0</span
            >&nbsp;&nbsp;条数据，
          </div>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let $table
      let bootstrapList = [] //查询结果
      let lastQueryOptions
      //上一次请求参数，用于 下一页使用

      function initUI(options) {
        bindViewEvent([])
      }

      function bindViewEvent(data) {
        $("#txtCity").citypicker({
          simple: true,
          level: "city",
          province: "安徽省",
          city: "合肥市"
          //district: '蜀山区',
        })

        $("#table").bootstrapTable("destroy")
        $table = $("#table")
        $table.bootstrapTable({
          height: 300,
          singleSelect: true, //单选
          pagination: false,
          iconsPrefix: "fa",
          columns: [
            {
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
              title: "企业名称"
            },
            {
              field: "address",
              title: "地址"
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
              radius: 2000, //点数据：radius控制视距距离
              scale: 1.5, //线面数据：scale控制边界的放大比例
              complete: () => {
                graphic.openPopup()
              }
            })
          }
        })

        let selectType
        $('input:radio[name="queryContent"]').change(function () {
          selectType = $(this).val()

          switch (selectType) {
            default:
              //按城市
              $(".queryByCity").show()
              $(".queryByDraw").hide()
              break
            case "2": //当前视角范围
              $(".queryByCity").hide()
              $(".queryByDraw").hide()
              break
            case "3": //按范围
              $(".queryByCity").hide()
              $(".queryByDraw").show()
              break
          }
        })

        $("#query").click(function () {
          $("#tab_check").show()
          let serverName = $.trim($("#queryText").val())
          let cityShi = $("#txtCity").data("citypicker").getName()
          query(selectType, cityShi, serverName)
        })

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

        $("#removeAll").click(function () {
          clear()
        })

        //加载更多- 下一页
        $("#loadMore").click(function () {
          lastQueryOptions.page++
          let serverName = $.trim($("#queryText").val())
          loadData(lastQueryOptions, serverName)
        })
      }

      function clear(noClearDraw) {
        clearAll(true)

        bootstrapList = []
        $table.bootstrapTable("load", bootstrapList)

        $("#resultView").hide()
        $("#loadMore").hide()
      }

      eventTarget.on("tableData", (e) => {
        $("#resultView").show()
        $table.bootstrapTable("load", e.data)

        $("#count").html(e.data.length)
        $("#allcount").html(e.data.length)
        console.log(e.data)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsInput, MarsPannel, MarsRadio, MarsRadioGroup, MarsTable, $message } from "@mars/components/MarsUI"
import { Space, Cascader } from "antd"
import { useMemo, useState, useEffect, useCallback } from "react"
import axios from "axios"
import * as mapWork from "./map.js"
import "./index.css"

const columns = [
  {
    title: "序号",
    dataIndex: "key",
    key: "key"
  },
  {
    title: "名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type"
  },
  {
    title: "地址",
    dataIndex: "address",
    key: "address"
  }
]

let resultData = []
let keyWords: string // 关键词

const onChangeKeyWords = (e: any) => {
  keyWords = e.target.value
}

// 点击行触发
const customRow = (record: any) => {
  return {
    onClick: () => {
      if (record.graphic == null) {
        $message(record.name + " 无经纬度坐标信息！")
      }
      mapWork.flyToGraphic(record.graphic)
    }
  }
}

function UIComponent() {
  const [rangeVal, setRange] = useState("1")

  const [city, setCity] = useState([])
  const [citySheng, setCitySheng] = useState("安徽省")
  const [cityShi, setCityShi] = useState("合肥市")
  const [tableData, setTableData] = useState([])

  // 获取数据
  useEffect(() => {
    axios.get(`//data.mars3d.cn/file/geojson/areas/config.json`).then((result) => {
      setCity(result.data)
    })
  }, [])

  useMemo(() => {
    mapWork.eventTarget.on("tableData", (e: any) => {
      resultData = []
      e.data.forEach((item: any, index: number) => {
        resultData.push({ key: index, name: item.name, type: item.type, address: item.address, graphic: item.graphic })
      })
      setTableData(resultData)
    })
  }, [])

  // 范围选择
  const selectRange = useCallback((val: any) => {
    removeAll()
    setRange(val.target.value)
  }, [])

  // 地区选择
  const selectCity = useCallback((value: string, selectedOptions: any) => {
    setCitySheng(selectedOptions[0].label)
    setCityShi(selectedOptions[1].label)
  }, [])

  // 查询数据
  const query = useCallback(() => {
    mapWork.clearAll(true)
    mapWork.query(rangeVal, cityShi, keyWords)
  }, [rangeVal, cityShi])

  // 清除数据
  const removeAll = useCallback(() => {
    resultData = []
    setTableData([])
    mapWork.clearAll()
  }, [])

  return (
    <MarsPannel visible={true} right={10} top={10} width={360}>
      <div className="f-mb">
        <Space>
          <span>范围:</span>
          <MarsRadioGroup onChange={selectRange} value={rangeVal}>
            <MarsRadio value="1">指定城市</MarsRadio>
            <MarsRadio value="2">当前视域</MarsRadio>
            <MarsRadio value="3">指定范围</MarsRadio>
          </MarsRadioGroup>
        </Space>
      </div>

      {rangeVal === "1" ? (
        <div className="f-mb">
          <Space>
            <span>城市:</span>
            {/* @ts-ignore */}
            <Cascader bordered={false} options={city} onChange={selectCity}>
              {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
              <a href="#">
                {citySheng}/{cityShi}
              </a>
            </Cascader>
          </Space>
        </div>
      ) : (
        ""
      )}

      <div className="f-mb">
        <Space>
          <span>关键词:</span>
          <MarsInput placeholder="查询名称和地址" onChange={onChangeKeyWords}></MarsInput>
        </Space>
      </div>

      {rangeVal === "3" ? (
        <div className="f-mb">
          <Space>
            <span>框选:</span>
            <MarsButton onClick={() => mapWork.drawRectangle()}>框选范围</MarsButton>
            <MarsButton onClick={() => mapWork.drawCircle()}>圆形范围</MarsButton>
            <MarsButton onClick={() => mapWork.drawPolygon()}>多边形范围</MarsButton>
          </Space>
        </div>
      ) : (
        ""
      )}

      <div className="f-mb f-tac">
        <Space>
          <MarsButton onClick={query}>查询</MarsButton>
          <MarsButton onClick={removeAll}>清除</MarsButton>
        </Space>
      </div>

      {tableData.length > 0 ? (
        <MarsTable columns={columns} size="small" dataSource={tableData} bordered scroll={{ y: 400 }} onRow={customRow}></MarsTable>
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
  <mars-dialog :visible="true" right="10" top="10" width="400">
    <a-form>
      <a-form-item label="范围">
        <a-radio-group v-model:value="radioFanwei">
          <a-radio value="1">指定城市</a-radio>
          <a-radio value="2">当前视域</a-radio>
          <a-radio value="3">指定范围</a-radio>
        </a-radio-group>
      </a-form-item>

      <a-form-item label="城市" v-show="radioFanwei === '1'">
        <a-cascader v-model:value="value" :options="options" dropdownClassName="mars-select-dropdown" @change="onChange">
          <a href="#">{{ citySheng }} / {{ cityShi }}</a>
        </a-cascader>
      </a-form-item>

      <a-form-item label="关键字">
        <mars-input v-model:value="serverName" placeholder="查询名称和地址"></mars-input>
      </a-form-item>

      <a-form-item label="框选" v-show="radioFanwei === '3'">
        <a-space>
          <mars-button @click="drawRectangle">框选范围</mars-button>
          <mars-button @click="drawCircle">圆形范围</mars-button>
          <mars-button @click="drawPolygon">多边形范围</mars-button>
        </a-space>
      </a-form-item>

      <a-form-item class="f-tac">
        <a-space>
          <mars-button @click="query">查询</mars-button>
          <mars-button @click="removeAll">清除</mars-button>
        </a-space>
      </a-form-item>

      <div v-show="tableShow">
        <a-form-item>
          <mars-table
            :pagination="true"
            :dataSource="dataSource"
            :columns="columns"
            :custom-row="customRow"
            size="small"
            bordered
            :scroll="{ y: 400 }"
          />
        </a-form-item>
      </div>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { computed, onBeforeMount, ref, toRaw } from "vue"
import axios from "axios"
import * as mapWork from "./map.js"
import { $message } from "@mars/components/mars-ui/index"

interface DataItem {
  key: number
  name: string
  graphic: any
}

const radioFanwei = ref("1")
const serverName = ref("")
const citySheng = ref("安徽省")
const cityShi = ref("合肥市")
const tableShow = computed(() => dataSource.value.length > 0)

const columns = ref([
  {
    title: "序号",
    dataIndex: "key",
    key: "key",
    width: 50
  },
  {
    title: "名称",
    dataIndex: "name",
    key: "name"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type"
  },
  {
    title: "地址",
    dataIndex: "address",
    key: "address"
  }
])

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
  mapWork.clearAll(true)
  mapWork.query(radioFanwei.value, cityShi.value, serverName.value)
}

// 城市的数据
interface Option {
  value: string
  label: string
  children?: Option[]
}

const value = ref<string[]>([])
const options = ref<Option[]>([])

// 读取JSON数据
function fetchAttrJson() {
  return axios.get(`//data.mars3d.cn/file/geojson/areas/config.json`)
}

onBeforeMount(async () => {
  const { data }: any = await fetchAttrJson()
  options.value = data
})

// 改变选择的城市
const onChange = (_value: string, selectedOptions: Option[]) => {
  citySheng.value = selectedOptions[0].label
  cityShi.value = selectedOptions[1].label
}

// 表格数据
const dataSource = ref<any>([])

mapWork.eventTarget.on("tableData", (e: any) => {
  dataSource.value = []

  e.data.forEach((item: any, index: number) => {
    dataSource.value.push({ key: index, name: item.name, type: item.type, address: item.address, graphic: item.graphic })
  })
})

// 清除数据
const removeAll = () => {
  dataSource.value = []
  mapWork.clearAll()
}
</script>
<style scoped lang="less">
.ant-input {
  width: 260px !important;
}
</style>

```

