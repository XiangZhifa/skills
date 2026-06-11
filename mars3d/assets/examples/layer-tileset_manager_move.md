# 模型位置XYZ平移(不贴球面)

> **分类路径**: 3DTiles三维模型 > 模型编辑控制  
> **Main 路径**: `layer-tileset/manager/move`  
> **缩略图**: `layer3d-manager-move.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.css` | 46 |
| `index.html` | 6394 |
| `index.tsx` | 3655 |
| `index.vue` | 3649 |
| `map.js` | 2279 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tiles3dLayer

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
  removeLayer()
}

function removeLayer() {
  if (tiles3dLayer) {
    map.basemap = 2021 // 切换到默认卫星底图

    map.removeLayer(tiles3dLayer, true)
    tiles3dLayer = null
  }
}

// 是否有地形
export function chkHasTerrain(isStkTerrain) {
  map.hasTerrain = isStkTerrain
}

// 深度检测
export function chkTestTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
}

// 当前页面业务相关
export function showModel(modelUrl) {
  removeLayer()
  if (!modelUrl) {
    return
  }

  tiles3dLayer = new mars3d.layer.TilesetLayer({
    url: modelUrl,
    maximumScreenSpaceError: 1,

    // 高亮时的样式
    highlight: {
      type: mars3d.EventType.click, // 默认为鼠标移入高亮，也可以指定click单击高亮
      color: "#00FF00"
    },
    popup: "all",
    flyTo: true
  })
  map.addLayer(tiles3dLayer)

  // 加载完成事件
  tiles3dLayer.on(mars3d.EventType.load, function (event) {
    console.log("模型加载完成", event)
  })
}

export function setTranslation(x, y, z) {
  const translation = Cesium.Cartesian3.fromArray([x, y, z])
  tiles3dLayer.tileset.modelMatrix = Cesium.Matrix4.fromTranslation(translation)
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
    <title>模型位置XYZ平移(不贴球面) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,admui,mars3d,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview infoview-right">
      <div style="width: 100%; text-align: center; font-size: 16px">3dtile模型移动(只适合小范围内的偏移 笛卡尔坐标方向，非贴球面)</div>

      <table class="mars-table">
        <tr>
          <td>模型URL：</td>
          <td colspan="3">
            <input id="txtModel" type="text" value="//data.mars3d.cn/3dtiles/qx-dyt/tileset.json" class="form-control" style="width: 450px" />
          </td>
          <td>
            <input type="button" class="btn btn-primary" value="加载模型" onclick="showMd()" />
          </td>
        </tr>
        <tr>
          <td>设置移动步长：</td>
          <td>
            <div class="btn-group" role="group">
              <input type="button" class="benStep btn btn-primary" value="0.1" />
              <input type="button" class="benStep btn btn-primary active" value="1" />
              <input type="button" class="benStep btn btn-primary" value="10" />
              <input type="button" class="benStep btn btn-primary" value="100" />
            </div>
          </td>
          <td>按步长移动：</td>
          <td>
            <input type="button" value="x+" onclick="change(0)" />
            <input type="button" value="x-" onclick="change(1)" />
            <input type="button" value="y+" onclick="change(2)" />
            <input type="button" value="y-" onclick="change(3)" />
            <input type="button" value="z+" onclick="change(4)" />
            <input type="button" value="z-" onclick="change(5)" />
          </td>
          <td></td>
        </tr>
      </table>

      <div class="col col-sm-12">
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkTestTerrain" class="styled" type="checkbox" />
          <label for="chkTestTerrain"> 深度检测 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkHasTerrain" class="styled" type="checkbox" checked />
          <label for="chkHasTerrain"> 是否有地形 </label>
        </div>
        <div class="inline" style="margin-left: 50px">
          当前偏移量：
          <label id="lbl-result"></label>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式
      let url = "//data.mars3d.cn/3dtiles/qx-dyt/tileset.json"
      function initUI(options) {
        setTimeout(() => {
          showModel(url)
        }, 1000)

        $("#chkHasTerrain").change(function () {
          let isStkTerrain = $(this).is(":checked")
          chkHasTerrain(isStkTerrain)
        })

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          chkTestTerrain(val)
        })

        $(".benStep").click(function () {
          $(".active").removeClass("active")
          $(this).addClass("active")

          step = Number($(this).val())
        })

        // url传入模型地址
        const modelUrl = localStorage.getItem("3dtiles_move")
        if (modelUrl) {
          // 历史记录模型地址
          url = modelUrl
          $("#txtModel").val(url)
        } else {
          url = "//data.mars3d.cn/3dtiles/qx-dyt/tileset.json"
          $("#txtModel").val(url)
        }
      }

      let x = 0
      let y = 0
      let z = 0
      let step = 1

      //当前页面业务相关
      function showMd() {
        url = $("#txtModel").val()
        localStorage.setItem("3dtiles_move", url)
        showModel(url)
      }

      function change(type) {
        switch (type) {
          default:
          case 0:
            x += step
            break
          case 1:
            x -= step
            break
          case 2:
            y += step
            break
          case 3:
            y -= step
            break
          case 4:
            z += step
            break
          case 5:
            z -= step
            break
        }
        $("#lbl-result").html("x:" + x.toFixed(1) + " y:" + y.toFixed(1) + " z:" + z.toFixed(1))

        //创建平移矩阵方法二

        setTranslation(x, y, z)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsInput, MarsButton, MarsCheckbox, MarsRadio, MarsRadioGroup } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useEffect, useState } from "react"
import * as mapWork from "./map.js"
import "./index.css"

let url = ""
let x = 0
let y = 0
let z = 0
let step = 1

// 改变URL
const urlChange = (e) => {
  url = e.target.value
}

const showModel = () => {
  localStorage.setItem("3dtiles_move", url)
  mapWork.showModel(url)
}

function UIComponent() {
  const [result, setResult] = useState("")

  useEffect(() => {
    // url传入模型地址
    const modelUrl = localStorage.getItem("3dtiles_move")
    if (modelUrl) {
      // 历史记录模型地址
      url = modelUrl
    } else {
      url = "//data.mars3d.cn/3dtiles/qx-dyt/tileset.json"
    }

    mapWork.showModel(url)
  }, [])

  const moveModel = (type: number) => {
    switch (type) {
      case 0:
        x += step
        break
      case 1:
        x -= step
        break
      case 2:
        y += step
        break
      case 3:
        y -= step
        break
      case 4:
        z += step
        break
      case 5:
        z -= step
        break
      default:
    }

    const offset = "x:" + x.toFixed(1) + " y:" + y.toFixed(1) + " z:" + z.toFixed(1)
    setResult(offset)
    mapWork.setTranslation(x, y, z)
  }

  return (
    <MarsPannel visible={true} top={10} right={10} height={210}>
      <div className="f-mb">
        <span>3dtile模型移动(只适合小范围内的偏移 笛卡尔坐标方向，非贴球面)</span>
      </div>

      <div className="f-mb">
        <span className="mars-pannel-item-label">模型URL:</span>
        <Space>
          <MarsInput defaultValue="//data.mars3d.cn/3dtiles/qx-dyt/tileset.json" onChange={urlChange}></MarsInput>
          <MarsButton onClick={showModel}>加载模型</MarsButton>
        </Space>
      </div>

      <div className="f-mb">
        <span className="mars-pannel-item-label">设置移动步长:</span>
        <MarsRadioGroup
          onChange={(e) => {
            step = e.target.value
          }}
          defaultValue={1}
        >
          <MarsRadio value={0.1}>0.1</MarsRadio>
          <MarsRadio value={1}>1</MarsRadio>
          <MarsRadio value={10}>10</MarsRadio>
          <MarsRadio value={100}>100</MarsRadio>
        </MarsRadioGroup>
      </div>
      <div className="f-mb">
        <span className="mars-pannel-item-label">按步长移动:</span>
        <Space>
          <MarsButton onClick={() => moveModel(0)}>x+</MarsButton>
          <MarsButton onClick={() => moveModel(1)}>x-</MarsButton>
          <MarsButton onClick={() => moveModel(2)}>y+</MarsButton>
          <MarsButton onClick={() => moveModel(3)}>y-</MarsButton>
          <MarsButton onClick={() => moveModel(4)}>z+</MarsButton>
          <MarsButton onClick={() => moveModel(5)}>z-</MarsButton>
        </Space>
      </div>
      <div className="f-mb">
        <Space>
          <span className="mars-pannel-item-label">当前偏移量:</span>
          <span>{result || "x:0.0 y:0.0 z:0.0"}</span>
        </Space>
      </div>

      <div className="f-tac">
        <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkHasTerrain(e.target.checked)}>
          是否有地形
        </MarsCheckbox>
        <MarsCheckbox defaultChecked={false} onChange={(e) => mapWork.chkTestTerrain(e.target.checked)}>
          是否深度检测
        </MarsCheckbox>
      </div>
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
      <span>3dtile模型移动(只适合小范围内的偏移 笛卡尔坐标方向，非贴球面)</span>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">模型URL:</span>
        <mars-input class="model-input" v-model:value="url"></mars-input>
        <mars-button class="model-button" @click="showModel">加载模型</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span>设置移动步长:</span>
        <mars-button @click="getValue(0.1)" value="">0.1</mars-button>
        <mars-button @click="getValue(1)" value="1">1</mars-button>
        <mars-button @click="getValue(10)" value="10">10</mars-button>
        <mars-button @click="getValue(100)" value="100">100</mars-button>
      </a-space>
    </div>

    <div class="f-mb">
      <a-space>
        <span class="mars-pannel-item-label">按步长移动:</span>
        <mars-button @click="moveModel(0)">x+</mars-button>
        <mars-button @click="moveModel(1)">x-</mars-button>

        <mars-button @click="moveModel(2)">y+</mars-button>
        <mars-button @click="moveModel(3)">y-</mars-button>

        <mars-button @click="moveModel(4)">z+</mars-button>
        <mars-button @click="moveModel(5)">z-</mars-button>
      </a-space>
    </div>

    <div>
      <a-space> <span class="mars-pannel-item-label">当前偏移量: </span>{{ result }} </a-space>
    </div>

    <div>
      <a-space>
        <span class="mars-pannel-item-label"></span>
        <a-checkbox @change="chkHasTerrain" v-model:checked="enableHasTerrain">是否有地形</a-checkbox>
        <a-checkbox @change="chkTestTerrain" v-model:checked="enableTestTerrain">是否深度检测</a-checkbox>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import * as mapWork from "./map.js"

const url = ref<any>()

const result = ref<string>("x:0.0" + " y:0.0" + " z:0.0")

const enableHasTerrain = ref<boolean>(false)

const enableTestTerrain = ref<boolean>(false)

onMounted(() => {
  // url传入模型地址
  const modelUrl = localStorage.getItem("3dtiles_move")
  if (modelUrl) {
    // 历史记录模型地址
    url.value = modelUrl
  } else {
    url.value = "//data.mars3d.cn/3dtiles/qx-dyt/tileset.json"
  }

  setTimeout(() => {
    mapWork.showModel(url.value)
  }, 1000)
})

// 加载模型
const showModel = () => {
  localStorage.setItem("3dtiles_move", url.value)
  mapWork.showModel(url.value)
}

let x = 0
let y = 0
let z = 0
let step = 1

const moveModel = (type: number) => {
  switch (type) {
    case 0:
      x += step
      break
    case 1:
      x -= step
      break
    case 2:
      y += step
      break
    case 3:
      y -= step
      break
    case 4:
      z += step
      break
    case 5:
      z -= step
      break
    default:
  }

  result.value = "x:" + x.toFixed(1) + " y:" + y.toFixed(1) + " z:" + z.toFixed(1)
  mapWork.setTranslation(x, y, z)
}

// 是否有地形
const chkHasTerrain = () => {
  mapWork.chkHasTerrain(enableHasTerrain.value)
}

// 深度检测
const chkTestTerrain = () => {
  mapWork.chkTestTerrain(enableTestTerrain.value)
}

//  设置步长
const getValue = (val: number) => {
  step = val
}
</script>
<style scoped lang="less">
.mars-pannel-item-label {
  width: 83px;
}

.model-input {
  width: 145%;
}

.model-button {
  margin-left: 75px;
}
</style>

```

