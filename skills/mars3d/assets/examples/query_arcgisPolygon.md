# ArcGIS Server面的查询统计分析

> **分类路径**: 矢量图层 > 矢量服务查询  
> **Main 路径**: `query/arcgisPolygon`  
> **缩略图**: `query-arcgisPolygon.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| libs | mars3d, echarts |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 10345 |
| `index.tsx` | 6822 |
| `index.vue` | 5963 |
| `map.js` | 11813 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象
let queryMapserver
let drawGraphic
let geoJsonLayer

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.837532, lng: 117.202653, alt: 10586, heading: 0, pitch: -90 }
  },
  control: {
    infoBox: false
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

  // 用于参考
  const arcGisLayer = new mars3d.layer.ArcGisLayer({
    url: "//server.mars3d.cn/arcgis/rest/services/mars/guihua/MapServer",
    opacity: 0.2
  })
  map.addLayer(arcGisLayer)

  // 查询服务
  queryMapserver = new mars3d.query.QueryArcServer({
    url: "http://server.mars3d.cn/arcgis/rest/services/mars/guihua/MapServer/0"
  })

  // 用于显示查询结果（geojson）的图层
  geoJsonLayer = new mars3d.layer.GeoJsonLayer({
    name: "规划用地",
    symbol: {
      type: "polygonP",
      styleOptions: {
        color: "rgba(205, 233, 247, 0.7)", // 填充颜色
        clampToGround: true
      },
      styleField: "用地编号",
      styleFieldOptions: styleFieldOptions
    },
    // popup: "all",
    popup: "名称：{用地名称}<br />编号：{用地编号}<br />类型：{规划用地}<br />面积：{muArea}亩"
  })
  map.addLayer(geoJsonLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 框选查询 矩形
export function drawRectangle() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      color: "#00ffff",
      opacity: 0.3,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 框选查询   圆
export function drawCircle() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "circle",
    style: {
      color: "#00ffff",
      opacity: 0.3,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 框选查询   多边行
export function drawPolygon() {
  clearAll()
  map.graphicLayer.startDraw({
    type: "polygon",
    style: {
      color: "#00ffff",
      opacity: 0.3,
      outline: true,
      outlineWidth: 2,
      outlineColor: "#ffffff",
      clampToGround: true
    },
    success: function (graphic) {
      drawGraphic = graphic
    }
  })
}
// 清除数据
export function clearAll() {
  drawGraphic = null
  map.graphicLayer.clear()
  geoJsonLayer.clear()
}

// 查询数据
export function queryData(queryVal) {
  if (drawGraphic == null) {
    globalMsg("请绘制查询区域！")
    return
  }

  queryMapserver.query({
    column: "用地名称",
    text: queryVal,
    graphic: drawGraphic,
    page: false,
    success: (result) => {
      if (result.count === 0) {
        globalMsg("未查询到相关记录！")
        return
      }
      console.log("查询到的记录", result)

      const drawGeoJSON = drawGraphic.toGeoJSON({ outline: true })

      const arrArea = []
      const arrFeatures = result.geojson.features
      for (let i = 0; i < arrFeatures.length; i++) {
        const feature = arrFeatures[i]

        try {
          const geojsonNew = turf.intersect(drawGeoJSON, feature) // 切割

          if (geojsonNew) {
            feature.geometry = geojsonNew.geometry
          }
        } catch (e) {
          globalMsg("切割异常，请重新切割")
          clearAll()
        }

        const area = turf.area(feature) || feature.properties.Shape_Area || 0
        feature.properties.muArea = mars3d.Util.formatNum(area * 0.0015, 2) // 平方米转亩

        // 需要统计的数据
        arrArea.push({
          type: feature.properties.用地名称,
          area: feature.properties.muArea
        })
      }

      // 显示数据
      geoJsonLayer.load({ data: result.geojson })
      calculateArea(arrArea)
    },
    error: (error, msg) => {
      console.log("服务访问错误", error)
      globalAlert(msg, "服务访问错误")
    }
  })
}

// 统计面积数据并按表格图表来展示
function calculateArea(arr) {
  console.log("计算前数据", arr)

  const objTemp = {}
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i]

    if (!objTemp[item.type]) {
      objTemp[item.type] = { area: 0, count: 0 }
    }

    objTemp[item.type].area += item.area
    objTemp[item.type].count++
  }

  const arrTable = [] // 类型+面积+数量
  for (const type in objTemp) {
    const area = mars3d.Util.formatNum(objTemp[type].area, 2)
    arrTable.push({ type: type, area: area, count: objTemp[type].count })
  }
  eventTarget.fire("tableData", { list: arrTable })
}

// 规划面着色配置
const styleFieldOptions = {
  A1: {
    // 行政办公用地
    color: "rgba(255,127,159,0.9)"
  },
  A2: {
    // 文化设施用地
    color: "rgba(255,159,127,0.9)"
  },
  A22: {
    // 文化活动用地
    color: "rgba(255,159,127,0.9)"
  },
  A3: {
    // 教育科研用地
    color: "rgba(255,127,191,0.9)"
  },
  A31: {
    // 高等院校用地
    color: "rgba(255,127,191,0.9)"
  },
  A32: {
    // 中等专业学校用地
    color: "rgba(255,127,191,0.9)"
  },
  A33: {
    // 中小学用地
    color: "rgba(255,255,127,0.9)"
  },
  A34: {
    // 特殊教育用地
    color: "rgba(255,127,191,0.9)"
  },
  A35: {
    // 科研用地
    color: "rgba(255,127,191,0.9)"
  },
  A4: {
    // 体育用地
    color: "rgba(255,127,0,0.9)"
  },
  A41: {
    // 体育场馆用地
    color: "rgba(255,127,0,0.9)"
  },
  A5: {
    // 医疗卫生用地
    color: "rgba(255,127,127,0.9)"
  },
  A51: {
    // 医院用地
    color: "rgba(255,127,127,0.9)"
  },
  A52: {
    // 卫生防疫用地
    color: "rgba(255,127,127,0.9)"
  },
  A59: {
    // 其他医疗卫生用地
    color: "rgba(255,127,127,0.9)"
  },
  A6: {
    // 社会福利用地
    color: "rgba(165,82,103,0.9)"
  },
  A7: {
    // 文物古迹用地
    color: "rgba(165,41,0,0.9)"
  },
  A9: {
    // 宗教用地
    color: "rgba(165,82,103,0.9)"
  },
  B: {
    // 商业服务业设施用地
    color: "rgba(255,0,63,0.9)"
  },
  B1: {
    // 商业用地
    color: "rgba(255,0,63,0.9)"
  },
  B11: {
    // 零售商业用地
    color: "rgba(255,0,63,0.9)"
  },
  B12: {
    // 批发市场用地
    color: "rgba(255,0,63,0.9)"
  },
  B13: {
    // 餐饮用地
    color: "rgba(255,0,63,0.9)"
  },
  B14: {
    // 旅馆用地
    color: "rgba(255,0,63,0.9)"
  },
  B2: {
    // 商务用地
    color: "rgba(255,0,63,0.9)"
  },
  B21: {
    // 金融保险用地
    color: "rgba(255,0,63,0.9)"
  },
  B29: {
    // 其他商务用地
    color: "rgba(255,0,63,0.9)"
  },
  B3: {
    // 娱乐康体用地
    color: "rgba(255,159,127,0.9)"
  },
  B31: {
    // 娱乐用地
    color: "rgba(255,159,127,0.9)"
  },
  B32: {
    // 康体用地
    color: "rgba(255,159,127,0.9)"
  },
  B4: {
    // 公用设施营业网点用地
    color: "rgba(255,159,127,0.9)"
  },
  B41: {
    // 加油加气站用地
    color: "rgba(255,159,127,0.9)"
  },
  B9: {
    // 其他服务设施用地
    color: "rgba(255,159,127,0.9)"
  },
  BR: {
    // 商住混合用地
    color: "rgba(255,0,63,0.9)"
  },
  E1: {
    // 水域
    color: "rgba(127,255,255,0.9)"
  },
  E2: {
    // 农林用地
    color: "rgba(41,165,0,0.9)"
  },
  E9: {
    // 其他非建设用地
    color: "rgba(127,127,63,0.9)"
  },
  G: {
    // 绿地与广场用地
    color: "rgba(0,127,0,0.9)"
  },
  G1: {
    // 公园绿地
    color: "rgba(0,255,63,0.9)"
  },
  G2: {
    // 防护绿地
    color: "rgba(0,127,0,0.9)"
  },
  G3: {
    // 广场用地
    color: "rgba(128,128,128,0.9)"
  },
  H: {
    // 建设用地
    color: "rgba(165,124,0,0.9)"
  },
  H1: {
    // 城乡居民点建设用地
    color: "rgba(165,124,0,0.9)"
  },
  H14: {
    // 村庄建设用地
    color: "rgba(165,165,82,0.9)"
  },
  H2: {
    // 区域交通设施用地
    color: "rgba(192,192,192,0.9)"
  },
  H21: {
    // 铁路用地
    color: "rgba(192,192,192,0.9)"
  },
  H22: {
    // 公路用地
    color: "rgba(192,192,192,0.9)"
  },
  H23: {
    // 港口用地
    color: "rgba(192,192,192,0.9)"
  },
  H3: {
    // 区域公共设施用地
    color: "rgba(82,165,82,0.9)"
  },
  H4: {
    // 特殊用地
    color: "rgba(47,76,38,0.9)"
  },
  H41: {
    // 军事用地
    color: "rgba(47,76,38,0.9)"
  },
  H42: {
    // 安保用地
    color: "rgba(47,76,38,0.9)"
  },
  H9: {
    // 其他建设用地
    color: "rgba(165,165,82,0.9)"
  },
  M: {
    // 工业用地
    color: "rgba(127,95,63,0.9)"
  },
  M1: {
    // 一类工业用地
    color: "rgba(127,95,63,0.9)"
  },
  M2: {
    // 二类工业用地
    color: "rgba(76,57,38,0.9)"
  },
  M4: {
    // 农业服务设施用地
    color: "rgba(153,38,0,0.9)"
  },
  R: {
    // 居住用地
    color: "rgba(255,255,0,0.9)"
  },
  R1: {
    // 一类居住用地
    color: "rgba(255,255,127,0.9)"
  },
  R2: {
    // 二类居住用地
    color: "rgba(255,255,0,0.9)"
  },
  R21: {
    // 住宅用地
    color: "rgba(255,255,0,0.9)"
  },
  R22: {
    // 服务设施用地
    color: "rgba(255,255,0,0.9)"
  },
  RB: {
    // 商住混合用地
    color: "rgba(255,191,0,0.9)"
  },
  S: {
    // 道路与交通设施用地
    color: "rgba(128,128,128,0.9)"
  },
  S2: {
    // 城市轨道交通用地
    color: "rgba(128,128,128,0.9)"
  },
  S3: {
    // 交通枢纽用地
    color: "rgba(192,192,192,0.9)"
  },
  S4: {
    // 交通场站用地
    color: "rgba(128,128,128,0.9)"
  },
  S41: {
    // 公共交通场站用地
    color: "rgba(128,128,128,0.9)"
  },
  S42: {
    // 社会停车场用地
    color: "rgba(128,128,128,0.9)"
  },
  S9: {
    // 其他交通设施用地
    color: "rgba(63,111,127,0.9)"
  },
  U: {
    // 公用设施用地
    color: "rgba(0,95,127,0.9)"
  },
  U1: {
    // 供应设施用地
    color: "rgba(0,95,127,0.9)"
  },
  U11: {
    // 供水用地
    color: "rgba(0,95,127,0.9)"
  },
  U12: {
    // 供电用地
    color: "rgba(0,95,127,0.9)"
  },
  U13: {
    // 供燃气用地
    color: "rgba(0,95,127,0.9)"
  },
  U14: {
    // 供热用地
    color: "rgba(0,95,127,0.9)"
  },
  U15: {
    // 通信用地
    color: "rgba(0,95,127,0.9)"
  },
  U2: {
    // 环境设施用地
    color: "rgba(0,95,127,0.9)"
  },
  U21: {
    // 排水用地
    color: "rgba(0,95,127,0.9)"
  },
  U22: {
    // 环卫用地
    color: "rgba(0,95,127,0.9)"
  },
  U3: {
    // 安全设施用地
    color: "rgba(0,95,127,0.9)"
  },
  U4: {
    // 环境设施用地
    color: "rgba(0,95,127,0.9)"
  },
  U9: {
    // 其他公用设施用地
    color: "rgba(0,95,127,0.9)"
  },
  W: {
    // 仓储用地
    color: "rgba(159,127,255,0.9)"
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
    <title>ArcGIS Server矢量服务查询 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,web-icons,bootstrap,bootstrap-table,bootstrap-checkbox,layer,toastr,haoutil,mars3d,echarts"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .querybar-page {
        margin: 10px 0 0 0;
        font-size: 12px;
      }

      .querybar-ye a {
        text-decoration: none;
        padding: 4px 6px;
        color: #fff;
        border: solid 1px #ccc;
        margin-right: 4px;
      }

      .querybar-ye a:hover {
        color: #fff;
        border-color: #dcdcdc;
      }

      .querybar-fl {
        float: left;
      }

      .querybar-fr {
        float: right;
      }

      .tab_list {
        height: 39x;
        /* border: 1px solid #ccc; */
      }

      .tab_list li {
        float: left;
        height: 39px;
        line-height: 39px;
        padding: 0 20px;
        text-align: center;
        cursor: pointer;
      }

      .tab_list .current {
        background-color: rgba(63, 72, 84, 0.7);
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <div class="infoview">
      <table class="mars-table">
        <tr>
          <td class="nametd">名称：</td>
          <td>
            <input id="queryText" type="text" placeholder="请输入查询关键字" value="" class="form-control" />
          </td>
        </tr>
        <tr>
          <td class="nametd">范围：</td>
          <td>
            <input type="button" class="btn btn-primary" value="框选范围" id="drawRectangle" onclick="drawRectangle()" />
            <input type="button" class="btn btn-primary" value="圆形范围" id="drawCircle" onclick="drawCircle()" />
            <input type="button" class="btn btn-primary" value="多边形范围" id="drawPolygon" onclick="drawPolygon()" />
          </td>
        </tr>
        <tr>
          <td class="nametd">操作：</td>
          <td>
            <input type="button" class="btn btn-primary" value="查询" id="query" />
            <input type="button" class="btn btn-primary" value="清除" id="removeAll" />
          </td>
        </tr>
      </table>

      <div class="tab" id="tab_check" style="display: none">
        <di1v class="tab_list">
          <ul>
            <li class="current">表格</li>
            <li>饼状图</li>
            <li>柱状图</li>
          </ul>
        </di1v>
        <div class="tab_con">
          <table id="table" class="item" style="max-height: 300px; min-height: 100px; display: block"></table>
          <div id="pieChart" class="item" style="width: 380px; height: 300px; display: none"></div>
          <div id="histogram" class="item" style="width: 380px; height: 300px; display: none"></div>
        </div>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      function initUI(options) {
        initEchartTable()

        $("#removeAll").click(function () {
          $("#tab_check").hide()
          clearAll()
        })

        $("#query").click(function () {
          let queryVal = $.trim($("#queryText").val())
          queryData(queryVal)
        })
      }

      eventTarget.on("tableData", (event) => {
        const tableList = event.list
        initTable(tableList)
        if (tableList) {
          $("#tab_check").show()
        }
      })

      function initTable(data) {
        const arrPie = [] // 饼状图:名称+面积
        const arrTable = [] // 表格: 名称+面积+数量
        const arrType = [] // 柱状图:名称
        const arrArea = [] // 柱状图:面积
        data.forEach((item, index) => {
          arrType.push(item.type)
          arrArea.push(item.area)
          arrPie.push({ name: item.type, value: item.area })
          arrTable.push({ key: index, index: index + 1, type: item.type, num: item.count, area: item.area })
        })

        //bootstratTable 表格
        $("#table").bootstrapTable("destroy")
        $("#table").bootstrapTable({
          data: arrTable,
          pagination: false,
          singleSelect: true,
          iconsPrefix: "fa",
          columns: [
            {
              title: "序号",
              sortable: true,
              editable: false,
              align: "center",
              formatter: function (value, row, index) {
                return index + 1
              }
            },
            {
              title: "类别",
              field: "type",
              align: "center",
              cellStyle: function (value, row, index) {
                return {
                  css: {
                    width: "160px"
                  }
                }
              }
            },
            {
              title: "数量",
              field: "num",
              align: "center"
            },
            {
              title: "面积(亩)",
              field: "area",
              align: "center"
            }
          ]
        })

        //echarts饼状图
        let pieEcharts = echarts.init(document.getElementById("pieChart"))
        let option = {
          title: {
            text: "饼状图",
            left: "center",
            textStyle: {
              color: "#ffffff"
            }
          },
          tooltip: {
            trigger: "item",
            formatter: "{a} <br/>{b} : {c} 亩</br>占比 : {d}%",
            backgroundColor: "rgba(63, 72, 84, 0.7)",
            textStyle: {
              color: "#ffffff"
            }
          },
          series: [
            {
              name: "用地面积",
              type: "pie",
              radius: "50%",
              data: arrPie,
              textStyle: {
                color: "#ffffff"
              },
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: "rgba(0, 0, 0, 0.5)"
                }
              }
            }
          ]
        }
        pieEcharts.setOption(option)

        //echarts柱状图
        let histogramECharts = echarts.init(document.getElementById("histogram"))
        let histogramOption = {
          tooltip: {
            trigger: "item",
            backgroundColor: "rgba(63, 72, 84, 0.7)",
            formatter: "{b}: {c} 亩",
            textStyle: {
              color: "#ffffff"
            }
          },
          title: {
            text: "柱状图",
            left: "center",
            textStyle: {
              color: "#ffffff"
            }
          },
          grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            containLabel: true
          },
          xAxis: {
            type: "value",
            boundaryGap: [0, 0.01],
            show: false
          },
          yAxis: {
            type: "category",
            data: arrType,
            axisLabel: {
              textStyle: {
                color: " #ffffff"
              }
            }
          },
          series: [
            {
              type: "bar",
              data: arrArea,
              itemStyle: {
                normal: {
                  label: {
                    show: true,
                    position: "right",
                    textStyle: {
                      color: "#ffffff"
                    }
                  }
                }
              }
            }
          ]
        }
        histogramECharts.setOption(histogramOption)
      }

      //table栏切换Ui
      function initEchartTable() {
        let tab_list = document.querySelector(".tab_list")
        let lis = tab_list.querySelectorAll("li")
        let item = document.querySelectorAll(".item")

        for (let i = 0; i < lis.length; i++) {
          lis[i].setAttribute("index", i)
          lis[i].onclick = function () {
            for (let i = 0; i < lis.length; i++) {
              lis[i].className = ""
            }
            this.className = "current"
            let index = this.getAttribute("index")
            for (let j = 0; j < item.length; j++) {
              item[j].style.display = "none"
            }
            item[index].style.display = "block"
          }
        }
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsGui, MarsPannel, MarsButton, MarsTabs, MarsTabPane, MarsTable, MarsInput } from "@mars/components/MarsUI"
import { setAutoHeight } from "@mars/utils/mars-util"
import type { GuiItem } from "@mars/components/MarsUI"
import { Space } from "antd"
import { useEffect, useRef, useState } from "react"
import * as echarts from "echarts"
import * as mapWork from "./map.js"

const columns = [
  {
    title: "序号",
    dataIndex: "index",
    key: "index",
    align: "center"
  },
  {
    title: "类别",
    dataIndex: "type",
    key: "type",
    align: "center",
    width: 100,
    ellipsis: true
  },
  {
    title: "数量",
    dataIndex: "num",
    key: "num",
    align: "center"
  },
  {
    title: "面积（亩）",
    dataIndex: "area",
    key: "area",
    width: 100,
    align: "center"
  }
]

let arrPie = [] // 饼状图:名称+面积
let arrTable = [] // 表格: 名称+面积+数量
let arrType = [] // 柱状图:名称
let arrArea = [] // 柱状图:面积

let keyWords: string = ""
function UIComponent() {
  const guiRef = useRef<any>()
  const options: GuiItem[] = [
    {
      type: "input",
      field: "context",
      label: "名称",
      placeholder: "请输入关键词",
      change(data) {
        console.log("数据change变化", data)
        keyWords = data
      }
    },
    {
      type: "custom",
      label: "范围",
      element: (
        <Space>
          <MarsButton onClick={() => mapWork.drawRectangle()}>框选范围</MarsButton>
          <MarsButton onClick={() => mapWork.drawCircle()}>圆形范围</MarsButton>
          <MarsButton onClick={() => mapWork.drawPolygon()}>多边形范围</MarsButton>
        </Space>
      )
    },
    {
      type: "custom",
      label: "操作",
      element: (
        <Space>
          <MarsButton
            onClick={() => {
              stateDataSource([])
              mapWork.queryData(keyWords)
            }}
          >
            查询
          </MarsButton>
          <MarsButton
            onClick={() => {
              stateDataSource([])
              mapWork.clearAll()
            }}
          >
            清除
          </MarsButton>
        </Space>
      )
    }
  ]

  // 自适应高度
  const tableScrollHeight = useRef(0)
  setAutoHeight((height) => {
    tableScrollHeight.current = height
  }, 400)

  const [dataSource, stateDataSource] = useState([])
  useEffect(() => {
    mapWork.eventTarget.on("tableData", (event: any) => {
      arrPie = [] // 饼状图:名称+面积
      arrTable = [] // 表格: 名称+面积+数量
      arrType = [] // 柱状图:名称
      arrArea = [] // 柱状图:面积
      event.list.forEach((item: any, index: any) => {
        arrType.push(item.type)
        arrArea.push(item.area)
        arrPie.push({ name: item.type, value: item.area })
        arrTable.push({ key: index, index: index + 1, type: item.type, num: item.count, area: item.area })
      })

      // 表格数据
      stateDataSource(arrTable)
    })
  }, [])

  return (
    <MarsPannel visible={true} width={330} top={10} right={10}>
      <MarsGui
        ref={guiRef}
        options={options}
        formProps={{
          labelCol: { span: 3 }
        }}
      ></MarsGui>

      <div className="f-tac" style={{ display: dataSource.length ? "block" : "none" }}>
        <MarsTabs
          defaultActiveKey="1"
          onChange={(e) => {
            setTimeout(() => {
              createTabsEchartsData(arrType, arrArea, arrPie, e)
            })
          }}
          {...{ centered: true, tabBarGutter: 55 }}
        >
          <MarsTabPane key="1" tab="表格">
            {/* @ts-ignore */}
            <MarsTable columns={columns} dataSource={dataSource} {...{ scroll: { y: tableScrollHeight.current }, bordered: true, size: "small" }} />
          </MarsTabPane>
          <MarsTabPane key="2" tab="饼状图">
            <div id="pieChart" className="chart" style={{ width: "300px", height: "250px" }}></div>
          </MarsTabPane>
          <MarsTabPane tab="柱状图" key="3" forceRender={true}>
            <div id="histogram" style={{ width: "300px", height: "400px" }}></div>
          </MarsTabPane>
        </MarsTabs>
      </div>
    </MarsPannel>
  )
}

export default UIComponent

function createTabsEchartsData(arrType: any, arrArea: any, arrPie: any, e) {
  // echarts饼状图
  const pieEchartsOption = {
    title: {
      text: "饼状图",
      left: "center",
      textStyle: {
        color: "#ffffff"
      }
    },
    tooltip: {
      trigger: "item",
      confine: true,
      formatter: "{a} <br/>{b} : {c} 亩</br>占比 : {d}%",
      backgroundColor: "rgba(63, 72, 84, 0.7)",
      textStyle: {
        color: "#ffffff"
      }
    },
    series: [
      {
        name: "用地面积",
        type: "pie",
        radius: "50%",
        data: arrPie,
        textStyle: {
          color: "#ffffff"
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }
    ]
  }

  // echarts柱状图
  const histogramOption = {
    tooltip: {
      trigger: "item",
      confine: true,
      backgroundColor: "rgba(63, 72, 84, 0.7)",
      formatter: "{b}: {c} 亩",
      textStyle: {
        color: "#ffffff"
      }
    },
    title: {
      text: "柱状图",
      left: "center",
      textStyle: {
        color: "#ffffff"
      }
    },
    grid: {
      left: "3%",
      right: "15%",
      bottom: "3%",
      containLabel: true
    },
    xAxis: {
      type: "value",
      boundaryGap: [0, 0.01],
      show: false
    },
    yAxis: {
      type: "category",
      data: arrType,
      axisLabel: {
        textStyle: {
          color: " #ffffff"
        }
      }
    },
    series: [
      {
        type: "bar",
        data: arrArea,
        itemStyle: {
          normal: {
            label: {
              show: true,
              position: "right",
              textStyle: {
                color: "#ffffff"
              }
            }
          }
        }
      }
    ]
  }

  if (e === "2") {
    // 饼状图数据
    const pieDom: any = document.getElementById("pieChart")
    const pieEcharts = echarts.init(pieDom)
    pieEcharts.setOption(pieEchartsOption)
  } else if (e === "3") {
    // 柱状图数据
    const histogramDom: any = document.getElementById("histogram")
    const histogramECharts = echarts.init(histogramDom)
    histogramECharts.setOption(histogramOption)
  }
}

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" width="350">
    <a-form>
      <a-form-item label="名称">
        <mars-input class="inputServe" v-model:value="serverName" placeholder="请输入查询关键字"></mars-input>
      </a-form-item>

      <a-form-item label="范围">
        <a-space>
          <mars-button @click="drawRectangle">框选范围</mars-button>
          <mars-button @click="drawCircle">圆形范围</mars-button>
          <mars-button @click="drawPolygon">多边形范围</mars-button>
        </a-space>
      </a-form-item>

      <a-form-item label="操作">
        <a-space>
          <mars-button @click="query">查询</mars-button>
          <mars-button @click="removeAll">清除</mars-button>
        </a-space>
      </a-form-item>

      <a-form-item v-show="show">
        <a-tabs v-model:activeKey="activeKey" :centered="true" :tabBarGutter="55">
          <a-tab-pane key="1" tab="表格" force-render :forceRender="true">
            <a-form-item>
              <mars-table :pagination="false" :dataSource="dataSource" :columns="columns" :scroll="{ y: tableScrollHeight }" size="small" bordered />
            </a-form-item>
          </a-tab-pane>
          <a-tab-pane key="2" tab="饼状图" :forceRender="true">
            <div id="pieChart" class="chart"></div>
          </a-tab-pane>
          <a-tab-pane key="3" tab="柱状图" :forceRender="true">
            <div id="histogram" class="chart"></div>
          </a-tab-pane>
        </a-tabs>
      </a-form-item>
    </a-form>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from "vue"
import * as echarts from "echarts"
import * as mapWork from "./map.js"
import { setAutoHeight } from "@mars/utils/mars-util"

const serverName = ref("")
const activeKey = ref("1")
const show = computed(() => dataSource.value.length > 0) // 表格显示 隐藏

// 表格数据
const dataSource = ref([])
// 取到js中的数据
mapWork.eventTarget.on("tableData", function (event: any) {
  const arrPie = [] // 饼状图:名称+面积
  const arrTable = [] // 表格: 名称+面积+数量
  const arrType = [] // 柱状图:名称
  const arrArea = [] // 柱状图:面积
  event.list.forEach((item: any, index: any) => {
    arrType.push(item.type)
    arrArea.push(item.area)
    arrPie.push({ name: item.type, value: item.area })
    arrTable.push({ key: index, index: index + 1, type: item.type, num: item.count, area: item.area })
  })

  // 表格数据
  dataSource.value = arrTable

  // 饼状图数据
  const pieDom: any = document.getElementById("pieChart")
  const pieEcharts = echarts.init(pieDom)

  // echarts饼状图
  const pieEchartsOption = {
    title: {
      text: "饼状图",
      left: "center",
      textStyle: {
        color: "#ffffff"
      }
    },
    tooltip: {
      trigger: "item",
      confine: true,
      formatter: "{a} <br/>{b} : {c} 亩</br>占比 : {d}%",
      backgroundColor: "rgba(63, 72, 84, 0.7)",
      textStyle: {
        color: "#ffffff"
      }
    },
    series: [
      {
        name: "用地面积",
        type: "pie",
        radius: "50%",
        data: arrPie,
        textStyle: {
          color: "#ffffff"
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        }
      }
    ]
  }

  pieEcharts.setOption(pieEchartsOption)

  // 柱状图数据
  const histogramDom: any = document.getElementById("histogram")
  const histogramECharts = echarts.init(histogramDom)

  // echarts柱状图
  const histogramOption = {
    tooltip: {
      trigger: "item",
      confine: true,
      backgroundColor: "rgba(63, 72, 84, 0.7)",
      formatter: "{b}: {c} 亩",
      textStyle: {
        color: "#ffffff"
      }
    },
    title: {
      text: "柱状图",
      left: "center",
      textStyle: {
        color: "#ffffff"
      }
    },
    grid: {
      left: "3%",
      right: "15%",
      bottom: "3%",
      containLabel: true
    },
    xAxis: {
      type: "value",
      boundaryGap: [0, 0.01],
      show: false
    },
    yAxis: {
      type: "category",
      data: arrType,
      axisLabel: {
        textStyle: {
          color: " #ffffff"
        }
      }
    },
    series: [
      {
        type: "bar",
        data: arrArea,
        itemStyle: {
          normal: {
            label: {
              show: true,
              position: "right",
              textStyle: {
                color: "#ffffff"
              }
            }
          }
        }
      }
    ]
  }
  histogramECharts.setOption(histogramOption)
})

const columns = ref([
  {
    title: "序号",
    dataIndex: "index",
    width: 45,
    key: "index"
  },
  {
    title: "类别",
    dataIndex: "type",
    key: "type"
  },
  {
    title: "数量",
    dataIndex: "num",
    width: 60,
    key: "num"
  },
  {
    title: "面积(亩)",
    dataIndex: "area",
    width: 80,
    key: "area"
  }
])

// 绘制范围
const drawRectangle = () => {
  mapWork.drawRectangle()
}
const drawCircle = () => {
  mapWork.drawCircle()
}
const drawPolygon = () => {
  mapWork.drawPolygon()
}
// 查询数据
const query = () => {
  dataSource.value = []
  mapWork.queryData(serverName.value)
}

// 清除数据
const removeAll = () => {
  dataSource.value = []
  mapWork.clearAll()
}

const tableScrollHeight = ref(0)
onMounted(() => {
  setAutoHeight((height) => {
    tableScrollHeight.value = height
  }, 400)
})
</script>
<style scoped lang="less">
:deep(.ant-tabs-tab-btn) {
  color: #fff !important;
}
.inputServe {
  width: 250px;
}
.chart {
  width: 330px;
  height: 250px;
}
</style>

```

