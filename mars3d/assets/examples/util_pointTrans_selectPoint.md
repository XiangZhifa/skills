# 坐标拾取和转换

> **分类路径**: 地球场景控制 > 鼠标交互控制  
> **Main 路径**: `util/pointTrans/selectPoint`  
> **缩略图**: `util-pointTrans-selectPoint.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 14295 |
| `index.tsx` | 7808 |
| `index.vue` | 6674 |
| `map.js` | 3007 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.728284, lng: 117.274164, alt: 25061, heading: 358, pitch: -69 },
    fxaa: true
  }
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

  const point = map.getCenter()
  point.format()
  eventTarget.fire("loadCenterPoint", { point })
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 获取默认point点
export function defultPoint() {
  const point = map.getCenter()
  point.format()
  return {
    lng: point.lng,
    lat: point.lat,
    alt: point.alt
  }
}

// 坐标转化的三种方法
export function marsUtilFormtNum(item, num) {
  return mars3d.Util.formatNum(item, num)
}
export function marsPointTrans(item) {
  return mars3d.PointTrans.degree2dms(item)
}
export function marsProj4Trans(JD, WD, radio) {
  if (radio === "2") {
    return mars3d.PointTrans.proj4Trans([JD, WD], mars3d.CRS.EPSG4326, mars3d.CRS.CGCS2000_GK_Zone_6)
  } else {
    return mars3d.PointTrans.proj4Trans([JD, WD], mars3d.CRS.EPSG4326, mars3d.CRS.CGCS2000_GK_Zone_3)
  }
}

// 转换成十进制的方法
export function marsDms2degree(du, fen, miao) {
  return mars3d.PointTrans.dms2degree(du, fen, miao)
}
export function marsZONEtoCRS(jd, wd, radio) {
  if (radio === "2") {
    return mars3d.PointTrans.proj4Trans([jd, wd], mars3d.CRS.CGCS2000_GK_Zone_6, mars3d.CRS.EPSG4326)
  } else {
    return mars3d.PointTrans.proj4Trans([jd, wd], mars3d.CRS.CGCS2000_GK_Zone_3, mars3d.CRS.EPSG4326)
  }
}

// 地图选点
export function bindMourseClick() {
  map.setCursor(true)
  map.once(mars3d.EventType.click, function (event) {
    map.setCursor(false)
    const cartesian = event.cartesian
    const point = mars3d.LngLatPoint.fromCartesian(cartesian)
    point.format() // 经度、纬度、高度

    eventTarget.fire("clickMap", { point })
  })
}

let pointEntity
export function updateMarker(hasCenter, jd, wd, alt) {
  const position = [jd, wd, alt]

  if (pointEntity == null) {
    pointEntity = new mars3d.graphic.PointEntity({
      position: position,
      style: {
        color: "#3388ff",
        pixelSize: 10,
        outlineColor: "#ffffff",
        outlineWidth: 2
      }
    })
    map.graphicLayer.addGraphic(pointEntity)
  } else {
    pointEntity.position = position
  }

  if (hasCenter) {
    pointEntity.flyTo({ radius: 1000 })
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
    <title>坐标拾取和转换 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-checkbox,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>
    <div class="infoview">
      <div>
        <!-- radio 按钮 -->
        <div>
          <span>范围：</span>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="rdoType1" name="rdoType" value="1" checked />
            <label for="rdoType1">十进制</label>
          </div>
          <div class="radio radio-info radio-inline">
            <input type="radio" id="rdoType2" name="rdoType" value="2" />
            <label for="rdoType2">度分秒</label>
          </div>
          <div class="radio radio-info radio-inline" title="2000平面坐标">
            <input type="radio" id="rdoType3" name="rdoType" value="3" />
            <label for="rdoType3">平面坐标</label>
          </div>
        </div>

        <!--十进制 经纬度坐标 高程 表单 -->
        <form id="decimalSystemForm" class="form-horizontal" autocomplete="off">
          <div class="viewTen">
            <div title="请输入-180至180之间的数字">
              <label>经度：</label>
              <input type="text" id="txtLngTen" step="0.000001" onchange="changeTen()" />
            </div>
            <div title="请输入-90至90之间的数字">
              <label>纬度：</label>
              <input type="text" id="txtLatTen" step="0.000001" onchange="changeTen()" />
            </div>
            <div>
              <label>高程：</label>
              <input type="text" id="txtLatAlt" step="0.1" onchange="changeTen()" />
            </div>
          </div>
        </form>

        <!-- 度分秒 经纬度 高程表单 -->
        <form id="coordinateForm" autocomplete="off">
          <div class="viewDms" style="display: none">
            <div>
              <label>经度：</label>
              <input type="text" style="width: 80px" id="txtLngDegree" onchange="changeDfm()" /><label>&nbsp;° </label>
              <input type="text" style="width: 80px" id="txtLngMinute" onchange="changeDfm()" /><label>&nbsp;′ </label>
              <input type="text" style="width: 80px" id="txtLngSecond" onchange="changeDfm()" /><label>&nbsp;″ </label>
            </div>
            <div>
              <label>纬度：</label>
              <input type="text" style="width: 80px" id="txtLatDegree" onchange="changeDfm()" /><label>&nbsp;° </label>
              <input type="text" style="width: 80px" id="txtLatMinute" onchange="changeDfm()" /><label>&nbsp;′ </label>
              <input type="text" style="width: 80px" id="txtLatSecond" onchange="changeDfm()" /><label>&nbsp;″ </label>
            </div>
            <div>
              <label>高程：</label>
              <input type="text" name="txtDmsAlt" id="txtDmsAlt" step="0.1" onchange="changeDfm()" />
            </div>
          </div>
        </form>

        <!-- 2000平面坐标 表单-->
        <form class="planeForm" autocomplete="off">
          <div class="viewGk" style="display: none">
            <div>
              <span>分带：</span>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="rdoGkType1" name="rdoGkType" value="1" checked />
                <label for="rdoGkType1">三度带</label>
              </div>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="rdoGkType2" name="rdoGkType" value="2" checked />
                <label for="rdoGkType2">六度带</label>
              </div>
            </div>

            <div class="viewGk3" style="display: none">
              <div>
                <label>纵坐标：</label>
                <input type="text" id="txtGk3X" onchange="change3GKZone()" />
              </div>
              <div>
                <label>横坐标：</label>
                <input type="text" id="txtGk3Y" onchange="change3GKZone()" />
              </div>
              <div>
                <label>高度值：</label>
                <input type="text" id="txtGk3Alt" step="0.1" onchange="change3GKZone()" />
              </div>
            </div>

            <div class="viewGk6">
              <div>
                <label>纵坐标：</label>
                <input type="text" id="txtGk6X" onchange="change6GKZone()" />
              </div>
              <div>
                <label>横坐标：</label>
                <input type="text" id="txtGk6Y" onchange="change6GKZone()" />
              </div>
              <div>
                <label>高度值：</label>
                <input type="text" id="txtGk6Alt" step="0.1" onchange="change6GKZone()" />
              </div>
            </div>
          </div>
        </form>
      </div>
      <!-- "坐标定位" button按钮 -->
      <div style="text-align: center">
        <input type="button" class="btn btn-primary" value="图上拾取" onclick="bindMourseClick()" />
        <input type="button" class="btn btn-primary" value="坐标定位" onclick="submitCenter()" />
      </div>
    </div>

    <!--业务代码-->
    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script>
      "use script" //开发环境建议开启严格模式

      //全局中间变量
      let currJD
      let currWD
      let currGD

      function initUI(options) {
        //默认显示地图中心点坐标
        let point = map.getCenter()
        point.format()
        currJD = point.lng
        currWD = point.lat
        currGD = point.alt
        updateTen()

        $('input:radio[name="rdoType"]').change(function () {
          let selectType = $(this).val()

          switch (selectType) {
            default:
              //十进制
              $(".viewTen").show()
              $(".viewDms").hide()
              $(".viewGk").hide()
              updateTen()
              break
            case "2": //度分秒
              $(".viewDms").show()
              $(".viewTen").hide()
              $(".viewGk").hide()
              updataDfm()
              break
            case "3": //CGCS2000
              $(".viewTen").hide()
              $(".viewDms").hide()
              $(".viewGk").show()
              updata3GKZone()
              updata6GKZone()
              break
          }
        })

        $('input:radio[name="rdoGkType"]').change(function () {
          let selectType2 = $(this).val()
          switch (selectType2) {
            default:
              $(".viewGk3").show()
              $(".viewGk6").hide()
              updata3GKZone()
              break
            case "2": //当前视角范围
              $(".viewGk3").hide()
              $(".viewGk6").show()
              updata6GKZone()
              break
          }
        })
      }

      //修改了：十进制
      function changeTen() {
        currJD = Number($("#txtLngTen").val() || 0) //获取经度
        currWD = Number($("#txtLatTen").val() || 0) //获取纬度
        currGD = Number($("#txtLatAlt").val() || 0) //高度
      }
      //更新：十进制
      function updateTen() {
        $("#txtLngTen").val(mars3d.Util.formatNum(currJD, 6))
        $("#txtLatTen").val(mars3d.Util.formatNum(currWD, 6))
        $("#txtLatAlt").val(mars3d.Util.formatNum(currGD, 1))
      }

      //修改了：度分秒
      function changeDfm() {
        let jd_du = Number($("#txtLngDegree").val() || 0) //获取
        let jd_fen = Number($("#txtLngMinute").val() || 0)
        let jd_miao = Number($("#txtLngSecond").val() || 0)
        currJD = mars3d.PointTrans.dms2degree(jd_du, jd_fen, jd_miao)

        let wd_du = Number($("#txtLatDegree").val() || 0) //获取
        let wd_fen = Number($("#txtLatMinute").val() || 0)
        let wd_miao = Number($("#txtLatSecond").val() || 0)
        currWD = mars3d.PointTrans.dms2degree(wd_du, wd_fen, wd_miao)

        currGD = Number($("#txtDmsAlt").val() || 0) //高度
      }
      //更新：度分秒
      function updataDfm() {
        let tenJD = mars3d.PointTrans.degree2dms(currJD)
        $("#txtLngDegree").val(tenJD.degree)
        $("#txtLngMinute").val(tenJD.minute)
        $("#txtLngSecond").val(tenJD.second)

        let tenWD = mars3d.PointTrans.degree2dms(currWD)
        $("#txtLatDegree").val(tenWD.degree)
        $("#txtLatMinute").val(tenWD.minute)
        $("#txtLatSecond").val(tenWD.second)

        $("#txtDmsAlt").val(currGD)
      }

      //修改了：2000平面坐标三分度
      function change3GKZone() {
        let jd = Number($("#txtGk3X").val()) //获取
        let wd = Number($("#txtGk3Y").val())

        let gk3 = mars3d.PointTrans.proj4Trans([jd, wd], mars3d.CRS.CGCS2000_GK_Zone_3, mars3d.CRS.EPSG4326)
        currJD = gk3[0]
        currWD = gk3[1]

        currGD = Number($("#txtGk3Alt").val() || 0) //高度
      }
      //更新：2000平面坐标三分度
      function updata3GKZone() {
        let zone3 = mars3d.PointTrans.proj4Trans([currJD, currWD], mars3d.CRS.EPSG4326, mars3d.CRS.CGCS2000_GK_Zone_3) //十进制转2000平面三分度
        $("#txtGk3X").val(mars3d.Util.formatNum(zone3[0], 1))
        $("#txtGk3Y").val(mars3d.Util.formatNum(zone3[1], 1))
        $("#txtGk3Alt").val(currGD)
      }

      //修改了：2000平面坐标六分度
      function change6GKZone() {
        let jd = Number($("#txtGk6X").val()) //获取
        let wd = Number($("#txtGk6Y").val())
        let gk6 = mars3d.PointTrans.proj4Trans([jd, wd], mars3d.CRS.CGCS2000_GK_Zone_6, mars3d.CRS.EPSG4326)

        currJD = gk6[0]
        currWD = gk6[1]
        currGD = Number($("#txtGk6Alt").val() || 0) //高度
      }
      //更新：2000平面坐标六分度
      function updata6GKZone() {
        let zoon6 = mars3d.PointTrans.proj4Trans([currJD, currWD], mars3d.CRS.EPSG4326, mars3d.CRS.CGCS2000_GK_Zone_6) //十进制转2000平面六分度
        $("#txtGk6X").val(mars3d.Util.formatNum(zoon6[0], 1))
        $("#txtGk6Y").val(mars3d.Util.formatNum(zoon6[1], 1))
        $("#txtGk6Alt").val(currGD)
      }

      //图上拾取
      function bindMourseClick() {
        map.setCursor(true)
        map.once(mars3d.EventType.click, function (event) {
          map.setCursor(false)
          let cartesian = event.cartesian
          let point = mars3d.LngLatPoint.fromCartesian(cartesian)
          point.format() //经度、纬度、高度

          currJD = point.lng
          currWD = point.lat
          currGD = point.alt

          //更新面板
          let selectType = $('input:radio[name="rdoType"]:checked').val()
          switch (selectType) {
            default:
              //十进制
              updateTen()
              break
            case "2": //度分秒
              updataDfm()
              break
            case "3": //CGCS2000
              {
                let selectType2 = $('input:radio[name="rdoGkType"]:checked').val()
                if (selectType2 == "2") {
                  updata6GKZone()
                } else {
                  updata3GKZone()
                }
              }
              break
          }
          //end
          updateMarker()
        })
      }

      function submitCenter() {
        if (currJD > 180 || currJD < -180) {
          haoutil.alert("请输入有效的经度值！")
          return
        }
        if (currWD > 90 || currWD < -90) {
          haoutil.alert("请输入有效的纬度值！")
          return
        }

        updateMarker(true) //更新点
      }

      let pointEntity
      function updateMarker(hasCenter) {
        let position = [currJD, currWD, currGD]
        if (pointEntity == null) {
          pointEntity = new mars3d.graphic.PointEntity({
            position: position,
            style: {
              color: "#3388ff",
              pixelSize: 10,
              outlineColor: "#ffffff",
              outlineWidth: 2
            }
          })
          map.graphicLayer.addGraphic(pointEntity)
        } else {
          pointEntity.position = position
        }

        if (hasCenter) {
          pointEntity.flyTo({ radius: 1000 })
        }
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsButton, MarsPannel, MarsGui } from "@mars/components/MarsUI"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import * as mapWork from "./map.js"
import { useCallback, useEffect, useMemo, useRef } from "react"

function UIComponent() {
  const marsGuiRef = useRef<any>()

  const options: GuiItem[] = [
    {
      type: "radio",
      field: "type",
      label: "类型",
      value: "1",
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
      ]
    },
    {
      type: "input",
      field: "lng",
      label: "经度",
      value: 117.270617,
      show(data) {
        return data.type === "1"
      },
      change(value, data) {
        console.log(data)

        changeDmsGk(data)
      }
    },
    {
      type: "input",
      field: "lat",
      label: "纬度",
      value: 31.815012,
      show(data) {
        return data.type === "1"
      },
      change(value, data) {
        changeDmsGk(data)
      }
    },
    {
      type: "input",
      field: "alt",
      label: "高程",
      value: 0,
      show(data) {
        return data.type === "1"
      },
      change(value, data) {
        changeDmsGk(data)
      }
    },
    {
      type: "inputGroup",
      field: "lngDMS",
      label: "经度",
      value: [117, 16, 14],
      units: ["度", "分", "秒"],
      show(data) {
        return data.type === "2"
      },
      change(value, data) {
        changeGk(data)
      }
    },
    {
      type: "inputGroup",
      field: "latDMS",
      label: "纬度",
      value: [31, 48, 54],
      units: ["度", "分", "秒"],
      show(data) {
        return data.type === "2"
      },
      change(value, data) {
        changeGk(data)
      }
    },
    {
      type: "input",
      field: "altDMS",
      label: "高程",
      value: 0,
      show(data) {
        return data.type === "2"
      },
      change(value, data) {
        changeGk(data)
      }
    },
    {
      type: "radio",
      field: "radioFendai",
      label: "分带",
      value: "1",
      options: [
        {
          label: "三度带",
          value: "1"
        },
        {
          label: "六度带",
          value: "2"
        }
      ],
      change(value, data) {
        changeValue(data)
      },
      show(data) {
        return data.type === "3"
      }
    },
    {
      type: "input",
      field: "gk6X",
      label: "纵坐标",
      value: 39525622.7,
      show(data) {
        return data.type === "3"
      },
      change(value, data) {
        changeDms(data)
      }
    },
    {
      type: "input",
      field: "gk6Y",
      label: "横坐标",
      value: 3521371.9,
      show(data) {
        return data.type === "3"
      },
      change(value, data) {
        changeDms(data)
      }
    },
    {
      type: "input",
      field: "gkAlt",
      label: "高度值",
      value: 0,
      show(data) {
        return data.type === "3"
      },
      change(value, data) {
        changeDms(data)
      }
    }
  ]

  // 十进制转2000平面三分度六分度
  const changeValue = useCallback((data) => {
    marsZONEtoCRS(data)
    marsProj4Trans(data)
  }, [])

  // 界面一
  const changeDmsGk = useCallback((data) => {
    marsPointTrans(data)
    marsProj4Trans(data)
  }, [])

  // 界面二
  const changeGk = useCallback((data) => {
    marsGuiRef.current.updateField(
      "lng",
      mapWork.marsDms2degree(
        mapWork.marsUtilFormtNum(data.lngDMS[0], 6),
        mapWork.marsUtilFormtNum(data.lngDMS[1], 6),
        mapWork.marsUtilFormtNum(data.lngDMS[2], 6)
      )
    )
    marsGuiRef.current.updateField(
      "lat",
      mapWork.marsDms2degree(
        mapWork.marsUtilFormtNum(data.latDMS[0], 6),
        mapWork.marsUtilFormtNum(data.latDMS[1], 6),
        mapWork.marsUtilFormtNum(data.latDMS[2], 6)
      )
    )
    marsGuiRef.current.updateField("alt", data.altDMS)

    marsProj4Trans(data)
  }, [])

  // 界面三
  const changeDms = useCallback((data) => {
    marsZONEtoCRS(data)
    marsPointTrans(data)
  }, [])

  // 更新度分秒
  const marsUpdataPosition = useCallback((data) => {
    marsGuiRef.current.updateField("lng", mapWork.marsUtilFormtNum(data.lng, 6))
    marsGuiRef.current.updateField("lat", mapWork.marsUtilFormtNum(data.lat, 6))
    marsGuiRef.current.updateField("alt", mapWork.marsUtilFormtNum(data.alt, 6))
  }, [])

  // 平面坐标转经纬度并更新
  const marsZONEtoCRS = useCallback((data) => {
    const zone = mapWork.marsZONEtoCRS(Number(data.gk6X), Number(data.gk6Y), data.radioFendai)
    marsGuiRef.current.updateField("lng", mapWork.marsUtilFormtNum(zone[0], 6))
    marsGuiRef.current.updateField("lat", mapWork.marsUtilFormtNum(zone[1], 6))
    marsGuiRef.current.updateField("alt", data.gkAlt)
  }, [])

  // 经纬度转平面坐标并更新
  const marsProj4Trans = useCallback((data) => {
    console.log(data)

    const zone = mapWork.marsProj4Trans(
      mapWork.marsUtilFormtNum(data.lng, 6),
      mapWork.marsUtilFormtNum(data.lat, 6),
      marsGuiRef.current.getValue("radioFendai")
    )
    marsGuiRef.current.updateField("gk6X", mapWork.marsUtilFormtNum(zone[0], 1))
    marsGuiRef.current.updateField("gk6Y", mapWork.marsUtilFormtNum(zone[1], 1))
    marsGuiRef.current.updateField("gkAlt", mapWork.marsUtilFormtNum(data.alt, 6))
  }, [])

  // 经纬度转度分秒并更新
  const marsPointTrans = useCallback((data) => {
    const lngDMS = [mapWork.marsPointTrans(data.lng).degree, mapWork.marsPointTrans(data.lng).minute, mapWork.marsPointTrans(data.lng).second]
    const latDMS = [mapWork.marsPointTrans(data.lat).degree, mapWork.marsPointTrans(data.lat).minute, mapWork.marsPointTrans(data.lat).second]
    marsGuiRef.current.updateField("lngDMS", lngDMS)
    marsGuiRef.current.updateField("latDMS", latDMS)
    marsGuiRef.current.updateField("altDMS", mapWork.marsUtilFormtNum(data.alt, 6))
  }, [])

  // 坐标定位
  const submitCenter = useCallback(() => {
    const data = marsGuiRef.current.getValues()
    mapWork.updateMarker(true, data.lng, data.lat, data.alt)
  }, [])

  useMemo(() => {
    // 图上拾取的坐标
    mapWork.eventTarget.on("clickMap", (event: any) => {
      const data = {
        lng: event.point.lng,
        lat: event.point.lat,
        alt: event.point.alt
      }

      marsUpdataPosition(data)
      marsPointTrans(data)
      marsProj4Trans(data)
      // 更新面板
      mapWork.updateMarker(false, data.lng, data.lat, data.alt)
    })
  }, [])

  useEffect(() => {
    const defaultPoitn = mapWork.defultPoint()

    marsUpdataPosition(defaultPoitn)

    marsPointTrans(defaultPoitn)

    marsProj4Trans(defaultPoitn)
  }, [])

  return (
    <MarsPannel visible={true} right="10" top="10" width="360">
      <MarsGui options={options} formProps={{ labelCol: { span: 5 } }} ref={marsGuiRef}></MarsGui>

      <div className="f-tac">
        <Space>
          <MarsButton
            onClick={() => {
              mapWork.bindMourseClick()
            }}
          >
            图上拾取
          </MarsButton>
          <MarsButton
            onClick={() => {
              submitCenter()
            }}
          >
            坐标定位
          </MarsButton>
        </Space>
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
    <a-form>
      <a-form-item label="类型">
        <a-radio-group v-model:value="formState.radioFanwei" @change="changeFanwei">
          <a-radio value="1">十进制</a-radio>
          <a-radio value="2">度分秒</a-radio>
          <a-radio value="3" title="2000平面坐标">平面坐标</a-radio>
        </a-radio-group>
      </a-form-item>

      <!-- 十进制的面板 -->
      <div v-show="formState.radioFanwei == '1'">
        <a-form-item label="经度" class="shijingzhi" @change="changeJWD">
          <mars-input v-model:value="formState.jd"> </mars-input>
        </a-form-item>
        <a-form-item label="纬度" class="shijingzhi">
          <mars-input v-model:value="formState.wd" @change="changeJWD"> </mars-input>
        </a-form-item>
        <a-form-item label="高程" class="shijingzhi">
          <mars-input v-model:value="formState.alt" @change="changeJWD"> </mars-input>
        </a-form-item>
      </div>

      <!-- 度分秒的面板 -->
      <div v-show="formState.radioFanwei == '2'">
        <a-form-item label="经度">
          <a-space>
            <mars-input v-model:value="formState.jdDegree" class="dufenmiao" @change="changeDMS"> </mars-input>°
            <mars-input v-model:value="formState.jdMinute" class="dufenmiao" @change="changeDMS"> </mars-input>'
            <mars-input v-model:value="formState.jdSecond" class="dufenmiao" @change="changeDMS"> </mars-input>"
          </a-space>
        </a-form-item>
        <a-form-item label="纬度">
          <a-space>
            <mars-input v-model:value="formState.wdDegree" class="dufenmiao" @change="changeDMS"> </mars-input>°
            <mars-input v-model:value="formState.wdMinute" class="dufenmiao" @change="changeDMS"> </mars-input>'
            <mars-input v-model:value="formState.wdSecond" class="dufenmiao" @change="changeDMS"> </mars-input>"
          </a-space>
        </a-form-item>
        <a-form-item label="高程" class="shijingzhi">
          <mars-input v-model:value="formState.alt"> </mars-input>
        </a-form-item>
      </div>

      <!-- 平面坐标的面板 -->
      <div v-show="formState.radioFanwei == '3'">
        <a-form-item label="分带">
          <a-radio-group v-model:value="formState.radioFendai" @change="changeFendai">
            <a-radio value="1">三度带</a-radio>
            <a-radio value="2">六度带</a-radio>
          </a-radio-group>
        </a-form-item>
        <a-form-item label="纵坐标" class="shijingzhi">
          <mars-input v-model:value="formState.gk6X" @change="changeGKZone"> </mars-input>
        </a-form-item>
        <a-form-item label="横坐标" class="shijingzhi">
          <mars-input v-model:value="formState.gk6Y" @change="changeGKZone"> </mars-input>
        </a-form-item>
        <a-form-item label="高度值" class="shijingzhi">
          <mars-input v-model:value="formState.alt" @change="changeGKZone"> </mars-input>
        </a-form-item>
      </div>

      <a-form-item class="f-pt f-tac">
        <a-space>
          <mars-button @click="bindMourseClick">图上拾取</mars-button>
          <mars-button @click="submitCenter">坐标定位</mars-button>
        </a-space>
      </a-form-item>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { reactive } from "vue"
import * as mapWork from "./map.js"
import { $alert } from "@mars/components/mars-ui/index"

const formState = reactive({
  radioFanwei: "1",
  radioFendai: "2",
  jd: 0,
  wd: 0,
  alt: 0,
  jdDegree: 0,
  jdMinute: 0,
  jdSecond: 0,
  wdDegree: 0,
  wdMinute: 0,
  wdSecond: 0,
  gk6X: 0,
  gk6Y: 0
})

// 全局中间变量
let currJD: number
let currWD: number
let currGD: number

// 默认显示地图中心点坐标
mapWork.eventTarget.on("loadCenterPoint", function (event: any) {
  const point = event.point
  currJD = point.lng
  currWD = point.lat
  currGD = point.alt
  formState.jd = mapWork.marsUtilFormtNum(currJD, 6)
  formState.wd = mapWork.marsUtilFormtNum(currWD, 6)
  formState.alt = mapWork.marsUtilFormtNum(currGD, 6)
})

const changeJWD = () => {
  currJD = Number(formState.jd)
  currWD = Number(formState.wd)
  currGD = Number(formState.alt)
}
const changeDMS = () => {
  currJD = mapWork.marsDms2degree(formState.jdDegree, formState.jdMinute, formState.jdSecond)
  currWD = mapWork.marsDms2degree(formState.wdDegree, formState.wdMinute, formState.wdSecond)
}

const changeGKZone = () => {
  const zoon = mapWork.marsZONEtoCRS(Number(formState.gk6X), Number(formState.gk6Y), formState.radioFendai)
  currJD = zoon[0]
  currWD = zoon[1]
}

const changeFanwei = () => {
  switch (formState.radioFanwei) {
    case "2": // 度分秒
      formState.jdDegree = mapWork.marsPointTrans(currJD).degree
      formState.jdMinute = mapWork.marsPointTrans(currJD).minute
      formState.jdSecond = mapWork.marsPointTrans(currJD).second

      formState.wdDegree = mapWork.marsPointTrans(currWD).degree
      formState.wdMinute = mapWork.marsPointTrans(currWD).minute
      formState.wdSecond = mapWork.marsPointTrans(currWD).second

      break
    case "3": // CGCS2000
      changeFendai()
      break
    default:
      // 十进制
      formState.jd = mapWork.marsUtilFormtNum(currJD, 6)
      formState.wd = mapWork.marsUtilFormtNum(currWD, 6)
      break
  }
}

const changeFendai = () => {
  // 十进制转2000平面六分度
  const zoon = mapWork.marsProj4Trans(currJD, currWD, formState.radioFendai)
  formState.gk6X = mapWork.marsUtilFormtNum(zoon[0], 1)
  formState.gk6Y = mapWork.marsUtilFormtNum(zoon[1], 1)
}

const bindMourseClick = () => {
  mapWork.bindMourseClick()
}

mapWork.eventTarget.on("clickMap", (event: any) => {
  currJD = event.point.lng
  currWD = event.point.lat
  currGD = event.point.alt

  formState.jd = mapWork.marsUtilFormtNum(currJD, 6)
  formState.wd = mapWork.marsUtilFormtNum(currWD, 6)
  formState.alt = mapWork.marsUtilFormtNum(currGD, 6)
  changeFanwei()
  // 更新面板
  mapWork.updateMarker(false, currJD, currWD, currGD)
})

const submitCenter = () => {
  if (formState.jd > 180 || formState.jd < -180) {
    $alert("请输入有效的经度值！")
    return
  }
  if (formState.wd > 90 || formState.wd < -90) {
    $alert("请输入有效的纬度值！")
    return
  }
  mapWork.updateMarker(true, currJD, currWD, currGD)
}
</script>
<style scoped lang="less">
.shijingzhi {
  width: 286px;
}
.dufenmiao {
  width: 50px;
}
</style>

```

