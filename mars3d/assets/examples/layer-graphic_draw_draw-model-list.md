# gltf模型库

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `layer-graphic/draw/draw-model-list`  
> **缩略图**: `layerg-draw-draw-model-list.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 9751 |
| `index.less` | 246 |
| `index.tsx` | 5231 |
| `index.vue` | 5808 |
| `map.js` | 3352 |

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

  // 加载模型列表
  const configUrl = "//data.mars3d.cn/gltf/list.json"
  mars3d.Util.fetchJson({ url: configUrl })
    .then(function (data) {
      eventTarget.fire("loadModelList", { data })
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
  deleteAll()
}

// 绘制模型
export function startDrawModel(style) {
  graphicLayer.startDraw({
    type: "model",
    drawShow: true, // 绘制时，是否显示模型，可避免在3dtiles上拾取坐标存在问题。
    style: style
  })
}

// 深度检测
export function chkTestTerrain(val) {
  map.scene.globe.depthTestAgainstTerrain = val
}

// 仅在模型上编辑
export function onlyPickModelPosition(val) {
  map.onlyPickModelPosition = val
}

export function deleteAll() {
  graphicLayer.clear()
}

export function changeItemImage(item) {
  return mars3d.Util.template(item.image, map.options.templateValues)
}

export function changeItemUrl(item) {
  return mars3d.Util.template(item.style.url, map.options.templateValues)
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

// 保存文件
export function saveGeoJSON() {
  if (graphicLayer.length === 0) {
    globalMsg("当前没有标注任何数据，无需保存！")
    return
  }
  const geojson = graphicLayer.toGeoJSON()
  mars3d.Util.downloadFile("模型标绘.json", JSON.stringify(geojson))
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
    <title>gltf模型库 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-checkbox,layer,toastr,haoutil,mars3d,mars3d-widget"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />

    <style>
      .infoview div {
        margin-bottom: 5px;
      }

      .divGltfAll,
      .divDrawGltf {
        height: 30px;
        width: 130px;
      }

      .changeDiv {
        position: absolute;
        top: 20px;
      }

      .commonDrawGltf {
        position: absolute;
        top: 140px;
      }

      .commonDrawGltf div {
        margin-bottom: 20px;
      }

      .gltfPullDown {
        position: absolute;
        top: 80px;
        width: 300px;
        height: calc(100% - 200px);
        overflow: hidden;
        border: 1px solid rgba(0, 102, 255, 0.568);
        border-radius: 5px;
        background-color: #353e488e;
      }

      .pullDown select {
        height: 30px;
        width: 90%;
        margin-left: 12px;
        color: white;
        border-radius: 5px;
        background: none;
        line-height: 35px;
      }

      .gltfPullDown select option {
        background-color: #353e488e;
        height: 25px;
        color: white;
      }

      .gltfPullDown select :hover {
        background-color: gray;
      }

      .gltfImg {
        width: 112%;
        height: 95%;
        margin-left: -23px;
        overflow-x: hidden;
        overflow-y: auto;
      }

      .gltfImg li {
        display: inline-block;
        /* margin-left: -25px; */
        margin-right: 25px;
        width: 100px;
        text-align: center;
        padding-bottom: 10px;
      }

      .gltfImg img {
        width: 105px;
        height: 90px;
        border: 1.5px solid white;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <div class="checkbox checkbox-primary checkbox-inline">
        <input id="chkTestTerrain" class="styled" type="checkbox" />
        <label for="chkTestTerrain"> 深度检测 </label>
      </div>
      <div class="checkbox checkbox-primary checkbox-inline" title="屏蔽拾取地形坐标，避免穿透3dtiles模型">
        <input id="chk_onlyPickModelPosition" class="styled" type="checkbox" />
        <label for="chk_onlyPickModelPosition"> 仅在Tiles上拾取 </label>
      </div>

      <input id="btnImpFile" type="button" class="btn btn-primary" value="打开" />
      <input id="btnSave" type="button" class="btn btn-primary" value="保存" onclick="saveGeoJSON()" />
      <input id="input_plot_file" type="file" accept=".json" style="display: none" />
      <input type="button" class="btn btn-danger" value="清除" onclick="deleteAll()" />
    </div>

    <!-- 下拉列表和图片列表的整体 -->
    <div class="infoview gltfPullDown">
      <!-- 下拉列表 -->
      <div class="pullDown">
        <select name="gltfPullDown" onchange="pullDown()"></select>
      </div>
      <!-- 模型图片 -->
      <div class="gltfImg"></div>
    </div>

    <!-- 切换视角到模型或地形（山区）的快捷按钮 -->
    <script type="text/javascript" src="/js/center_terrain_3dtiles.js"></script>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let graphicLayer

      let gltfListObj
      let gltfItemObj

      function initUI(options) {
        graphicLayer.isEditing = true

        $("#chkTestTerrain").change(function () {
          let val = $(this).is(":checked")
          chkTestTerrain(val)
        })
        $("#chk_onlyPickModelPosition").change(function () {
          let val = $(this).is(":checked")
          onlyPickModelPosition(val)
        })

        $("#input_plot_file").change(function (e) {
          let file = this.files[0]
          openGeoJSON(file)
        })

        $("#btnImpFile").click(function () {
          $("#input_plot_file").click()
        })

        eventTarget.on("loadModelList", (e) => {
          initSelect(e.data)
        })

        graphicLayer.on(mars3d.EventType.drawCreated, function (e) {
          showEditor(e)
        })
        // 修改了矢量数据
        graphicLayer.on(
          [mars3d.EventType.editStart, mars3d.EventType.editMovePoint, mars3d.EventType.editStyle, mars3d.EventType.editRemovePoint],
          function (e) {
            showEditor(e)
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

      function clearSelectFile() {
        if (!window.addEventListener) {
          document.getElementById("input_plot_file").outerHTML += "" //IE
        } else {
          document.getElementById("input_plot_file").value = "" //FF
        }
      }

      function deleteAll() {
        graphicLayer.clear()
      }

      // 创建下拉列表
      function initSelect(data) {
        gltfListObj = data

        for (let key in data) {
          let html = `<option value="${key}">${key}(${data[key].length})</option>`
          $(".pullDown select").append(html)
        }

        changeImgs(0)
      }

      //点击下拉框选项，切换图片列表
      function pullDown() {
        let index = $(".pullDown select option").index($(".pullDown select option:selected"))
        changeImgs(index)
      }

      //点击下拉列表，切换图片列表
      function changeImgs(index) {
        let arrName = Object.keys(gltfListObj)
        let arr = gltfListObj[arrName[index]]

        gltfItemObj = {}

        let html = `<ul>`
        for (let i = 0; i < arr.length; i++) {
          let item = arr[i]

          item.image = mars3d.Util.template(item.image, { gltfServerUrl: "//data.mars3d.cn/gltf" })
          item.style.url = mars3d.Util.template(item.style.url, { gltfServerUrl: "//data.mars3d.cn/gltf" })

          gltfItemObj[i] = item

          html += `<li onclick="drawGltf(${i})">
                  <img src="${item.image}" alt="${name}"/>
                </li>`
        }
        html += `</ul>`

        $(".gltfImg").html(html)
      }
      // 绘制模型
      function drawGltf(index) {
        let item = gltfItemObj[index]
        graphicLayer.startDraw({
          type: "model",
          drawShow: true, //绘制时，是否显示模型，可避免在3dtiles上拾取坐标存在问题。
          style: item.style
        })
      }

      //附加：激活属性编辑widget【非必需，可以注释该方法内部代码】
      let timeTik

      function showEditor(e) {
        const graphic = e.graphic
        clearTimeout(timeTik)

        if (!graphic._conventStyleJson) {
          graphic.options.style = graphic.toJSON().style //因为示例中的样式可能有复杂对象，需要转为单个json简单对象
          graphic._conventStyleJson = true //只处理一次
        }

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
import { MarsCheckbox, MarsForm, MarsFormItem, MarsIcon, MarsOption, MarsPannel, MarsSelect } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useState, useCallback, useEffect } from "react"
import { Space, Upload } from "antd"
import { activate, disable, updateWidget, isActive } from "@mars/widgets/common/store/widget"
import "./index.less"
import { LocationTo } from "@mars/components/MarsSample/LocationTo"
function UIComponent() {
  const [modelData, setmodelData] = useState([])
  const [selectOptions, setSelectOptions] = useState([])
  const [dataList, setDataList] = useState([])

  useEffect(() => {
    mapWork.eventTarget.on("loadModelList", function (event: any) {
      const modelData = event.data

      setmodelData(modelData)
      const options = []
      // 下拉框数据
      Object.keys(modelData).forEach((k) => {
        options.push({
          value: k,
          lable: k
        })
      })
      setSelectOptions(options)

      const defauList = modelData["车辆"]
      for (let i = 0; i < defauList.length; i++) {
        const item = defauList[i]
        item.image = mapWork.changeItemImage(item)
        item.style.url = mapWork.changeItemUrl(item)
        defauList[i] = item
      }
      setDataList(defauList)
    })
  }, [])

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

  // 下拉框改变
  const handleChange = useCallback(
    (e: any) => {
      const dataList = modelData[e]
      for (let i = 0; i < dataList.length; i++) {
        const item = dataList[i]
        item.image = mapWork.changeItemImage(item)
        item.style.url = mapWork.changeItemUrl(item)
        dataList[i] = item
      }
      setDataList(dataList)
    },
    [modelData]
  )

  const props = {
    name: "file",
    accept: "json,geojson", // 接受文件类型
    multiple: false, // 不支持多选
    showUploadList: false,
    beforeUpload() {
      return false
    },
    onChange(info: any) {
      const item = info.file
      const fileName = item.name
      const fileType = fileName?.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()
      if (fileType !== "json") {
        alert("文件类型不合法,请选择json格式标注文件！")
      }
      mapWork.openGeoJSON(item)
    }
  }

  return (
    <>
    <MarsPannel visible={true} right={10} top={10} bottom={120} width="272">
      <MarsForm>
        <MarsFormItem label="模型列表">
          <Space style={{ cursor: "pointer" }}>
            <Upload {...props}>
              <MarsIcon icon="folder-upload" width="19" color="#fff"></MarsIcon>
            </Upload>
            <MarsIcon onClick={() => mapWork.saveGeoJSON()} icon="disk" width="17" color="#f2f2f2"></MarsIcon>
            <MarsIcon onClick={() => mapWork.deleteAll()} icon="delete" width="17" color="#f2f2f2"></MarsIcon>
          </Space>
        </MarsFormItem>
        <MarsFormItem>
          <MarsCheckbox onChange={(e) => mapWork.chkTestTerrain(e.target.checked)}>深度检测</MarsCheckbox>
          <MarsCheckbox onChange={(e) => mapWork.onlyPickModelPosition(e.target.checked)}>仅在Tiles上拾取</MarsCheckbox>
        </MarsFormItem>
        <MarsFormItem>
          <MarsSelect onChange={(e) => handleChange(e)} defaultValue={"车辆"}>
            {selectOptions.map((item, index) => (
              <MarsOption value={item.value} key={index}>
                {item.value}
              </MarsOption>
            ))}
          </MarsSelect>
        </MarsFormItem>
        <MarsFormItem>
          <div className="gltfImg">
            {dataList.map((item, index) => (
              <li key={index}>
                <img
                  onClick={() => {
                    mapWork.startDrawModel(item.style)
                  }}
                  src={item.image}
                  alt=""
                ></img>
              </li>
            ))}
          </div>
        </MarsFormItem>
      </MarsForm>
    </MarsPannel>
    <LocationTo />
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="110" width="270">
    <div class="f-mb infoView-content">
      <a-space>
        <span>模型列表： </span>
        <a-upload :multiple="false" name="file" accept="json,geojson" :showUploadList="false" @change="openGeoJSON" :beforeUpload="() => false">
          <i title="打开GeoJSON文件"><mars-icon icon="folder-upload" width="19" /></i>
        </a-upload>
        <i title="保存GeoJSON"><mars-icon icon="disk" width="17" color="#f2f2f2" @click="saveGeoJSON" /></i>
        <i title="删除"><mars-icon icon="delete" width="17" color="#f2f2f2" @click="deleteMoXin" /></i>
      </a-space>
    </div>

    <div class="f-mb f-tac">
      <a-checkbox @change="chkTestTerrain" v-model:checked="isTestTerrain" title="深度检测">深度检测</a-checkbox>
      <a-checkbox @change="onlyPickModelPosition" v-model:checked="isonlyModel">仅在Tiles上拾取</a-checkbox>
    </div>

    <div class="f-mb">
      <mars-select
        ref="select"
        v-model:value="value1"
        style="width: 93%; margin-left: 5px"
        :options="selectOptions"
        @change="handleChange"
        class="mars-select_bottom"
      ></mars-select>

      <div class="gltfImg">
        <ul>
          <li v-for="imgs in dataList" :key="imgs.name">
            <img :src="imgs.image" alt="" @click="showModel(imgs.style)" />
          </li>
        </ul>
      </div>
    </div>
  </mars-dialog>
  <location-to />
</template>

<script lang="ts" setup>
import { ref, markRaw, onMounted } from "vue"
import { useWidget } from "@mars/widgets/common/store/widget"
import LocationTo from "@mars/components/mars-sample/location-to.vue"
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

// 深度检测
const isTestTerrain = ref<boolean>(false)
const chkTestTerrain = () => {
  mapWork.chkTestTerrain(isTestTerrain.value)
}

// 仅在模型上绘制
const isonlyModel = ref<boolean>(false)
const onlyPickModelPosition = () => {
  mapWork.onlyPickModelPosition(isonlyModel.value)
}

// 绘制模型
const showModel = (style: any) => {
  mapWork.startDrawModel(style)
}

//* **********************下拉框******************* */
let modelData: any
const selectOptions = ref<any[]>([])
const value1 = ref<string>("车辆")
const dataList = ref<any[]>([])

mapWork.eventTarget.on("loadModelList", function (event: any) {
  modelData = event.data
  // 下拉框数据
  Object.keys(modelData).forEach((k) => {
    selectOptions.value.push({
      value: k,
      lable: k
    })
  })
  handleChange()
})
// 下拉框改变
const handleChange = () => {
  dataList.value = modelData[value1.value]

  for (let i = 0; i < dataList.value.length; i++) {
    const item = dataList.value[i]

    item.image = mapWork.changeItemImage(item)
    item.style.url = mapWork.changeItemUrl(item)
    dataList.value[i] = item
  }
}

// ************************JSON文件************************/
// 打开
const openGeoJSON = (info: FileInfo) => {
  const item = info.file
  const fileName = item.name
  const fileType = fileName?.substring(fileName.lastIndexOf(".") + 1, fileName.length).toLowerCase()
  if (fileType !== "json") {
    alert("文件类型不合法,请选择json格式标注文件！")
  }
  mapWork.openGeoJSON(item)
}
// 点击保存GeoJSON
const saveGeoJSON = () => {
  mapWork.saveGeoJSON()
}

// ************************属性面板************************/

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

const deleteMoXin = () => {
  mapWork.deleteAll()
}
</script>
<style scoped lang="less">
.infoView-content {
  height: 20px;
  width: 210px;
  line-height: 20px;
  background-color: rgba(32, 42, 68, 0.5);
  overflow: hidden;
}

.gltfImg {
  width: 100%;
  height: 100%;
  max-height: 752px;
  overflow-y: auto;
}

.gltfImg ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}

.gltfImg li {
  padding: 6px 7px;
}

.gltfImg img {
  width: 100px;
  height: 90px;
  border: 1.5px solid white;
}
.ant-upload {
  line-height: 0 !important;
}
// 让下拉选择框与下面的图片展示区有一个空隙
.mars-select_bottom {
  margin-bottom: 10px;
}
</style>

```

