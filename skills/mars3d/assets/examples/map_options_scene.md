# scene 场景参数

> **分类路径**: 快速开始 > 场景参数化  
> **Main 路径**: `map/options/scene`  
> **缩略图**: `map-options-scene.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 13718 |
| `index.less` | 145 |
| `index.tsx` | 10583 |
| `index.vue` | 11586 |
| `map.js` | 1824 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 20.772952, lng: 82.609338, alt: 22604251, heading: 0, pitch: -90 }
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

  // 2也可以通过下面方法获取center参数
  const center = map.getCameraView()
  console.log("center参数为", JSON.stringify(center))

  // 可以通过centerAt切换视角
  map.setCameraView(center)
}


// 视图切换
export function sceneMode(name) {
  const value = Number(name)
  setSceneOptions("sceneMode", value)
}

export function setSceneOptions(name, value) {
  const options = {}
  options[name] = value

  console.log("更新了地图参数", options)
  map.setSceneOptions(options)
}

export function setSceneGlobeOptions(name, value) {
  const options = { globe: {} }
  options.globe[name] = value

  console.log("更新了地图参数", options)
  map.setSceneOptions(options)
}

export function setSceneCameraControllerOptions(name, value) {
  const options = { cameraController: {} }
  options.cameraController[name] = value

  console.log("更新了地图参数", options)
  map.setSceneOptions(options)

  if (name === "constrainedAxis" && value === true) {
    map.camera.constrainedAxis = Cesium.Cartesian3.UNIT_Z
  }
}

// 是否显示底图
export function showBaseMap(val) {
  if (val === "1") {
    map.basemap = 2021
  } else {
    map.basemap = undefined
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
    <title>scene 场景参数 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,jquery.minicolors,font-awesome,bootstrap,bootstrap-checkbox,bootstrap-slider,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .sceneMode {
        border-radius: 4px;
        background-color: rgba(63, 72, 84, 0.7);
        color: #fff;
      }

      /* 表格css样式 */
      .mars-table tr td {
        padding: 5px 5px 5px 10px;
        text-align: left;
        border: 1px solid #cde1de;
        max-width: 150px;
        word-wrap: break-word;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <table class="mars-table">
        <tbody>
          <tr>
            <td rowspan="9">场景Scene</td>
            <td class="nametd">场景模式</td>
            <td>
              <select id="sceneMode" class="sceneMode">
                <option value="3">三维视图</option>
                <option value="2">二维视图</option>
                <option value="1">哥伦布视图</option>
              </select>
            </td>
          </tr>
          <tr>
            <td class="nametd">高动态渲染</td>
            <td>
              <input type="radio" name="high" onclick="setSceneOptions('highDynamicRange',true)" />是
              <input type="radio" name="high" checked onclick="setSceneOptions('highDynamicRange',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">快速抗锯齿</td>
            <td>
              <input type="radio" name="fxaa" checked onclick="setSceneOptions('fxaa',true)" />是
              <input type="radio" name="fxaa" onclick="setSceneOptions('fxaa',false)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">显示太阳</td>
            <td>
              <input type="radio" name="sun" checked onclick="setSceneOptions('showSun',true)" />是
              <input type="radio" name="sun" onclick="setSceneOptions('showSun',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">显示月亮</td>
            <td data-name="moon">
              <input type="radio" name="moon" checked onclick="setSceneOptions('showMoon',true)" />是
              <input type="radio" name="moon" onclick="setSceneOptions('showMoon',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">显示天空盒</td>
            <td>
              <input type="radio" name="skyBox" checked onclick="setSceneOptions('showSkyBox',true)" />是
              <input type="radio" name="skyBox" onclick="setSceneOptions('showSkyBox',false)" />否
            </td>
          </tr>
          <tr title="请关闭天空盒看效果">
            <td class="nametd">空间背景颜色</td>
            <td>
              <input type="text" id="colorStyle" style="width: 100px" />
            </td>
          </tr>
          <tr>
            <td class="nametd">大气外光圈</td>
            <td>
              <input type="radio" name="skyAt" checked onclick="setSceneOptions('showSkyAtmosphere', true)" />是
              <input type="radio" name="skyAt" onclick="setSceneOptions('showSkyAtmosphere',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">雾化效果</td>
            <td>
              <input type="radio" name="fog" checked onclick="setSceneOptions('fog',true)" />是
              <input type="radio" name="fog" onclick="setSceneOptions('fog',false)" />否
            </td>
          </tr>

          <!-- 地球属性 -->
          <tr>
            <td rowspan="6">地球Globe</td>
            <td class="nametd">地形夸张倍数</td>
            <td>
              <input id="terrain" style="width: 120px" />
            </td>
          </tr>
          <tr>
            <td class="nametd">昼夜区域</td>
            <td data-name="lighting">
              <input type="radio" name="light" onclick="setSceneGlobeOptions('enableLighting',true)" />是
              <input type="radio" name="light" checked onclick="setSceneGlobeOptions('enableLighting',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">绘制地面大气</td>
            <td>
              <input type="radio" name="atmosphere" checked onclick="setSceneGlobeOptions('showGroundAtmosphere',true)" />是
              <input type="radio" name="atmosphere" onclick="setSceneGlobeOptions('showGroundAtmosphere',false)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">深度监测</td>
            <td>
              <input type="radio" name="depthTest" onclick="setSceneGlobeOptions('depthTestAgainstTerrain',true)" />是
              <input type="radio" name="depthTest" checked onclick="setSceneGlobeOptions('depthTestAgainstTerrain',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">显示底图</td>
            <td>
              <input type="radio" name="basemap" checked onclick="map.basemap=2021" />是
              <input type="radio" name="basemap" onclick="map.basemap=undefined" />否
            </td>
          </tr>
          <tr title="请关闭底图后看效果">
            <td class="nametd">地球背景色</td>
            <td>
              <input type="text" id="baseColor" style="width: 100px" />
            </td>
          </tr>

          <tr>
            <td rowspan="10">鼠标交互</td>
            <td class="nametd">缩放地图</td>
            <td>
              <input type="radio" name="zooms" checked onclick="setSceneCameraControllerOptions('enableZoom',true)" />是
              <input type="radio" name="zooms" onclick="setSceneCameraControllerOptions('enableZoom',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">倾斜相机(3D和2.5D)</td>
            <td>
              <input type="radio" name="tilt" checked onclick="setSceneCameraControllerOptions('enableTilt',true)" />是
              <input type="radio" name="tilt" onclick="setSceneCameraControllerOptions('enableTilt',false)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">旋转转换位置(3D和2D)</td>
            <td>
              <input type="radio" name="rotate" checked onclick="setSceneCameraControllerOptions('enableRotate',true)" />是
              <input type="radio" name="rotate" onclick="setSceneCameraControllerOptions('enableRotate',false)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">平移地图(2D和2.5D)</td>
            <td>
              <input type="radio" name="translate" checked onclick="setSceneCameraControllerOptions('enableTranslate',true)" />是
              <input type="radio" name="translate" onclick="setSceneCameraControllerOptions('enableTranslate',false)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">可操作南北极</td>
            <td>
              <input type="radio" name="axis" onclick="setSceneCameraControllerOptions('constrainedAxis',false)" />是
              <input type="radio" name="axis" checked onclick="setSceneCameraControllerOptions('constrainedAxis',true)" />否
            </td>
          </tr>

          <tr>
            <td class="nametd">可否进入地下</td>
            <td>
              <input type="radio" name="detection" onclick="setSceneCameraControllerOptions('enableCollisionDetection',true)" />是
              <input type="radio" name="detection" checked onclick="setSceneCameraControllerOptions('enableCollisionDetection',false)" />否
            </td>
          </tr>
          <tr>
            <td class="nametd">最小碰撞高度(米)</td>
            <td>
              <input id="minimumCollision" data-name="minimumCollisionTerrainHeight" style="width: 120px" />
            </td>
          </tr>

          <tr>
            <td class="nametd">相机最近视距(米)</td>
            <td>
              <input id="minimumZoom" data-name="minimumZoomDistance" style="width: 120px" />
            </td>
          </tr>
          <tr>
            <td class="nametd">相机最远视距(米)</td>
            <td>
              <input id="maximumZoom" data-name="maximumZoomDistance" style="width: 120px" />
            </td>
          </tr>

          <tr>
            <td class="nametd">滚轮放大倍数</td>
            <td>
              <input id="zoomFactor" style="width: 120px" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //空间背景颜色
        $("#colorStyle").minicolors({
          position: "bottom left",
          control: "saturation",
          format: "rgb",
          defaultValue: "#000000",
          change: function (color, opacity) {
            setSceneOptions("backgroundColor", color)
          }
        })

        //地球背景颜色
        $("#baseColor").minicolors({
          position: "bottom left",
          control: "saturation",
          format: "rgb",
          defaultValue: "#546a53",
          change: function (color, opacity) {
            setSceneGlobeOptions("baseColor", color)
          }
        })

        $("#sceneMode").change(function () {
          let name = Number($(this).val())
          setSceneOptions("sceneMode", name)
        })

        //地形夸张倍数
        $("#terrain")
          .slider({
            min: 1,
            max: 80,
            value: 1
          })
          .on("change", (e) => {
            if (e && e.value) {
              setSceneGlobeOptions("terrainExaggeration", e.value.newValue)
            }
          })

        // 鼠标滚轮放大步长参数
        $("#zoomFactor")
          .slider({
            min: 1,
            max: 10,
            value: 1
          })
          .on("change", (e) => {
            let keys = $("#zoomFactor").attr("data-name")
            if (e && e.value) {
              setSceneCameraControllerOptions(keys, e.value.newValue)
            }
          })

        //变焦时相机位置的最小量级
        $("#minimumZoom")
          .slider({
            min: 1,
            max: 10000,
            value: 1,
            step: 100
          })
          .on("change", (e) => {
            let keys = $("#minimumZoom").attr("data-name")
            if (e && e.value) {
              setSceneCameraControllerOptions(keys, e.value.newValue)
            }
          })

        //变焦时相机位置的最大量级
        $("#maximumZoom")
          .slider({
            min: 10000,
            max: 90000000,
            value: 50000000,
            step: 1000
          })
          .on("change", (e) => {
            let key = $("#maximumZoom").attr("data-name")
            if (e && e.value) {
              setSceneCameraControllerOptions(key, e.value.newValue)
            }
          })

        // 低于此高度时绕鼠标键绕圈，大于时绕视图中心点绕圈 默认值为80000
        $("#minimumCollision")
          .slider({
            min: 1,
            max: 500000,
            value: 15000,
            step: 100
          })
          .on("change", (e) => {
            let num = $("#minimumCollision").attr("data-name")
            if (e && e.value) {
              setSceneCameraControllerOptions(num, e.value.newValue)
            }
          })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsColor, MarsPannel, MarsRadio, MarsRadioGroup, MarsSelect, MarsSlider, MarsTable } from "@mars/components/MarsUI"
import * as mapWork from "./map.js"
import "./index.less"
const dataSource = [
  {
    key: "1",
    name: "场景Scene",
    describe: "场景模式",
    operation: "select",
    options: [
      {
        value: 3, // Cesium.SceneMode.SCENE3D
        label: "三维视图"
      },
      {
        value: 2, // Cesium.SceneMode.SCENE2D
        label: "二维视图"
      },
      {
        value: 1, // Cesium.SceneMode.COLUMBUS_VIEW
        label: "哥伦布视图"
      }
    ],
    value: 3
  },
  {
    key: "2",
    name: "场景Scene",
    describe: "高动态渲染",
    operation: "checked",
    value: "2",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("highDynamicRange", true)
      } else {
        mapWork.setSceneOptions("highDynamicRange", false)
      }
    }
  },
  {
    key: "3",
    name: "场景Scene",
    describe: "快速抗锯齿",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("fxaa", true)
      } else {
        mapWork.setSceneOptions("fxaa", false)
      }
    }
  },
  {
    key: "4",
    name: "场景Scene",
    describe: "显示太阳",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("showSun", true)
      } else {
        mapWork.setSceneOptions("showSun", false)
      }
    }
  },
  {
    key: "5",
    name: "场景Scene",
    describe: "显示月亮",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("showMoon", true)
      } else {
        mapWork.setSceneOptions("showMoon", false)
      }
    }
  },
  {
    key: "6",
    name: "场景Scene",
    describe: "显示天空盒子",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("showSkyBox", true)
      } else {
        mapWork.setSceneOptions("showSkyBox", false)
      }
    }
  },
  {
    key: "7",
    name: "场景Scene",
    describe: "空间背景色",
    operation: "color",
    value: "#000000",
    change(baseColor: string) {
      mapWork.setSceneOptions("backgroundColor", baseColor)
    }
  },
  {
    key: "8",
    name: "场景Scene",
    describe: "大气外光圈",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("showSkyAtmosphere", true)
      } else {
        mapWork.setSceneOptions("showSkyAtmosphere", false)
      }
    }
  },
  {
    key: "9",
    name: "场景Scene",
    describe: "雾化效果",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneOptions("fog", true)
      } else {
        mapWork.setSceneOptions("fog", false)
      }
    }
  },
  {
    key: "10",
    name: "地球Globe",
    describe: "地形夸张倍数",
    operation: "range",
    value: 1,
    min: 1,
    max: 80,
    step: 1,
    change(multiple: number) {
      mapWork.setSceneGlobeOptions("terrainExaggeration", multiple)
    }
  },
  {
    key: "11",
    name: "地球Globe",
    describe: "昼夜区域",
    operation: "checked",
    value: "2",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneGlobeOptions("enableLighting", true)
      } else {
        mapWork.setSceneGlobeOptions("enableLighting", false)
      }
    }
  },
  {
    key: "12",
    name: "地球Globe",
    describe: "绘制地面大气",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneGlobeOptions("showGroundAtmosphere", true)
      } else {
        mapWork.setSceneGlobeOptions("showGroundAtmosphere", false)
      }
    }
  },
  {
    key: "13",
    name: "地球Globe",
    describe: "深度监测",
    operation: "checked",
    value: "2",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneGlobeOptions("depthTestAgainstTerrain", true)
      } else {
        mapWork.setSceneGlobeOptions("depthTestAgainstTerrain", false)
      }
    }
  },
  {
    key: "14",
    name: "地球Globe",
    describe: "显示底图",
    operation: "checked",
    value: "1",
    change(index: string) {
      mapWork.showBaseMap(index)
    }
  },
  {
    key: "15",
    name: "地球Globe",
    describe: "地球背景色",
    operation: "color",
    value: "#000000",
    change(baseColor: string) {
      mapWork.setSceneGlobeOptions("baseColor", baseColor)
    }
  },
  {
    key: "16",
    name: "鼠标交互",
    describe: "缩放地图",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("enableZoom", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableZoom", false)
      }
    }
  },
  {
    key: "17",
    name: "鼠标交互",
    describe: "倾斜相机",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("enableTilt", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableTilt", false)
      }
    }
  },
  {
    key: "18",
    name: "鼠标交互",
    describe: "旋转转换位置",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("enableRotate", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableRotate", false)
      }
    }
  },
  {
    key: "19",
    name: "鼠标交互",
    describe: "平移地图",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("enableTranslate", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableTranslate", false)
      }
    }
  },
  {
    key: "20",
    name: "鼠标交互",
    describe: "南北极绕轴心旋转",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("constrainedAxis", true)
      } else {
        mapWork.setSceneCameraControllerOptions("constrainedAxis", false)
      }
    }
  },
  {
    key: "21",
    name: "鼠标交互",
    describe: "是否进入地下",
    operation: "checked",
    value: "1",
    change(index: string) {
      if (index === "1") {
        mapWork.setSceneCameraControllerOptions("enableCollisionDetection", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableCollisionDetection", false)
      }
    }
  },
  {
    key: "22",
    name: "鼠标交互",
    describe: "最小碰撞高度",
    operation: "range",
    value: 15000,
    min: 100,
    max: 500000,
    step: 100,
    change(terrainHeight: number) {
      mapWork.setSceneCameraControllerOptions("minimumCollisionTerrainHeight", terrainHeight)
    }
  },
  {
    key: "23",
    name: "鼠标交互",
    describe: "相机最近视距",
    operation: "range",
    value: 1,
    min: 1,
    max: 10000,
    step: 1,
    change(distance: number) {
      mapWork.setSceneCameraControllerOptions("minimumZoomDistance", distance)
    }
  },
  {
    key: "24",
    name: "鼠标交互",
    describe: "相机最远视距",
    operation: "range",
    value: 50000000,
    min: 10000,
    max: 90000000,
    step: 1000,
    change(distance: number) {
      mapWork.setSceneCameraControllerOptions("maximumZoomDistance", distance)
    }
  },
  {
    key: "25",
    name: "鼠标交互",
    describe: "滚轮放大倍数",
    operation: "range",
    value: 3,
    min: 1,
    max: 10,
    step: 1,
    change(zoomFactor: number) {
      mapWork.setSceneCameraControllerOptions("zoomFactor", zoomFactor)
    }
  }
]

function UIComponent() {
  const columns = [
    {
      title: "类型",
      dataIndex: "name",
      width: 80,
      onCell: (record: any, index: any) => {
        const obj = {} as any
        if (index === 0) {
          obj.rowSpan = 9
        } else {
          obj.rowSpan = 0
        }
        if (index === 9) {
          obj.rowSpan = 7
        }
        if (index === 16) {
          obj.rowSpan = 12
        }
        return obj
      },
      render: (comp: string, value: any, index: number) => {
        return (
          <a href="https://mars3d.cn/api/Map.html#.sceneOptions" target="_black">
            {comp}
          </a>
        )
      }
    },
    {
      title: "场景描述",
      dataIndex: "describe"
    },
    {
      title: "操作",
      dataIndex: "operation",
      render: (comp: string, { value, change, min, options, max, step }: any, index: number) => {
        if (comp === "select") {
          return (
            <MarsSelect
              style={{ width: 120 }}
              defaultValue={value}
              options={options}
              onChange={(value: string) => mapWork.sceneMode(value)}
            ></MarsSelect>
          )
        }

        if (comp === "checked") {
          return (
            <MarsRadioGroup
              onChange={(e: any) => {
                change(e.target.value)
              }}
              defaultValue={value}
            >
              <MarsRadio value="1">是</MarsRadio>
              <MarsRadio value="2">否</MarsRadio>
            </MarsRadioGroup>
          )
        }

        if (comp === "color") {
          return <MarsColor onChange={(e: any) => change(e.target.value)}></MarsColor>
        }

        if (comp === "range") {
          return <MarsSlider min={min} max={max} step={step} defaultValue={value} onChange={(e: any) => change(e)}></MarsSlider>
        }
      }
    }
  ]

  return (
    <MarsPannel visible={true} top={10} right={10} bottom={40} width={360}>
      <MarsTable dataSource={dataSource} columns={columns} bordered pagination={false}></MarsTable>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="40" width="360">
    <mars-table :columns="columns" :data-source="data" bordered :pagination="false">
      <template #bodyCell="{ column, text, index }">
        <template v-if="column.dataIndex === 'name'">
          <a href="https://mars3d.cn/api/Map.html#.sceneOptions" target="_black">{{ text }}</a>
        </template>

        <!-- select下拉选择 -->
        <template v-if="column.dataIndex === 'operation'">
          <mars-select
            v-if="data[index].operation === 'select'"
            v-model:value="scene"
            ref="select"
            style="width: 120px"
            @change="handleChange"
            :options="selectOptions"
          >
          </mars-select>
          <!-- radio -->
          <a-radio-group
            @change="(data[index] as any).change(index)"
            v-if="data[index].operation === 'checked'"
            v-model:value="data[index].value"
            :name="'radioGroup' + index"
          >
            <a-radio value="1">是</a-radio>
            <a-radio value="2">否</a-radio>
          </a-radio-group>
          <!-- 颜色选择器 -->
          <mars-color-picker
            v-if="data[index].operation === 'color'"
            @change="(data[index] as any).change(index)"
            v-model:value="data[index].value"
          />

          <!-- range滑动 -->
          <mars-slider
            @change="(data[index] as any).change(index)"
            v-if="data[index].operation === 'range'"
            v-model:value="data[index].value"
            :min="data[index].min"
            :max="data[index].max"
            :step="data[index].step"
          />
        </template>
      </template>
    </mars-table>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue"
import type { TableColumnType } from "ant-design-vue"
import { setAutoHeight } from "@mars/utils/mars-util"
import * as mapWork from "./map.js"

const data = ref([
  {
    key: "1",
    name: "场景Scene",
    describe: "场景模式",
    operation: "select",
    value: 3
  },
  {
    key: "2",
    name: "场景Scene",
    describe: "高动态渲染",
    operation: "checked",
    value: "2",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("highDynamicRange", true)
      } else {
        mapWork.setSceneOptions("highDynamicRange", false)
      }
    }
  },
  {
    key: "3",
    name: "场景Scene",
    describe: "快速抗锯齿",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("fxaa", true)
      } else {
        mapWork.setSceneOptions("fxaa", false)
      }
    }
  },
  {
    key: "4",
    name: "场景Scene",
    describe: "显示太阳",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("showSun", true)
      } else {
        mapWork.setSceneOptions("showSun", false)
      }
    }
  },
  {
    key: "5",
    name: "场景Scene",
    describe: "显示月亮",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("showMoon", true)
      } else {
        mapWork.setSceneOptions("showMoon", false)
      }
    }
  },
  {
    key: "6",
    name: "场景Scene",
    describe: "显示天空盒子",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("showSkyBox", true)
      } else {
        mapWork.setSceneOptions("showSkyBox", false)
      }
    }
  },
  {
    key: "7",
    name: "场景Scene",
    describe: "空间背景色",
    operation: "color",
    value: "#000000",
    change(index: number) {
      mapWork.setSceneOptions("backgroundColor", data.value[index].value)
    }
  },
  {
    key: "8",
    name: "场景Scene",
    describe: "大气外光圈",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("showSkyAtmosphere", true)
      } else {
        mapWork.setSceneOptions("showSkyAtmosphere", false)
      }
    }
  },
  {
    key: "9",
    name: "场景Scene",
    describe: "雾化效果",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneOptions("fog", true)
      } else {
        mapWork.setSceneOptions("fog", false)
      }
    }
  },
  {
    key: "10",
    name: "地球Globe",
    describe: "地形夸张倍数",
    operation: "range",
    value: 1,
    min: 1,
    max: 80,
    step: 1,
    change(index: number) {
      mapWork.setSceneGlobeOptions("terrainExaggeration", data.value[index].value)
    }
  },
  {
    key: "11",
    name: "地球Globe",
    describe: "昼夜区域",
    operation: "checked",
    value: "2",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneGlobeOptions("enableLighting", true)
      } else {
        mapWork.setSceneGlobeOptions("enableLighting", false)
      }
    }
  },
  {
    key: "12",
    name: "地球Globe",
    describe: "绘制地面大气",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneGlobeOptions("showGroundAtmosphere", true)
      } else {
        mapWork.setSceneGlobeOptions("showGroundAtmosphere", false)
      }
    }
  },
  {
    key: "13",
    name: "地球Globe",
    describe: "深度监测",
    operation: "checked",
    value: "2",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneGlobeOptions("depthTestAgainstTerrain", true)
      } else {
        mapWork.setSceneGlobeOptions("depthTestAgainstTerrain", false)
      }
    }
  },
  {
    key: "14",
    name: "地球Globe",
    describe: "显示底图",
    operation: "checked",
    value: "1",
    change(index: number) {
      mapWork.showBaseMap(data.value[index].value)
    }
  },
  {
    key: "15",
    name: "地球Globe",
    describe: "地球背景色",
    operation: "color",
    value: "#000000",
    change(index: number) {
      mapWork.setSceneGlobeOptions("baseColor", data.value[index].value)
    }
  },
  {
    key: "16",
    name: "鼠标交互",
    describe: "缩放地图",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("enableZoom", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableZoom", false)
      }
    }
  },
  {
    key: "17",
    name: "鼠标交互",
    describe: "倾斜相机",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("enableTilt", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableTilt", false)
      }
    }
  },
  {
    key: "18",
    name: "鼠标交互",
    describe: "旋转转换位置",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("enableRotate", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableRotate", false)
      }
    }
  },
  {
    key: "19",
    name: "鼠标交互",
    describe: "平移地图",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("enableTranslate", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableTranslate", false)
      }
    }
  },
  {
    key: "20",
    name: "鼠标交互",
    describe: "南北极绕轴心旋转",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("constrainedAxis", true)
      } else {
        mapWork.setSceneCameraControllerOptions("constrainedAxis", false)
      }
    }
  },
  {
    key: "21",
    name: "鼠标交互",
    describe: "是否进入地下",
    operation: "checked",
    value: "1",
    change(index: number) {
      if (Number(data.value[index].value) === 1) {
        mapWork.setSceneCameraControllerOptions("enableCollisionDetection", true)
      } else {
        mapWork.setSceneCameraControllerOptions("enableCollisionDetection", false)
      }
    }
  },
  {
    key: "22",
    name: "鼠标交互",
    describe: "最小碰撞高度",
    operation: "range",
    value: 15000,
    min: 100,
    max: 500000,
    step: 100,
    change(index: number) {
      mapWork.setSceneCameraControllerOptions("minimumCollisionTerrainHeight", data.value[index].value)
    }
  },
  {
    key: "23",
    name: "鼠标交互",
    describe: "相机最近视距",
    operation: "range",
    value: 1,
    min: 1,
    max: 10000,
    step: 1,
    change(index: number) {
      mapWork.setSceneCameraControllerOptions("minimumZoomDistance", data.value[index].value)
    }
  },
  {
    key: "24",
    name: "鼠标交互",
    describe: "相机最远视距",
    operation: "range",
    value: 50000000,
    min: 10000,
    max: 90000000,
    step: 1000,
    change(index: number) {
      mapWork.setSceneCameraControllerOptions("maximumZoomDistance", data.value[index].value)
    }
  },
  {
    key: "25",
    name: "鼠标交互",
    describe: "滚轮放大倍数",
    operation: "range",
    value: 3,
    min: 1,
    max: 10,
    step: 1,
    change(index: number) {
      mapWork.setSceneCameraControllerOptions("zoomFactor", data.value[index].value)
    }
  }
])

const columns: TableColumnType[] = [
  {
    title: "类型",
    dataIndex: "name",
    width: 80,
    customRender: ({ index }: any) => {
      const obj = {
        props: {} as any
      }
      if (index === 0) {
        obj.props.rowSpan = 9
      } else {
        obj.props.rowSpan = 0
      }

      if (index === 9) {
        obj.props.rowSpan = 7
      }
      if (index === 16) {
        obj.props.rowSpan = 12
      }
      return obj
    }
  },
  {
    title: "场景描述",
    dataIndex: "describe"
  },
  {
    title: "操作",
    dataIndex: "operation"
  }
]
const selectOptions = ref([
  {
    value: 3, // Cesium.SceneMode.SCENE3D
    label: "三维视图"
  },
  {
    value: 2, // Cesium.SceneMode.SCENE2D
    label: "二维视图"
  },
  {
    value: 1, // Cesium.SceneMode.COLUMBUS_VIEW
    label: "哥伦布视图"
  }
])

const scene = ref<string>("三维视图")

const handleChange = (value: string) => {
  mapWork.sceneMode(value)
}
</script>
<style scoped lang="less">
:deep(.ant-table-tbody > tr > td) {
  padding: 4px;
}
//调整head行属性
:deep(.ant-table-tbody > tr > th) {
  padding: 4px;
}
</style>

```

