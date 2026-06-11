# 等高线

> **分类路径**: 三维地形 > 地形相关分析  
> **Main 路径**: `thing/terrain/contourLine`  
> **缩略图**: `thing-terrain-contourLine.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 8156 |
| `index.tsx` | 4605 |
| `index.vue` | 4792 |
| `map.js` | 4655 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let contourLine

export const mapOptions = {
  scene: {
    center: { lat: 30.706401, lng: 116.08272, alt: 26859, heading: 5, pitch: -55 },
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

export const eventTabel = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  addContourLine()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addContourLine() {
  contourLine = new mars3d.thing.ContourLine({
    spacing: 100,
    width: 1.5,
    color: "rgba(255,0,0,0.8)",
    minHeight: -414.0,
    maxHeight: 8777.0,
    shadingAlpha: 0.6, /// 地表渲染的透明度
    colorScheme: {
      // 地表渲染的配色方案
      elevation: {
        step: [0.0, 0.045, 0.1, 0.15, 0.37, 0.54, 1.0],
        color: ["#000000", "#2747E0", "#D33B7D", "#D33038", "#FF9742", "#FF9742", "#ffd700"]
      },
      slope: {
        step: [0.0, 0.29, 0.5, Math.sqrt(2) / 2, 0.87, 0.91, 1.0],
        color: ["#000000", "#2747E0", "#D33B7D", "#D33038", "#FF9742", "#FF9742", "#ffd700"]
      },
      aspect: {
        step: [0.0, 0.2, 0.4, 0.6, 0.8, 0.9, 1.0],
        color: ["#000000", "#2747E0", "#D33B7D", "#D33038", "#FF9742", "#FF9742", "#ffd700"]
      }
    }
  })
  map.addThing(contourLine)

  // 演示的示例区域
  const areaItem = contourLine.addArea([
    [116.003125, 30.948354, 1103.66],
    [116.23964, 30.946376, 563.02],
    [116.223677, 30.802558, 522.04],
    [115.997891, 30.807484, 440.83]
  ])
  addTableItem(areaItem)
}

// 添加矩形
export function btnDrawExtent() {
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
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      const areaItem = contourLine.addArea(positions)
      addTableItem(areaItem)
    }
  })
}

// 添加多边形
export function btnDraw() {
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
      map.graphicLayer.clear()

      console.log("绘制坐标为", JSON.stringify(mars3d.LngLatArray.toArray(positions))) // 方便测试拷贝坐标

      const areaItem = contourLine.addArea(positions)
      addTableItem(areaItem)
    }
  })
}

// 清除
export function clearAll() {
  contourLine.clear()
  table = []
}

// 滑动条控制
export function changeWidth(val) {
  if (val) {
    contourLine.width = val
  }
}

export function changeSpacing(val) {
  if (val) {
    contourLine.spacing = val
  }
}

// 改变颜色
export function changeColor(val) {
  contourLine.color = Cesium.Color.fromCssColorString(val)
}

// 等高线控制
export function showDengGX(val) {
  contourLine.contourShow = val
}

// 状态控制
export function chkClippingPlanes(val) {
  contourLine.showElseArea = val
}

// 阴影控制
export function changeShadingType(val) {
  contourLine.shadingType = val
}

let table = []
// 区域表格添加一行记录
function addTableItem(item) {
  table.push({ key: item.id, name: "区域" + item.id })
  const tableItem = { key: item.id, table: table }
  eventTabel.fire("tableObject", { tableItem })
}
export function changeTable(data) {
  table = data
}

// 表格操作
export function flyToGraphic(item) {
  const graphic = contourLine.getAreaById(item)
  map.flyToPositions(graphic.positions)
}

export function deletedGraphic(item) {
  const graphic = contourLine.getAreaById(item)
  contourLine.removeArea(graphic)
}

export function showHideArea(id, selected) {
  if (selected) {
    contourLine.showArea(id)
  } else {
    contourLine.hideArea(id)
  }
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
    <title>等高线 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .flatTable {
        border: 1px solid rgba(255, 255, 255, 0.5);
      }

      .flatTable tr td,
      th {
        border: 1px solid rgba(255, 255, 255, 0.5);
        text-align: center;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div id="toolbar" class="infoview">
      <table class="mars-table">
        <tr>
          <td>限定区域</td>
          <td colspan="3">
            <input type="button" class="btn btn-primary" value="添加矩形" id="btnDrawExtent" />
            <input type="button" class="btn btn-primary" value="添加多边形" id="btnDraw" />
            <input type="button" class="btn btn-primary" value="清除" id="clearWJ" />
          </td>
        </tr>

        <tr>
          <td>等高线：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkEnabled" class="styled" type="checkbox" checked />
              <label for="chkEnabled"> 显示 </label>
            </div>
          </td>
          <td colspan="2">
            <input type="text" id="txtColor" class="form-control" style="width: 100px" value="#FF0000" />
          </td>
        </tr>
        <tr>
          <td></td>
          <td>间隔</td>
          <td>
            <input id="txtSpacing" style="width: 136px" />
          </td>
          <td>米</td>
        </tr>

        <tr>
          <td></td>
          <td>线宽</td>
          <td>
            <input id="txtWidth" style="width: 125px" />
          </td>
          <td>px</td>
        </tr>

        <tr>
          <td>地表渲染：</td>
          <td colspan="3">
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials1" name="shadingMaterials" value="none" checked />
              <label for="shadingMaterials1">无阴影 </label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials2" name="shadingMaterials" value="elevation" />
              <label for="shadingMaterials2">高程 </label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials3" name="shadingMaterials" value="slope" />
              <label for="shadingMaterials3">坡度 </label>
            </div>
            <div class="radio radio-info radio-inline">
              <input type="radio" id="shadingMaterials4" name="shadingMaterials" value="aspect" />
              <label for="shadingMaterials4">坡向 </label>
            </div>
          </td>
        </tr>

        <tr>
          <td>状态控制</td>
          <td colspan="3">
            <div class="checkbox checkbox-info checkbox-inline">
              <input type="checkbox" id="showElse" value="this" name="jiaodu" checked />
              <label for="showElse">显示其他区域</label>
            </div>
          </td>
        </tr>
      </table>

      <!-- 操作单个记录 -->
      <table class="mars-table flatTable">
        <thead>
          <th>区域</th>
          <th>操作</th>
        </thead>
        <tbody id="tbPoly"></tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        // 添加多边形
        $("#btnDraw").click(function () {
          btnDraw()
        })

        // 添加矩形
        $("#btnDrawExtent").click(function () {
          btnDrawExtent()
        })

        // 清除
        $("#clearWJ").click(function () {
          clearAll()
          $("#showElse").prop("checked", true)

          // 清除表格
          let tbody = document.getElementById("tbPoly")
          tbody.innerHTML = ""
        })

        // 等高线控制
        $("#chkEnabled").change(function () {
          let val = $(this).is(":checked")
          showDengGX(val)
        })

        // 阴影控制
        $("input[type=radio][name=shadingMaterials]").change(function () {
          changeShadingType(this.value)
        })

        // 改变颜色
        $("#txtColor").minicolors({
          position: "bottom left",
          control: "saturation",
          change: function (hex) {
            changeColor(hex)
          }
        })

        // 间隔
        $("#txtSpacing")
          .slider({ min: 10.0, max: 500.0, step: 1.0, value: 100 })
          .on("change", (e) => {
            if (e?.value) {
              changeSpacing(e.value.newValue)
            }
          })

        // 滑动条控制
        $("#txtWidth")
          .slider({ min: 1.0, max: 10.0, step: 0.1, value: 1.5 })
          .on("change", (e) => {
            if (e?.value) {
              changeWidth(e.value.newValue)
            }
          })

        // 状态控制
        $("#showElse").change(function () {
          let val = $(this).is(":checked")
          chkClippingPlanes(val)
        })
      }

      // 区域表格添加一行记录
      function addTableItem(item) {
        // 增加tr和td表格
        let tbody = document.getElementById("tbPoly")
        let tr = document.createElement("tr")
        tr.innerHTML = `
          <tr>
            <td>区域${item.id}</td>
            <td>
              <a class="flyTo" href="javascript:void(0)" title="飞行定位到区域"><i class="fa fa-send-o"></i></a>&nbsp;&nbsp;
              <a class="remove" href="javascript:void(0)" title="删除区域"><i class="fa fa-trash"></i></a>
            </td>
          </tr>`
        tbody.appendChild(tr)

        //绑定单击事件 定位
        tr.querySelector(".flyTo").addEventListener("click", function (e) {
          map.flyToPositions(item.positions)
        })

        // 移动至绘制区域
        tr.querySelector(".remove").addEventListener("click", function (e) {
          contourLine.removeArea(item)
          tbody.removeChild(tr)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsGui, MarsButton, MarsIcon, MarsTable } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useMemo, useState } from "react"
import { nextTick } from "process"

const flyto = (record: any) => {
  mapWork.flyToGraphic(record.key)
}

let seletData = []

function UIComponent() {
  // 清除
  const clearAll = () => {
    mapWork.clearAll()
    setTableData([])
  }

  const options: GuiItem[] = [
    {
      type: "custom",
      label: "限定区域",
      element: (
        <Space>
          <MarsButton onClick={() => mapWork.btnDrawExtent()}>添加矩形</MarsButton>
          <MarsButton onClick={() => mapWork.btnDraw()}>添加多边形</MarsButton>
          <MarsButton onClick={clearAll}>清除</MarsButton>
        </Space>
      )
    },
    {
      type: "switch",
      field: "useBloom",
      label: "等高线",
      value: true,
      change(data) {
        mapWork.showDengGX(data)
      }
    },
    {
      type: "color",
      field: "color",
      label: "颜色",
      value: "#FF0F00",
      change(color) {
        mapWork.changeColor(color)
      }
    },
    {
      type: "slider",
      field: "gapValue",
      label: "间隔(米)",
      step: 1,
      min: 10,
      max: 500,
      value: 80,
      change(data) {
        mapWork.changeSpacing(data)
      }
    },

    {
      type: "slider",
      field: "lineWidth",
      label: "线宽(px)",
      step: 0.1,
      min: 1.0,
      max: 10.0,
      value: 2.3,
      change(data) {
        mapWork.changeWidth(data)
      }
    },
    {
      type: "radio",
      field: "type",
      label: "地表渲染",
      value: "none",
      options: [
        {
          label: "无",
          value: "none"
        },
        {
          label: "高程",
          value: "elevation"
        },
        {
          label: "坡度",
          value: "slope"
        },
        {
          label: "坡向",
          value: "aspect"
        }
      ],
      change(data) {
        mapWork.changeShadingType(data)
      }
    },
    {
      type: "switch",
      field: "control",
      label: "状态控制",
      extra: "显示其它区域",
      extraWidth: 180,
      value: true,
      change(value) {
        mapWork.chkClippingPlanes(value)
      }
    }
  ]

  const columns = [
    {
      title: "开挖区域",
      dataIndex: "name",
      key: "name",
      align: "center"
    },
    {
      title: "操作",
      dataIndex: "caozuo",
      key: "caozuo",
      align: "center",
      width: 100,
      render: (comp: string, record: any) => {
        return (
          <>
            <Space>
              <MarsIcon icon="move-one" color="#f2f2f2" onClick={() => flyto(record)} />
              <MarsIcon icon="delete" color="#f2f2f2" onClick={() => deleted(record)} />
            </Space>
          </>
        )
      }
    }
  ]

  const [tableData, setTableData] = useState([]) // 表格数据
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项

  useMemo(() => {
    mapWork.eventTabel.on("tableObject", function (event: any) {
      setTableData([...event.tableItem.table])
      // const seletData = event.table.map((item: any) => item.key)

      seletData.push(event.tableItem.key)
      console.log(seletData)
      setSelectRow([...seletData])
    })
  }, [])

  // 表格操作
  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
      seletData = selectedRowKeys
    },
    onSelect: (record, selected) => {
      mapWork.showHideArea(record.key, selected)
    }
  }

  // 删除按钮
  const deleted = (record: any) => {
    mapWork.deletedGraphic(record.key)
    const data = tableData.filter((item: any) => item.key !== record.key)
    setTableData(data)
    mapWork.changeTable(data)
  }

  return (
    <MarsPannel visible={true} width={360} right={10} top={10}>
      <MarsGui options={options} formProps={{ labelCol: { span: 5 } }}></MarsGui>
      {/* @ts-ignore */}
      <MarsTable pagination={{ pageSize: 5 }} dataSource={tableData} rowSelection={rowSelection} columns={columns} bordered></MarsTable>
    </MarsPannel>
  )
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="400">
    <a-form-item label="限定区域:" :labelCol="labelCol" :labelAlign="labelAlign">
      <a-space>
        <mars-button @click="btnDrawExtent">添加矩形</mars-button>
        <mars-button @click="btnDraw">添加多边形</mars-button>
        <mars-button @click="clearAll">清除</mars-button>
      </a-space>
    </a-form-item>

    <mars-gui :options="options" ref="marsGuiRef"></mars-gui>

    <div class="f-pt">
      <mars-table :pagination="{ pageSize: 5 }" :row-selection="rowSelection" :dataSource="dataSource" :columns="columns" size="small" bordered>
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'caozuo'">
            <a-space>
              <mars-icon icon="move-one" color="#f2f2f2" class="icon-vertical-a" @click="flyto(record)" />
              <mars-icon icon="delete" color="#f2f2f2" class="icon-vertical-a" @click="deleted(record)" />
            </a-space>
          </template>
          <template v-else>
            {{ record.name }}
          </template>
        </template>
      </mars-table>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"

const marsGuiRef = ref()
const options: GuiItem[] = [
  {
    type: "switch",
    field: "type",
    label: "等高线",
    value: true,
    change(data) {
      mapWork.showDengGX(data)
      marsGuiRef.value.updateField("type", data)
    }
  },
  {
    type: "color",
    field: "colorValue",
    label: "颜色",
    value: "#FF0F00",
    change(data) {
      mapWork.changeColor(data)
    },
    show(data) {
      return data.type !== false
    }
  },
  {
    type: "slider",
    field: "gapValue",
    label: "间隔(米)",
    step: 1.0,
    min: 10.0,
    max: 500.0,
    value: 80,
    change(data) {
      mapWork.changeSpacing(data)
    },
    show(data) {
      return data.type !== false
    }
  },
  {
    type: "slider",
    field: "lineWidth",
    label: "线宽(px)",
    step: 0.1,
    min: 1.0,
    max: 10.0,
    value: 2.3,
    change(data) {
      mapWork.changeWidth(data)
    },
    show(data) {
      return data.type !== false
    }
  },
  {
    type: "radio",
    field: "xrValue",
    label: "地表渲染",
    value: "none",
    data: [
      {
        label: "无",
        value: "none"
      },
      {
        label: "高程",
        value: "elevation"
      },
      {
        label: "坡度",
        value: "slope"
      },
      {
        label: "坡向",
        value: "aspect"
      }
    ],
    change(data) {
      mapWork.changeShadingType(data)
    }
  },
  {
    type: "switch",
    field: "control",
    label: "状态控制",
    value: true,
    change(data) {
      mapWork.chkClippingPlanes(data)
    }
  }
]

interface TableItem {
  key: number
  name: string
}

const labelCol = ref({ span: 5 })
const labelAlign = ref("left")

// 表格数据
const columns = ref([
  {
    title: "开挖区域",
    dataIndex: "name",
    key: "name",
    align: "center"
  },
  {
    title: "操作",
    dataIndex: "caozuo",
    key: "caozuo",
    align: "center",
    width: 100
  }
])
const dataSource = ref([])
const rowKeys = ref<number[]>([])

const rowSelection = ref({
  hideSelectAll: true,
  hideDefaultSelections: true,
  selectedRowKeys: rowKeys,
  onChange: (selectedRowKeys: number[]) => {
    // 使得点击之后选项改变
    rowKeys.value = selectedRowKeys
  },
  onSelect: (record: TableItem, selected: boolean) => {
    mapWork.showHideArea(record.key, selected)
  }
})

mapWork.eventTabel.on("tableObject", function (event: any) {
  dataSource.value = []
  nextTick(() => {
    dataSource.value = event.tableItem.table
    rowKeys.value.push(event.tableItem.key)
  })
})

// 定位和删除
const flyto = (record: any) => {
  mapWork.flyToGraphic(record.key)
}
const deleted = (record: any) => {
  mapWork.deletedGraphic(record.key)
  dataSource.value = dataSource.value.filter((item: any) => item.key !== record.key)

  mapWork.changeTable(dataSource.value)
}

// 添加矩形
const btnDrawExtent = () => {
  mapWork.btnDrawExtent()
}
// 添加多边形
const btnDraw = () => {
  mapWork.btnDraw()
}
// 清除
const clearAll = () => {
  mapWork.clearAll()

  // formState.showElse = true
  // 清除表格
  dataSource.value = []
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 140px;
}
.miFont {
  margin-top: 6px;
  margin-left: -11px;
}
</style>

```

