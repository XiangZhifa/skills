# 军事标绘

> **分类路径**: 矢量数据 > 编辑及控制  
> **Main 路径**: `layer-graphic/draw/military`  
> **缩略图**: `layerg-draw-military.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 10228 |
| `index.tsx` | 7368 |
| `index.vue` | 7314 |
| `map.js` | 6458 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象
export const kgUtil = window.kgUtil

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.516143, lng: 117.282937, alt: 46242, heading: 2, pitch: -49 }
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
  graphicLayer = new mars3d.layer.GraphicLayer({
    hasEdit: true,
    isAutoEditing: true // 绘制完成后是否自动激活编辑
  })
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

  bindLayerContextMenu() // 在图层绑定右键菜单,对所有加到这个图层的矢量数据都生效
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 绘制
export function drawPolygon(type) {
  graphicLayer.startDraw({
    type: type,
    styleType: "polygon",
    style: {
      color: "#ff0000",
      opacity: 0.6,
      outline: true,
      outlineWidth: 3,
      outlineColor: "#ffffff",
      clampToGround: true
    }
  })
}

// 绘制(带高度)
export function drawExtrudedPolygon(type) {
  graphicLayer.startDraw({
    type: type,
    styleType: "polygon",
    style: {
      color: "#ffd500",
      opacity: 0.4,
      diffHeight: 300
    }
  })
}

// 在图层绑定Popup弹窗
export function bindLayerPopup() {
  graphicLayer.bindPopup(function (event) {
    const attr = event.graphic.attr || {}
    attr["类型"] = event.graphic.type
    attr["来源"] = "我是layer上绑定的Popup"
    attr["备注"] = "我支持鼠标交互"

    return mars3d.Util.getTemplateHtml({ title: "矢量图层", template: "all", attr: attr })
  })
}

// 绑定右键菜单
export function bindLayerContextMenu() {
  graphicLayer.bindContextMenu([
    {
      text: "开始编辑对象",
      icon: "fa fa-edit",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic || !graphic.hasEdit) {
          return false
        }
        return !graphic.isEditing
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        if (graphic) {
          graphicLayer.startEditing(graphic)
        }
      }
    },
    {
      text: "停止编辑对象",
      icon: "fa fa-edit",
      show: function (e) {
        const graphic = e.graphic
        if (!graphic || !graphic.hasEdit) {
          return false
        }
        return graphic.isEditing
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return false
        }
        if (graphic) {
          graphic.stopEditing()
        }
      }
    },
    {
      text: "删除对象",
      icon: "fa fa-trash-o",
      show: (event) => {
        const graphic = event.graphic
        if (!graphic || graphic.isDestroy) {
          return false
        } else {
          return true
        }
      },
      callback: (e) => {
        const graphic = e.graphic
        if (!graphic) {
          return
        }
        const parent = graphic.parent // 右击是编辑点时
        graphicLayer.removeGraphic(graphic)
        if (parent) {
          graphicLayer.removeGraphic(parent)
        }
      }
    },

    {
      text: "计算周长",
      icon: "fa fa-medium",
      callback: (e) => {
        const graphic = e.graphic
        const strDis = mars3d.MeasureUtil.formatDistance(graphic.distance)
        globalAlert("该对象的周长为:" + strDis)
      }
    },
    {
      text: "计算面积",
      icon: "fa fa-reorder",
      callback: (e) => {
        const graphic = e.graphic
        const strArea = mars3d.MeasureUtil.formatArea(graphic.area)
        globalAlert("该对象的面积为:" + strArea)
      }
    }
  ])
}

// 保存GeoJSON
export function downloadJsonFile() {
  const geojson = graphicLayer.toGeoJSON()
  mars3d.Util.downloadFile("我的标注.json", JSON.stringify(geojson))
}

/**
 * 打开geojson文件
 *
 * @export
 * @param {FileInfo} file 文件
 * @returns {void} 无
 */
export function openGeoJSON(file) {
  const fileName = file.name
  const fileType = fileName?.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()

  if (fileType === "json" || fileType === "geojson") {
    const reader = new FileReader()
    reader.readAsText(file, "UTF-8")
    reader.onloadend = function (e) {
      let geojson = this.result
      geojson = simplifyGeoJSON(geojson) // 简化geojson的点
      graphicLayer.loadGeoJSON(geojson, {
        flyTo: true
      })
    }
  } else if (fileType === "kml") {
    const reader = new FileReader()
    reader.readAsText(file, "UTF-8")
    reader.onloadend = function (e) {
      const strkml = this.result
      kgUtil.toGeoJSON(strkml).then((geojson) => {
        geojson = simplifyGeoJSON(geojson) // 简化geojson的点
        console.log("kml2geojson", geojson)

        graphicLayer.loadGeoJSON(geojson, {
          flyTo: true
        })
      })
    }
  } else if (fileType === "kmz") {
    // 加载input文件控件的二进制流
    kgUtil.toGeoJSON(file).then((geojson) => {
      geojson = simplifyGeoJSON(geojson) // 简化geojson的点
      console.log("kmz2geojson", geojson)

      graphicLayer.loadGeoJSON(geojson, {
        flyTo: true
      })
    })
  } else {
    globalMsg("暂不支持 " + fileType + " 文件类型的数据！")
  }
}

// 简化geojson的坐标
function simplifyGeoJSON(geojson) {
  try {
    geojson = turf.simplify(geojson, { tolerance: 0.000001, highQuality: true, mutate: true })
  } catch (e) {
    console.log("加载出错", e)
  }
  return geojson
}

```


## index.html

```html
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
    <title>军事标绘 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d,mars3d-widget"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        图层状态：
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkShow" class="styled" type="checkbox" checked />
          <label for="chkShow"> 显示隐藏 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkPopup" class="styled" type="checkbox" checked />
          <label for="chkPopup"> Popup绑定 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkTooltip" class="styled" type="checkbox" />
          <label for="chkTooltip"> Tooltip绑定 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkContextMenu" class="styled" type="checkbox" checked />
          <label for="chkContextMenu"> 右键菜单绑定 </label>
        </div>

        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkHasEdit" class="styled" type="checkbox" checked />
          <label for="chkHasEdit"> 是否编辑 </label>
        </div>
      </div>
      <div>
        图层管理：
        <input id="btnClear" type="button" class="btn btn-danger" value="清除" />
        <input id="btnExpFile" type="button" class="btn btn-primary" value="保存GeoJSON" title="保存为GeoJSON文件" />
        <input id="btnImpFile" type="button" class="btn btn-primary" value="打开GeoJSON" title="打开之前保存的GeoJSON文件" />

        <input id="input_draw_file" type="file" accept=".json,.geojson" style="display: none" />
      </div>

      <div>
        二维贴地：
        <input type="button" class="btn btn-primary" value="粗直箭头" onclick="drawPolygon('straightArrow')" />
        <input type="button" class="btn btn-primary" value="粗单尖直箭头" onclick="drawPolygon('fineArrow')" />
        <input type="button" class="btn btn-primary" value="燕尾直箭头" onclick="drawPolygon('fineArrowYW')" />
        <input type="button" class="btn btn-primary" value="攻击箭头" onclick="drawPolygon('attackArrow')" />
        <input type="button" class="btn btn-primary" value="平尾攻击箭头" onclick="drawPolygon('attackArrowPW')" />
        <input type="button" class="btn btn-primary" value="燕尾攻击箭头" onclick="drawPolygon('attackArrowYW')" />

        <input type="button" class="btn btn-primary" value="钳击箭头" onclick="drawPolygon('doubleArrow')" />
        <input type="button" class="btn btn-primary" value="闭合曲面" onclick="drawPolygon('closeVurve')" />
        <input type="button" class="btn btn-primary" value="集结地" onclick="drawPolygon('gatheringPlace')" />
      </div>

      <div>
        三维空间：
        <input type="button" class="btn btn-primary" value="粗直箭头" onclick="drawExtrudedPolygon('straightArrow')" />
        <input type="button" class="btn btn-primary" value="粗单尖直箭头" onclick="drawExtrudedPolygon('fineArrow')" />
        <input type="button" class="btn btn-primary" value="燕尾直箭头" onclick="drawExtrudedPolygon('fineArrowYW')" />
        <input type="button" class="btn btn-primary" value="攻击箭头" onclick="drawExtrudedPolygon('attackArrow')" />
        <input type="button" class="btn btn-primary" value="平尾攻击箭头" onclick="drawExtrudedPolygon('attackArrowPW')" />
        <input type="button" class="btn btn-primary" value="燕尾攻击箭头" onclick="drawExtrudedPolygon('attackArrowYW')" />

        <input type="button" class="btn btn-primary" value="钳击箭头" onclick="drawExtrudedPolygon('doubleArrow')" />
        <input type="button" class="btn btn-primary" value="闭合曲面" onclick="drawExtrudedPolygon('closeVurve')" />
        <input type="button" class="btn btn-primary" value="集结地" onclick="drawExtrudedPolygon('gatheringPlace')" />
      </div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="/js/layer_state.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI() {
        //图层管理的相关处理
        initLayerManager()
      }

      //在图层级处理一些事物
      function initLayerManager() {
        //可在图层上绑定popup,对所有加到这个图层的矢量数据都生效
        bindLayerPopup(graphicLayer)

        $("#chkPopup").change(function () {
          let val = $(this).is(":checked")
          bindPopup(graphicLayer, val)
        })

        //可在图层上绑定tooltip,对所有加到这个图层的矢量数据都生效
        $("#chkTooltip").change(function () {
          let val = $(this).is(":checked")
          bindTooltip(graphicLayer, val)
        })

        $("#chkContextMenu").change(function () {
          let val = $(this).is(":checked")
          bindRinghtMenu(graphicLayer, val)
        })

        $("#chkHasEdit").change(function () {
          let val = $(this).is(":checked")
          graphicLayer.hasEdit = val
        })

        $("#chkShow").change(function () {
          let val = $(this).is(":checked")

          graphicLayer.show = val //显示隐藏
        })

        $("#btnClear").click(function () {
          graphicLayer.clear()
        })

        $("#btnExpFile").click(function () {
          // window.layer.msg('该功能在开发完善中……')
          // return

          if (graphicLayer.length === 0) {
            window.layer.msg("当前没有标注任何数据，无需保存！")
            return
          }

          let geojson = graphicLayer.toGeoJSON()
          haoutil.file.downloadFile("我的标注.json", JSON.stringify(geojson))
        })

        $("#btnImpFile").click(function () {
          $("#input_draw_file").click()
        })

        function clearSelectFile() {
          if (!window.addEventListener) {
            document.getElementById("input_draw_file").outerHTML += "" //IE
          } else {
            document.getElementById("input_draw_file").value = "" //FF
          }
        }

        $("#input_draw_file").change((e) => {
          let file = this.files[0]
          drawFile(file)
        })

        graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
          let val = $("#chkHasEdit").is(":checked")
          if (val) {
            startEditing(e.graphic)
          }
        })
        // 修改了矢量数据
        graphicLayer.on(
          [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
          function (e) {
            let val = $("#chkHasEdit").is(":checked")
            if (val) {
              startEditing(e.graphic)
            }
          }
        )

        // 停止编辑
        graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
          setTimeout(() => {
            if (!graphicLayer.isEditing) {
              stopEditing()
            }
          }, 100)
        })
      }

      //附加：激活属性编辑widget【非必需，可以注释该方法内部代码】
      let timeTik

      function startEditing(graphic) {
        if (!graphic) {
          return
        }
        clearTimeout(timeTik)

        let plotAttr = mars3d.widget.getClass("widgets/plotAttr/widget.js")
        if (plotAttr && plotAttr.isActivate) {
          plotAttr.startEditing(graphic, graphic.coordinates)
        } else {
          mars3d.widget.activate({
            map: map,
            uri: "widgets/plotAttr/widget.js",
            name: "属性编辑",
            graphic: graphic,
            lonlats: graphic.coordinates
          })
        }
      }

      function stopEditing() {
        timeTik = setTimeout(function () {
          mars3d.widget.disable("widgets/plotAttr/widget.js")
        }, 200)
      }
      //附加：激活属性编辑widget【非必需，可以注释该方法内部代码】
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsButton, MarsGui } from "@mars/components/MarsUI"
import { Space, Upload } from "antd"
import { useCallback, useEffect, useState } from "react"
import * as mapWork from "./map.js"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
import { activate, disable, updateWidget, isActive } from "@mars/widgets/common/store/widget"

interface FileItem {
  uid: string
  name?: string
  status?: string
  response?: string
  url?: string
}

interface FileInfo {
  file: FileItem
  fileList: FileItem[]
}

function UIComponent() {
  useEffect(() => {
    // @ts-ignore
    const mars3d = window.mars3d
    // 矢量数据创建完成
    mapWork.graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
      activate({
        name: "GraphicEditor",
        data: { graphic: e.graphic }
      })
    })
    // 修改了矢量数据
    mapWork.graphicLayer.on(
      [
        mars3d.EventType.click,
        mars3d.EventType.editStart,
        mars3d.EventType.editMovePoint,
        mars3d.EventType.editStyle,
        mars3d.EventType.editRemovePoint
      ],
      function (e) {
        if (isActive("GraphicEditor")) {
          updateWidget("GraphicEditor", { graphic: e.graphic })
        } else {
          activate({
            name: "GraphicEditor",
            data: { graphic: e.graphic }
          })
        }
      }
    )
    // 停止编辑
    mapWork.graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
      setTimeout(() => {
        if (!mapWork.graphicLayer.isEditing) {
          disable("GraphicEditor")
        }
      }, 100)
    })
  }, [])
  return (
    <>
      <MarsPannel visible={true} right="10" top="10" width="345px">
        <MarsGui
          options={[
            {
              type: "checkbox",
              field: "control",
              label: "图层状态",
              value: ["show", "bindmenu", "iseditable"],
              options: [
                {
                  label: "显示隐藏",
                  value: "show"
                },
                {
                  label: "Popup绑定",
                  value: "bindpopup"
                },
                {
                  label: "Tooltip绑定",
                  value: "bindtooltip"
                },
                {
                  label: "右键菜单绑定",
                  value: "bindmenu"
                },
                {
                  label: "是否编辑",
                  value: "iseditable"
                }
              ],
              change(data) {
                onChangeShow(data.includes("show"))
                onChangePopup(data.includes("bindpopup"))
                onChangeTooltip(data.includes("bindtooltip"))
                onChangeContextMenu(data.includes("bindmenu"))
                onChangeHasEdit(data.includes("iseditable"))
              }
            },
            {
              type: "custom",
              label: "图层管理",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.graphicLayer.clear()}>清除</MarsButton>
                  <MarsButton onClick={() => mapWork.downloadJsonFile()}>保存GeoJSON</MarsButton>
                  <Upload
                    multiple={false}
                    name="file"
                    accept="json,geojson"
                    showUploadList={false}
                    onChange={onClickOpenJson}
                    beforeUpload={() => false}
                  >
                    <MarsButton>打开...</MarsButton>
                  </Upload>
                </Space>
              )
            },
            {
              type: "custom",
              label: "二维贴地",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawPolygon("doubleArrow")}>钳击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("closeVurve")}>闭合曲面</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("attackArrow")}>攻击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("gatheringPlace")}>集结地</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("straightArrow")}>粗直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("fineArrowYW")}>燕尾直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("fineArrow")}>粗单尖直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("attackArrowPW")}>平尾攻击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawPolygon("attackArrowYW")}>燕尾攻击箭头</MarsButton>
                </Space>
              )
            },
            {
              type: "custom",
              label: "三维贴地",
              element: (
                <Space wrap>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("doubleArrow")}>钳击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("closeVurve")}>闭合曲面</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("attackArrow")}>攻击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("gatheringPlace")}>集结地</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("straightArrow")}>粗直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("fineArrowYW")}>燕尾直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("fineArrow")}>粗单尖直箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("attackArrowPW")}>平尾攻击箭头</MarsButton>
                  <MarsButton onClick={() => mapWork.drawExtrudedPolygon("attackArrowYW")}>燕尾攻击箭头</MarsButton>
                </Space>
              )
            }
          ]}
        ></MarsGui>
      </MarsPannel>
      <LocationTo />
    </>
  )
}

// 打开GeoJSON
function onClickOpenJson(info: FileInfo) {
  mapWork.openGeoJSON(info.file)
}

// 显示隐藏
function onChangeShow(enabledShowHide) {
  mapWork.graphicLayer.show = enabledShowHide
}

// 是否绑定Popup
function onChangePopup(enabledPopup: boolean) {
  if (enabledPopup) {
    mapWork.bindLayerPopup()
  } else {
    mapWork.graphicLayer.unbindPopup()
  }
}

// 是否绑定Tooltip
function onChangeTooltip(enabledTooltip: boolean) {
  if (enabledTooltip) {
    mapWork.graphicLayer.bindTooltip("我是layer上绑定的Tooltip")
  } else {
    mapWork.graphicLayer.unbindTooltip()
  }
}

// 是否绑定右键菜单
function onChangeContextMenu(enabledRightMenu: boolean) {
  if (enabledRightMenu) {
    mapWork.bindLayerContextMenu()
  } else {
    mapWork.graphicLayer.unbindContextMenu(true)
  }
}

// 是否可编辑
function onChangeHasEdit(enabledEdit: boolean) {
  mapWork.graphicLayer.hasEdit = enabledEdit
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="362">
    <div class="f-mb">
      <a-row>
        <a-col :span="5">图层状态:</a-col>
        <a-col :span="19">
          <a-space>
            <a-checkbox v-model:checked="enabledShowHide" @change="onChangeShow">显示隐藏</a-checkbox>
            <a-checkbox v-model:checked="enabledPopup" @change="onChangePopup">Popup绑定</a-checkbox>
            <a-checkbox v-model:checked="enabledTooltip" @change="onChangeTooltip">Tooltip</a-checkbox>
            <a-checkbox v-model:checked="enabledRightMenu" @change="onChangeContextMenu">右键绑定</a-checkbox>
            <a-checkbox v-model:checked="isEditable" @change="isEditableChange">是否编辑</a-checkbox>
          </a-space>
        </a-col>
      </a-row>
    </div>
    <div class="f-mb">
      <a-row>
        <a-col :span="5">数据管理:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="onClickClear">清除</mars-button>
            <mars-button @click="onClickExpFile">保存GeoJSON</mars-button>
            <a-upload
              :multiple="false"
              name="file"
              accept="json,geojson"
              :file-list="fileList"
              :showUploadList="false"
              :supportServerRender="true"
              :beforeUpload="() => false"
              @change="onClickImpFile"
            >
              <mars-button> 打开GeoJSON </mars-button>
            </a-upload>
          </a-space>
        </a-col>
      </a-row>
    </div>

    <div class="f-mb">
      <a-row>
        <a-col :span="5">二维贴地:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawPolygon('doubleArrow')">钳击箭头</mars-button>
            <mars-button @click="drawPolygon('closeVurve')">闭合曲面</mars-button>
            <mars-button @click="drawPolygon('attackArrow')">攻击箭头</mars-button>
            <mars-button @click="drawPolygon('gatheringPlace')">集结地</mars-button>
            <mars-button @click="drawPolygon('straightArrow')">粗直箭头</mars-button>
            <mars-button @click="drawPolygon('fineArrowYW')">燕尾直箭头</mars-button>
            <mars-button @click="drawPolygon('fineArrow')">粗单尖直箭头</mars-button>
            <mars-button @click="drawPolygon('attackArrowPW')">平尾攻击箭头</mars-button>
            <mars-button @click="drawPolygon('attackArrowYW')">燕尾攻击箭头</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>

    <div class="f-mb">
      <a-row>
        <a-col :span="5">三维贴地:</a-col>
        <a-col :span="19">
          <a-space>
            <mars-button @click="drawExtrudedPolygon('doubleArrow')">钳击箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('closeVurve')">闭合曲面</mars-button>
            <mars-button @click="drawExtrudedPolygon('attackArrow')">攻击箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('gatheringPlace')">集结地</mars-button>
            <mars-button @click="drawExtrudedPolygon('straightArrow')">粗直箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('fineArrowYW')">燕尾直箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('fineArrow')">粗单尖直箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('attackArrowPW')">平尾攻击箭头</mars-button>
            <mars-button @click="drawExtrudedPolygon('attackArrowYW')">燕尾攻击箭头</mars-button>
          </a-space>
        </a-col>
      </a-row>
    </div>
  </mars-dialog>
  <location-to />
</template>

<script setup lang="ts">
import { ref, markRaw, onMounted } from "vue"
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import { $message } from "@mars/components/mars-ui/index"
import { useWidget } from "@mars/widgets/common/store/widget"
import * as mapWork from "./map.js"


// 是否可编辑
const isEditable = ref(true)
const isEditableChange = () => {
  mapWork.graphicLayer.hasEdit = isEditable.value
}

// 显示隐藏
const enabledShowHide = ref(true)
const onChangeShow = () => {
  mapWork.graphicLayer.show = enabledShowHide.value
}

// 是否绑定Popup
const enabledPopup = ref(false)
const onChangePopup = () => {
  if (enabledPopup.value) {
    mapWork.bindLayerPopup()
  } else {
    mapWork.graphicLayer.unbindPopup()
  }
}

// 是否绑定Tooltip
const enabledTooltip = ref(false)
const onChangeTooltip = () => {
  if (enabledTooltip.value) {
    mapWork.graphicLayer.bindTooltip("我是layer上绑定的Tooltip")
  } else {
    mapWork.graphicLayer.unbindTooltip()
  }
}

// 是否绑定右键菜单
const enabledRightMenu = ref(true)
const onChangeContextMenu = () => {
  if (enabledRightMenu.value) {
    mapWork.bindLayerContextMenu()
  } else {
    mapWork.graphicLayer.unbindContextMenu(true)
  }
}

interface FileItem {
  uid: string
  name?: string
  status?: string
  response?: string
  url?: string
}

interface FileInfo {
  file: FileItem
  fileList: FileItem[]
}

//  清除数据
const onClickClear = () => {
  mapWork.graphicLayer.clear()
}

// 保存geojson
const onClickExpFile = () => {
  if (mapWork.graphicLayer.length === 0) {
    $message("当前没有标注任何数据，无需保存！")
    return
  }
  mapWork.downloadJsonFile()
}
// 打开geojson
const onClickImpFile = (info: FileInfo) => {
  mapWork.openGeoJSON(info.file)
}

const fileList = ref([])

const drawPolygon = (type: any) => {
  mapWork.drawPolygon(type)
}
const drawExtrudedPolygon = (type: any) => {
  mapWork.drawExtrudedPolygon(type)
}

// 数据编辑属性面板 相关处理
const { activate, disable, isActivate, updateWidget } = useWidget()
onMounted(() => {
  const mars3d = window.mapWork.mars3d
  // 矢量数据创建完成
  mapWork.graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
    showEditor(e)
  })
  // 修改了矢量数据
  mapWork.graphicLayer.on(
    [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
    function (e) {
      showEditor(e)
    }
  )
  // 停止编辑
  mapWork.graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
    setTimeout(() => {
      if (!mapWork.graphicLayer.isEditing) {
        disable("graphic-editor")
      }
    }, 100)
  })
})

const showEditor = (e: any) => {
  const graphic = e.graphic
  if (!graphic._conventStyleJson) {
    graphic.options.style = graphic.toJSON().style // 因为示例中的样式可能有复杂对象，需要转为单个json简单对象
    graphic._conventStyleJson = true // 只处理一次
  }

  if (!isActivate("graphic-editor")) {
    activate({
      name: "graphic-editor",
      data: {
        graphic: markRaw(graphic)
      }
    })
  } else {
    updateWidget("graphic-editor", {
      data: {
        graphic: markRaw(graphic)
      }
    })
  }
}
</script>
<style scoped lang="less">
:deep(.ant-space) {
  flex-wrap: wrap;
}
</style>

```

