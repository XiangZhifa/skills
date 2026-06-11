# 瓦片底图的参数调试

> **分类路径**: 瓦片图层 > 图层参数及控制  
> **Main 路径**: `layer-tile/manage/edit`  
> **缩略图**: `layert-manage-edit.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 16481 |
| `index.tsx` | 9209 |
| `index.vue` | 8273 |
| `map.js` | 4858 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tileLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 24.336939, lng: 108.949729, alt: 14990362, heading: 0, pitch: -90 }
  },
  control: {
    // baseLayerPicker: false,
    infoBox: false
  },
  layers: [
    {
      name: "瓦片测试信息",
      type: "tileinfo",
      color: "rgba(255,255,0,0.6)",
      show: true
    }
  ]
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map

  map.basemap = "单张图片 (本地离线)"
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 加载图层
export function createTileLayer(options) {
  const params = {
    type: options.type, // 类型
    url: options.url, // 图层url
    // subdomains: $("#txtSubdomains").val(), // url子域
    layer: options.txtLayer, // 图层名

    crs: options.CRS, // 坐标系信息
    chinaCRS: options.chinaCRS, // 国内坐标系

    minimumLevel: options.minLoadLevel, // 最低层级
    maximumLevel: options.maxLoadLevel, // 最高层级
    minimumTerrainLevel: options.minShowLevel, // 展示影像图层的最小地形细节级别
    maximumTerrainLevel: options.maxShowLevel, // 展示影像图层的最大地形细节级别
    brightness: options.brightness, // 亮度
    opacity: options.opacity // 透明度
  }
  // 新增图层
  if (params.error) {
    globalMsg(params.msg)
    return
  }
  if (params.minimumLevel > params.maximumLevel) {
    return { error: true, msg: "最低层级的值不得高于最高层级" }
  }
  if (params.minimumTerrainLevel > params.maximumTerrainLevel) {
    return { error: true, msg: "最小细节的值不得高于最大细节" }
  }

  // 移除原有图层
  removeLayer()

  // 绘制区域
  const rectangle = options.rectangle
  if (rectangle) {
    params.rectangle = rectangle
  }

  // 代理被选中
  if (params.chkProxy) {
    params.proxy = "//server.mars3d.cn/proxy/"
  } else {
    params.proxy = null
  }

  console.log("图层参数为", params)

  tileLayer = mars3d.LayerUtil.create({
    ...params,
    highlight: {
      clampToGround: true,
      fill: true,
      color: "#2deaf7",
      opacity: 0.6,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#e000d9",
      outlineOpacity: 1.0
    },
    popup: "all",
    flyTo: true
  })
  map.addLayer(tileLayer)
}

// 移除并销毁图层
export function removeLayer() {
  if (tileLayer) {
    map.removeLayer(tileLayer, true)
    tileLayer = null
  }
}

// 数据更新
export function dataUpdate(params) {
  if (tileLayer) {
    params.flyTo = false
    createTileLayer(params)
  }
}

// 绘制和清除区域
export function btnDrawExtent(options) {
  if (tileLayer) {
    tileLayer.rectangle = null
  }
  map.graphicLayer.clear()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      fill: false,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#ff0000"
    },
    success: function (graphic) {
      const rectangle = mars3d.PolyUtil.formatRectangle(graphic._rectangle_draw)
      options.rectangle = rectangle
      eventTarget.fire("rectangle", { rectangle })
      createTileLayer(options)
    }
  })
}
export function btnClearExtent() {
  map.graphicLayer.clear()
  if (tileLayer) {
    tileLayer.rectangle = null
    tileLayer.options.flyTo = false
    // tileLayer.reload()
  }
}

// 修改图层的部分值
export function changeOpacity(val) {
  if (tileLayer) {
    tileLayer.opacity = val
  }
}
export function changeBrightness(val) {
  if (tileLayer) {
    tileLayer.brightness = val
  }
}

export function creatHRectangleEntity(item) {
  map.graphicLayer.clear()
  const graphic = new mars3d.graphic.RectangleEntity({
    rectangle: Cesium.Rectangle.fromDegrees(item.xmin, item.ymin, item.xmax, item.ymax),
    style: {
      fill: false,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#ff0000"
    }
  })
  map.graphicLayer.addGraphic(graphic)

  graphic.flyTo({ scale: 1.5 })
}

export const saveParams = (updateValue) => {
  mars3d.Util.downloadFile("瓦片图层参数.json", JSON.stringify({ ...updateValue, center: map.getCameraView() }))
}

```


## index.html

```html
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="author" content="火星科技 http://mars3d.cn ">
  <meta name="apple-touch-fullscreen" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black">
  <meta name="format-detection" content="telephone=no">
  <meta name="x5-fullscreen" content="true">
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />

  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,图层,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 图层  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico">
  <title>栅格图层参数设置 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>


  <!--第三方lib-->
  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,ztree,jquery.minicolors,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d,font-awesome,localforage">
    </script>

  <link href="/css/style.css" rel="stylesheet" />
  <style>
    #toolbar input {
      vertical-align: middle;
      padding-top: 2px;
      padding-bottom: 2px;
    }

    .spanRed {
      color: red;
    }

    .mars-table tr td {
      padding: 5px 6px;
      text-align: left;
      white-space: nowrap;
    }
  </style>
</head>

<body class="dark">


  <div id="mars3dContainer" class="mars3d-container"></div>


  <div id="toolbar" class="infoview ">
    <table class="mars-table">
      <tbody>
        <tr>
          <td><span class="spanRed">*</span> 图层URL</td>
          <td>
            <input id="txtUrl" type="text" value="" required class="form-control" placeholder="请输入图层URL" />
          </td>
        </tr>

        <tr id="viewSubdomains" disabled hidden>
          <td>URL子域</td>
          <td>
            <input id="txtSubdomains" type="text" value="" class="form-control" onchange="dataUpdateToui()" />
          </td>
        </tr>

        <tr>
          <td><span class="spanRed">*</span> 类型</td>
          <td>
            <select id="txtType" class="selectpicker form-control">
              <option value="" selected="selected" disabled hidden><span class="spanRed">请选择类型</span></option>
              <option value="xyz">标准金字塔地图</option>
              <option value="wms">WMS标准服务</option>
              <option value="wmts">WMTS标准服务</option>
              <option value="arcgis">ArcGIS标准服务</option>
              <option value="arcgis_cache">ArcGIS切片</option>
              <option value="image">单张图片</option>
            </select>
          </td>
        </tr>

        <tr class="viewLayersParams" style="display: none">
          <td>图层名</td>
          <td>
            <input id="txtLayer" type="text" value="" class="form-control" onchange="dataUpdateToui()" />
          </td>
        </tr>
        <tr class="viewLayersParams" style="display: none">
          <td>瓦片格式</td>
          <td>
            <select id="txtTileFormat" class="selectpicker form-control">
              <option value="image/png" selected="selected">png</option>
              <option value="image/jpeg">jpeg</option>
            </select>
          </td>
        </tr>


        <tr>
          <td>坐标系</td>
          <td>
            <select id="txtCrs" class="selectpicker form-control" onchange="dataUpdateToui()">
              <option value="" selected="selected">默认</option>
              <option value="EPSG:3857">EPSG:3857</option>
              <option value="EPSG:4326">EPSG:4326</option>
              <option value="EPSG:4490">EPSG:4490</option>
            </select>
          </td>
        </tr>
        <tr>
          <td>国内坐标系</td>
          <td>
            <select id="txtChinaCRS" class="selectpicker form-control" onchange="dataUpdateToui()">
              <option value="WGS84" selected="selected">标准无偏</option>
              <option value="GCJ02">国测局偏移</option>
              <option value="BAIDU">百度偏移</option>
            </select>
          </td>
        </tr>

        <tr>
          <td>加载层级</td>
          <td class="slider">
            <input id="slider_lodLevel" type="text" onchange="dataUpdateToui()" />
          </td>
        </tr>

        <tr title="默认会按加载图层的数据缩放来展示">
          <td>显示层级</td>
          <td class="slider">
            <input id="slider_showLevel" type="text" onchange="dataUpdateToui()" />
          </td>
        </tr>

        <tr>
          <td>限定范围</td>
          <td>
            <input type="text" name="" id="txtRectangle" class="form-control" value="" style="width: 150px;" readonly>
            <input id="btnStartDraw" type="button" class="btn btn-primary" value="绘制" onclick="onDrawExtent()" />
            <input id="btnStartClear" type="button" class="btn btn-primary" value="清除" onclick="onClearExtent()" />
          </td>
        </tr>

        <tr>
          <td>透明度</td>
          <td class="slider">
            <input id="slider_opacity" type="text" data-slider-min='0' data-slider-max='1' data-slider-step='0.01'
              data-slider-value="1" />
          </td>
        </tr>

        <tr>
          <td>亮度</td>
          <td class="slider">
            <input id="slider_brightness" type="text" data-slider-min='0' data-slider-max='1' data-slider-step='0.01'
              data-slider-value="1" />
          </td>
        </tr>



        <tr>
          <td>代理</td>
          <td class="slider">
            <div class="checkbox checkbox-primary checkbox-inline" title="解决跨域问题">
              <input id="chkProxy" class="styled" type="checkbox">
              <label for="chkProxy">
                使用代理
              </label>
            </div>
          </td>
        </tr>


        <tr>
          <td id="tdViewAdd" colspan="2" style="text-align: center;">
            <input type="button" class="btn btn-primary" value="加载图层" id="btnCreatLayer"  />
            <input type="button" class="btn btn-primary" value="重置参数" onclick="resetInput()" />
          </td>
        </tr>
        <tr>
          <td id="tdViewSet" colspan="2" style="text-align: center;display: none;">
            <input type="button" id="btnToBack" class="btn btn-primary" value="移除图层" onclick="toBack()" />
            <input type="button" id="btnPreservation" class="btn btn-primary" value="保存参数" onclick="saveBookmark()" />
          </td>
        </tr>
      </tbody>
    </table>

  </div>

  </div>
  <script src="/js/common.js"></script>
<script src="./map.js"></script>
  <script>
    "use script" //开发环境建议开启严格模式

    // 初始化加载
    function initUI(options) {
      // 加载图层
      $("#btnCreatLayer").click(() => {
        console.log("加载图层")
        let params = getLayerOptions(true)
        console.log("图层参数为", params)
        createTileLayer(params)

        $("#tdViewAdd").hide()
        $("#tdViewSet").show()
      })

      $("#txtUrl").bind("input propertychange", () => {
        toBack()

        let url = $("#txtUrl").val().toLowerCase()
        if (url.indexOf("wms") != -1) {
          $("#txtType").val("wms")
        } else if (url.indexOf("wmts") != -1) {
          $("#txtType").val("wmts")
        } else if (url.indexOf("_alllayers") != -1) {
          $("#txtType").val("arcgis_cache")
        } else if (url.indexOf("arcgis") != -1) {
          $("#txtType").val("arcgis")
        } else if (url.indexOf("{x}") != -1 && url.indexOf("{z}") != -1) {
          $("#txtType").val("xyz")
        }

        refState()
      })

      $("#txtType").change(function () {
        refState()
      })

      $("#slider_lodLevel")
        .slider({
          id: "slider-lodLevel-internal",
          ticks: [0, 5, 10, 15, 18, 21],
          ticks_positions: [0, 20, 40, 60, 80, 100],
          ticks_labels: ["0", "5", "10", "15", "18", "21"],
          range: true,
          value: [0, 21]
        })
        .on("slide", function () {
          let lodLevel = $("#slider_lodLevel").slider("getValue")
          $("#slider_showLevel").slider("setValue", lodLevel)
        })

      $("#slider_showLevel").slider({
        id: "slider-showLevel-internal",
        ticks: [0, 5, 10, 15, 18, 21],
        ticks_positions: [0, 20, 40, 60, 80, 100],
        ticks_labels: ["0", "5", "10", "15", "18", "21"],
        range: true,
        value: [0, 21]
      })

      $("#slider_brightness")
        .slider()
        .on("change", function () {
          if (tileLayer) {
            tileLayer.brightness = Number($("#slider_brightness").val())
          }
        })
      $("#slider_opacity")
        .slider()
        .on("change", function () {
          if (tileLayer) {
            tileLayer.opacity = Number($("#slider_opacity").val())
          }
        })

      localforage.getItem("c20_tileLayer_edit").then(function (lastData) {
        if (lastData) {
          console.log("加载显示历史数据", lastData)
          loadHistoricalData(lastData)
        }
      })
    }

    // 瓦片数据的矩形区域范围
    function onDrawExtent() {
      btnDrawExtent(getLayerOptions())
    }

    eventTarget.on("rectangle", (e) => {
      $("#txtRectangle").val(JSON.stringify(e.rectangle))
    })

    //清除图层限定范围
    function onClearExtent() {
      $("#txtRectangle").val("")
      btnClearExtent()
    }

    //数据更新
    function dataUpdateToui() {
      let paramsUpdate = getLayerOptions()
      dataUpdate(paramsUpdate)
    }

    //获取图层所有参数
    function getLayerOptions(checkData) {
      let params = {
        type: $("#txtType").val(), //类型
        url: $("#txtUrl").val(), //图层url
        subdomains: $("#txtSubdomains").val(), //url子域
        layer: $("#txtLayer").val(), //图层名

        crs: $("#txtCrs").val(), //坐标系信息
        chinaCRS: $("#txtChinaCRS").val(), //国内坐标系

        minimumLevel: Number($("#slider_lodLevel").val().split(",")[0]), //最低层级
        maximumLevel: Number($("#slider_lodLevel").val().split(",")[1]), //最高层级
        minimumTerrainLevel: Number($("#slider_showLevel").val().split(",")[0]), //展示影像图层的最小地形细节级别
        maximumTerrainLevel: Number($("#slider_showLevel").val().split(",")[1]), //展示影像图层的最大地形细节级别
        brightness: Number($("#slider_brightness").val()), //亮度
        opacity: Number($("#slider_opacity").val()) //透明度
      }

      if (params.chinaCRS == "WGS84") {
        delete params.chinaCRS
      }
      if (params.subdomains == "") {
        delete params.subdomains
      }
      if (params.crs == "") {
        delete params.crs
      }
      if (params.layer == "") {
        delete params.layer
      }

      let rectangle = $("#txtRectangle").val()
      if (rectangle) {
        params.rectangle = JSON.parse(rectangle)
      }

      //代理被选中
      if ($("#chkProxy").is(":checked")) {
        params.proxy = "//server.mars3d.cn/proxy/"
      }

      switch (params.type) {
        default:
          break
        case "wms":
          params.layers = $("#txtLayer").val()
          params.parameters = {
            format: $("#txtTileFormat").val(),
            transparent: true
            //一些不适合UI调的固定参数，可以在下面加上
          }
          break
        case "wmts":
          params.layer = $("#txtLayer").val()
          params.format = $("#txtTileFormat").val()

          //一些不适合UI调的固定参数，可以在下面加上
          params.style = "default"
          // params.tileMatrixSetID = 'EPSG:4326'
          // params.queryParameters = {
          //   STANDARD: "OGC",
          //   ACCOUNT: "lwl",
          //   PASSWD: "123456",
          // };
          break
      }

      //校验数据
      if (checkData) {
        if (!params.url) {
          return { error: true, msg: "请输入图层URL！" }
        }
        if (!params.type) {
          return { error: true, msg: "请选择图层类型！" }
        }

        if (params.minimumLevel > params.maximumLevel) {
          return { error: true, msg: "最低层级的值不得高于最高层级" }
        }
        if (params.minimumTerrainLevel > params.maximumTerrainLevel) {
          return { error: true, msg: "最小细节的值不得高于最大细节" }
        }
      }
      //记录到历史
      localforage.setItem("c20_tileLayer_edit", params)
      return params
    }

    //保存ui中所有的参数
    function saveBookmark() {
      let params = getLayerOptions()
      params.center = map.getCameraView()

      haoutil.file.downloadFile("瓦片图层参数.json", JSON.stringify(params))
    }

    //单击'返回'按钮执行函数
    function toBack() {
      removeLayer()

      $("#tdViewAdd").show()
      $("#tdViewSet").hide()
    }

    //加载历史数据
    function loadHistoricalData(item) {
      $("#txtUrl").val(item.url)
      $("#txtType").val(item.type)
      $("#txtLayer").val(item.layer)

      if (item.rectangle) {
        $("#txtRectangle").val(JSON.stringify(item.rectangle))

        creatHRectangleEntity(item.rectangle)
      }
      $("#txtSubdomains").val(item.subdomains)

      $("#txtCrs").val(item.crs)

      if (item.chinaCRS) {
        $("#txtChinaCRS").val(item.chinaCRS)
      }

      $("#slider_brightness").slider("setValue", item.brightness)
      $("#slider_opacity").slider("setValue", item.opacity)
      $("#slider_lodLevel").slider("setValue", [item.minimumLevel, item.maximumLevel])
      $("#slider_showLevel").slider("setValue", [item.minimumTerrainLevel, item.maximumTerrainLevel])

      refState()
    }

    //重置
    function resetSlider(name) {
      $(name).slider("setValue", [$(name).slider("getAttribute", "min"), $(name).slider("getAttribute", "max")])
    }

    // 参数重置
    function resetInput() {
      $("#chkProxy").attr("checked", false) //proxy代理

      $("#txtCrs").find("option").eq(0).prop("selected", true)
      $("#txtChinaCRS").find("option").eq(0).prop("selected", true)

      $("#txtSubdomains").val("") //子域名
      $("#txtRectangle").val("")
      $("#txtLayer").val("") //图层名
      $("#txtTileFormat").val("image/png")

      $("#slider_brightness").slider("setValue", 1) //亮度
      $("#slider_opacity").slider("setValue", 1) //透明度
      resetSlider("#slider_lodLevel")
      resetSlider("#slider_showLevel")

      $("#tdViewAdd").show()
      $("#tdViewSet").hide()

      //移除原有图层
      removeLayer()
      btnClearExtent()
    }

    function refState() {
      let url = $("#txtUrl").val()
      if (url.indexOf("{s}") != -1) {
        $("#viewSubdomains").show()
      } else {
        $("#viewSubdomains").hide()
      }

      let type = $("#txtType").val()
      if (type == "wms") {
        $(".viewLayersParams").show()
      } else if (type == "wmts") {
        $(".viewLayersParams").show()
      } else {
        $(".viewLayersParams").hide()
      }
    }
  </script>

</body>

</html>

```


## index.tsx (React)

```tsx
import * as mapWork from "./map.js"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { MarsButton, MarsGui, MarsPannel } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"

let updateValue = {}
let loadShow = false
function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "input",
      field: "url",
      label: "图层URL",
      value: "//data.mars3d.cn/tile/dizhiChina/{z}/{x}/{y}.png",
      change(data) {
        onCheckedoutUrl(data)
        dataUpdate()
      }
    },
    {
      type: "select",
      field: "type",
      label: "类型",
      value: "xyz",
      options: [
        {
          value: "xyz",
          label: "标准金字塔地图"
        },
        {
          value: "wms",
          label: "WMS标准服务"
        },
        {
          value: "wmts",
          label: "WMTS标准服务"
        },
        {
          value: "arcgis",
          label: "ArcGIS标准服务"
        },
        {
          value: "arcgis_cache",
          label: "ArcGIS切片"
        },
        {
          value: "image",
          label: "单张图片"
        }
      ],
      change(data) {
        guiRef.current.updateField("type", data)
        dataUpdate()
      }
    },
    {
      type: "input",
      field: "txtLayer",
      label: "图层名",
      value: "",
      change(data) {
        guiRef.current.updateField("txtLayer", data)
        dataUpdate()
      },
      show(data) {
        return data.type === "wms" || data.type === "wmts"
      }
    },
    {
      type: "select",
      field: "txtTileFormat",
      label: "瓦片格式",
      value: "png",
      change(data) {
        guiRef.current.updateField("txtLayer", data)
        dataUpdate()
      },
      show(data) {
        return data.type === "wms" || data.type === "wmts"
      },
      options: [
        {
          value: "image/png",
          label: "png"
        },
        {
          value: "image/jpeg",
          label: "jpeg"
        }
      ]
    },
    {
      type: "select",
      field: "CRS",
      label: "坐标系",
      value: "",
      change(data) {
        guiRef.current.updateField("CRS", data)
        dataUpdate()
      },
      options: [
        {
          value: "",
          label: "默认"
        },
        {
          value: "EPSG:3857",
          label: "EPSG:3857"
        },
        {
          value: "EPSG:4326",
          label: "EPSG:4326"
        },
        {
          value: "EPSG:4490",
          label: "EPSG:4490"
        }
      ]
    },
    {
      type: "select",
      field: "chinaCRS",
      label: "国内坐标系",
      value: "WGS84",
      change(data) {
        guiRef.current.updateField("chinaCRS", data)
        dataUpdate()
      },
      options: [
        {
          value: "WGS84",
          label: "标准无偏"
        },
        {
          value: "GCJ02",
          label: "国测局偏移"
        },
        {
          value: "BAIDU",
          label: "百度偏移"
        }
      ]
    },
    {
      type: "slider",
      field: "loadLevel",
      label: "加载层级",
      step: 1,
      range: true,
      min: 0,
      max: 21,
      value: [0, 21],
      change(data) {
        guiRef.current.updateField("loadLevel", data)
        dataUpdate()
      }
    },
    {
      type: "slider",
      field: "showLevel",
      label: "显示层级",
      step: 1,
      range: true,
      min: 0,
      max: 21,
      value: [0, 21],
      change(data) {
        guiRef.current.updateField("showLevel", data)
        dataUpdate()
      }
    },
    {
      type: "input",
      field: "rectangle",
      label: "矩形范围",
      value: "",
      extra: (
        <Space>
          <MarsButton size="middle" onClick={() => btnDrawExtent()}>
            绘制
          </MarsButton>
        </Space>
      ),
      change(data) {
        if (data === "") {
          mapWork.btnClearExtent()
        }
        guiRef.current.updateField("rectangle", data)
        dataUpdate()
      }
    },
    {
      type: "slider",
      field: "opacity",
      label: "透明度",
      step: 0.01,
      min: 0,
      max: 1,
      value: 1,
      change(data) {
        guiRef.current.updateField("opacity", data)
        mapWork.changeOpacity(data)
        dataUpdate()
      }
    },
    {
      type: "slider",
      field: "brightness",
      label: "亮度",
      step: 0.01,
      min: 0,
      max: 1,
      value: 1,
      change(data) {
        guiRef.current.updateField("brightness", data)
        // mapWork.changeBrightness(data)
        dataUpdate()
      }
    },
    {
      type: "checkbox",
      field: "agent",
      label: "代理",
      options: [
        {
          label: "使用代理",
          value: true
        }
      ],
      change(data) {
        if (data[0]) {
          guiRef.current.updateField("chkProxy", true)
        } else {
          guiRef.current.updateField("chkProxy", false)
        }
        dataUpdate()
      }
    }
  ]

  const guiRef = useRef<any>()

  const [loadCoverageText, setloadCoverageText] = useState("加载图层")

  useMemo(() => {
    mapWork.eventTarget.on("rectangle", (e: any) => {
      if (e.rectangle) {
        guiRef.current.updateField("rectangle", JSON.stringify(e.rectangle))
        dataUpdate()
      }
    })
  }, [])

  const onCheckedoutUrl = useCallback((data) => {
    const url = data.toLowerCase()
    if (url.indexOf("wms") !== -1) {
      guiRef.current.updateField("type", "wms")
    } else if (url.indexOf("wmts") !== -1) {
      guiRef.current.updateField("type", "wmts")
    } else if (url.indexOf("_alllayers") !== -1) {
      guiRef.current.updateField("type", "arcgis_cache")
    } else if (url.indexOf("arcgis") !== -1) {
      guiRef.current.updateField("type", "arcgis")
    } else if (url.indexOf("{x}") !== -1 && url.indexOf("{z}") !== -1) {
      guiRef.current.updateField("type", "xyz")
    }
  }, [])

  const loadCoverage = useCallback(async () => {
    // 加载图层
    if (!loadShow) {
      try {
        console.log("表单验证通过")
        mapWork.createTileLayer(updateValue)
      } catch (err) {
        console.log("表单验证失败")
      }
    } else {
      mapWork.removeTileLayer()
    }

    const text = loadShow ? "加载图层" : "移除图层"
    setloadCoverageText(text)

    loadShow = !loadShow
  }, [])

  const reset = useCallback(() => {
    // 重置参数
    guiRef.current.reset()

    // 清除绘制区域和移除加载的矢量数据
    mapWork.btnClearExtent()
    mapWork.removeTileLayer()
  }, [])

  // 当参数改变时，修改加载图层的部分参数
  const dataUpdate = useCallback(() => {
    const data = guiRef.current.getValues()
    updateAllData(data)
    mapWork.dataUpdate(updateValue)
    // 记录到历史
    localStorage.setItem("tileLayer_edit", JSON.stringify(data))
  }, [])

  // 绘制和清除区域
  const btnDrawExtent = useCallback(() => {
    mapWork.btnDrawExtent(updateValue)
  }, [])

  const updateAllData = useCallback((data: any) => {
    updateValue = {
      url: data.url,
      type: data.type,
      txtLayer: data.txtLayer,
      txtTileFormat: data.txtTileFormat,
      CRS: data.CRS,
      chinaCRS: data.chinaCRS,
      minLoadLevel: data.loadLevel[0],
      maxLoadLevel: data.loadLevel[1],
      minShowLevel: data.showLevel[0],
      maxShowLevel: data.showLevel[1],
      rectangle: data.rectangle ? JSON.parse(data.rectangle) : null,
      opacity: data.opacity,
      brightness: data.brightness,
      chkProxy: data.chkProxy
    }
  }, [])

  useEffect(() => {
    const lastData = JSON.parse(localStorage.getItem("tileLayer_edit"))
    if (lastData && lastData.url !== "") {
      guiRef.current.updateFields(lastData)
      updateAllData(lastData)
      if (lastData.rectangle) {
        mapWork.creatHRectangleEntity(JSON.parse(lastData.rectangle))
      }
    } else {
      guiRef.current.updateFields({ url: "//data.mars3d.cn/tile/dizhiChina/{z}/{x}/{y}.png" })
      dataUpdate()
    }
  }, [])

  return (
    <MarsPannel visible={true} width="400" right="10" top="10">
      <MarsGui options={options} formProps={{ labelCol: { span: 7 } }} ref={guiRef}></MarsGui>
      <div className="f-tac">
        <Space>
          <MarsButton size="middle" onClick={() => loadCoverage()}>
            {loadCoverageText}
          </MarsButton>
          <MarsButton size="middle" onClick={() => reset()}>
            重置参数
          </MarsButton>
          <MarsButton size="middle" onClick={() => saveBookmark()}>
            保存参数
          </MarsButton>
        </Space>
      </div>
    </MarsPannel>
  )
}

const saveBookmark = () => {
  mapWork.saveBookmark(updateValue)
}
export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="edit-contain">
      <mars-gui :options="options" ref="marsGuiRef"></mars-gui>
      <div class="f-tac load-button">
        <a-space>
          <mars-button size="middle" @click="loadCoverage">{{ loadCoverageText }}</mars-button>
          <mars-button size="middle" @click="reset">重置参数</mars-button>
          <mars-button size="middle" @click="saveParams">保存参数</mars-button>
        </a-space>
      </div>
    </div>
  </mars-dialog>
</template>
<script lang="ts" setup>
import { reactive, ref, onMounted, h } from "vue"
import * as mapWork from "./map.js"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"
import MarsButton from "@mars/components/mars-ui/mars-button/index.vue"
import { stringify } from "querystring"

const marsGuiRef = ref()
const options: GuiItem[] = [
  {
    type: "input",
    field: "url",
    label: "图层URL",
    value: "//data.mars3d.cn/tile/dizhiChina/{z}/{x}/{y}.png",
    change(data) {
      onCheckedoutUrl(data)
      dataUpdate()
    }
  },
  {
    type: "select",
    field: "type",
    label: "类型",
    value: "xyz",
    data: [
      {
        value: "xyz",
        label: "标准金字塔地图"
      },
      {
        value: "wms",
        label: "WMS标准服务"
      },
      {
        value: "wmts",
        label: "WMTS标准服务"
      },
      {
        value: "arcgis",
        label: "ArcGIS标准服务"
      },
      {
        value: "arcgis_cache",
        label: "ArcGIS切片"
      },
      {
        value: "image",
        label: "单张图片"
      }
    ],
    change(data) {
      marsGuiRef.value.updateField("type", data)
      dataUpdate()
    }
  },
  {
    type: "input",
    field: "txtLayer",
    label: "图层名",
    value: "",
    change(data) {
      marsGuiRef.value.updateField("txtLayer", data)
      dataUpdate()
    },
    show(data) {
      return data.type === "wms" || data.type === "wmts"
    }
  },
  {
    type: "select",
    field: "txtTileFormat",
    label: "瓦片格式",
    value: "png",
    change(data) {
      marsGuiRef.value.updateField("txtLayer", data)
      dataUpdate()
    },
    show(data) {
      return data.type === "wms" || data.type === "wmts"
    },
    data: [
      {
        value: "image/png",
        label: "png"
      },
      {
        value: "image/jpeg",
        label: "jpeg"
      }
    ]
  },
  {
    type: "select",
    field: "CRS",
    label: "坐标系",
    value: "",
    change(data) {
      marsGuiRef.value.updateField("CRS", data)
      dataUpdate()
    },
    data: [
      {
        value: "",
        label: "默认"
      },
      {
        value: "EPSG:3857",
        label: "EPSG:3857"
      },
      {
        value: "EPSG:4326",
        label: "EPSG:4326"
      },
      {
        value: "EPSG:4490",
        label: "EPSG:4490"
      }
    ]
  },
  {
    type: "select",
    field: "chinaCRS",
    label: "国内坐标系",
    value: "WGS84",
    change(data) {
      marsGuiRef.value.updateField("chinaCRS", data)
      dataUpdate()
    },
    data: [
      {
        value: "WGS84",
        label: "标准无偏"
      },
      {
        value: "GCJ02",
        label: "国测局偏移"
      },
      {
        value: "BAIDU",
        label: "百度偏移"
      }
    ]
  },
  {
    type: "slider",
    field: "loadLevel",
    label: "加载层级",
    step: 1,
    range: true,
    min: 0,
    max: 21,
    value: [0, 21],
    change(data) {
      marsGuiRef.value.updateField("loadLevel", data)
      dataUpdate()
    }
  },
  {
    type: "slider",
    field: "showLevel",
    label: "显示层级",
    step: 1,
    range: true,
    min: 0,
    max: 21,
    value: [0, 21],
    change(data) {
      marsGuiRef.value.updateField("showLevel", data)
      dataUpdate()
    }
  },
  {
    type: "input",
    field: "rectangle",
    label: "矩形范围",
    value: "",
    extra: h(
      MarsButton,
      {
        onClick: () => {
          btnDrawExtent()
        }
      },
      "绘制"
    ),
    extraType: "custom",
    change(data) {
      if (data === "") {
        mapWork.btnClearExtent()
      }
      marsGuiRef.value.updateField("rectangle", data)
      dataUpdate()
    }
  },
  {
    type: "slider",
    field: "opacity",
    label: "透明度",
    step: 0.01,
    min: 0,
    max: 1,
    value: 1,
    change(data) {
      marsGuiRef.value.updateField("opacity", data)
      mapWork.changeOpacity(data)
      dataUpdate()
    }
  },
  {
    type: "slider",
    field: "brightness",
    label: "亮度",
    step: 0.01,
    min: 0,
    max: 1,
    value: 1,
    change(data) {
      marsGuiRef.value.updateField("brightness", data)
      mapWork.changeBrightness(data)
      dataUpdate()
    }
  },
  {
    type: "checkbox",
    field: "agent",
    label: "代理",
    data: [
      {
        label: "使用代理",
        value: true
      }
    ],
    change(data) {
      if (data[0]) {
        marsGuiRef.value.updateField("chkProxy", true)
      } else {
        marsGuiRef.value.updateField("chkProxy", false)
      }
      dataUpdate()
    }
  }
]

let updateValue

const onCheckedoutUrl = (data) => {
  const url = data.toLowerCase()
  if (url.indexOf("wms") !== -1) {
    marsGuiRef.value.updateField("type", "wms")
  } else if (url.indexOf("wmts") !== -1) {
    marsGuiRef.value.updateField("type", "wmts")
  } else if (url.indexOf("_alllayers") !== -1) {
    marsGuiRef.value.updateField("type", "arcgis_cache")
  } else if (url.indexOf("arcgis") !== -1) {
    marsGuiRef.value.updateField("type", "arcgis")
  } else if (url.indexOf("{x}") !== -1 && url.indexOf("{z}") !== -1) {
    marsGuiRef.value.updateField("type", "xyz")
  }
}
const loadCoverageText = ref("加载图层")
const loadCoverageShow = ref(false)
const loadCoverage = async () => {
  // 加载图层

  if (!loadCoverageShow.value) {
    mapWork.createTileLayer(updateValue)
  } else {
    mapWork.removeLayer()
  }
  loadCoverageText.value = loadCoverageShow.value ? "加载图层" : "移除图层"
  loadCoverageShow.value = !loadCoverageShow.value
}

const reset = () => {
  marsGuiRef.value.updateField("rectangle", "")

  // 清除绘制区域和移除加载的矢量数据
  mapWork.btnClearExtent()
  mapWork.removeLayer()
}

const saveParams = () => {
  mapWork.saveParams(updateValue)
}

onMounted(() => {
  const lastData = JSON.parse(localStorage.getItem("tileLayer_edit"))
  if (lastData) {
    marsGuiRef.value.updateFields(lastData)
    updateAllData(lastData)
    if (lastData.rectangle) {
      mapWork.creatHRectangleEntity(JSON.parse(lastData.rectangle))
    }
    console.log("lastData", lastData)
  } else {
    dataUpdate()
  }
})

mapWork.eventTarget.on("rectangle", (e: any) => {
  if (e.rectangle) {
    marsGuiRef.value.updateField("rectangle", JSON.stringify(e.rectangle))
    dataUpdate()
  }
})

// 当参数改变时，修改加载图层的部分参数
const dataUpdate = () => {
  const data = marsGuiRef.value.getValues()
  updateAllData(data)
  mapWork.dataUpdate(updateValue)
  // 记录到历史
  localStorage.setItem("tileLayer_edit", JSON.stringify(data))
}

const updateAllData = (data) => {
  updateValue = reactive({
    url: data.url,
    type: data.type,
    txtLayer: data.txtLayer,
    txtTileFormat: data.txtTileFormat,
    CRS: data.CRS,
    chinaCRS: data.chinaCRS,
    minLoadLevel: data.loadLevel[0],
    maxLoadLevel: data.loadLevel[1],
    minShowLevel: data.showLevel[0],
    maxShowLevel: data.showLevel[1],
    rectangle: data.rectangle ? JSON.parse(data.rectangle) : null,
    opacity: data.opacity,
    brightness: data.brightness,
    chkProxy: data.chkProxy
  })
}

// 绘制和清除区域
const btnDrawExtent = () => {
  mapWork.btnDrawExtent(updateValue)
}
</script>

<style scoped lang="less">
.edit-contain {
  width: 340px;
}

.load-button {
  margin-top: 10px;
}
</style>

```

