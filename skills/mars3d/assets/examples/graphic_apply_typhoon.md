# 台风轨迹

> **分类路径**: 矢量数据 > 综合应用案例  
> **Main 路径**: `graphic/apply/typhoon`  
> **缩略图**: `graphic-apply-typhoon.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| resources | Typhoon.js, typhoon.css |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 15976 |
| `index.less` | 436 |
| `index.tsx` | 10324 |
| `index.vue` | 10243 |
| `map.js` | 4377 |
| `typhoon.css` | 877 |
| `Typhoon.js` | 14984 |

## map.js

```javascript
import * as mars3d from "mars3d"
import { Typhoon, PlayTyphoon } from "./Typhoon"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 8.560501, lng: 111.849127, alt: 10725692, heading: 358, pitch: -87 }
  }
}

export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  map = mapInstance // 记录map

  // 绘制24/48小时警戒线
  drawWarningLine()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 所有已构造的台风集合
const typhoonListObj = {}

// 当前选择的台风
let selectTyphoon

// 勾选台风
export function selectOneTyphoon(row) {
  stopPlay()

  const id = row.id
  if (!typhoonListObj[id]) {
    typhoonListObj[id] = new Typhoon({ ...row }, map)
  }

  const typhoon = typhoonListObj[id]
  typhoon.show = true
  typhoon.flyTo()

  selectTyphoon = typhoon
}

// 取消勾选台风
export function unSelectOneTyphoon(id) {
  const typhoon = typhoonListObj[id]
  if (!typhoon) {
    return
  }

  if (typhoon.playTyphoon) {
    typhoon.playTyphoon.stop()
  }
  typhoon.show = false

  selectTyphoon = null
}

// 定位到台风
export function clickTyRow(row) {
  const typhoon = typhoonListObj[row.id]
  if (typhoon) {
    typhoon.flyTo()
  }
}

// 定位到轨迹点
export function clickPathRow(row) {
  selectTyphoon.showPointFQ(row)
  const graphic = selectTyphoon.getPointById(row.id)
  if (graphic) {
    graphic.flyTo({
      radius: 1600000,
      complete() {
        graphic.openTooltip()
      }
    })
  }
}

// 开始播放
export function startPlay() {
  if (!selectTyphoon) {
    return
  }

  if (!selectTyphoon.playTyphoon) {
    selectTyphoon.playTyphoon = new PlayTyphoon(selectTyphoon.options, map)
  }

  selectTyphoon.playTyphoon.start()
  selectTyphoon.show = false
}

// 停止播放
export function stopPlay() {
  if (selectTyphoon?.playTyphoon) {
    selectTyphoon.playTyphoon.stop()
    selectTyphoon.show = true
  }
}

// 绘制警戒线
function drawWarningLine() {
  // 绘制24小时警戒线
  const lineWarning24 = new mars3d.graphic.PolylineEntity({
    positions: [
      [127, 34],
      [127, 22],
      [119, 18],
      [119, 11],
      [113, 4.5],
      [105, 0]
    ],
    style: {
      color: "#828314",
      width: 2,
      zIndex: 1
    }
  })
  map.graphicLayer.addGraphic(lineWarning24)

  // 注记文本
  const textWarning24 = new mars3d.graphic.RectangleEntity({
    positions: [
      [128.129019, 29.104287],
      [125.850451, 28.424599]
    ],
    style: {
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "24小时警戒线",
        font: "80px 楷体",
        color: "#828314",
        backgroundColor: new Cesium.Color(0.0, 0.0, 0.0, 0)
      },
      rotationDegree: 90
    }
  })
  map.graphicLayer.addGraphic(textWarning24)

  // 绘制48小时警戒线
  const lineWarning48 = new mars3d.graphic.PolylineEntity({
    positions: [
      [132, 34],
      [132, 22],
      [119, 0],
      [105, 0]
    ],
    style: {
      width: 2,
      materialType: mars3d.MaterialType.PolylineDash,
      materialOptions: {
        dashLength: 20.0,
        color: "#4dba3d"
      }
    }
  })
  map.graphicLayer.addGraphic(lineWarning48)

  // 注记文本
  const textWarning48 = new mars3d.graphic.RectangleEntity({
    positions: [
      [130.502492, 25.959716],
      [133.423638, 26.772991]
    ],
    style: {
      materialType: mars3d.MaterialType.Text,
      materialOptions: {
        text: "48小时警戒线",
        font: "80px 楷体",
        color: "#4dba3d",
        backgroundColor: new Cesium.Color(0.0, 0.0, 0.0, 0)
      },
      rotationDegree: 90,
      zIndex: 4
    }
  })
  map.graphicLayer.addGraphic(textWarning48)
}

export const formatDate = mars3d.Util.formatDate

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
    <title>台风轨迹(综合案例) | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,bootstrap-table,layer,haoutil,mars3d"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .messagetable {
        position: absolute;
        display: none;
        top: 345px;
        right: 10px;
        padding: 10px 15px;
        width: 380px;
        overflow-y: scroll;
        border-radius: 4px;
        border: 1px solid rgba(128, 128, 128, 0.5);
        color: #ffffff;
        background: rgba(0, 0, 0, 0.4);
        box-shadow: 0 3px 14px rgba(128, 128, 128, 0.5);
      }

      .messagetable .path {
        width: 100%;
        height: 20px;
        margin-bottom: 10px;
        height: 30px;
        line-height: 30px;
      }

      .messagetable #btnPlay {
        position: absolute;
        top: 2%;
        right: 5%;
        float: right;
      }

      .fixed-table-container tbody .selected td {
        background-color: #3f4854a9;
      }

      /**以下为图上tooltip信息面板样式*/
      .tipBox {
        position: absolute;
        top: 0;
        right: 0;
        width: 240px;
        height: 260px;
      }

      .tipHeader {
        width: 100%;
        height: 40px;
        line-height: 40px;
        text-align: center;
        background-color: #372d83;
      }

      .tipBodyFirstPart {
        width: 100%;
        line-height: 10px;
        text-align: left;
        padding: 10px 15px 5px 15px;
        background-color: #465996;
      }

      .tipBodySecondPart {
        width: 100%;
        min-height: 5px;
        text-align: left;
        padding: 5px 15px 10px 15px;
        background-color: #465996;
      }

      .tipBodySecondPart table {
        width: 100%;
      }

      .tipBodySecondPart table tr td:not(:first-child) {
        text-align: center;
        font-size: 13px;
      }

      .triangle-left {
        position: absolute;
        top: 10px;
        left: -15px;
        width: 0;
        height: 0;
        border-top: 5px solid transparent;
        border-right: 15px solid #372d83;
        border-bottom: 5px solid transparent;
      }

      .legendContent {
        position: fixed;
        bottom: 30px;
        left: 50px;
        color: #e9e9e9;
        text-shadow: 2px 2px 2px #000;
        background-color: rgba(0, 0, 0, 0.4);
      }
      .legendContent ul {
        margin: 0;
        padding: 0;
      }
      .legendContent li {
        margin: 3px 9px;
        line-height: 22px;
        float: left;
      }
      .legendContent span.round {
        width: 8px;
        height: 8px;
        border-radius: 5px;
        display: inline-block;
        margin-right: 6px;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 台风列表 -->
    <div class="infoview">
      <table id="listTable"></table>
    </div>

    <div id="typhoonPath" class="messagetable">
      <div class="path">
        <p><span id="lblName"></span> 路径信息</p>
        <button id="btnPlay" type="button" class="btn btn-primary"><span class="fa fa-play" aria-hidden="true"></span> 播放</button>
      </div>

      <table id="pathTable"></table>
    </div>

    <div class="legendContent">
      <ul>
        <li><span class="round" style="background-color: #eed139"></span>热带低压</li>
        <li><span class="round" style="background-color: #0000ff"></span>热带风暴</li>
        <li><span class="round" style="background-color: #0f8000"></span>强热带风暴</li>
        <li><span class="round" style="background-color: #fe9c45"></span>台风</li>
        <li><span class="round" style="background-color: #fe00fe"></span>强台风</li>
        <li><span class="round" style="background-color: #fe0000"></span>超强台风</li>
      </ul>
    </div>

    <script src="/js/common.js"></script>

    <script src="./Typhoon.js"></script>
    <script src="./map.js"></script>

    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        //绘制24/48小时警戒线
        drawWarningLine()

        //获取台风列表
        mars3d.Util.fetchJson({
          url: "//data.mars3d.cn/file/apidemo/typhoon/list_2020.json",
          data: {
            t: new Date().getTime()
          }
        })
          .then(function (res) {
            const arr = typhoon_jsons_list_default(res)
            //启动正在发送的台风
            arr.forEach((item) => {
              if (item.state == "start") {
                item.show = true
                selectOneTyphoon2(item)
              }
            })
            showTyphoonTable(arr)
          })
          .catch(function (error) {
            console.log("加载JSON出错", error)
          })
      }

      //显示台风列表
      function showTyphoonTable(data) {
        $("#listTable").bootstrapTable({
          data: data,
          height: 300,
          pagination: false,
          singleSelect: false,
          checkboxHeader: false,
          columns: [
            {
              title: "是否显示",
              field: "show",
              align: "center",
              checkbox: true,
              with: 50
            },
            {
              title: "台风编号",
              field: "typnumber",
              align: "center"
            },
            {
              title: "台风名（中文）",
              field: "name_cn",
              align: "center"
            },
            {
              title: "台风名（英文）",
              field: "name_en",
              align: "center"
            }
          ],
          onCheck: function (row) {
            selectOneTyphoon2(row)
          },
          onUncheck: function (row) {
            unSelectOneTyphoon(row.id)
          },
          onClickRow: function (row) {
            if (typhoonListObj[row.id] && typhoonListObj[row.id].show) {
              selectOneTyphoon2(row)
            }
          }
        })

        $("#btnPlay").click(function () {
          if (!selectTF) {
            return
          }

          if (selectTF.isStart) {
            stopPlay()
            selectTF.isStart = false
            $("#btnPlay").html('<span class="fa fa-play" aria-hidden="true"></span> 播放')
          } else {
            startPlay()
            selectTF.isStart = true
            $("#btnPlay").html('<span class="fa fa-stop" aria-hidden="true"></span> 停止')
          }
        })
      }

      let typhoonListObj = {}

      //勾选了台风
      function selectOneTyphoon2(row) {
        $("#typhoonPath").show()
        $("#lblName").html("[" + row.typnumber + "]" + "" + row.name_cn)
        if (!row.path) {
          getPath(row.id).then(function (res) {
            row.path = res.path
            selectOneTyphoon(row)
            showPathTable(row)
          })
        } else {
          selectOneTyphoon(row)
          showPathTable(row)
        }
      }

      function getPath(id) {
        return mars3d.Util.fetchJson({
          url: "//data.mars3d.cn/file/apidemo/typhoon/view_" + id + ".json",
          data: {
            t: new Date().getTime()
          }
        }).then(function (res) {
          const newData = conversionPathData(res.typhoon) // 在Typhoon.js中
          return newData
        })
      }

      let selectTF

      //台风路径表格的显示
      function showPathTable(typhoon) {
        selectTF = typhoon

        $("#pathTable").bootstrapTable("destroy")
        $("#pathTable").bootstrapTable({
          height: getHeight(),
          pagination: false,
          singleSelect: true,
          data: typhoon.path,
          columns: [
            {
              title: "时间",
              field: "time_str",
              align: "center"
            },

            {
              title: "风速",
              field: "centerSpeed",
              align: "center",
              formatter: function (value, row, index) {
                return value + "m/s"
              }
            },
            {
              title: "移向",
              field: "moveTo_str",
              align: "center"
            },
            {
              title: "强度",
              field: "level_str",
              align: "center"
            }
          ],
          onClickRow: function (row) {
            clickPathRow(row)
          }
        })
      }

      function getHeight() {
        return $(window).height() - 440
      }

      function typhoon_jsons_list_default(data) {
        let arr = []
        data.typhoonList.forEach((item) => {
          arr.push({
            id: item[0],
            name_en: item[1],
            name_cn: item[2],
            typnumber: item[3],
            state: item[7]
          })
        })
        return arr
      }

      function typhoon_jsons_view(res) {
        let newData = conversionPathData(res.typhoon) //在Typhoon.js中
        // console.log('台风数据==>', newData)
        return newData
      }

      //转换数据,将后端接口数据转换为需要的格式
      function conversionPathData(oldData) {
        let path = []
        oldData[8].forEach((message) => {
          let circle7
          let circle10
          let circle12
          message[10].forEach((level) => {
            let radiusObj = {
              speed: level[0],
              radius1: level[1],
              radius2: level[2],
              radius3: level[3],
              radius4: level[4]
            }

            if (level[0] == "30KTS") {
              circle7 = radiusObj
            } else if (level[0] == "50KTS") {
              circle10 = radiusObj
            } else if (level[0] == "64KTS") {
              circle12 = radiusObj
            } else {
              console.log("未处理风圈", radiusObj)
            }
          })

          //预测路径
          let babj = message[11]?.BABJ
          let arrForecast
          if (babj) {
            arrForecast = []
            babj.forEach((element) => {
              let newArr = {
                time: element[0], //几小时预报
                time_str: element[1],
                lon: element[2], //预报经度
                lat: element[3], //预报纬度
                strength: element[4], //中心气压
                centerSpeed: element[5], //最大风速  m/s
                level: element[7], //预报台风等级, 代码
                color: getColor(element[7]) //对应等级的颜色
              }
              arrForecast.push(newArr)
            })
          }

          let time = new Date(message[2]) //时间

          path.push({
            id: message[0], //唯一标识
            time: new Date(message[2]), //时间
            time_str: time.format("MM-dd HH:mm"), //时间格式化字符串

            level: message[3], //台风等级, 代码
            level_str: getLevelStr(message[3]),
            color: getColor(message[3]), //对应等级的颜色
            lon: message[4], //经度
            lat: message[5], //纬度
            strength: message[6], //中心气压,百帕
            centerSpeed: message[7], //最大风速,米/秒
            moveTo: message[8], //移动方向, 代码
            moveTo_str: getMoveToStr(message[8]),
            windSpeed: message[9], //移动速度,公里/小时

            circle7: circle7, //7级风圈, 对象
            circle10: circle10, //10级风圈, 对象
            circle12: circle12, //12级风圈, 对象
            forecast: arrForecast //预测路径, 数组
          })
        })

        return {
          id: oldData[0],
          name_en: oldData[1], //台风名字,英文
          name_cn: oldData[2], //台风名字
          typnumber: oldData[3], //台风编号
          state: oldData[7],
          path: path
        }
      }

      //不同等级的台风对应不同的颜色
      function getColor(level) {
        switch (level) {
          default:
          case "TD": //热带低压
            return "rgb(238,209,57)"
          case "TS": //热带风暴
            return "rgb(0,0,255)"
          case "STS": //强热带风暴
            return "rgb(15,128,0)"
          case "TY": //台风
            return "rgb(254,156,69)"
          case "STY": //强台风
            return "rgb(254,0,254)"
          case "SuperTY": //超强台风
            return "rgb(254,0,0)"
        }
      }

      function getLevelStr(value) {
        switch (value) {
          default:
          case "TD":
            return "热带低压"
          case "TS":
            return "热带风暴"
          case "STS":
            return "强热带风暴"
          case "TY":
            return "台风"
          case "STY":
            return "强台风"
          case "SuperTY":
            return "超强台风"
        }
      }

      function getMoveToStr(value) {
        switch (value) {
          default:
          case "N":
            return "北"
          case "NNE":
            return "北东北"
          case "NE":
            return "东北"
          case "ENE":
            return "东东北"
          case "E":
            return "东"
          case "ESE":
            return "东东南"
          case "ES":
            return "东南"
          case "SSE":
            return "南东南"
          case "S":
            return "南"
          case "SSW":
            return "南西南"
          case "SW":
            return "西南"
          case "WSW":
            return "西西南"
          case "W":
            return "西"
          case "WNW":
            return "西北西"
          case "NW":
            return "北西"
          case "NNW":
            return "北西北"
        }
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsTable, MarsButton } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useEffect, useState } from "react"
import { setAutoHeight } from "@mars/utils/mars-util"
import axios from "axios"
import * as mapWork from "./map.js"
import "./index.less"

// 不同等级的台风对应不同的颜色
function getColor(level) {
  switch (level) {
    case "TD": // 热带低压
      return "rgb(238,209,57)"
    case "TS": // 热带风暴
      return "rgb(0,0,255)"
    case "STS": // 强热带风暴
      return "rgb(15,128,0)"
    case "TY": // 台风
      return "rgb(254,156,69)"
    case "STY": // 强台风
      return "rgb(254,0,254)"
    case "SuperTY": // 超强台风
      return "rgb(254,0,0)"
    default:
  }
}

function getLevelStr(value) {
  switch (value) {
    case "TD":
      return "热带低压"
    case "TS":
      return "热带风暴"
    case "STS":
      return "强热带风暴"
    case "TY":
      return "台风"
    case "STY":
      return "强台风"
    case "SuperTY":
      return "超强台风"
    default:
  }
}

function getMoveToStr(value) {
  switch (value) {
    case "N":
      return "北"
    case "NNE":
      return "北东北"
    case "NE":
      return "东北"
    case "ENE":
      return "东东北"
    case "E":
      return "东"
    case "ESE":
      return "东东南"
    case "ES":
      return "东南"
    case "SSE":
      return "南东南"
    case "S":
      return "南"
    case "SSW":
      return "南西南"
    case "SW":
      return "西南"
    case "WSW":
      return "西西南"
    case "W":
      return "西"
    case "WNW":
      return "西北西"
    case "NW":
      return "北西"
    case "NNW":
      return "北西北"
    default:
  }
}

function UIComponent() {
  const [typhoonList, setTyphoonList] = useState([]) // 台风数据
  const [rowKeys, setSelectRow] = useState([]) // 默认选中的项

  const [path, setPath] = useState([]) // 台风路径信息

  const [tableScrollHeight, setHeight] = useState(80) // 路径表格高度自适应

  const [select, setSelect] = useState({
    // 勾选的台风
    name_en: "",
    name_cn: "",
    path: [],
    show: false,
    play: false
  })
  // 高度自适应
  useEffect(() => {
    // 访问后端接口，取台风列表数据
    // url: "http://typhoon.nmc.cn/weatherservice/typhoon/jsons/list_default", //在线实时接口
    const url = "//data.mars3d.cn/file/apidemo/typhoon/list_2020.json"
    axios.get(url).then(function (res: any) {
      const data = res.data
      const resultData = data.typhoonList.map((item: any) => ({
        key: item[0],
        id: item[0],
        name_en: item[1],
        name_cn: item[2],
        typnumber: item[3],
        state: item[7]
      }))
      setTyphoonList(resultData)
    })

    setAutoHeight((height) => {
      setHeight(height - 50)
    }, 420)
  }, [])

  const rowSelection = {
    hideSelectAll: true,
    hideDefaultSelections: true,
    selectedRowKeys: rowKeys,
    onChange: (selectedRowKeys: string[]) => {
      // 使得点击之后选项改变
      setSelectRow(selectedRowKeys)
    },
    onSelect: (selectedRowKeys: any, selected: boolean) => {
      selectedRowKeys.show = selected
      if (selected) {
        if (!selectedRowKeys.path) {
          getPath(selectedRowKeys.id).then(function (res: any) {
            selectedRowKeys.path = res.path
            selectOneTyphoon(selectedRowKeys)
          })
        } else {
          selectOneTyphoon(selectedRowKeys)
        }
      } else {
        setSelect({
          name_en: "",
          name_cn: "",
          path: [],
          show: false,
          play: false
        })
        mapWork.unSelectOneTyphoon(selectedRowKeys.id)
      }
    }
  }

  // 选择了单个台风
  function selectOneTyphoon(item: any) {
    setSelect({
      name_en: item.name_en,
      name_cn: item.name_cn,
      path: item.path,
      show: true,
      play: false
    })
    setPath(item.path)
    mapWork.selectOneTyphoon(item)
  }

  const columns = [
    {
      title: "台风编号",
      dataIndex: "typnumber",
      key: "typnumber"
    },
    {
      title: "台风名(中文)",
      dataIndex: "name_cn"
    },
    {
      title: "台风名(英文)",
      dataIndex: "name_en"
    }
  ]

  const columnsPath = [
    {
      title: "时间",
      dataIndex: "time_str",
      width: 110,
      ellipsis: true
    },

    {
      title: "风速",
      dataIndex: "centerSpeed",
      width: 46
    },
    {
      title: "移向",
      dataIndex: "moveTo_str"
    },
    {
      title: "强度",
      dataIndex: "level_str"
    }
  ]

  // 访问后端接口，取单个台风轨迹数据
  function getPath(id) {
    // url: "http://typhoon.nmc.cn/weatherservice/typhoon/jsons/view_" + id, //在线实时接口
    const url = "http://data.mars3d.cn/file/apidemo/typhoon/view_" + id + ".json"
    return axios.get(url).then(function (res: any) {
      const newData = conversionPathData(res.data.typhoon) // 在Typhoon.js中
      return newData
    })
  }

  const startPlay = () => {
    mapWork.startPlay()
    setSelect({ ...select, play: true })
  }

  const stopPlay = () => {
    mapWork.stopPlay()
    setSelect({ ...select, play: false })
  }

  // 转换数据,将后端接口数据转换为需要的格式
  function conversionPathData(oldData) {
    const path = []
    oldData[8].forEach((message) => {
      let circle7
      let circle10
      let circle12
      message[10].forEach((level) => {
        const radiusObj = {
          speed: level[0],
          radius1: level[1],
          radius2: level[2],
          radius3: level[3],
          radius4: level[4]
        }

        if (level[0] === "30KTS") {
          circle7 = radiusObj
        } else if (level[0] === "50KTS") {
          circle10 = radiusObj
        } else if (level[0] === "64KTS") {
          circle12 = radiusObj
        } else {
          console.log("未处理风圈", radiusObj)
        }
      })

      // 预测路径
      const babj = message[11]?.BABJ
      let arrForecast
      if (babj) {
        arrForecast = []
        babj.forEach((element) => {
          const newArr = {
            time: element[0], // 几小时预报
            time_str: element[1],
            lon: element[2], // 预报经度
            lat: element[3], // 预报纬度
            strength: element[4], // 中心气压
            centerSpeed: element[5], // 最大风速  m/s
            level: element[7], // 预报台风等级, 代码
            color: getColor(element[7]) // 对应等级的颜色
          }
          arrForecast.push(newArr)
        })
      }

      const time = mapWork.formatDate(new Date(message[2]), "yyyy-M-d HH:mm") // 时间

      path.push({
        id: message[0], // 唯一标识
        key: message[0],
        time: new Date(message[2]), // 时间
        time_str: time, // 时间格式化字符串
        level: message[3], // 台风等级, 代码
        level_str: getLevelStr(message[3]),
        color: getColor(message[3]), // 对应等级的颜色
        lon: message[4], // 经度
        lat: message[5], // 纬度
        strength: message[6], // 中心气压,百帕
        centerSpeed: message[7], // 最大风速,米/秒
        moveTo: message[8], // 移动方向, 代码
        moveTo_str: getMoveToStr(message[8]),
        windSpeed: message[9], // 移动速度,公里/小时

        circle7: circle7, // 7级风圈, 对象
        circle10: circle10, // 10级风圈, 对象
        circle12: circle12, // 12级风圈, 对象
        forecast: arrForecast // 预测路径, 数组
      })
    })

    return {
      // id: oldData[0],
      // name_en: oldData[1], // 台风名字,英文
      // name_cn: oldData[2], // 台风名字
      // typnumber: oldData[3], // 台风编号
      // state: oldData[7],
      path: path
    }
  }

  return (
    <>
      <MarsPannel visible={true} right={10} top={10} width={338}>
        <MarsTable
          size="small"
          dataSource={typhoonList}
          columns={columns}
          bordered
          pagination={{ pageSize: 5 }}
          rowSelection={rowSelection}
        ></MarsTable>

        {select.show ? (
          <>
            <div className="playBtn">
              <Space>
                {!select.play ? <MarsButton onClick={startPlay}>播放</MarsButton> : <MarsButton onClick={stopPlay}>停止</MarsButton>}
                已选择：{select.name_cn}
              </Space>
            </div>

            <MarsTable
              size="small"
              bordered
              onRow={(recode: any) => {
                return {
                  onClick: () => {
                    mapWork.clickPathRow(recode)
                  }
                }
              }}
              pagination={false}
              columns={columnsPath}
              dataSource={path}
              scroll={{ y: tableScrollHeight }}
            ></MarsTable>
          </>
        ) : (
          ""
        )}
      </MarsPannel>

      <div className="legendContent">
        <ul>
          <li>
            <span className="round" style={{ backgroundColor: "#eed139" }}></span>热带低压
          </li>
          <li>
            <span className="round" style={{ backgroundColor: "#0000ff" }}></span>热带风暴
          </li>
          <li>
            <span className="round" style={{ backgroundColor: "#0f8000" }}></span>强热带风暴
          </li>
          <li>
            <span className="round" style={{ backgroundColor: "#fe9c45" }}></span>台风
          </li>
          <li>
            <span className="round" style={{ backgroundColor: "#fe00fe" }}></span>强台风
          </li>
          <li>
            <span className="round" style={{ backgroundColor: "#fe0000" }}></span>超强台风
          </li>
        </ul>
      </div>
    </>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="349">
    <mars-table
      size="small"
      :customRow="tyRowClick"
      :row-selection="rowSelection"
      bordered
      :pagination="{ pageSize: 5 }"
      :columns="columns"
      :data-source="typhoonList"
      rowKey="id"
    >
      <template #bodyCell="{ column, text }">
        <template v-if="column.dataIndex === 'name'">
          <a>{{ text }}</a>
        </template>
      </template>
    </mars-table>

    <div class="playBtn" v-if="formState.show">
      <a-space>
        <mars-button @click="startPlay" v-if="!formState.play">播放</mars-button>
        <mars-button @click="stopPlay" v-if="formState.play">停止</mars-button>

        已选择：{{ formState.name_cn }}
      </a-space>
    </div>

    <mars-table
      size="small"
      v-if="formState.show"
      :scroll="{ y: tableScrollHeight }"
      :sticky="true"
      bordered
      :pagination="false"
      :columns="columnsPath"
      :data-source="formState.path"
      :customRow="rowClick"
      rowKey="id"
    >
      <template #bodyCell="{ text }">
        <a>{{ text }}</a>
      </template>
    </mars-table>
  </mars-dialog>

  <div class="legendContent">
    <ul>
      <li><span class="round" style="background-color: #eed139"></span>热带低压</li>
      <li><span class="round" style="background-color: #0000ff"></span>热带风暴</li>
      <li><span class="round" style="background-color: #0f8000"></span>强热带风暴</li>
      <li><span class="round" style="background-color: #fe9c45"></span>台风</li>
      <li><span class="round" style="background-color: #fe00fe"></span>强台风</li>
      <li><span class="round" style="background-color: #fe0000"></span>超强台风</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue"
import { TableColumnType, TableProps } from "ant-design-vue"
import { setAutoHeight } from "@mars/utils/mars-util"
import axios from "axios"
import * as mapWork from "./map.js"

interface typhoon {
  id: number
  name_en: string
  name_cn: string
  typnumber?: string
  state?: string
  path?: any
  show: boolean // 是否显示
  play: boolean // 是否在播放
}
const columns: TableColumnType[] = [
  {
    title: "台风编号",
    dataIndex: "typnumber",
    key: "typnumber"
  },
  {
    title: "台风名(中文)",
    dataIndex: "name_cn"
  },
  {
    title: "台风名(英文)",
    dataIndex: "name_en"
  }
]

const columnsPath: TableColumnType[] = [
  {
    title: "时间",
    dataIndex: "time_str",
    width: 110,
    ellipsis: true
  },

  {
    title: "风速",
    dataIndex: "centerSpeed",
    width: 46
  },
  {
    title: "移向",
    dataIndex: "moveTo_str"
  },
  {
    title: "强度",
    dataIndex: "level_str"
  }
]

const typhoonList = ref<typhoon[]>([]) // 台风列表数据
const tableScrollHeight = ref(100)
// 当前选择的台风
const formState = reactive<typhoon>({
  id: 0,
  name_en: "",
  name_cn: "",
  path: [],
  show: false,
  play: false
})

// 高度自适应
onMounted(() => {
  // 访问后端接口，取台风列表数据
  // url: "http://typhoon.nmc.cn/weatherservice/typhoon/jsons/list_default", //在线实时接口
  const url = "//data.mars3d.cn/file/apidemo/typhoon/list_2020.json"
  axios.get(url).then(function (res: any) {
    const data = res.data
    typhoonList.value = data.typhoonList.map((item: any) => ({
      id: item[0],
      name_en: item[1],
      name_cn: item[2],
      typnumber: item[3],
      state: item[7]
    }))
  })

  setAutoHeight((height) => {
    tableScrollHeight.value = height - 64
  }, 420)
})

const rowSelection: TableProps["rowSelection"] = {
  hideSelectAll: true,
  onSelect: (selectedRowKeys: typhoon, selected: boolean) => {
    selectedRowKeys.show = selected

    if (selected) {
      if (!selectedRowKeys.path) {
        getPath(selectedRowKeys.id).then(function (res: any) {
          selectedRowKeys.path = res.path
          selectOneTyphoon(selectedRowKeys)
        })
      } else {
        selectOneTyphoon(selectedRowKeys)
      }
    } else {
      formState.show = false
      formState.play = false
      formState.path = []
      formState.name_cn = ""
      mapWork.unSelectOneTyphoon(selectedRowKeys.id)
    }
  }
}
// 点击台风列表的行
const tyRowClick = (recode: typhoon) => {
  return {
    onClick: () => {
      if (recode.show && recode.path) {
        selectOneTyphoon(recode)
      }
    }
  }
}

// 选择了单个台风
function selectOneTyphoon(item: typhoon) {
  formState.path = item.path
  formState.name_cn = item.name_cn
  formState.show = true
  formState.play = false

  mapWork.selectOneTyphoon(item)
}

// 访问后端接口，取单个台风轨迹数据
function getPath(id) {
  // url: "http://typhoon.nmc.cn/weatherservice/typhoon/jsons/view_" + id, //在线实时接口
  const url = "http://data.mars3d.cn/file/apidemo/typhoon/view_" + id + ".json"
  return axios.get(url).then(function (res: any) {
    const newData = conversionPathData(res.data.typhoon) // 在Typhoon.js中
    return newData
  })
}

// 点击行
const rowClick = (recode: any) => {
  return {
    onClick: () => {
      mapWork.clickPathRow(recode)
    }
  }
}

const startPlay = () => {
  mapWork.startPlay()
  formState.play = true
}

const stopPlay = () => {
  mapWork.stopPlay()
  formState.play = false
}

// 转换数据,将后端接口数据转换为需要的格式
function conversionPathData(oldData) {
  const path = []
  oldData[8].forEach((message) => {
    let circle7
    let circle10
    let circle12
    message[10].forEach((level) => {
      const radiusObj = {
        speed: level[0],
        radius1: level[1],
        radius2: level[2],
        radius3: level[3],
        radius4: level[4]
      }

      if (level[0] === "30KTS") {
        circle7 = radiusObj
      } else if (level[0] === "50KTS") {
        circle10 = radiusObj
      } else if (level[0] === "64KTS") {
        circle12 = radiusObj
      } else {
        console.log("未处理风圈", radiusObj)
      }
    })

    // 预测路径
    const babj = message[11]?.BABJ
    let arrForecast
    if (babj) {
      arrForecast = []
      babj.forEach((element) => {
        const newArr = {
          time: element[0], // 几小时预报
          time_str: element[1],
          lon: element[2], // 预报经度
          lat: element[3], // 预报纬度
          strength: element[4], // 中心气压
          centerSpeed: element[5], // 最大风速  m/s
          level: element[7], // 预报台风等级, 代码
          color: getColor(element[7]) // 对应等级的颜色
        }
        arrForecast.push(newArr)
      })
    }

    const time = mapWork.formatDate(new Date(message[2]), "yy-MM-dd HH:mm") // 时间

    path.push({
      id: message[0], // 唯一标识
      time: new Date(message[2]), // 时间
      time_str: time, // 时间格式化字符串
      level: message[3], // 台风等级, 代码
      level_str: getLevelStr(message[3]),
      color: getColor(message[3]), // 对应等级的颜色
      lon: message[4], // 经度
      lat: message[5], // 纬度
      strength: message[6], // 中心气压,百帕
      centerSpeed: message[7], // 最大风速,米/秒
      moveTo: message[8], // 移动方向, 代码
      moveTo_str: getMoveToStr(message[8]),
      windSpeed: message[9], // 移动速度,公里/小时

      circle7: circle7, // 7级风圈, 对象
      circle10: circle10, // 10级风圈, 对象
      circle12: circle12, // 12级风圈, 对象
      forecast: arrForecast // 预测路径, 数组
    })
  })

  return {
    // id: oldData[0],
    // name_en: oldData[1], // 台风名字,英文
    // name_cn: oldData[2], // 台风名字
    // typnumber: oldData[3], // 台风编号
    // state: oldData[7],
    path: path
  }
}

// 不同等级的台风对应不同的颜色
function getColor(level) {
  switch (level) {
    case "TD": // 热带低压
      return "rgb(238,209,57)"
    case "TS": // 热带风暴
      return "rgb(0,0,255)"
    case "STS": // 强热带风暴
      return "rgb(15,128,0)"
    case "TY": // 台风
      return "rgb(254,156,69)"
    case "STY": // 强台风
      return "rgb(254,0,254)"
    case "SuperTY": // 超强台风
      return "rgb(254,0,0)"
    default:
  }
}

function getLevelStr(value) {
  switch (value) {
    case "TD":
      return "热带低压"
    case "TS":
      return "热带风暴"
    case "STS":
      return "强热带风暴"
    case "TY":
      return "台风"
    case "STY":
      return "强台风"
    case "SuperTY":
      return "超强台风"
    default:
  }
}

function getMoveToStr(value) {
  switch (value) {
    case "N":
      return "北"
    case "NNE":
      return "北东北"
    case "NE":
      return "东北"
    case "ENE":
      return "东东北"
    case "E":
      return "东"
    case "ESE":
      return "东东南"
    case "ES":
      return "东南"
    case "SSE":
      return "南东南"
    case "S":
      return "南"
    case "SSW":
      return "南西南"
    case "SW":
      return "西南"
    case "WSW":
      return "西西南"
    case "W":
      return "西"
    case "WNW":
      return "西北西"
    case "NW":
      return "北西"
    case "NNW":
      return "北西北"
    default:
  }
}
</script>
<style scoped lang="less">
.playBtn {
  margin-bottom: 5px;
}

.legendContent {
  position: fixed;
  bottom: 35px;
  left: 48px;
  color: #e9e9e9;
  text-shadow: 2px 2px 2px #000;
  background-color: rgba(0, 0, 0, 0.4);
}
.legendContent ul {
  margin: 0;
  padding: 0;
}
.legendContent li {
  margin: 3px 9px;
  line-height: 22px;
  float: left;
}
.legendContent span.round {
  width: 8px;
  height: 8px;
  border-radius: 5px;
  display: inline-block;
  margin-right: 6px;
}
</style>

```

