# 贴地表表面漫游

> **分类路径**: 矢量数据 > 漫游路线对象  
> **Main 路径**: `graphic/custom/fixedRoute-ground`  
> **缩略图**: `graphic-custom-fixedRoute-ground.gif`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 5026 |
| `index.tsx` | 173 |
| `index.vue` | 167 |
| `map.js` | 5679 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
export const eventTarget = new mars3d.BaseClass() // 事件对象，用于抛出事件到面板中
let graphicLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.836861, lng: 116.044673, alt: 1395, heading: 14, pitch: -42 }
  },
  control: {
    clockAnimate: true, // 时钟动画控制(左下角)
    timeline: true, // 是否显示时间线控件
    compass: { top: "10px", left: "5px" }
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
  map.toolbar.style.bottom = "55px" // 修改toolbar控件的样式

  // 创建矢量数据图层
  graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)

  addGraphicLayer()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function addGraphicLayer() {
  const fixedRoute = new mars3d.graphic.FixedRoute({
    name: "贴地表表面漫游",
    speed: 160,
    positions: [
      [116.043233, 30.845286, 392.48],
      [116.046833, 30.846863, 411.33],
      [116.052137, 30.848801, 439.45],
      [116.060838, 30.850918, 442.91],
      [116.069013, 30.852035, 435.14],
      [116.18739, 30.854441, 244.53],
      [116.205214, 30.859332, 300.96]
    ],
    clockLoop: true, // 是否循环播放
    camera: {
      type: "gs",
      pitch: -30,
      radius: 500
    },
    // model: {
    //   show: true,
    //   url: '//data.mars3d.cn/gltf/mars/qiche.gltf',
    //   scale: 0.2,
    //   minimumPixelSize: 50,
    // },
    model: {
      url: "//data.mars3d.cn/gltf/mars/jingche/jingche.gltf",
      heading: 90,
      noPitchRoll: true,
      minimumPixelSize: 50
    },
    polyline: {
      color: "#ffff00",
      width: 3
    }
  })
  graphicLayer.addGraphic(fixedRoute)

  // 绑定popup
  bindPopup(fixedRoute)

  // ui面板信息展示
  fixedRoute.on(mars3d.EventType.change, (event) => {
    eventTarget.fire("roamLineChange", event)
  })

  // 不贴地时，直接开始
  // startFly(fixedRoute)

  // 需要计算贴地点时，异步计算完成贴地后再启动
  showLoading()
  fixedRoute.autoSurfaceHeight().then(function (e) {
    hideLoading()
    startFly(fixedRoute)
  })
}

function startFly(fixedRoute) {
  fixedRoute.start()
  fixedRoute.openPopup() // 显示popup

  addParticleSystem(fixedRoute.property)
}

function bindPopup(fixedRoute) {
  fixedRoute.bindPopup(
    `<div style="width: 200px">
      <div>总 距 离：<span id="lblAllLen"> </span></div>
      <div>总 时 间：<span id="lblAllTime"> </span></div>
      <div>开始时间：<span id="lblStartTime"> </span></div>
      <div>剩余时间：<span id="lblRemainTime"> </span></div>
      <div>剩余距离：<span id="lblRemainLen"> </span></div>
    </div>`,
    { closeOnClick: false }
  )

  // 刷新局部DOM,不影响popup面板的其他控件操作
  fixedRoute.on(mars3d.EventType.postRender, function (event) {
    const container = event.container // popup对应的DOM

    const params = fixedRoute?.info
    if (!params) {
      return
    }

    const lblAllLen = container.querySelector("#lblAllLen")
    if (lblAllLen) {
      lblAllLen.innerHTML = mars3d.MeasureUtil.formatDistance(params.distance_all)
    }

    const lblAllTime = container.querySelector("#lblAllTime")
    if (lblAllTime) {
      lblAllTime.innerHTML = mars3d.Util.formatTime(params.second_all / map.clock.multiplier)
    }

    const lblStartTime = container.querySelector("#lblStartTime")
    if (lblStartTime) {
      lblStartTime.innerHTML = mars3d.Util.formatDate(Cesium.JulianDate.toDate(fixedRoute.startTime), "yyyy-M-d HH:mm:ss")
    }

    const lblRemainTime = container.querySelector("#lblRemainTime")
    if (lblRemainTime) {
      lblRemainTime.innerHTML = mars3d.Util.formatTime((params.second_all - params.second) / map.clock.multiplier)
    }

    const lblRemainLen = container.querySelector("#lblRemainLen")
    if (lblRemainLen) {
      lblRemainLen.innerHTML = mars3d.MeasureUtil.formatDistance(params.distance_all - params.distance) || "完成"
    }
  })
}

//  添加尾气粒子效果
function addParticleSystem(property) {
  const particleSystem = new mars3d.graphic.ParticleSystem({
    position: property,
    style: {
      image: "./img/particle/smoke.png",
      particleSize: 12, // 粒子大小（单位：像素）
      emissionRate: 20.0, // 发射速率 （单位：次/秒）
      pitch: 40, // 俯仰角
      maxHeight: 1000, // 超出该高度后不显示粒子效果

      startColor: Cesium.Color.GREY.withAlpha(0.7), // 开始颜色
      endColor: Cesium.Color.WHITE.withAlpha(0.0), // 结束颜色
      startScale: 1.0, //  开始比例（单位：相对于imageSize大小的倍数）
      endScale: 5.0, // 结束比例（单位：相对于imageSize大小的倍数）
      minimumSpeed: 1.0, // 最小速度(米/秒)
      maximumSpeed: 4.0 // 最大速度(米/秒)
    },
    attr: { remark: "车辆尾气" }
  })
  graphicLayer.addGraphic(particleSystem)
}

// ui层使用
export const formatDistance = mars3d.MeasureUtil.formatDistance
export const formatTime = mars3d.Util.formatTime

```


## index.html

```html
<!-- 2017-12-7 14:56:03 | 修改 木遥（微信:  http://marsgis.cn/weixin.html ） -->
<!DOCTYPE html>
<html>

<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport"
    content="width=device-width,initial-scale=1,user-scalable=0,minimum-scale=1.0,maximum-scale=1.0" />
  <meta name="apple-touch-fullscreen" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black" />
  <meta name="format-detection" content="telephone=no" />
  <meta name="x5-fullscreen" content="true" />
  <meta http-equiv="X-UA-Compatible" content="IE=Edge,chrome=1" />
  <!-- 标题及搜索关键字 -->
  <meta name="keywords" content="火星科技,cesium,3D,GIS,marsgis,三维,地球,地图,开发,框架,系统,示例,资料,模型,离线,外包,合肥,安徽,中国" />
  <meta name="description"
    content="火星科技 合肥火星 合肥火星科技 合肥火星科技有限公司 leaflet leaflet框架 leaflet开发 cesium cesium开发 cesium框架 三维 地球 模型  gis marsgis 地图离线 地图开发 地图框架 地图外包 框架 开发 外包  地图离线 二维地图 三维地图 全景漫游 地理信息系统 云GIS 三维GIS GIS平台 WebGIS" />

  <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
  <title>贴地表表面漫游 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

  <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/"
    include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,jquery.range,layer,haoutil,mars3d"></script>

  <link href="/css/style.css" rel="stylesheet" />
  <style>
    .mp_table {
      width: 100%;
      border: #cde1de 1px solid;
      font-size: 12px;
      border-collapse: collapse;
      border-spacing: 0;
    }

    .mp_table tr td {
      padding: 5px 5px;
      text-align: left;
      border: #cde1de 1px solid;
    }

    .mp_table tr td:first-child {
      border-left: none;
    }

    .nametd {
      width: 40%;
    }

    .mp_head2 {
      width: 100%;
      height: 45px;
      line-height: 45px;
      text-align: center;
    }

    .dark .progress {
      margin: 0;
      background-color: #0b2931;
    }
  </style>
</head>

<body class="dark">
  <div id="mars3dContainer" class="mars3d-container"></div>

  <!-- 信息 面板 -->
  <div class="infoview rightbottom" style="min-width: 200px">
    <table class="mp_table">
      <tr>
        <td class="nametd">总长度</td>
        <td id="td_alllength"></td>
      </tr>
      <tr>
        <td class="nametd">已漫游长度</td>
        <td id="td_length"></td>
      </tr>
      <tr>
        <td class="nametd">总时长</td>
        <td id="td_alltimes"></td>
      </tr>
      <tr>
        <td class="nametd">已漫游时间</td>
        <td id="td_times"></td>
      </tr>

      <tr>
        <td class="nametd">经度</td>
        <td id="td_jd"></td>
      </tr>
      <tr>
        <td class="nametd">经度</td>
        <td id="td_wd"></td>
      </tr>
      <tr>
        <td class="nametd">漫游高程</td>
        <td id="td_gd"></td>
      </tr>

      <tr>
        <td colspan="2" style="width: 100%; text-align: center">
          <div class="progress">
            <div class="progress-bar progress-bar-success" role="progressbar" aria-valuenow="0" aria-valuemin="0"
              aria-valuemax="100">0%</div>
          </div>
        </td>
      </tr>
    </table>
  </div>

  <script src="/js/common.js"></script>
  <script src="./map.js"></script>
  <script type="text/javascript">
    "use script" //开发环境建议开启严格模式

    function initUI() {
      //刷新局部DOM,不影响popup面板的其他控件操作

      eventTarget.on("roamLineChange", function (fixedRoute) {
        $("#td_alltimes").html(haoutil.str.formatTime(fixedRoute.second_all))
        $("#td_alllength").html(haoutil.str.formatLength(fixedRoute.distance_all))
        $("#td_length").html(haoutil.str.formatLength(fixedRoute.distance))
        $("#td_times").html(haoutil.str.formatTime(fixedRoute.second))

        $("#td_jd").html(fixedRoute.point.lng)
        $("#td_wd").html(fixedRoute.point.lat)
        $("#td_gd").html(haoutil.str.formatLength(fixedRoute.point.alt))

        showRealTimeInfo(fixedRoute)
      })

      // //显示实时坐标和时间
      function showRealTimeInfo(params) {
        if (params == null) {
          return
        }

        let val = Math.ceil((params.second * 100) / params.second_all)
        if (val < 1) {
          val = 1
        }
        if (val > 100) {
          val = 100
        }

        $(".progress-bar")
          .css("width", val + "%")
          .attr("aria-valuenow", val)
          .html(val + "%")
      }
    }
  </script>
</body>

</html>

```


## index.tsx (React)

```tsx
import { FixedRouteInfo } from "@mars/components/MarsSample/FixedRouteInfo/index"

function UIComponent() {
  return <FixedRouteInfo />
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <fixedRoute-info/>
</template>

<script setup lang="ts">
import fixedRouteInfo from "@mars/components/mars-sample/fixedRoute-info.vue"

</script>

```

