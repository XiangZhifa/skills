# Route 实时轨迹路线

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/route`  
> **缩略图**: `graphic-custom-route.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4591 |
| `index.tsx` | 2362 |
| `index.vue` | 2238 |
| `map.js` | 7093 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.773622, lng: 117.077444, alt: 5441, heading: 359, pitch: -57 }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true // 是否显示时间线控件
  }
}

export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 演示数据的时间
  map.clock.currentTime = Cesium.JulianDate.fromDate(new Date("2020-11-25 10:10:00"))

  // 加载车辆
  mars3d.Util.fetchJson({
    url: "//data.mars3d.cn/file/apidemo/car-list.json"
  })
    .then(function (res) {
      const tableData = res.data
      eventTarget.fire("carList", { tableData })
      showCarList(tableData)
    })
    .catch(function () {
      globalMsg("查询信息失败")
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

const colors = [
  "rgb(40, 40, 255)",
  "rgb(0, 88, 176)",
  "rgb(0, 128, 255)",
  "rgb(0, 217, 0)",
  "rgb(0, 151, 0)",
  "rgb(255, 199, 83)",
  "rgb(255, 144, 30)",
  "rgb(202, 101, 0)",
  "rgb(255, 0, 0)"
]

function showCarList(arr) {
  console.log("加载" + arr.length + "条")

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  // 鼠标移入提示信息
  graphicLayer.bindTooltip(function (event) {
    const attr = event.graphic?.attr
    if (!attr) {
      return
    }
    return `车辆编号：${attr.id}<br />车牌号码：${attr.name}`
  })

  // 单击地图空白处
  map.on(mars3d.EventType.clickMap, function (event) {
    if (lastClickCar) {
      lastClickCar.circle.show = false
      lastClickCar = null
    }
  })

  // 绑定点击事件
  graphicLayer.on(mars3d.EventType.click, (event, position) => {
    const car = event.graphic
    console.log("单击了车辆", car)

    if (lastClickCar) {
      if (lastClickCar === car) {
        return
      } // 重复单击，跳出
      lastClickCar.circle.show = false
      lastClickCar = null
    }

    car.circle.show = true
    lastClickCar = car

    // 视角定位下
    // car.flyToPoint({ radius: 1000 })
  })

  let lastClickCar

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]
    item.show = true
    let modelParam
    switch (item.type) {
      case 1:
        modelParam = {
          scale: 2,
          url: "//data.mars3d.cn/gltf/mars/car/tufangche.glb"
        }
        break
      case 2:
        modelParam = {
          scale: 1,
          url: "//data.mars3d.cn/gltf/mars/car/wajueji.glb"
        }
        break
      default:
    }

    const car = new mars3d.graphic.Route({
      id: item.id,
      name: item.name,
      model: {
        ...modelParam,
        clampToGround: true
      },
      circle: {
        radius: 50,
        materialType: mars3d.MaterialType.CircleWave,
        materialOptions: {
          color: "#ffff00",
          opacity: 0.3,
          speed: 10,
          count: 3,
          gradient: 0.1
        },
        clampToGround: true,
        show: false
      },
      polyline: {
        color: colors[i],
        width: 2,
        clampToGround: true,
        maxDistance: 500
      },
      attr: item
    })
    graphicLayer.addGraphic(car)
  }

  // 定时获取卡车和铲车的列表数据
  createPath()
}

// 取轨迹数据的时间间隔（单位：秒）
const timeStep = 10
let lastTime

// 首次获取并创建轨迹
function createPath() {
  // 取数据的时间范围，结束时间
  const date = Cesium.JulianDate.toDate(map.clock.currentTime)
  const endTime = mars3d.Util.formatDate(date, "yyyy-MM-dd HH:mm:ss")

  // 修改当前时间回退一分钟，因为数据永远是当前时间之前的。
  date.setSeconds(date.getSeconds() - 60)
  map.clock.currentTime = window.Cesium.JulianDate.fromDate(date)

  // 取数据的时间范围，开始时间
  date.setMinutes(date.getMinutes() - 10) // 初次取一定时间内的数据
  const beginTime = mars3d.Util.formatDate(date, "yyyy-MM-dd HH:mm:ss")

  // 记录最后一次读取数据的时间
  lastTime = endTime

  // 取数据
  getPathList(beginTime, endTime)

  // 定时更新
  setInterval(() => {
    updatePath()
  }, timeStep * 1000)
}

// 后续更新轨迹
function updatePath() {
  const beginTime = lastTime

  const date = new Date(beginTime)
  date.setSeconds(date.getSeconds() + timeStep)
  const endTime = mars3d.Util.formatDate(date, "yyyy-MM-dd HH:mm:ss")

  lastTime = endTime

  // 取数据
  getPathList(beginTime, endTime)
}

// 读取车辆gps坐标路径的接口
function getPathList(beginTime, endTime) {
  mars3d.Util.fetchJson({
    url: "//data.mars3d.cn/file/apidemo/car-path.json"
  })
    .then((res) => {
      const listALL = res.data || []
      // 因为读取静态json，为了演示动态，筛选数据内符合时间范围内的数据。
      // 真实接口中可以注释下面代码。
      const d_beginTime = new Date(beginTime)
      const d_endTime = new Date(endTime)
      const list = listALL.filter((item) => {
        const thistime = new Date(item.time)
        return thistime >= d_beginTime && thistime <= d_endTime
      })

      const path = `${endTime} 获取到 ${list.length} 条GPS坐标记录`

      eventTarget.fire("showPath", { path })

      // 循环车辆
      graphicLayer.eachGraphic((car) => {
        // 取出对应车辆的轨迹列表
        const path = list.filter((item) => {
          return item.id === car.id
        })

        path.forEach((item) => {
          const point = new mars3d.LngLatPoint(item.lon, item.lat, 0)
          car.addDynamicPosition(point, item.time)
        })
      })
    })
    .catch(() => {
      globalMsg("实时查询车辆路径信息失败，请稍候再试")
    })
}

export function onSelect(id, selected) {
  const car = graphicLayer.getGraphicById(id)
  if (!car) {
    return
  }
  if (selected) {
    car.show = true
    car.flyToPoint({ radius: 900 })
  } else {
    car.show = false
  }
}

export function onChange(data) {
  data.forEach((item) => {
    const car = graphicLayer.getGraphicById(item)
    if (car) {
      car.flyToPoint({ radius: 900 })
    }
  })
}

// 点击行
export function flyToModel(id) {
  const car = graphicLayer.getGraphicById(id)
  if (car) {
    car.flyToPoint({ radius: 900 })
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
    <title>实时动态轨迹路线 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-table,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .fixed-table-container tbody .selected td {
        background-color: #3f4854a9;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div id="logView" class="infoview infoview-left"></div>

    <!-- 车辆列表 -->
    <div class="infoview">
      <table id="tableCar"></table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      function addLog(log) {
        let logView = $("#logView")
        let oldhtml = logView.html()

        if (oldhtml.length < 500) {
          logView.html(oldhtml + log + "<br />")
        } else {
          logView.html(log + "<br />")
        }
      }

      function tabInit(data) {
        $("#tableCar").bootstrapTable({
          data: data,
          pagination: false,
          singleSelect: false,
          checkboxHeader: false,
          columns: [
            {
              title: "是否显示",
              field: "show",
              align: "center",
              checkbox: true,
              width: 50,
              formatter: function (value, row, index) {
                return {
                  checked: true
                }
              }
            },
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
              title: "车牌号"
            },
            {
              field: "type",
              title: "类型",
              formatter: function (value, row, index) {
                if (value == 1) {
                  return "土方车"
                } else if (value == 2) {
                  return "挖掘机"
                }
                return ""
              }
            }
          ],
          //定位车辆区域
          onClickRow: function (row) {
            flyToModel(row.id)
          },
          //勾选显示车辆
          onCheck: function (row) {
            onSelect(row.id, true)
          },
          //取消勾选显示车辆
          onUncheck: function (row) {
            onSelect(row.id, false)
          }
        })
      }

      eventTarget.on("carList", function (event) {
        tabInit(event.tableData)
      })

      eventTarget.on("showPath", function (event) {
        addLog(event.path)
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsTable } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useMemo, useState } from "react"

const columns = [
  {
    title: "序号",
    dataIndex: "num",
    key: "num"
  },
  {
    title: "车牌号",
    dataIndex: "carNumber",
    key: "carNumber"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type"
  }
]
const resultData = []
const selectKeys = []
const msg = []
function UIComponent() {
  const [carList, setCarList] = useState([]) // 表格数据
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项

  const [path, setPath] = useState([])

  useMemo(() => {
    mapWork.eventTarget.on("carList", function (event: any) {
      event.tableData.forEach((item: any, index: number) => {
        resultData.push({
          key: item.id,
          num: index + 1,
          carNumber: item.name,
          type: item.type === "1" ? "土方车" : "挖掘机"
        })
        selectKeys.push(item.id)
      })
      setCarList(resultData)
      setSelectRow(selectKeys)
    })

    mapWork.eventTarget.on("showPath", function (event: any) {
      msg.push(event.path)
      setPath([...msg])
    })
  }, [])

  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
    },
    onSelect: (record: any, selected: boolean) => {
      // 对车子进行的操作
      mapWork.onSelect(record, selected)
    }
  }

  return (
    <>
      <MarsPannel visible={true} width={360} right={10} top={10}>
        <MarsTable
          columns={columns}
          onRow={(recode: any) => {
            return {
              onClick: () => {
                mapWork.flyToModel(recode.key)
              }
            }
          }}
          dataSource={carList}
          rowSelection={rowSelection}
          pagination={false}
          bordered
        ></MarsTable>
      </MarsPannel>
      <MarsPannel visible={true} width={360} right={10} top={310}>
        {path.map((item, index) => {
          return <p key={index}>{item}</p>
        })}
      </MarsPannel>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="300">
    <mars-table :pagination="false" :customRow="rowClick" :columns="columns" :dataSource="dataSource" :row-selection="rowSelection" />
  </mars-dialog>
  <mars-dialog customClass="message-list" :visible="true" right="10" top="310" width="300">
    <div v-for="(msgList, index) in msg" :key="index">
      <p>{{ msgList }}</p>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { ref } from "vue"
import * as mapWork from "./map.js"

interface DataItem {
  key: string | number
  num: number
  carNumber: number
  type: string
}

const dataSource = ref<DataItem[]>([])
// 默认的选项
const rowKeys = ref<string[]>([]) // Check here to configure the default column

const msg = ref<string[]>([])

const arr: DataItem[] = []
const arrKey: string[] = []

mapWork.eventTarget.on("carList", function (event: any) {
  event.tableData.forEach((item: any, index: number) => {
    arr.push({
      key: item.id,
      num: index + 1,
      carNumber: item.name,
      type: item.type === 1 ? "土方车" : "挖掘机"
    })
    arrKey.push(item.id)
  })
  dataSource.value = arr
  rowKeys.value = arrKey
})

mapWork.eventTarget.on("showPath", function (event: any) {
  msg.value.push(event.path)
})

const columns: any[] = [
  {
    title: "序号",
    dataIndex: "num",
    key: "num"
  },
  {
    title: "车牌号",
    dataIndex: "carNumber",
    key: "carNumber"
  },
  {
    title: "类型",
    dataIndex: "type",
    key: "type"
  }
]

const rowSelection = ref({
  hideSelectAll: true,
  hideDefaultSelections: true,
  selectedRowKeys: rowKeys,
  onChange: (selectedRowKeys: string[]) => {
    // 使得点击之后选项改变
    rowKeys.value = selectedRowKeys
  },
  onSelect: (record: DataItem, selected: boolean) => {
    // 对车子进行的操作
    mapWork.onSelect(record.key, selected)
  }
})

// 点击行事件
const rowClick = (recode: any) => {
  return {
    onClick: () => {
      mapWork.flyToModel(recode.key)
    }
  }
}
</script>

<style lang="less">
.message-list {
  max-height: 300px;
  overflow: auto;
}
</style>

```

