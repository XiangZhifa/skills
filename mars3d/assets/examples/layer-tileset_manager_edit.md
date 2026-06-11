# 3dtiles模型位置及参数编辑

> **分类路径**: 3DTiles三维模型 > 模型编辑控制  
> **Main 路径**: `layer-tileset/manager/edit`  
> **缩略图**: `layer3d-manager-edit.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 13998 |
| `index.tsx` | 12884 |
| `index.vue` | 10448 |
| `map.js` | 7669 |
| `TilesEditor.js` | 5349 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let tiles3dLayer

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
  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  // 如果模型地址内有“+”符号，可以加下面方法进行自定义处理
  Cesium.Resource.ReplaceUrl = function (url) {
    if (url.endsWith(".b3dm") || url.endsWith(".b3dm")) {
      return url.replace(/\+/gm, "%2B") // 将3dtiles中的“+”符号转义下
    } else {
      return url
    }
  }
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function removeLayer() {
  if (tiles3dLayer) {
    map.removeLayer(tiles3dLayer, true)
    tiles3dLayer = null
  }
}

export function showModel(url) {
  removeLayer()

  if (!url) {
    globalMsg("请输入图层URL！")
    return
  }

  tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "模型名称",
    url: url,
    maximumScreenSpaceError: 16,
    maximumMemoryUsage: 1024,
    popup: "all",
    flyTo: true
  })
  map.addLayer(tiles3dLayer)

  // 加载完成事件
  tiles3dLayer.on(mars3d.EventType.load, function (event) {
    eventTarget.fire("tiles3dLayerLoad", { layer: tiles3dLayer })
  })

  // 加载完成事件
  tiles3dLayer.on(mars3d.EventType.updatePosition, function (event) {
    eventTarget.fire("changePoition", {
      center: tiles3dLayer.center,
      rotation: tiles3dLayer.rotation
    })
  })

  tiles3dLayer.bindContextMenu([
    {
      text: "开始编辑",
      icon: "fa fa-edit",
      show: function (e) {
        return tiles3dLayer.hasEdit && !tiles3dLayer.isEditing
      },
      callback: (e) => {
        tiles3dLayer.startEditing()
      }
    }
    // {
    //   text: "停止编辑",
    //   icon: "fa fa-edit",
    //   show: function (e) {
    //     return tiles3dLayer.hasEdit && tiles3dLayer.isEditing
    //   },
    //   callback: (e) => {
    //     tiles3dLayer.stopEditing()
    //   }
    // }
  ])
}

// 异步求准确高度
export function updateHeightForSurfaceTerrain(position) {
  // 求地面海拔 (异步)
  if (Cesium.defined(position) && Cesium.defined(position.alt)) {
    // 存在历史设置的高度时不用处理
  } else {
    mars3d.PointUtil.getSurfaceTerrainHeight(map.scene, tiles3dLayer.orginCenterPosition).then((result) => {
      if (!Cesium.defined(result.height)) {
        return
      }
      const offsetZ = Math.ceil(result.height - tiles3dLayer.orginCenterPoint.alt + 1)
      console.log("地面海拔：" + result.height.toFixed(2) + ",需要偏移" + offsetZ)

      tiles3dLayer.height = offsetZ

      eventTarget.fire("changeHeight", { alt: offsetZ })
    })
  }
}

// 修改更改后的参数
export function updateModel(params, pannelData) {
  tiles3dLayer.setOptions(params)

  // 非参数，调用方法绑定或解绑
  if (pannelData.highlightEnable) {
    tiles3dLayer.highlight = {
      type: mars3d.EventType.click, // 默认为鼠标移入高亮，也可以指定click单击高亮
      outlineEffect: true, // 采用OutlineEffect方式来高亮
      color: "#00FF00"
    }
  } else {
    tiles3dLayer.highlight = undefined
  }
  if (pannelData.popupEnable) {
    tiles3dLayer.bindPopup("all")
  } else {
    tiles3dLayer.unbindPopup()
  }
}

// 深度检测
export function updateDepthTest(enabled) {
  map.scene.globe.depthTestAgainstTerrain = enabled
}

export function locate() {
  if (tiles3dLayer.tileset?.boundingSphere) {
    map.camera.flyToBoundingSphere(tiles3dLayer.tileset.boundingSphere, {
      offset: new Cesium.HeadingPitchRange(map.camera.heading, map.camera.pitch, tiles3dLayer.tileset.boundingSphere.radius * 2)
    })
  } else {
    map.flyToPoint(tiles3dLayer.position, {
      radius: tiles3dLayer.tileset.boundingSphere.radius * 2
    })
  }
}

// 保存GeoJSON
export function saveBookmark(params) {
  // 清理参数中无需保存的部分
  if (params.position.lat === tiles3dLayer.orginCenterPoint.lat) {
    delete params.position.lat
  }
  if (params.position.lng === tiles3dLayer.orginCenterPoint.lng) {
    delete params.position.lng
  }
  if (params.position.alt === tiles3dLayer.orginCenterPoint.alt) {
    delete params.position.alt
  }
  if (Object.keys(params.position).length === 0) {
    delete params.position
  }

  if (params.rotation.x === 0) {
    delete params.rotation.x
  }
  if (params.rotation.y === 0) {
    delete params.rotation.y
  }
  if (params.rotation.z === 0) {
    delete params.rotation.z
  }
  if (Object.keys(params.rotation).length === 0) {
    delete params.rotation
  }
  if (params.maximumScreenSpaceError === 16) {
    delete params.maximumScreenSpaceError
  }
  if (params.scale === 1) {
    delete params.scale
  }
  if (params.axis === "" || !params.axis) {
    delete params.axis
  }
  if (!params.proxy) {
    delete params.proxy
  }
  if (params.opacity === 1) {
    delete params.opacity
  }

  mars3d.Util.downloadFile("3dtiles图层配置.json", JSON.stringify(params))
}

// 查看构件
export function checkedTree() {
  tiles3dLayer.tileset.style = undefined
}

export function showCompTree(model) {
  querySceneTreeData(model)
    .then(function (scene) {
      const data = []
      if (scene.scenes) {
        for (let i = 0; i < scene.scenes.length; i++) {
          const node = scene.scenes[i]
          name2text(node)
          data.push(node)
        }
      } else {
        name2text(scene)
        data.push(scene)
      }

      eventTarget.fire("compTree", { data })
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

export function compModelChange(nodeid, nodesphere) {
  if (nodesphere[3] <= 0) {
    return
  }
  // 构件节点位置
  let center = new Cesium.Cartesian3(nodesphere[0], nodesphere[1], nodesphere[2])

  // 获取构件节点位置，现对于原始矩阵变化后的新位置
  center = tiles3dLayer.getPositionByOrginMatrix(center)

  // 飞行过去
  const sphere = new Cesium.BoundingSphere(center, nodesphere[3])
  map.camera.flyToBoundingSphere(sphere, {
    offset: new Cesium.HeadingPitchRange(map.camera.heading, map.camera.pitch, nodesphere[3] * 1.5),
    duration: 0.5
  })

  // 设置tileset的样式
  tiles3dLayer.style = new Cesium.Cesium3DTileStyle({
    color: {
      conditions: [
        ["${id} ==='" + nodeid + "'", "rgb(255, 255, 255)"],
        ["true", "rgba(255, 200, 200,0.2)"]
      ]
    }
  })
}

// 取构件树数据
function querySceneTreeData(url) {
  const scenetree = url.substring(0, url.lastIndexOf("/") + 1) + "scenetree.json"

  return mars3d.Util.fetchJson({ url: scenetree })
}

function name2text(o) {
  o.text = o.name

  // 这块为了避免tree控件里的id不统一，所以加改变一下
  o.eleid = o.id
  o.id = undefined

  if ((!o.text || o.text.trim() === "") && o.type) {
    o.text = o.type
  }

  if (o.children) {
    for (let i = 0; i < o.children.length; i++) {
      name2text(o.children[i])
    }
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
    <title>3dtiles模型位置及参数编辑 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-select,bootstrap-checkbox,bootstrap-slider,toastr,jstree,layer,haoutil,mars3d,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview infoview-left">
      <table class="mars-table">
        <tr>
          <td>模型URL：</td>
          <td colspan="4">
            <input id="txtModel" type="text" value="//data.mars3d.cn/3dtiles/max-fsdzm/tileset.json" class="form-control" style="width: 100%" />
          </td>

          <td>
            <div class="checkbox checkbox-primary checkbox-inline" title="解决跨域问题">
              <input id="chkProxy" class="styled" type="checkbox" />
              <label for="chkProxy"> 代理 </label>
            </div>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <input type="button" class="btn btn-primary" value="加载模型" onclick="resetInput();loadTilesModel();" />
          </td>
        </tr>
        <tr>
          <td class="transform">经度：</td>
          <td class="transform">
            <input
              id="txt_x"
              class="form-control"
              type="number"
              min="-180"
              max="180"
              step="0.000001"
              style="width: 120px"
              value="121.479394"
              onchange="changetilesObjectData()"
            />
          </td>
          <td class="transform">纬度：</td>
          <td class="transform">
            <input
              id="txt_y"
              class="form-control"
              type="number"
              min="-90"
              max="90"
              step="0.000001"
              style="width: 110px"
              value="29.791416"
              onchange="changetilesObjectData()"
            />
          </td>
          <td>高度：</td>
          <td>
            <input id="txt_z" class="form-control" type="number" step="0.1" style="width: 100px" value="0" onchange="changetilesObjectData()" />
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkTestTerrain" class="styled" type="checkbox" />
              <label for="chkTestTerrain"> 深度检测 </label>
            </div>
          </td>
        </tr>

        <tr class="transform">
          <td>绕X轴旋转模型：</td>
          <td title="绕x轴旋转模型">
            <input
              id="txt_rotation_x"
              class="form-control"
              type="number"
              style="width: 110px"
              min="-360"
              max="360"
              step="0.1"
              value="0"
              onchange="changetilesObjectData()"
            />
          </td>

          <td>绕Y轴旋转模型：</td>
          <td title="绕y轴旋转模型">
            <input
              id="txt_rotation_y"
              class="form-control"
              type="number"
              style="width: 100px"
              min="-360"
              max="360"
              step="0.1"
              value="0"
              onchange="changetilesObjectData()"
            />
          </td>

          <td>绕Z轴旋转模型：</td>
          <td title="绕z轴旋转模型">
            <input
              id="txt_rotation_z"
              class="form-control"
              type="number"
              style="width: 120px"
              min="-360"
              max="360"
              step="0.1"
              value="0"
              onchange="changetilesObjectData()"
            />
          </td>
        </tr>

        <tr class="transform">
          <td>变换垂直轴</td>
          <td>
            <select id="txt_axis" class="selectpicker form-control">
              <option value="" selected="selected">默认</option>
              <option value="Z_UP_TO_X_UP">Z轴 -&gt;X轴</option>
              <option value="Z_UP_TO_Y_UP">Z轴 -&gt;Y轴</option>
              <option value="X_UP_TO_Y_UP">X轴 -&gt;Y轴</option>
              <option value="X_UP_TO_Z_UP">X轴 -&gt;Z轴</option>
              <option value="Y_UP_TO_X_UP">Y轴 -&gt;X轴</option>
              <option value="Y_UP_TO_Z_UP">Y轴 -&gt;Z轴</option>
            </select>
          </td>

          <td colspan="2">
            &nbsp;&nbsp;&nbsp;&nbsp;
            <div class="checkbox checkbox-primary checkbox-inline transform">
              <input id="highlightEnable" class="styled" type="checkbox" />
              <label for="highlightEnable">
                <b>单击高亮构件</b>
              </label>
            </div>
            &nbsp;&nbsp;&nbsp;&nbsp;
            <div class="checkbox checkbox-primary checkbox-inline transform">
              <input id="popupEnable" checked class="styled" type="checkbox" />
              <label for="popupEnable">
                <b>单击popup弹窗</b>
              </label>
            </div>
          </td>
        </tr>

        <tr>
          <td>缩放比例：</td>
          <td>
            <input
              id="txt_scale"
              class="form-control"
              type="number"
              style="width: 110px"
              min="0.1"
              max="100"
              step="0.1"
              value="1"
              onchange="changetilesObjectData()"
            />
          </td>
          <td>显示精度：</td>
          <td>
            <input id="txt_maximumScreenSpaceError" title="显示精度" />
          </td>
          <td>透明度：</td>
          <td>
            <input id="txt_opacity" title="透明度：" />
          </td>
        </tr>
      </table>

      <input type="button" class="btn btn-primary" value="视角定位至模型" onclick="locate()" />
      <input type="button" class="btn btn-primary transform" value="查看构件" onclick="updateSceneTree()" />

      <input type="button" class="btn btn-primary" value="保存参数" onclick="savemark()" />
    </div>

    <div id="viewReset" class="infoview" style="overflow: auto; left: 10px; top: 280px; height: calc(100% - 300px); display: none">
      <button id="btn_close" class="btn btn-default" style="margin: 5px 20px">关闭</button>
      <button id="btn_back" class="btn btn-primary" style="margin: 5px 20px; display: none">取消选中</button>
      <ul id="treeOverlays" style="padding: 0"></ul>
    </div>

    <script src="/js/common.js"></script>

    <script src="./map.js"></script>
    <script src="./TilesEditor.js" type="text/javascript"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let tilesObject

      eventTarget.on("tiles3dLayerLoad", function (event) {
        const tiles3dLayer = event.layer
        // 取模型中心点信息
        const locParams = tiles3dLayer.center

        if (locParams.alt < -1000 || locParams.alt > 10000) {
          locParams.alt = 0 // 高度异常数据，自动赋值高度为0
        }

        $("#txt_x").val(Number(locParams.lng.toFixed(6)))
        $("#txt_y").val(Number(locParams.lat.toFixed(6)))
        $("#txt_z").val(Number(locParams.alt.toFixed(6)))

        $("#txt_maximumScreenSpaceError").slider("setValue", tiles3dLayer.tileset.maximumScreenSpaceError)

        if (tiles3dLayer.transform) {
          $("#txt_rotation_z").val(tiles3dLayer.rotation_z.toFixed(1))
          $("#txt_rotation_x").val(tiles3dLayer.rotation_x.toFixed(1))
          $("#txt_rotation_y").val(tiles3dLayer.rotation_y.toFixed(1))

          $("#txt_scale").val(tiles3dLayer.scale || 1)
          $("#txt_axis").val(tiles3dLayer.axis)
        } else {
          updateHeightForSurfaceTerrain(locParams)
        }
      })

      // 根据改变的位置触发不同的事件
      eventTarget.on("changePoition", function (event) {
        $("#txt_x").val(event.center.lng)
        $("#txt_y").val(event.center.lat)
        $("#txt_z").val(event.center.alt)

        $("#txt_rotation_z").val(event.rotation.z)
        $("#txt_rotation_x").val(event.rotation.x)
        $("#txt_rotation_y").val(event.rotation.y)
      })

      eventTarget.on("changeHeight", function (event) {
        $("#txt_z").val(event.alt)
      })

      function initUI(options) {
        changetilesObjectData(false)

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")

          updateDepthTest(val)
        })

        //单击高亮构件
        $("#highlightEnable").change(function () {
          let val = $(this).is(":checked")

          changetilesObjectData()
        })

        //单击popup弹窗
        $("#popupEnable").change(function () {
          let val = $(this).is(":checked")

          changetilesObjectData()
        })

        //滑动条
        $("#txt_maximumScreenSpaceError")
          .slider({ min: 1, max: 30.0, step: 1, value: 8.0 })
          .on("change", (e) => {
            changetilesObjectData()
          })

        $("#txt_opacity")
          .slider({ min: 0.1, max: 1.0, step: 0.1, value: 1.0 })
          .on("change", (e) => {
            changetilesObjectData()
          })

        //树控件
        initSceneTree()

        //加载数据
        showModel($("#txtModel").val())
      }

      function loadTilesModel() {
        showModel($("#txtModel").val())
        changetilesObjectData(false) // 记录历史数据
      }

      function changetilesObjectData(upDate = true) {
        tilesObject = {
          name: "模型名称",
          type: "3dtiles",
          url: $("#txtModel").val(),
          maximumScreenSpaceError: $("#txt_maximumScreenSpaceError").val(), // 【重要】数值加大，能让最终成像模糊
          position: {
            lng: $("#txt_x").val(),
            lat: $("#txt_y").val(),
            alt: $("#txt_z").val()
          },
          rotation: {
            z: $("#txt_rotation_z").val(),
            x: $("#txt_rotation_x").val(),
            y: $("#txt_rotation_y").val()
          },
          scale: $("#txt_scale").val(),
          axis: $("#txt_axis").val() ? $("#txt_axis").val() : undefined,
          proxy: $("#chkProxy").is(":checked") ? "//server.mars3d.cn/proxy/" : undefined, // 代理
          opacity: $("#txt_opacity").val(),
          show: true
        }
        const otherData = { highlightEnable: $("#highlightEnable").is(":checked"), popupEnable: $("#popupEnable").is(":checked") }

        if (upDate) {
          updateModel(tilesObject, otherData)
        }
      }

      function resetInput() {
        $("#txt_opacity").slider("setValue", 1.0)

        $("#highlightEnable").attr("checked", false)
        $("#popupEnable").attr("checked", true)
      }

      function savemark() {
        saveBookmark(tilesObject)
      }

      //==============显示构件树处理==============================
      function initSceneTree() {
        $("#btn_back").click(function (e) {
          tiles3dLayer.tileset.style = undefined
          $(this).hide()
        })
        $("#btn_close").click(function (e) {
          $("#viewReset").hide()
        })
        $("#treeOverlays").on("changed.jstree", function (e, data) {
          let node = data.node.original
          if (node && node.sphere) {
            compModelChange(node.eleid, node.sphere)

            $("#btn_back").show()
          }
        })
      }

      function updateSceneTree() {
        $("#viewReset").hide()
        let url = $("#txtModel").val()

        showCompTree(url)
      }

      eventTarget.on("compTree", function (event) {
        $("#treeOverlays").data("jstree", false).empty()

        $("#treeOverlays").jstree({
          core: {
            data: event.data,
            themes: {
              name: "default-dark",
              dots: true,
              icons: true
            }
          }
        })
        $("#viewReset").show()
      })
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import {
  MarsCollapse,
  MarsCollapsePanel,
  MarsButton,
  MarsPannel,
  MarsCheckbox,
  MarsInput,
  MarsGui,
  MarsTree,
  MarsDialog,
  MarsSwitch
} from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useState, useRef, useEffect, useMemo, useCallback } from "react"
import type { GuiItem } from "@mars/components/MarsUI"

function isHaveChildren(arr: any, index: number) {
  if (!arr.children) {
    return
  }

  const childerens = arr.children
  const childeren: any[] = []
  childerens.forEach((item: any, i: number) => {
    i++
    const childOne = isHaveChildren(item, i)

    childeren.push({
      title: item.name,
      key: index + "-" + i,
      id: item.eleid,
      sphere: item.sphere,
      children: childOne
    })
    return childeren
  })
  return childeren
}

function UIComponent() {
  const marsGuiRef = useRef<any>()
  const marsGuiRef2 = useRef<any>()
  const marsGuiRef3 = useRef<any>()
  const options: GuiItem[] = [
    {
      type: "number",
      field: "txtX",
      label: "经度",
      step: 0.000001,
      value: 0,
      change(value) {
        marsGuiRef.current.updateField("txtX", value)
        updataValue()
      }
    },
    {
      type: "number",
      field: "txtY",
      label: "纬度",
      step: 0.000001,
      value: 0,
      change(value) {
        marsGuiRef.current.updateField("txtY", value)
        updataValue()
      }
    },
    {
      type: "number",
      field: "txtZ",
      label: "高度",
      value: 0,
      extra(data) {
        return (
          <MarsCheckbox
            onChange={(e) => {
              mapWork.updateDepthTest(e.target.checked)
            }}
          >
            深度检测
          </MarsCheckbox>
        )
      },
      change(value) {
        marsGuiRef.current.updateField("txtZ", value)
        updataValue()
      }
    }
  ]
  const options2: GuiItem[] = [
    {
      type: "select",
      field: "axis",
      label: "变换垂直轴",
      value: "",
      options: [
        { value: "", label: "默认" },
        { value: "Z_UP_TO_X_UP", label: "Z轴 -> X轴" },
        { value: "Z_UP_TO_Y_UP", label: "Z轴 -->Y轴" },
        { value: "X_UP_TO_Y_UP", label: "X轴 -->Y轴" },
        { value: "X_UP_TO_Z_UP", label: "X轴 -->Z轴" },
        { value: "Y_UP_TO_X_UP", label: "Y轴 -->X轴" },
        { value: "Y_UP_TO_Z_UP", label: "Y轴 -->Z轴" }
      ],
      change(value) {
        marsGuiRef2.current.updateField("axis", value)
        updataValue()
      }
    },
    {
      type: "number",
      field: "rotationX",
      label: "绕X轴旋转模型",
      step: 0.1,
      value: 0.0,
      change(value) {
        marsGuiRef2.current.updateField("rotationX", value)
        updataValue()
      }
    },
    {
      type: "number",
      field: "rotationY",
      label: "绕Y轴旋转模型",
      step: 0.1,
      value: 0.0,
      change(value) {
        marsGuiRef2.current.updateField("rotationY", value)
        updataValue()
      }
    },
    {
      type: "number",
      field: "rotationZ",
      label: "绕Z轴旋转模型",
      step: 0.1,
      value: 0.0,
      change(value) {
        marsGuiRef2.current.updateField("rotationZ", value)
        updataValue()
      }
    }
  ]
  // 其他参数
  const options3: GuiItem[] = [
    {
      type: "number",
      field: "scale",
      label: "缩放比例",
      step: 0.1,
      value: 1.0,
      change(value) {
        marsGuiRef3.current.updateField("scale", value)
        updataValue()
      }
    },
    {
      type: "slider",
      field: "maximumScreenSpaceError",
      label: "显示精度",
      value: 1,
      min: 0.1,
      max: 3,
      step: 0.1,
      change(value) {
        marsGuiRef3.current.updateField("maximumScreenSpaceError", value)
        updataValue()
      }
    },
    {
      type: "slider",
      field: "opacity",
      label: "透明度",
      value: 1,
      min: 0.1,
      max: 1,
      step: 0.1,
      change(value) {
        marsGuiRef3.current.updateField("opacity", value)
        updataValue()
      }
    }
  ]

  const [inputUrl, setInputUrl] = useState("//data.mars3d.cn/3dtiles/max-fsdzm/tileset.json")
  const [agent, setAgent] = useState(false)
  const [highlightEnable, setHighlightEnable] = useState(false)
  const [popupEnable, setPopupEnable] = useState(true)

  const [treeData, setTree] = useState<any[]>()
  const [expandedKeys, setExpandedKeys] = useState<any[]>([]) // 默认展开的节点
  const [checkedKeys, setCheckedKeys] = useState<any[]>([]) // 默认勾选的节点
  const [cancelTree, setCancelTree] = useState(false)

  const updataValue = useCallback(
    (otherData = { popupEnable, highlightEnable }) => {
      const data = marsGuiRef.current.getValues()
      const data2 = marsGuiRef2.current.getValues()
      const data3 = marsGuiRef3.current.getValues()

      const data4 = {
        name: "模型名称",
        type: "3dtiles",
        url: inputUrl,
        maximumScreenSpaceError: data3.maximumScreenSpaceError, // 【重要】数据加大，能让最终成像变模糊
        position: {
          lng: data.txtX,
          lat: data.txtY,
          alt: data.txtZ
        },
        rotation: {
          z: data2.rotationZ,
          x: data2.rotationX,
          y: data2.rotationY
        },
        scale: data3.scale,
        depthTestAgainstTerrain: data.depthTestAgainstTerrain,
        axis: data2.axis ? data2.axis : undefined, // 变换垂直轴
        proxy: agent ? "//server.mars3d.cn/proxy/" : undefined, // 代理
        opacity: data3.opacity,
        show: true
      }

      mapWork.updateModel(data4, otherData)
      return data4
    },
    [agent, inputUrl, popupEnable, highlightEnable]
  )

  useEffect(() => {
    setTimeout(() => {
      mapWork.showModel(inputUrl)
    }, 1000)
  }, [inputUrl])

  const checkedChange = useCallback((keys: any, item: any) => {
    setCheckedKeys(keys)
    mapWork.compModelChange(item.node.id, item.node.sphere)
  }, [])

  useMemo(() => {
    mapWork.eventTarget.on("tiles3dLayerLoad", function (event: any) {
      const tiles3dLayer = event.layer
      // 取模型中心点信息
      const locParams = tiles3dLayer.center

      if (locParams.alt < -1000 || locParams.alt > 10000) {
        locParams.alt = 0 // 高度异常数据，自动赋值高度为0
      }

      marsGuiRef.current.updateField("txtX", locParams.lng.toFixed(6))
      marsGuiRef.current.updateField("txtY", locParams.lat.toFixed(6))
      marsGuiRef.current.updateField("txtZ", locParams.alt.toFixed(6))

      marsGuiRef2.current.updateField("maximumScreenSpaceError", tiles3dLayer.tileset.maximumScreenSpaceError)

      if (tiles3dLayer.transform) {
        marsGuiRef2.current.updateField("rotationX", tiles3dLayer.rotation_x.toFixed(1))
        marsGuiRef2.current.updateField("rotationY", tiles3dLayer.rotation_y.toFixed(1))
        marsGuiRef2.current.updateField("rotationZ", tiles3dLayer.rotation_z.toFixed(1))
        marsGuiRef2.current.updateField("axis", tiles3dLayer.axis)

        marsGuiRef3.current.updateField("scale", tiles3dLayer.scale || 1)
      } else {
        mapWork.updateHeightForSurfaceTerrain(locParams)
      }
    })

    mapWork.eventTarget.on("compTree", function (event: any) {
      const data = event.data
      const expandedKeys = []
      data.forEach((item: any, index: number) => {
        const childeren = isHaveChildren(item, index)

        setTree([
          {
            title: item.name,
            key: index,
            id: item.eleid,
            sphere: item.sphere,
            children: childeren
          }
        ])
        expandedKeys.push(index)
      })
      setExpandedKeys(expandedKeys)
    })

    // 根据改变的位置触发不同的事件
    mapWork.eventTarget.on("changePoition", function (event: any) {
      marsGuiRef.current.updateField("txtX", event.center.lng)
      marsGuiRef.current.updateField("txtY", event.center.lat)
      marsGuiRef.current.updateField("txtZ", event.center.alt)

      marsGuiRef2.current.updateField("rotationX", event.rotation.x)
      marsGuiRef2.current.updateField("rotationY", event.rotation.y)
      marsGuiRef2.current.updateField("rotationZ", event.rotation.z)
    })

    mapWork.eventTarget.on("changeHeight", function (event: any) {
      marsGuiRef.current.updateField("txtZ", event.alt)
    })
  }, [])

  return (
    <>
      <MarsPannel visible={true} right="10" top="5" width={400}>
        <MarsCollapse collapsible={"header"} defaultActiveKey={["1", "2", "3", "4"]}>
          <MarsCollapsePanel
            key="1"
            header="模型URL地址"
            extra={
              <MarsButton
                onClick={() => {
                  setCancelTree(true)
                  mapWork.showCompTree(inputUrl)
                }}
              >
                查看构件
              </MarsButton>
            }
          >
            <Space wrap>
              <span className="mars-pannel-item-label">模型URL:</span>
              <MarsInput
                style={{ width: "280px" }}
                defaultValue={inputUrl}
                onChange={(e) => {
                  setInputUrl(e + "")
                }}
              ></MarsInput>

              <MarsButton
                onClick={() => {
                  mapWork.showModel(inputUrl)

                  marsGuiRef3.current.updateField("opacity", 1)
                  setHighlightEnable(false)
                  setPopupEnable(true)
                }}
              >
                加载模型
              </MarsButton>
              <MarsCheckbox
                onChange={(e) => {
                  setAgent(e.target.checked)
                }}
              >
                使用代理
              </MarsCheckbox>
            </Space>
          </MarsCollapsePanel>
          <MarsCollapsePanel
            key="2"
            header="模型位置"
            extra={
              <MarsButton
                onClick={() => {
                  mapWork.locate()
                }}
              >
                定位至模型
              </MarsButton>
            }
          >
            <MarsGui options={options} formProps={{ labelCol: { span: 7 } }} ref={marsGuiRef}></MarsGui>
          </MarsCollapsePanel>
          <MarsCollapsePanel key="3" header="模型方向">
            <MarsGui options={options2} formProps={{ labelCol: { span: 7 } }} ref={marsGuiRef2}></MarsGui>
          </MarsCollapsePanel>
          <MarsCollapsePanel key="4" header="其他参数">
            <MarsGui options={options3} formProps={{ labelCol: { span: 7 } }} ref={marsGuiRef3}></MarsGui>
            <Space>
              <span>单击高亮构件:</span>
              <MarsSwitch
                checked={highlightEnable}
                onChange={(data) => {
                  setHighlightEnable(data)
                  updataValue({ highlightEnable: data, popupEnable })
                }}
              ></MarsSwitch>

              <span>单击popup弹窗:</span>
              <MarsSwitch
                checked={popupEnable}
                onChange={(data) => {
                  setPopupEnable(data)
                  updataValue({ popupEnable: data, highlightEnable })
                }}
              ></MarsSwitch>
            </Space>

            <div className="f-tac f-pdg-10-t">
              <MarsButton
                onClick={() => {
                  mapWork.saveBookmark(updataValue())
                }}
              >
                保存参数
              </MarsButton>
            </div>
          </MarsCollapsePanel>
        </MarsCollapse>
      </MarsPannel>
      <MarsDialog
        onClose={() => {
          setCancelTree(false)
        }}
        visible={cancelTree}
        title="查看控件"
        left="60"
        top="10"
        bottom={40}
        maxHeight={800}
      >
        <MarsButton
          onClick={() => {
            mapWork.checkedTree()
            setCheckedKeys([])
          }}
        >
          取消选中
        </MarsButton>
        <MarsTree
          treeData={treeData}
          onExpand={(expandedKeysValue) => setExpandedKeys(expandedKeysValue)}
          checkedKeys={checkedKeys}
          expandedKeys={expandedKeys}
          onCheck={checkedChange}
        ></MarsTree>
      </MarsDialog>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <div class="infoView-content">
      <a-form :label-col="labelCol">
        <a-collapse collapsible="header" :defaultActiveKey="['1', '2', '3', '4']">
          <a-collapse-panel key="1" header="模型URL地址">
            <template #extra>
              <mars-button @click="showCompTree">查看构件</mars-button>
            </template>
            <div class="f-mb">
              <span>模型URL地址: </span> &nbsp;&nbsp;
              <mars-input v-model:value="formState.txtModel" style="width: 100%"></mars-input>
            </div>

            <div class="f-mb">
              <mars-button @click="showModel">加载模型</mars-button> &nbsp;&nbsp;
              <a-checkbox v-model:checked="formState.chkProxy">使用代理</a-checkbox>
            </div>
          </a-collapse-panel>

          <a-collapse-panel key="2" header="模型位置">
            <template #extra>
              <mars-button @click="locateToModel">定位至模型</mars-button>
            </template>
            <a-form-item label="经度">
              <mars-input-number v-model:value="formState.txtX" :step="0.000001" @change="formStateChange" style="width: 100%" />
            </a-form-item>
            <a-form-item label="纬度">
              <mars-input-number v-model:value="formState.txtY" :step="0.000001" @change="formStateChange" style="width: 100%" />
            </a-form-item>

            <a-form-item label="高度">
              <a-row :gutter="10">
                <a-col :span="14">
                  <mars-input-number v-model:value="formState.txtZ" :step="0.1" @change="formStateChange" />
                </a-col>
                <a-col :span="10">
                  <a-checkbox v-model:checked="formState.depthTestAgainstTerrain" @change="updateDepthTest">深度检测</a-checkbox>
                </a-col>
              </a-row>
            </a-form-item>
          </a-collapse-panel>

          <a-collapse-panel key="3" header="模型方向">
            <a-form-item label="变换垂直轴">
              <mars-select v-model:value="formState.axis" @change="formStateChange" :options="axisOptions"></mars-select>
            </a-form-item>
            <a-form-item label="绕X轴旋转模型">
              <mars-input-number v-model:value="formState.rotationX" :step="0.1" @change="formStateChange" style="width: 100%" />
            </a-form-item>
            <a-form-item label="绕Y轴旋转模型">
              <mars-input-number v-model:value="formState.rotationY" :step="0.1" @change="formStateChange" style="width: 100%" />
            </a-form-item>
            <a-form-item label="绕Z轴旋转模型">
              <mars-input-number v-model:value="formState.rotationZ" :step="0.1" @change="formStateChange" style="width: 100%" />
            </a-form-item>
          </a-collapse-panel>

          <a-collapse-panel key="4" header="其他参数">
            <a-form-item label="缩放比例">
              <mars-input-number v-model:value="formState.scale" :step="0.1" @change="formStateChange" />
            </a-form-item>
            <a-form-item label="显示精度">
              <mars-slider :min="1" :max="30" v-model:value="formState.maximumScreenSpaceError" @change="formStateChange" />
            </a-form-item>
            <a-form-item label="透明度">
              <mars-slider :min="0.1" :max="1" :step="0.1" v-model:value="formState.opacity" @change="formStateChange" />
            </a-form-item>
            <a-form-item label="单击高亮构件">
              <mars-switch v-model:checked="formState.highlightEnable" @change="formStateChange" />
              <span class="popup-notification">
                单击Popup弹窗:
                <mars-switch v-model:checked="formState.popupEnable" @change="formStateChange" />
              </span>
            </a-form-item>
          </a-collapse-panel>
        </a-collapse>

        <div class="f-tac">
          <a-space>
            <mars-button @click="saveBookmark">保存参数</mars-button>
          </a-space>
        </div>
      </a-form>
    </div>
  </mars-dialog>

  <mars-dialog left="10" top="10" bottom="40" width="350" title="查看控件" v-model:visible="showCompModel">
    <mars-button v-show="cancelTree" @click="checkedTree">取消选中</mars-button>
    <mars-tree @select="compModelChange" v-model:expandedKeys="expandedKeys" :tree-data="treeData">
      <template #title="{ title }">
        <span>{{ title }}</span>
      </template>
    </mars-tree>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  txtModel: string
  chkProxy: boolean
  txtX: number
  txtY: number
  txtZ: number
  depthTestAgainstTerrain: boolean
  rotationZ: number
  rotationX: number
  rotationY: number
  scale: number
  axis: string
  maximumScreenSpaceError: number
  opacity: number
  highlightEnable: boolean
  popupEnable: boolean
}

const formState = reactive<FormState>({
  txtModel: "//data.mars3d.cn/3dtiles/max-fsdzm/tileset.json",
  chkProxy: false,
  txtX: 0,
  txtY: 0,
  txtZ: 0,
  depthTestAgainstTerrain: false,
  rotationZ: 0.0,
  rotationX: 0.0,
  rotationY: 0.0,
  scale: 1,
  axis: "",
  maximumScreenSpaceError: 8,
  opacity: 1,
  highlightEnable: false,
  popupEnable: true
})

const axisOptions = [
  { value: "", label: "默认" },
  { value: "Z_UP_TO_X_UP", label: "Z轴 -> X轴" },
  { value: "Z_UP_TO_Y_UP", label: "Z轴 -->Y轴" },
  { value: "X_UP_TO_Y_UP", label: "X轴 -->Y轴" },
  { value: "X_UP_TO_Z_UP", label: "X轴 -->Z轴" },
  { value: "Y_UP_TO_X_UP", label: "Y轴 -->X轴" },
  { value: "Y_UP_TO_Z_UP", label: "Y轴 -->Z轴" }
]

const labelCol = { style: { width: "100px" } }

// 初始化界面
onMounted(() => {
  mapWork.showModel(formState.txtModel)
})

mapWork.eventTarget.on("tiles3dLayerLoad", function (event: any) {
  const tiles3dLayer = event.layer

  const locParams = tiles3dLayer.center // 取模型中心点信息
  if (locParams.alt < -1000 || locParams.alt > 10000) {
    locParams.alt = 0 // 高度异常数据，自动赋值高度为0
  }

  formState.txtX = Number(locParams.lng.toFixed(6))
  formState.txtY = Number(locParams.lat.toFixed(6))
  formState.txtZ = Number(locParams.alt.toFixed(6))

  formState.maximumScreenSpaceError = tiles3dLayer.tileset.maximumScreenSpaceError

  if (tiles3dLayer.transform) {
    formState.rotationX = Number(tiles3dLayer.rotation_x.toFixed(1))
    formState.rotationY = Number(tiles3dLayer.rotation_y.toFixed(1))
    formState.rotationZ = Number(tiles3dLayer.rotation_z.toFixed(1))
    formState.scale = tiles3dLayer.scale || 1
    formState.axis = tiles3dLayer.axis
  } else {
    mapWork.updateHeightForSurfaceTerrain(locParams)
  }
})

// 根据改变的位置触发不同的事件
mapWork.eventTarget.on("changePoition", function (event: any) {
  formState.txtX = event.center.lng
  formState.txtY = event.center.lat
  formState.txtZ = event.center.alt

  formState.rotationX = event.rotation.x
  formState.rotationY = event.rotation.y
  formState.rotationZ = event.rotation.z
})
mapWork.eventTarget.on("changeHeight", function (event: any) {
  formState.txtZ = event.alt
})

/**
 * UI面板参数 转为  图层API参数
 * @param {object} formState 面板改变的值
 * @return {object} params  模型的参数
 */
function getLayerOptions() {
  const params = {
    name: "模型名称",
    type: "3dtiles",
    url: formState.txtModel,
    maximumScreenSpaceError: formState.maximumScreenSpaceError, // 【重要】数值加大，能让最终成像变模糊
    position: {
      lat: formState.txtY,
      lng: formState.txtX,
      alt: formState.txtZ
    },
    rotation: {
      x: formState.rotationX,
      y: formState.rotationY,
      z: formState.rotationZ
    },
    scale: formState.scale,
    axis: formState.axis ? formState.axis : undefined,
    proxy: formState.chkProxy ? "//server.mars3d.cn/proxy/" : undefined,
    opacity: formState.opacity,
    show: true
  }
  return params
}

const showModel = () => {
  mapWork.showModel(formState.txtModel)

  formState.opacity = 1
  formState.highlightEnable = false
  formState.popupEnable = true
}
const formStateChange = () => {
  mapWork.updateModel(getLayerOptions(), formState)
}
const updateDepthTest = () => {
  mapWork.updateDepthTest(formState.depthTestAgainstTerrain)
}

const locateToModel = () => {
  mapWork.locate()
}

const saveBookmark = () => {
  mapWork.saveBookmark(getLayerOptions())
}

// 查看构件
const treeData = ref<any[]>()
const expandedKeys = ref<any[]>([])

const showCompModel = ref(false)
const showCompTree = () => {
  showCompModel.value = true
  mapWork.showCompTree(formState.txtModel)
}
mapWork.eventTarget.on("compTree", function (event: any) {
  const data = event.data

  data.forEach((item: any, index: number) => {
    const childeren = isHaveChildren(item, index)

    treeData.value = [
      {
        title: item.name,
        key: index,
        id: item.eleid,
        sphere: item.sphere,
        children: childeren
      }
    ]
    expandedKeys.value.push(index) // 默认展开
  })
})

function isHaveChildren(arr: any, index: number) {
  if (!arr.children) {
    return
  }

  const childerens = arr.children
  const childeren: any[] = []
  childerens.forEach((item: any, i: number) => {
    i++
    const childOne = isHaveChildren(item, i)

    childeren.push({
      title: item.name,
      key: index + "-" + i,
      id: item.eleid,
      sphere: item.sphere,
      children: childOne
    })
    return childeren
  })
  return childeren
}

// 选中节点
const cancelTree = ref(false)
const compModelChange = (_selectedKeys: any, selected: any) => {
  cancelTree.value = true
  mapWork.compModelChange(selected.node.id, selected.node.sphere)
}

const checkedTree = () => {
  cancelTree.value = false
  mapWork.checkedTree()
}
</script>
<style scoped lang="less">
.infoView-content {
  width: 345px;
}

.ant-input {
  width: 240px;
}

.popup-notification {
  margin-left: 8px;
}
</style>

```

