# 集成Demo

> **分类路径**: 可视化 > Three.js支持  
> **Main 路径**: `thirdParty/threejs/demo`  
> **缩略图**: `thirdParty-threejs-demo.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | 否 |
| libs | mars3d, three |
| resources | ThreeLayer.js |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 2029 |
| `map.js` | 4348 |
| `ThreeLayer.js` | 4537 |

## map.js

```javascript
import * as mars3d from "mars3d"
import ThreeLayer from "./ThreeLayer"

export let map // mars3d.Map三维地图对象
let threeLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 30.980053, lng: 117.375049, alt: 110976, heading: 357, pitch: -50 }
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

  threeLayer = new ThreeLayer()
  map.addLayer(threeLayer)

  init3DObject()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

function init3DObject() {
  let minWGS84 = [117.142184, 31.869697]
  let maxWGS84 = [117.357015, 31.713898]
  const ce = Cesium.Cartesian3.fromDegrees((minWGS84[0] + maxWGS84[0]) / 2, (minWGS84[1] + maxWGS84[1]) / 2 - 1, 200000)

  let geometry = new THREE.SphereGeometry(1, 32, 32)
  const sphere = new THREE.Mesh(geometry, new THREE.MeshPhongMaterial({ color: 0xffffff, side: THREE.DoubleSide })) // 12面体

  // translate "up" in Three.js space so the "bottom" of the mesh is the handle
  sphere.scale.set(5000, 5000, 5000)
  sphere.uuid = "sphere"
  const sphereYup = new THREE.Group()
  sphereYup.add(sphere)
  threeLayer.scene.add(sphereYup) // don’t forget to add it to the Three.js scene manually
  sphereYup.position.set(ce.x, ce.y, ce.z)

  const arrXdObj = []

  let xdObj = new XDObject()
  xdObj.threeMesh = sphereYup
  xdObj.minWGS84 = minWGS84
  xdObj.maxWGS84 = maxWGS84
  arrXdObj.push(xdObj)

  geometry = new THREE.DodecahedronGeometry()
  const dodecahedronMesh = new THREE.Mesh(geometry, new THREE.MeshNormalMaterial()) // 12面体
  dodecahedronMesh.scale.set(5000, 5000, 5000)
  dodecahedronMesh.position.z += 15000
  // translate "up" in Three.js space so the "bottom" of the mesh is the handle
  dodecahedronMesh.rotation.x = Math.PI / 2 // rotate mesh for Cesium's Y-up system
  dodecahedronMesh.uuid = "12面体"

  const dodecahedronMeshYup = new THREE.Group()
  dodecahedronMeshYup.add(dodecahedronMesh)
  threeLayer.scene.add(dodecahedronMeshYup) // don’t forget to add it to the Three.js scene manually
  dodecahedronMeshYup.position.set(ce.x, ce.y, ce.z)

  //    Assign Three.js object mesh to our object array
  xdObj = new XDObject()
  xdObj.threeMesh = dodecahedronMeshYup
  xdObj.minWGS84 = minWGS84
  xdObj.maxWGS84 = maxWGS84
  arrXdObj.push(xdObj)

  // 添加灯光，点光源
  const spotLight = new THREE.SpotLight(0xffffff)
  spotLight.position.set(0, 0, 50000)
  spotLight.castShadow = true // 设置光源投射阴影
  spotLight.intensity = 1
  sphereYup.add(spotLight)

  // 添加环境光
  const hemiLight = new THREE.HemisphereLight(0xff0000, 0xff0000, 1)
  sphereYup.add(hemiLight)

  const cartToVec = function (cart) {
    return new THREE.Vector3(cart.x, cart.y, cart.z)
  }

  // Configure Three.js meshes to stand against globe center position up direction
  for (const id in arrXdObj) {
    minWGS84 = arrXdObj[id].minWGS84
    maxWGS84 = arrXdObj[id].maxWGS84
    // convert lat/long center position to Cartesian3
    const center = Cesium.Cartesian3.fromDegrees((minWGS84[0] + maxWGS84[0]) / 2, (minWGS84[1] + maxWGS84[1]) / 2)

    // get forward direction for orienting model
    const centerHigh = Cesium.Cartesian3.fromDegrees((minWGS84[0] + maxWGS84[0]) / 2, (minWGS84[1] + maxWGS84[1]) / 2, 1)

    // use direction from bottom left to top left as up-vector
    const bottomLeft = cartToVec(Cesium.Cartesian3.fromDegrees(minWGS84[0], minWGS84[1]))
    const topLeft = cartToVec(Cesium.Cartesian3.fromDegrees(minWGS84[0], maxWGS84[1]))
    const latDir = new THREE.Vector3().subVectors(bottomLeft, topLeft).normalize()

    // configure entity position and orientation
    arrXdObj[id].threeMesh.position.copy(center)
    arrXdObj[id].threeMesh.lookAt(centerHigh)
    arrXdObj[id].threeMesh.up.copy(latDir)
  }
}

function XDObject() {
  this.threeMesh = null
  this.minWGS84 = null
  this.maxWGS84 = null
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
    <title>集成Demo | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script type="text/javascript" src="/lib/include-lib.js" libpath="/lib/" include="jquery,layer,toastr,font-awesome,layer,haoutil,mars3d,three"></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">


    <div id="mars3dContainer" class="mars3d-container"></div>

    <script src="/js/common.js"></script>
    <script src="/example/thirdParty/threejs/demo/ThreeLayer.js"></script>
    <script src="./map.js"></script>
  </body>
</html>

```

