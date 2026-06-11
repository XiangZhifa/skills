# 合肥市区（城市白模）

> **分类路径**: 3DTiles三维模型 > 各类3dtiles模型  
> **Main 路径**: `layer-tileset/type/jzw`  
> **缩略图**: `layer3d-type-jzw.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 4890 |
| `index.tsx` | 3005 |
| `index.vue` | 3302 |
| `map.js` | 9197 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let tiles3dLayer
let brightnessEffect
let bloomEffect

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.795446, lng: 117.219725, alt: 1816, heading: 15, pitch: -34 }
  },
  layers: [
    {
      type: "geojson",
      name: "道路线",
      url: "//data.mars3d.cn/file/geojson/hefei-road.json",
      symbol: {
        styleOptions: {
          width: 12,
          materialType: "PolylineGlow",
          materialOptions: {
            color: "#FF4500",
            opacity: 0.8,
            glowPower: 0.2
          }
        }
      },
      popup: "{name}",
      zIndex: 20,
      show: true
    },
    {
      type: "geojson",
      name: "河流(面状)",
      url: "//data.mars3d.cn/file/geojson/hefei-water.json",
      symbol: {
        type: "waterC",
        styleOptions: {
          normalMap: "img/textures/waterNormals.jpg", // 水正常扰动的法线图
          frequency: 5000.0, // 控制波数的数字。
          animationSpeed: 0.05, // 控制水的动画速度的数字。
          amplitude: 9.0, // 控制水波振幅的数字。
          specularIntensity: 0.8, // 控制镜面反射强度的数字。
          baseWaterColor: "#00baff", // rgba颜色对象基础颜色的水。#00ffff,#00baff,#006ab4
          blendColor: "#00baff" // 从水中混合到非水域时使用的rgba颜色对象。
          // clampToGround: true,
        }
      },
      popup: "{name}",
      zIndex: 10,
      show: true
    }
  ]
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

  map.basemap = 2017 // 切换到蓝色底图

  map.scene.light = new Cesium.DirectionalLight({
    direction: map.scene.camera.direction
  })
  map.on(mars3d.EventType.cameraMoveEnd, function (event) {
    map.scene.light.direction = map.scene.camera.direction
  })

  bloomEffect = new mars3d.effect.BloomEffect({
    enabled: false
  })
  map.addEffect(bloomEffect)

  setStyleDef()

  addbrightnessEffect(1.5)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 开启亮度
export function addbrightnessEffect(brightness) {
  brightnessEffect = new mars3d.effect.BrightnessEffect({
    enabled: true,
    brightness: brightness
  })
  map.addEffect(brightnessEffect)
}

export function setStyleDef() {
  if (tiles3dLayer) {
    tiles3dLayer.remove()
  }
  // 模型
  tiles3dLayer = new mars3d.layer.TilesetLayer({
    type: "3dtiles",
    name: "合肥市建筑物",
    url: "//data.mars3d.cn/3dtiles/jzw-hefei/tileset.json",
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    popup: [
      { field: "objectid", name: "编号" },
      { field: "name", name: "名称" },
      { field: "height", name: "楼高", unit: "米" }
    ]
  })
  map.addLayer(tiles3dLayer)
}

export function setStyle1() {
  if (tiles3dLayer) {
    tiles3dLayer.remove()
  }

  // 自定义特效 Shader
  const fragmentShader = `
          // 注意shader中写浮点数是，一定要带小数点，否则会报错，比如0需要写成0.0，1要写成1.0
          float _baseHeight = 0.0; // 物体的基础高度，需要修改成一个合适的建筑基础高度
          float _heightRange = 80.0; // 高亮的范围(_baseHeight ~ _baseHeight + _heightRange)
          float _glowRange = 100.0; // 光环的移动范围(高度)

          // 建筑基础色
          float mars_height = marsJzwHeight - _baseHeight;
          float mars_a11 = fract(czm_frameNumber / 120.0) * 3.14159265 * 2.0;
          float mars_a12 = mars_height / _heightRange + sin(mars_a11) * 0.1;
          gl_FragColor *= vec4(vec3(mars_a12), 1.0);// 渐变

          // 动态光环
          float time = fract(czm_frameNumber / 360.0);
          time = abs(time - 0.5) * 2.0;
          float mars_h = clamp(mars_height / _glowRange, 0.0, 1.0);
          float mars_diff = step(0.005, abs(mars_h - time));
          gl_FragColor.rgb += gl_FragColor.rgb * (1.0 - mars_diff);
       `

  tiles3dLayer = new mars3d.layer.TilesetLayer({
    name: "合肥市建筑物",
    url: "//data.mars3d.cn/3dtiles/jzw-hefei/tileset.json",
    maximumScreenSpaceError: 1,
    maximumMemoryUsage: 1024,
    // marsJzwStyle: true, //打开建筑物特效（内置Shader代码）
    marsJzwStyle: fragmentShader, // 字符串值时，表示使用该字符串定义的自定义Shader
    popup: [
      { field: "objectid", name: "编号" },
      { field: "name", name: "名称" },
      { field: "height", name: "楼高", unit: "米" }
    ]
  })
  map.addLayer(tiles3dLayer)
}

// 不改动cesium源码版本的建筑物样式
export function setStyle2() {
  const upZ = tiles3dLayer.upAxis === Cesium.Axis.Z

  tiles3dLayer.customShader = new Cesium.CustomShader({
    lightingModel: Cesium.LightingModel.UNLIT,
    fragmentShaderText: `
    void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material)
    {
      vec4 position = czm_inverseModelView * vec4(fsInput.attributes.positionEC,1); // 位置

      // 注意shader中写浮点数是，一定要带小数点，否则会报错，比如0需要写成0.0，1要写成1.0
      float _baseHeight = 0.0; // 物体的基础高度，需要修改成一个合适的建筑基础高度
      float _heightRange = 80.0; // 高亮的范围(_baseHeight ~ _baseHeight + _heightRange)
      float _glowRange = 100.0; // 光环的移动范围(高度)

      // 建筑基础色
      float mars_height = ${upZ ? "position.z" : "position.y"} - _baseHeight;
      float mars_a11 = fract(czm_frameNumber / 120.0) * 3.14159265 * 2.0;
      float mars_a12 = mars_height / _heightRange + sin(mars_a11) * 0.1;
      material.diffuse = vec3(0.0, 0.0, 1.0); // 颜色
      material.diffuse *= vec3(mars_a12);// 渐变

      // 动态光环
      float time = fract(czm_frameNumber / 360.0);
      time = abs(time - 0.5) * 2.0;
      float mars_h = clamp(mars_height / _glowRange, 0.0, 1.0);
      float mars_diff = step(0.005, abs(mars_h - time));
      material.diffuse += material.diffuse * (1.0 - mars_diff);
    } `
  })
  tiles3dLayer.reload()
}

// 不改动cesium源码 夜景贴图
export function setStyle3() {
  tiles3dLayer.customShader = new Cesium.CustomShader({
    lightingModel: Cesium.LightingModel.UNLIT,
    varyings: {
      v_mars3d_normalMC: Cesium.VaryingType.VEC3
    },
    uniforms: {
      u_mars3d_texture: {
        value: new Cesium.TextureUniform({
          url: "/img/textures/buildings.png"
        }),
        type: Cesium.UniformType.SAMPLER_2D
      }
    },
    vertexShaderText: /* glsl */ `
    void vertexMain(VertexInput vsInput, inout czm_modelVertexOutput vsOutput){
        v_mars3d_normalMC = vsInput.attributes.normalMC;
      }`,
    fragmentShaderText: /* glsl */ `
    void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
      vec3 positionMC = fsInput.attributes.positionMC;
      if (dot(vec3(0.0, 0.0, 1.0), v_mars3d_normalMC) > 0.95) {
        //处理楼顶:统一处理成深色。
        material.diffuse = vec3(0.079, 0.107, 0.111);
      } else {
        //处理四个侧面: 贴一样的图
        float mars3d_width = 100.0;
        float mars3d_height = 100.0;
        float mars3d_textureX = 0.0;
        float mars3d_dotXAxis = dot(vec3(0.0, 1.0, 0.0), v_mars3d_normalMC);
        if (mars3d_dotXAxis > 0.52 || mars3d_dotXAxis < -0.52) {
          mars3d_textureX = mod(positionMC.x, mars3d_width) / mars3d_width;
        } else {
          mars3d_textureX = mod(positionMC.y, mars3d_width) / mars3d_width;
        }
        float mars3d_textureY = mod(positionMC.z, mars3d_height) / mars3d_height;
        material.diffuse = texture2D(u_mars3d_texture, vec2(mars3d_textureX, mars3d_textureY)).rgb;
      }
    }`
  })
  tiles3dLayer.reload()
}

// 颜色改变
export function changeColor(color) {
  tiles3dLayer.style = new Cesium.Cesium3DTileStyle({
    color: {
      conditions: [["true", `color("${color}")`]]
    }
  })
}

// 开启泛光
export function chkBloom(val) {
  bloomEffect.enabled = val
}

// 开启光照
export function chkShadows(val) {
  map.viewer.shadows = val
  if (val) {
    setTimeout(function () {
      // 光照沿着相机方向
      map.scene.shadowMap._lightCamera = map.scene.camera
    }, 500)
  }
}

// 调整亮度
export function chkBrightness(val) {
  brightnessEffect.enabled = val
}


export function alphaChange(value) {
  brightnessEffect.brightness = value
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
    <title>合肥市区（城市白模） | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td>style样式：</td>
          <td>
            <input type="button" class="btn btn-primary" value="原始样式" onclick="setStyleDef()" />
            <input type="button" class="btn btn-primary" value="动态特效1" onclick="setStyle1()()" title="该方式依赖mars3d修改的cesium库" />
            <input type="button" class="btn btn-primary" value="动态特效2" onclick="setStyle2()" title="该方式不修改Cesium源码" />
          </td>
        </tr>
        <tr>
          <td>建筑物颜色：</td>
          <td>
            <input type="text" id="txtColor" class="form-control" style="width: 180px" value="#34bdff" />
          </td>
        </tr>
        <tr>
          <td>叠加效果：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkBloom" class="styled" type="checkbox" />
              <label for="chkBloom"> 开启泛光 </label>
            </div>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkShadows" class="styled" type="checkbox" />
              <label for="chkShadows"> 开启光照 </label>
            </div>
          </td>
        </tr>
        <tr>
          <td>亮度效果：</td>
          <td>
            <div class="checkbox checkbox-primary checkbox-inline">
              <input id="chkBrightness" class="styled" type="checkbox" checked />
              <label for="chkBrightness"> 开启亮度 </label>
            </div>
            <input id="alpha" />
          </td>
        </tr>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        $("#alpha")
          .slider({ min: 0.1, max: 8.0, step: 0.05, value: 1.5 })
          .on("change", (e) => {
            if (e?.value) {
              alphaChange(e.value.newValue)
            }
          })

        $("#chkBloom").change(function () {
          let val = $(this).is(":checked")

          chkBloom(val)
        })

        $("#chkBrightness").change(function () {
          let val = $(this).is(":checked")

          chkBrightness(val)
        })

        //加光照
        $("#chkShadows").change(function () {
          let val = $(this).is(":checked")

          chkShadows(val)
        })

        $("#txtColor").minicolors({
          position: "bottom left",
          control: "saturation",
          format: "rgb",
          opacity: 0.9,
          change: function (color, opacity) {
            changeColor(color)
            console.log(color + "," + opacity)
          }
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsCollapse, MarsCollapsePanel, MarsButton, MarsPannel, MarsSlider, MarsCheckbox, MarsColor } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"

function UIComponent() {
  return (
    <MarsPannel visible={true} right="10" top="10" width={350}>
      <MarsCollapse defaultActiveKey={["1", "2", "3"]}>
        <MarsCollapsePanel key="1" header="原始样式">
          <Space wrap>
            <MarsButton
              onClick={() => {
                mapWork.setStyleDef()
              }}
            >
              倾斜摄像(某县城)
            </MarsButton>
            建筑物颜色
            <MarsColor
              value={"#34bdff"}
              onChange={(e) => {
                mapWork.changeColor(e)
              }}
            ></MarsColor>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="2" header="建筑物样式">
          <Space wrap>
            <MarsButton
              onClick={() => {
                mapWork.setStyle1()
              }}
              title="这是Mars3D内置的"
            >
              动态特效1
            </MarsButton>
            <MarsButton
              onClick={() => {
                mapWork.setStyle2()
              }}
              title="这是不改动cesium源码的"
            >
              动态特效2
            </MarsButton>
            <MarsButton
              onClick={() => {
                mapWork.setStyle3()
              }}
            >
              夜景贴图
            </MarsButton>
          </Space>
        </MarsCollapsePanel>
        <MarsCollapsePanel key="3" header="叠加场景效果">
          <Space wrap>
            <span className="mars-pannel-item-label"> 叠加效果:</span>
            <MarsCheckbox
              onChange={(e) => {
                mapWork.chkBloom(e.target.checked)
              }}
            >
              开启泛光
            </MarsCheckbox>
            <MarsCheckbox
              onChange={(e) => {
                mapWork.chkShadows(e.target.checked)
              }}
            >
              开启光照
            </MarsCheckbox>

            <span className="mars-pannel-item-label"> 亮度效果:</span>
            <MarsCheckbox
              defaultChecked={true}
              onChange={(e) => {
                mapWork.chkBrightness(e.target.checked)
              }}
            >
              开启亮度
            </MarsCheckbox>
            <MarsSlider
              min={0.1}
              max={8.0}
              step={0.05}
              defaultValue={1.5}
              style={{ width: "120px" }}
              onChange={(e) => {
                mapWork.alphaChange(e)
              }}
            ></MarsSlider>
          </Space>
        </MarsCollapsePanel>
      </MarsCollapse>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10">
    <a-collapse v-model:activeKey="activeKey">
      <!-- 自定义切换图标 -->
      <template #expandIcon>
        <mars-icon icon="down-c" class="icon-vertical-a" />
      </template>
      <a-collapse-panel key="1" header="原始样式">
        <div class="f-mb">
          <a-space>
            <mars-button @click="setStyleDef">原始样式</mars-button>
            <span>建筑物颜色</span>
            <mars-color-picker @change="changeColor" v-model:value="formState.color" />
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="2" header="建筑物样式">
        <div class="f-mb">
          <a-space>
            <mars-button @click="setStyle1" title="这是Mars3D内置的">动态特效1</mars-button>
            <mars-button @click="setStyle2" title="这是不改动cesium源码的">动态特效2</mars-button>
            <mars-button @click="setStyle3">夜景贴图</mars-button>
          </a-space>
        </div>
      </a-collapse-panel>

      <a-collapse-panel key="3" header="叠加场景效果">
        <div class="f-mb">
          <a-space>
            <span>叠加效果</span>
            <a-checkbox @change="chkBloom" v-model:checked="formState.enabledBloom">开启泛光</a-checkbox>
            <a-checkbox @change="chkShadows" v-model:checked="formState.enabledShadows">开启光照</a-checkbox>
          </a-space>
        </div>

        <div class="f-mb">
          <a-space>
            <span>亮度效果</span>
            <a-checkbox @change="chkBrightness" v-model:checked="formState.enabledBrightness">开启亮度</a-checkbox>
            <mars-slider @change="onChangeBrightness" v-if="formState.enabledBrightness" v-model:value="brightness" :min="0" :max="5" :step="0.01" />
          </a-space>
        </div>
      </a-collapse-panel>
    </a-collapse>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue"

import type { UnwrapRef } from "vue"
import * as mapWork from "./map.js"

interface FormState {
  enabledBloom: boolean
  enabledShadows: boolean
  enabledBrightness: boolean
  color: string
}

const formState: UnwrapRef<FormState> = reactive({
  enabledBloom: false,
  enabledShadows: false,
  enabledBrightness: true,
  color: "#34bdff"
})

const activeKey = ref(["1", "2", "3"])

// 透明度
const brightness = ref<number>(1.5)

// 原始样式
const setStyleDef = () => {
  mapWork.setStyleDef()
}
//
const setStyle1 = () => {
  mapWork.setStyle1()
}
//
const setStyle2 = () => {
  mapWork.setStyle2()
}
const setStyle3 = () => {
  mapWork.setStyle3()
}
// 颜色改变
const changeColor = (e) => {
  mapWork.changeColor(formState.color)
}
// 开启泛光
const chkBloom = () => {
  mapWork.chkBloom(formState.enabledBloom)
}

// 开启光照
const chkShadows = () => {
  mapWork.chkShadows(formState.enabledShadows)
}

// 调整亮度
const chkBrightness = () => {
  mapWork.chkBrightness(formState.enabledBrightness)
}
const onChangeBrightness = () => {
  mapWork.alphaChange(brightness.value)
}
</script>
<style scoped lang="less">
.ant-slider {
  width: 85px;
}
</style>

```

