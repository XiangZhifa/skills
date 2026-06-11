# gltf零部件控制(运载火箭)

> **分类路径**: gLTF小模型 > gLTF编辑控制  
> **Main 路径**: `graphic/primitive/model-articulations`  
> **缩略图**: `graphic-primitive-model-articulations.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 6968 |
| `index.less` | 56 |
| `index.tsx` | 2374 |
| `index.vue` | 1830 |
| `map.js` | 4031 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export let graphic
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
  addRockets()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

let model

function addRockets() {
  // // 绑定到UI界面控制参数
  // const viewModel = {
  //   articulations: [],
  //   stages: [],
  //   selectedArticulation: undefined
  // }

  // 创建矢量数据图层
  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  graphic = new mars3d.graphic.ModelPrimitive({
    position: [113.693, 31.243, 220000],
    style: {
      url: "//data.mars3d.cn/gltf/sample/launchvehicle/launchvehicle.glb",
      scale: 20,
      minimumPixelSize: 128,
      heading: 0
    }
  })
  graphicLayer.addGraphic(graphic)

  // gltf模型加载完成事件
  graphic.on(mars3d.EventType.load, (event) => {
    model = event.model

    // 缩放区域到模型所在位置
    const controller = map.scene.screenSpaceCameraController
    const r = 2.0 * Math.max(model.boundingSphere.radius, map.camera.frustum.near)
    controller.minimumZoomDistance = r * 0.2

    const center = Cesium.Matrix4.multiplyByPoint(model.modelMatrix, Cesium.Cartesian3.ZERO, new Cesium.Cartesian3())
    const heading = Cesium.Math.toRadians(0.0)
    const pitch = Cesium.Math.toRadians(-10.0)
    map.camera.lookAt(center, new Cesium.HeadingPitchRange(heading, pitch, r * 1.5))

    // 设置参数效果
    model.setArticulationStage("LaunchVehicle Pitch", -60) // 火箭整体Pitch角度
    model.setArticulationStage("SRBFlames Size", 1) // 助推器火焰大小
    model.applyArticulations()

    // 读取gltf内的构件信息
    const articulationsByName = model._runtime.articulationsByName
    const articulations = Object.keys(articulationsByName).map(function (articulationName) {
      return {
        name: articulationName,
        name_cn: namesCN[articulationName] || articulationName, // 汉化
        stages: articulationsByName[articulationName].stages.map(function (stage) {
          const stageModel = {
            name: stage.name,
            name_cn: namesCN[stage.name] || stage.name, // 汉化
            minimum: stage.minimumValue,
            maximum: stage.maximumValue,
            current: stage.currentValue
          }
          return stageModel
        })
      }
    })
    console.log("完成gltf内的构件信息读取", articulations)

    eventTarget.fire("loadGltfModel", { articulations })
  })
}

// 设置参数效果
export function setArticulationStage(groupName, stageName, current) {
  const name = groupName + " " + stageName
  model.setArticulationStage(name, Number(current))
  model.applyArticulations()
}

// 汉化属性名称
const namesCN = {
  // 属性分组
  LaunchVehicle: "火箭整体",
  Fairing: "整流罩",

  UpperStage: "二级部分",
  UpperStageEngines: "二级发动机",
  UpperStageFlames: "二级火焰",

  InterstageAdapter: "级间段",

  Booster: "一级部分",
  BoosterEngines: "一级发动机",
  BoosterFlames: "一级火焰",

  SRBs: "助推器",
  SRBFlames: "助推器火焰",

  // 属性
  MoveX: "X方向移动",
  MoveY: "Y方向移动",
  MoveZ: "Z方向移动",
  Yaw: "Yaw角度",
  Pitch: "Pitch角度",
  Roll: "Roll角度",
  Size: "大小",
  Separate: "分离",
  Drop: "下降",
  Open: "打开",
  Rotate: "旋转"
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
    <title>gltf零部件控制(运载火箭) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.range,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview td {
        padding-left: 5px;
        padding-top: 5px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <div id="toolbar" class="infoview">
      <div>
        连接部件:
        <select class="cesium-button" data-bind="options: articulations,optionsText: 'name',value: selectedArticulation"></select>
      </div>
      <table>
        <tbody data-bind="foreach: stages">
          <tr>
            <td data-bind="text: name"></td>
            <td>
              <input type="range" min="-3" max="3" step="0.01" data-bind="value: current, valueUpdate: 'input',attr: {min: minimum,max: maximum}" />
            </td>
            <td>
              <input type="text" size="2" data-bind="value: currentText" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      //汉化属性名称
      let objNames = {
        //属性分组
        LaunchVehicle: "火箭整体",
        Fairing: "整流罩",

        UpperStage: "二级部分",
        UpperStageEngines: "二级发动机",
        UpperStageFlames: "二级火焰",

        InterstageAdapter: "级间段",

        Booster: "一级部分",
        BoosterEngines: "一级发动机",
        BoosterFlames: "一级火焰",

        SRBs: "助推器",
        SRBFlames: "助推器火焰",

        //属性
        MoveX: "X方向移动",
        MoveY: "Y方向移动",
        MoveZ: "Z方向移动",
        Yaw: "Yaw角度",
        Pitch: "Pitch角度",
        Roll: "Roll角度",
        Size: "大小",
        Separate: "分离",
        Drop: "下降",
        Open: "打开",
        Rotate: "旋转"
      }

      function initUI(options) {
        //绑定到UI界面控制参数
        let viewModel = {
          articulations: [],
          stages: [],
          selectedArticulation: undefined
        }

        Cesium.knockout.track(viewModel)
        Cesium.knockout.getObservable(viewModel, "selectedArticulation").subscribe(function (newArticulation) {
          viewModel.stages = newArticulation.stages
        })

        let toolbar = document.getElementById("toolbar")
        Cesium.knockout.applyBindings(viewModel, toolbar)

        //gltf模型加载完成事件
        graphic.on(mars3d.EventType.load, (event) => {
          let model = event.model

          //缩放区域到模型所在位置
          let controller = map.scene.screenSpaceCameraController
          let r = 2.0 * Math.max(model.boundingSphere.radius, map.camera.frustum.near)
          controller.minimumZoomDistance = r * 0.2

          let center = Cesium.Matrix4.multiplyByPoint(model.modelMatrix, Cesium.Cartesian3.ZERO, new Cesium.Cartesian3())
          let heading = Cesium.Math.toRadians(0.0)
          let pitch = Cesium.Math.toRadians(-10.0)
          map.camera.lookAt(center, new Cesium.HeadingPitchRange(heading, pitch, r * 1.5))

          //设置参数效果
          model.setArticulationStage("LaunchVehicle Pitch", -60) //火箭整体Pitch角度
          model.setArticulationStage("SRBFlames Size", 1) //助推器火焰大小
          model.applyArticulations()

          //递归取参数
          viewModel.articulations = Object.keys(model._runtime.articulationsByName).map(function (articulationName) {
            let name = objNames[articulationName] || articulationName
            //属性分组
            return {
              name: name,
              stages: model._runtime.articulationsByName[articulationName].stages.map(function (stage) {
                //属性
                let stageModel = {
                  name: objNames[stage.name] || stage.name,
                  minimum: stage.minimumValue,
                  maximum: stage.maximumValue,
                  current: stage.currentValue
                }
                Cesium.knockout.track(stageModel)
                Cesium.knockout.defineProperty(stageModel, "currentText", {
                  get: function () {
                    return stageModel.current.toString()
                  },
                  set: function (value) {
                    // coerce values to number
                    stageModel.current = +value
                  }
                })
                Cesium.knockout.getObservable(stageModel, "current").subscribe(function (newValue) {
                  let _name = articulationName + " " + stage.name
                  let _val = Number(stageModel.current)

                  model.setArticulationStage(_name, _val)
                  model.applyArticulations()
                })
                return stageModel
              })
            }
          })
          viewModel.selectedArticulation = viewModel.articulations[0]
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsForm, MarsFormItem, MarsOption, MarsPannel, MarsSelect, MarsSlider } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import { useEffect, useState, useCallback } from "react"
import "./index.less"

function UIComponent() {
  const [selectOptions, setSelectOptions] = useState([])
  const [dataList, setDataList] = useState([])
  const [groupName, setGroupName] = useState(["LaunchVehicle"])
  const [currStates, setCurrStates] = useState([])

  useEffect(() => {
    mapWork.eventTarget.on("loadGltfModel", function (event: any) {
      const modelData = event.articulations
      setDataList(modelData)
      const groups = []
      for (let i = 0; i < modelData.length; i++) {
        const data = modelData[i]
        groups.push({
          value: data.name_cn,
          name: data.name,
          states: data.stages
        })
      }
      setSelectOptions(groups)

      // 初始化
      setCurrStates(modelData[0].stages)
    })
  }, [dataList])

  // 下拉列表切换，更新参数输入面板
  const searchItem = useCallback(
    (e: any) => {
      const states = dataList.filter((item: any) => item.name_cn === e)
      console.log(states[0].name)
      setCurrStates(states[0].stages)
      setGroupName(states[0].name)
    },
    [dataList]
  )
  return (
    <MarsPannel visible={true} right={10} top={10} width="242px">
      <div style={{ width: "220px" }}>
        <MarsForm>
          <MarsFormItem>
            <MarsSelect onChange={(e) => searchItem(e)} defaultValue="火箭整体">
              {selectOptions.map((item, index) => (
                <MarsOption value={item.value} key={index}>
                  {item.value}
                </MarsOption>
              ))}
            </MarsSelect>
          </MarsFormItem>
          {currStates.map((item, index) => (
            <MarsFormItem label={item.name_cn} key={index}>
              <MarsSlider
                max={item.maximum}
                min={item.miniMum}
                step={0.1}
                defaultValue={item.current}
                onChange={(e) => mapWork.setArticulationStage(groupName, item.name, e)}
              ></MarsSlider>
            </MarsFormItem>
          ))}
        </MarsForm>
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
    <div class="f-tac">
      <mars-select ref="select" v-model:value="groupName" style="width: 200px" :options="selectGroups"
        @change="onChangeGroup"></mars-select>
    </div>

    <div class="f-pt" v-for="rg in currStates" :key="rg.name">
      <a-space>
        <span class="mars-pannel-item-label">{{ rg.name_cn }}</span>
        <mars-slider :min="rg.minimum" :max="rg.maximum" :step="0.1" v-model:value="rg.current"
          @change="onChangeStage(rg)" />
      </a-space>
    </div>
  </mars-dialog>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import * as mapWork from "./map.js"

const groupName = ref("火箭整体")

const selectGroups = ref<any[]>([])

const dataList = ref<any[]>([])

const currStates = ref<any[]>([])

mapWork.eventTarget.on("loadGltfModel", function (event: any) {
  const modelData = event.articulations
  dataList.value = modelData
  for (let i = 0; i < modelData.length; i++) {
    const data = modelData[i]
    selectGroups.value.push({
      value: data.name_cn,
      name: data.name,
      states: data.stages
    })
  }
  const defualt = selectGroups.value.filter((item: any) => item.value === groupName.value)
  group(groupName.value, defualt[0])
})

let selectedGroup: any
// 下拉列表切换，更新参数输入面板
const onChangeGroup = (_value: any, option: any) => {
  group(_value, option)
}

function group(_value: any, option: any) {
  selectedGroup = option
  currStates.value = option.states
}

const onChangeStage = (rg: any) => {
  mapWork.setArticulationStage(selectedGroup.name, rg.name, rg.current)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 160px;
}

.infoView {
  width: 280px;
}
</style>

```

