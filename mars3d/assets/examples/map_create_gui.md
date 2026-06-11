# GUI属性控件

> **分类路径**: 快速开始 > UI控件样板  
> **Main 路径**: `map/create/gui`  
> **缩略图**: `map-create-gui.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 3754 |
| `index.tsx` | 4715 |
| `index.vue` | 6624 |
| `map.js` | 1187 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

/**
 * 构造bloom效果对象
 * @type {mars3d.BloomEffect}
 */
let bloomEffect

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.823874, lng: 117.223976, alt: 3509, heading: 0, pitch: -90 }
  },
  control: {
    baseLayerPicker: false
  }
}

export function onMounted(mapInstance) {
  map = mapInstance // 记录首次创建的map
  // 构造bloom效果 用于滑动条测试
  bloomEffect = new mars3d.effect.BloomEffect()
  map.addEffect(bloomEffect)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 调整亮度 （演示滑动条）
export function updateBrightness(val) {
  bloomEffect.brightness = val
}

// 是否运行地图鼠标交互
export function enableMapMouseController(value) {
  map.setSceneOptions({
    cameraController: {
      enableZoom: value,
      enableTranslate: value,
      enableRotate: value,
      enableTilt: value
    }
  })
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
    <title>GUI | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,mars3d-wind"
    ></script>

    <!--左上角面板gui-->
    <script src="/lib/datgui/dat.gui.min.js"></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .infoview {
        padding: 0;
      }
      .infoview div {
        margin-top: 0;
        max-height: 25px;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI() {
        let object = {
          滑动条: 9000,
          输入框: "mars3d",
          获取值: 1,
          颜色选择css: "#FF0000",
          颜色选择rgb: [0, 128, 255],
          颜色选择hsv: { h: 350, s: 0.9, v: 0.3 }
        }

        // eslint-disable-next-line no-undef
        let gui = new dat.GUI({
          autoPlace: false
        })
        gui.add(object, "滑动条", 1, 256 * 256, 1).onChange((e) => console.log("滑动条", e))

        const getValue = gui.add(object, "获取值", 0, 1, 0.1).getValue()
        haoutil.msg(`获得的值${getValue}`)
        // 或者
        // console.log(object.opacity);

        gui.add(object, "输入框").onChange((e) => console.log("输入框", e))

        gui.addColor(object, "颜色选择css").onChange((color) => console.log("颜色选择css", color))
        gui.addColor(object, "颜色选择rgb").onChange((color) => console.log("颜色选择rgb", color))

        // 删除该一个控制器
        const control = gui.addColor(object, "颜色选择hsv").onChange((color) => console.log("颜色选择hsv", color))
        setTimeout(() => {
          haoutil.msg("删除某个控制器")
          gui.remove(control)
        }, 5000)

        gui.domElement.classList.add("infoview")
        document.body.appendChild(gui.domElement)
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsGui, MarsPannel, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"
import type { GuiItem } from "@mars/components/MarsUI"
import { useRef } from "react"

function UIComponent() {
  const options: GuiItem[] = [
    {
      type: "inputGroup",
      field: "dufenmiao",
      tooltip: "测试",
      label: "度分秒",
      extra: "{type}-{dufenmiao}",
      value: [1, 2, 3],
      units: ["度", "分", "秒"],
      change(value, data) {
        console.log("数据change变化", value, data)
      }
    },
    {
      type: "custom",
      label: "按钮",
      element: (
        <Space>
          <MarsButton>测试</MarsButton>
          <MarsButton>测试1</MarsButton>
        </Space>
      )
    },
    {
      type: "radio",
      field: "type",
      label: "单选",
      value: "1",
      // 显示过滤器 可以直接传递boolean
      show(data) {
        return data.speed !== "2"
      },
      options: [
        {
          label: "十进制",
          value: "1"
        },
        {
          label: "度分秒",
          value: "2"
        },
        {
          label: "平面坐标",
          value: "3"
        }
      ],
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "checkbox",
      field: "type2",
      label: "多选",
      value: ["1"],
      options: [
        {
          label: "十进制",
          value: "1"
        },
        {
          label: "度分秒",
          value: "2"
        },
        {
          label: "平面坐标",
          value: "3"
        }
      ],
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "select",
      field: "speed",
      label: "速度",
      value: "1",
      options: [
        {
          label: "1",
          value: "1"
        },
        {
          label: "2",
          value: "2"
        },
        {
          label: "3",
          value: "3"
        }
      ]
    },
    {
      type: "input",
      field: "jingdu",
      label: "经度",
      value: "122.234324",
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "color",
      field: "color",
      label: "颜色",
      value: "#842e2e",
      change(value, data) {
        console.log("数据change变化", value, data)
      }
    },
    {
      type: "textarea",
      field: "remark",
      label: "备注",
      value: "测试",
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "switch",
      field: "opener",
      label: "开关",
      value: false,
      change(value, data) {
        console.log("数据change变化", value, data.opener)
      }
    },
    {
      type: "number",
      field: "count",
      label: "数字",
      step: 0.1,
      min: -10,
      max: 100,
      value: 0.3,
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "slider",
      field: "opcity",
      label: "滑动输入",
      extra: "{opcity}",
      step: 0.1,
      min: -10,
      max: 100,
      value: 0.3,
      change(data) {
        console.log("数据change变化", data)
      }
    },
    {
      type: "slider",
      field: "range",
      label: "双向滑动",
      step: 0.1,
      range: true,
      min: -10,
      max: 100,
      value: [1, 50],
      extra: "{range}",
      change(data) {
        console.log("数据change变化", data)
      }
    }
  ]

  const guiRef = useRef<any>()

  return (
    <MarsPannel visible={true} width={400} right={10} top={10} bottom="50">
      <MarsGui ref={guiRef} options={options}></MarsGui>
      <Space wrap>
        <MarsButton
          onClick={() => {
            guiRef.current.updateField("speed", "3")
          }}
        >
          改变值
        </MarsButton>
        <MarsButton
          onClick={() => {
            guiRef.current.delete("dufenmiao")
          }}
        >
          删除
        </MarsButton>
        <MarsButton
          onClick={() => {
            guiRef.current.reset()
          }}
        >
          重置
        </MarsButton>

        <MarsButton
          onClick={() => {
            guiRef.current.updateFields({
              opcity: 0.8,
              remark: "胡歌"
            })
          }}
        >
          批量更新
        </MarsButton>
      </Space>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" top="20" right="10" :width="400">
    <!-- 方式一： 通过组件api 删除或添加显示的元素， option不需要是响应式数据 -->
    <h3 class="f-push-10-t">表单一</h3>
    <mars-gui ref="marsGuiRef" :options="options" @change="gui1Change"></mars-gui>

    <!-- 方式二： 直接通过options控制显示元素， option需要是响应式数据 -->
    <h3 class="f-push-10-t">表单二</h3>
    <div class="f-mb">
      <mars-gui :options="options2"></mars-gui>
    </div>
    <div class="f-mb">
      <a-space>
        <mars-button @click="deleteJingdu">删除数字</mars-button>
        <mars-button @click="deleteFirst">删除第一个</mars-button>
        <mars-button @click="insertOne">插入一个</mars-button>
        <mars-button @click="insertMore">插入多个</mars-button>
      </a-space>
    </div>
    <div class="f-mb">
      <a-space>
        <mars-button @click="updateExtra">改变后缀</mars-button>
        <mars-button @click="updateAll">完全替换</mars-button>
        <mars-button @click="updateAllDate">批量更新</mars-button>
      </a-space>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { $message } from "@mars/components/mars-ui"
import MarsButton from "@mars/components/mars-ui/mars-button/index.vue"
import type { GuiItem } from "@mars/components/mars-ui/mars-gui"
import * as mapWork from "./map.js"
import { ref, h, defineComponent } from "vue"

const options: GuiItem[] = [
  {
    type: "inputGroup",
    field: "dufenmiao",
    label: "度分秒",
    extra: "{type}-{dufenmiao}",
    value: [1, 2, 3],
    units: ["度", "分", "秒"],
    change(data) {
      console.log(data)
    }
  },
  {
    type: "select",
    field: "car",
    label: "下拉选择",
    value: "小汽车",
    data: [
      {
        label: "小汽车",
        value: "小汽车"
      },
      {
        label: "货车",
        value: "货车"
      },
      {
        label: "救护车",
        value: "救护车"
      }
    ],
    change(data) {
      $message("你选择了：" + data)
    },
    extra(data) {
      return data.car
    }
  },
  {
    type: "input",
    field: "inputValue",
    label: "输入框",
    value: "mars3d",
    change(data) {
      $message("你输入了：" + data)
    },
    extra: h(
      MarsButton,
      {
        onClick: () => {
          alert("点击了")
        }
      },
      "测试"
    ),
    extraType: "custom"
    // extra: "<mars-button>测试</mars-button>"
  },
  {
    type: "textarea",
    field: "remark",
    label: "备注",
    value: "火星科技",
    change(data) {
      $message("你输入了：" + data)
    }
  },
  {
    type: "number",
    field: "count",
    label: "数字",
    step: 0.1,
    min: -10,
    max: 100,
    value: 0.3,
    change(data) {
      $message("你输入了：" + data)
    }
  },
  {
    type: "color",
    field: "chooseColor",
    label: "选择颜色",
    value: "#fff",
    change(data) {
      console.log(data)
    }
  },
  {
    type: "checkbox",
    field: "type",
    label: "多选",
    value: ["火星"],

    data: [
      {
        label: "火星",
        value: "火星"
      },
      {
        label: "地球",
        value: "地球"
      },
      {
        label: "太阳",
        value: "太阳"
      }
    ],
    change(data) {
      if (data[0]) {
        $message("你选择了：" + data)
      } else {
        $message("取消所有选择")
      }
    }
  },
  {
    type: "radio",
    field: "type2",
    label: "单选",
    value: "火星",
    // 显示过滤器 可以直接传递boolen
    show(data) {
      return data.speed !== "2"
    },
    data: [
      {
        label: "火星",
        value: "火星"
      },
      {
        label: "地球",
        value: "地球"
      },
      {
        label: "太阳",
        value: "太阳"
      }
    ],
    change(data) {
      $message("你选择了：" + data)
    }
  },
  {
    type: "slider",
    field: "opcity",
    label: "滑动输入",
    step: 0.05,
    min: -0.5,
    max: 1.5,
    value: 0,
    extra: "{opcity}",
    change(data) {
      mapWork.updateBrightness(data)
      console.log(data)
    }
  },
  {
    type: "slider",
    field: "range",
    label: "双向滑动",
    step: 0.1,
    range: true,
    min: -10,
    max: 100,
    value: [1, 50],
    extra: "{range}",
    change(data) {
      console.log(data)
    }
  },
  {
    type: "switch",
    field: "opener",
    label: "允许鼠标操作",
    value: true,
    change(data) {
      mapWork.enableMapMouseController(data) // 调用地图方法
    }
  }
]

const marsGuiRef = ref()

// 删除数字
function deleteJingdu() {
  marsGuiRef.value.delete("count")
}

// 删除第一个
function deleteFirst() {
  marsGuiRef.value.delete(0)
}

// 在指定位置插入内容
function insertOne() {
  marsGuiRef.value.insert(3, {
    type: "input",
    field: "weidu",
    label: "纬度",
    value: "122.234324",
    change(data) {
      console.log(data)
    }
  })
}

// 在指点位置插入更多内容
function insertMore() {
  marsGuiRef.value.insert(
    6,
    {
      type: "input",
      field: "field1",
      label: "字段1",
      value: "字段一",
      change(data) {
        console.log(data)
      }
    },
    {
      type: "input",
      field: "field2",
      label: "字段2",
      value: "字段二",
      change(data) {
        console.log(data)
      }
    }
  )
}

// 更新显示面板
function updateExtra() {
  marsGuiRef.value.updateExtra("dufenmiao", "测试改变为显示经度{jingdu}")
}

// gui对象改变时就会触发
function gui1Change(data) {
  console.log(data) // data为该gui对象包含的所有数据
}

const options2 = ref<GuiItem[]>([
  {
    type: "input",
    field: "field1",
    label: "字段1",
    value: "字段一",
    change(data) {
      console.log(data)
    }
  }
])

// 更新gui所有内容
function updateAll() {
  options2.value = [
    {
      type: "input",
      field: "field2",
      label: "字段2",
      value: "字段二",
      change(data) {
        console.log(data)
      }
    }
  ]
}

function updateAllDate() {
  marsGuiRef.value.updateFields({
    opcity: 0.8,
    car: "货车"
  })
}
</script>
<style lang="less"></style>

```

