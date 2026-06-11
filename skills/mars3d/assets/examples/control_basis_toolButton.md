# 自定义工具栏按钮

> **分类路径**: 控件 > 支持的控件  
> **Main 路径**: `control/basis/toolButton`  
> **缩略图**: `control-basis-toolButton.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| resources | index.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.css` | 223 |
| `index.html` | 2463 |
| `map.js` | 2190 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  control: {
    homeButton: true, // 回到默认视域按钮
    navigationHelpButton: false, // 是否显示帮助信息控件
    fullscreenButton: false, // 右下角全屏按钮
    geocoder: false,
    sceneModePicker: false,
    vrButton: false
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

  let hasSelected = false
  const toolButton = new mars3d.control.ToolButton({
    title: "示例按钮bookmark",
    icon: "img/icon/bookmark-one.svg",
    insertIndex: 1, // 插入的位置顺序, 1是home按钮后面
    click: () => {
      hasSelected = !hasSelected
      if (hasSelected) {
        mars3d.DomUtil.addClass(toolButton.container, "toolButton-selected")
        globalMsg("选中了 示例按钮bookmark，回调中想干啥就干啥~")
      } else {
        mars3d.DomUtil.removeClass(toolButton.container, "toolButton-selected")
        globalMsg("取消选中了 示例按钮bookmark，回调中想干啥就干啥~")
      }
    }
  })
  map.addControl(toolButton)

  const toolButton2 = new mars3d.control.ToolButton({
    title: "示例按钮good",
    icon: "img/icon/good.svg",
    insertIndex: 0, // 插入的位置顺序
    click: () => {
      globalMsg("单击了 示例按钮good，回调中想干啥就干啥~")
    }
  })
  map.addControl(toolButton2)

  const toolButton3 = new mars3d.control.ToolButton({
    title: "示例按钮chinese",
    icon: "img/icon/chinese.svg",
    click: () => {
      globalMsg("单击了 示例按钮chinese，回调中想干啥就干啥~")
    }
  })
  map.addControl(toolButton3)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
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
    <title>自定义工具栏按钮 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .selectedToolButton {
        border: 2px solid red;
      }
    </style>

    <!--演示支持iconfont的symbol方式（svg）-->
    <script type="text/javascript" src="//at.alicdn.com/t/font_887615_6g5dbv18yaw.js"></script>
    <style type="text/css">
      .iconsvg {
        width: 1em;
        height: 1em;
        vertical-align: -0.15em;
        fill: currentColor;
        overflow: hidden;
      }
    </style>
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>


    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

