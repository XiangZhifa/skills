# gltf模型标绘(含参数编辑)

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `layer-graphic/draw/draw-model`  
> **缩略图**: `layerg-draw-draw-model.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6280 |
| `index.tsx` | 3377 |
| `index.vue` | 4166 |
| `map.js` | 3136 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphicLayer // 矢量图层对象

export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.516143, lng: 117.282937, alt: 46242, heading: 2, pitch: -49 }
  }
}

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  map.fixedLight = true // 固定光照，避免gltf模型随时间存在亮度不一致。

  graphicLayer = new mars3d.layer.GraphicLayer({
    hasEdit: true,
    isAutoEditing: true // 绘制完成后是否自动激活编辑
  })
  map.addLayer(graphicLayer)

  // 在layer上绑定监听事件
  graphicLayer.on(mars3d.EventType.click, function (event) {
    console.log("监听layer，单击了矢量对象", event)
  })

}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

export function startDrawModel(url, isProxy) {
  if (isProxy) {
    url = "//server.mars3d.cn/proxy/" + url
  }

  graphicLayer.startDraw({
    type: "model",
    drawShow: true, // 绘制时，是否显示模型，可避免在3dtiles上拾取坐标存在问题。
    style: {
      url: url,
      scale: 1
    }
  })
}



// 地形
export function chkHasTerrain(isStkTerrain) {
  map.hasTerrain = isStkTerrain
}

// 深度检测
export function chkTestTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
  if (val) {
    globalMsg("深度监测打开后，您将无法看到地下或被地形遮挡的对象。")
  }
}

export function onlyPickModelPosition(val) {
  map.onlyPickModelPosition = val // 控制鼠标只取模型上的点，忽略地形上的点的拾取
}

/**
 *打开geojson文件
 *
 * @export
 * @param {FileInfo} file 文件名称
 * @returns {void} 无
 */
export function openGeoJSON(file) {
  const fileName = file.name
  const fileType = fileName?.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()

  if (fileType === "json" || fileType === "geojson") {
    const reader = new FileReader()
    console.log("reader")
    console.log(reader)
    reader.readAsText(file, "UTF-8")
    reader.onloadend = function (e) {
      const json = this.result
      graphicLayer.loadGeoJSON(json, {
        flyTo: true
      })
    }
  } else {
    globalMsg("暂不支持 " + fileType + " 文件类型的数据！")
  }
}

export function saveGeoJSON() {
  if (graphicLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  const geojson = graphicLayer.toGeoJSON()
  mars3d.Util.downloadFile("我的标注.json", JSON.stringify(geojson))
}

```


## index.html

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- 标题及搜索关键字 -->

    <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
    <title>gltf模型标绘(含参数编辑) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-checkbox,layer,toastr,haoutil,mars3d,mars3d-widget,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview div {
        margin-bottom: 5px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div>
        模型URL：
        <input id="txtModel" type="text" value="//data.mars3d.cn/gltf/mars/feiji.glb" class="form-control" style="width: 350px" />

        <div class="checkbox checkbox-primary checkbox-inline" title="解决跨域问题">
          <input id="chkProxy" class="styled" type="checkbox" />
          <label for="chkProxy"> 代理 </label>
        </div>
        <input type="button" class="btn btn-primary" title="单击后在地图上点选位置即可" value="标绘" onclick="drawModel()" />
      </div>
      <div>
        <div class="checkbox checkbox-primary checkbox-inline" style="margin-left: 10px">
          <input id="chkHasTerrain" class="styled" type="checkbox" checked />
          <label for="chkHasTerrain"> 地形 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline">
          <input id="chkTestTerrain" class="styled" type="checkbox" />
          <label for="chkTestTerrain"> 深度检测 </label>
        </div>
        <div class="checkbox checkbox-primary checkbox-inline" title="屏蔽拾取地形坐标，避免穿透3dtiles模型">
          <input id="chk_onlyPickModelPosition" class="styled" type="checkbox" />
          <label for="chk_onlyPickModelPosition"> 仅在3dtiles上标绘 </label>
        </div>

        <input id="btnImpFile" type="button" class="btn btn-primary" value="打开" onclick="saveGeoJSON()" />
        <input id="btnSave" type="button" class="btn btn-primary" value="保存" />
        <input id="input_plot_file" type="file" accept=".json,.geojson" style="display: none" />
        <input type="button" class="btn btn-danger" value="清除" onclick="deleteAll()" />
      </div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>
    <script src="/js/graphic_layer_state.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let graphicLayer

      function initUI(options) {
        bindAttributePannel()

        let url = haoutil.system.getRequestByName("url")
        if (url) {
          //url传入模型地址
          $("#txtModel").val(url)
        } else {
          //显示历史数据
          localforage.getItem("draw_gltf").then(function (value) {
            if (value) {
              $("#txtModel").val(value)
            }
          })
        }

        let globe = map.scene.globe

        $("#chkHasTerrain").change(function () {
          let isStkTerrain = $(this).is(":checked")
          chkHasTerrain(isStkTerrain)
        })

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          chkTestTerrain(val)
        })

        $("#chk_onlyPickModelPosition").change(function () {
          let val = $(this).is(":checked")
          onlyPickModelPosition(val)
        })

        // //编辑修改了模型
        // graphicLayer.on(
        //   [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
        //   function (e) {
        //     let graphic = e.graphic
        //
        //   }
        // )

        // //停止编辑修改模型
        // graphicLayer.on([mars3d.EventType.editStop, mars3d.EventType.removeGraphic], function (e) {
        //   stopEditing()
        // })

        $("#btnSave").click(function () {
          let strResult = graphicLayer.toGeoJSON()
          if (strResult == null) {
            layer.msg("当前没有标注任何数据，无需保存！")
            return
          }
          haoutil.file.downloadFile("模型标绘.json", JSON.stringify(strResult))
        })

        $("#input_plot_file").change(function (e) {
          let file = this.files[0]
          openGeoJSON(file)
        })

        $("#btnImpFile").click(function () {
          $("#input_plot_file").click()
        })

        graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
          let val = $("#chkHasEdit").is(":checked")
          if (val) {
            showEditor(e)
          }
        })
        // 修改了矢量数据
        graphicLayer.on(
          [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
          function (e) {
            let val = $("#chkHasEdit").is(":checked")
            if (val) {
              showEditor(e)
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

      function deleteAll() {
        graphicLayer.clear()
      }

      function drawModel() {
        let url = $("#txtModel").val()
        localforage.setItem("draw_gltf", url)

        let isProxy = $("#chkProxy").is(":checked")
        if (isProxy) {
          url = "//server.mars3d.cn/proxy/" + url
        }
        startDrawModel(url, isProxy)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsCheckbox, MarsForm, MarsFormItem, MarsInput, MarsPannel } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useEffect, useState, useCallback } from "react"
import { Space, Upload } from "antd"
import { disable, activate, isActive, updateWidget } from "@mars/widgets/common/store/widget"

// *****************************属性面板***************************//

function UIComponent() {
  const [isProxy, setIsProxy] = useState(false)
  const [modelUrl, setModelUrl] = useState("//data.mars3d.cn/gltf/mars/feiji.glb")

  const showEditor = useCallback(
    (e: any) => {
      const graphic = e.graphic
      if (!graphic._conventStyleJson) {
        graphic.options.style = graphic.toJSON().style // 因为示例中的样式可能有复杂对象，需要转为单个json简单对象
        graphic._conventStyleJson = true // 只处理一次
      }

      activate({
        name: "GraphicEditor",
        data: { graphic: e.graphic }
      })
    },
    [activate]
  )
  useEffect(() => {
    const mars3d = window.mapWork.mars3d
    // 矢量数据创建完成
    mapWork.graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
      // if (formState.hasEdit) {
      showEditor(e)
      // }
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
          disable("GraphicEditor")
        }
      }, 100)
    })
  }, [])
  return (
    <MarsPannel visible={true} right={10} top={10}>
      <MarsForm>
        <MarsFormItem label="模型URL地址:">
          <MarsCheckbox onChange={(e) => setIsProxy(e.target.checked)}>使用代理</MarsCheckbox>
        </MarsFormItem>
        <MarsFormItem>
          <MarsInput onChange={(e) => setModelUrl(e + "")} defaultValue={"//data.mars3d.cn/gltf/mars/feiji.glb"}></MarsInput>
        </MarsFormItem>
        <MarsFormItem>
          <Space>
            <MarsButton onClick={() => mapWork.startDrawModel(modelUrl, isProxy)}>标绘</MarsButton>
            <MarsButton onClick={() => mapWork.graphicLayer.clear()}>清除</MarsButton>
            <MarsButton onClick={() => mapWork.saveGeoJSON()}>保存</MarsButton>
            <Upload onChange={(e) => mapWork.openGeoJSON(e.file.originFileObj)} multiple={false} name={"file"} accept={"json,geojson"} showUploadList={false}>
              <MarsButton>打开...</MarsButton>
            </Upload>
          </Space>
        </MarsFormItem>
        <MarsFormItem>
          <MarsCheckbox onChange={(e) => mapWork.chkTestTerrain(e.target.checked)}>深度检测</MarsCheckbox>
          <MarsCheckbox onChange={(e) => mapWork.onlyPickModelPosition(e.target.checked)}>仅在Tiles上拾取</MarsCheckbox>
          <MarsCheckbox onChange={(e) => mapWork.chkHasTerrain(e.target.checked)} defaultChecked={true}>
            地形
          </MarsCheckbox>
        </MarsFormItem>
      </MarsForm>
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
      <span>模型URL地址: </span> &nbsp;&nbsp;
      <a-checkbox v-model:checked="isProxy">使用代理</a-checkbox>
      <mars-input v-model:value="modelUrl"></mars-input>
    </div>
    <div class="f-mb">
      <a-space>
        <mars-button @click="onClickStartDarw">标绘</mars-button>
        <mars-button @click="clear">清除</mars-button>
        <mars-button @click="saveGeoJSON">保存</mars-button>
        <a-upload :multiple="false" name="file" accept="json,geojson" :showUploadList="false" @change="openGeoJSON" :beforeUpload="() => false">
          <mars-button> 打开... </mars-button>
        </a-upload>
      </a-space>
      <div class="f-pt">
        <a-space>
          <a-checkbox @change="chkTestTerrain" v-model:checked="isTestTerrain">深度检测</a-checkbox>
          <a-checkbox @change="onlyPickModelPosition" v-model:checked="isonlyModel">仅在Tiles上拾取</a-checkbox>
          <a-checkbox @change="chkHasTerrain" v-model:checked="isHasTerrain">地形</a-checkbox>
        </a-space>
      </div>
    </div>
  </mars-dialog>

  <location-to />
</template>

<script lang="ts" setup>
import LocationTo from "@mars/components/mars-sample/location-to.vue"
import { ref, markRaw, onMounted } from "vue"
import { useWidget } from "@mars/widgets/common/store/widget"
import * as mapWork from "./map.js"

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

const modelUrl = ref<string>("//data.mars3d.cn/gltf/mars/feiji.glb")

// 代理
const isProxy = ref<boolean>(false)
const onClickStartDarw = () => {
  mapWork.startDrawModel(modelUrl.value, isProxy.value)
}

// 地形
const isHasTerrain = ref<boolean>(true)
const chkHasTerrain = () => {
  mapWork.chkHasTerrain(isHasTerrain.value)
}

// 深度检测
const isTestTerrain = ref<boolean>(false)
const chkTestTerrain = () => {
  mapWork.chkTestTerrain(isTestTerrain.value)
}

// 仅在3dmodel上绘制
const isonlyModel = ref<boolean>(false)
const onlyPickModelPosition = () => {
  mapWork.onlyPickModelPosition(isonlyModel.value)
}

const clear = () => {
  mapWork.graphicLayer.clear()
}

// *****************************JSON文件***************************//
// const globalProperties = getCurrentInstance()!.appContext.config.globalProperties

// 打开JSON
const openGeoJSON = (info: FileInfo) => {
  mapWork.openGeoJSON(info.file)
}
// 点击保存GeoJSON
const saveGeoJSON = () => {
  mapWork.saveGeoJSON()
}

// *****************************属性面板***************************//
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

```

