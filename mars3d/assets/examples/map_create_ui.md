# 普通UI控件

> **分类路径**: 快速开始 > UI控件样板  
> **Main 路径**: `map/create/ui`  
> **缩略图**: `map-create-ui.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |
| pannelFiles | <pre>{"react":[{"name":"依赖1","url":"{main}/dep1.tsx"},{"name":"依赖2","url":"{main}/dep2.tsx"}]}</pre> |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `dep1.tsx` | 85 |
| `dep2.tsx` | 85 |
| `index.html` | 18207 |
| `index.tsx` | 11082 |
| `index.vue` | 14376 |
| `map.js` | 2892 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.823874, lng: 117.223976, alt: 3509, heading: 0, pitch: -90 }
  },
  control: {
    baseLayerPicker: false
  }
}

/**
 * 构造bloom效果对象
 * @type {mars3d.BloomEffect}
 */
let bloomEffect

// 事件对象，用于抛出事件给面板
export const eventTarget = new mars3d.BaseClass()

/**
 * 初始化地图业务，生命周期钩子函数（必须）
 * 框架在地图初始化完成后自动调用该函数
 * @param {mars3d.Map} mapInstance 地图对象
 * @returns {void} 无
 */
export function onMounted(mapInstance) {
  console.log("onMounted执行了")
  map = mapInstance // 记录首次创建的map

  // 构造bloom效果 用于滑动条测试
  bloomEffect = new mars3d.effect.BloomEffect()
  map.addEffect(bloomEffect)

  eventTarget.fire("init", {
    value: 10
  })
  queryTilesetData()
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  console.log("onUnmounted执行了")
  map.graphicLayer.clear()
  map.removeEffect(bloomEffect, true)
  bloomEffect = null
  map = null
}

// 绘制矩形（演示map.js与index.vue的交互）
export function drawExtent() {
  map.graphicLayer.clear()
  // 绘制矩形
  map.graphicLayer.startDraw({
    type: "rectangle",
    style: {
      fill: true,
      color: "rgba(255,255,0,0.2)",
      outline: true,
      outlineWidth: 2,
      outlineColor: "rgba(255,255,0,1)"
    },
    success: function (graphic) {
      const rectangle = mars3d.PolyUtil.formatRectangle(graphic._rectangle_draw)
      eventTarget.fire("drawExtent", { extent: JSON.stringify(rectangle) }) // 抛出事件，可以组件中去监听事件
    }
  })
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

// 调整亮度 （演示滑动条）
export function updateBrightness(val) {
  bloomEffect.brightness = val
}

// 调整对比度 （演示滑动条）
export function updateContrast(val) {
  bloomEffect.contrast = val
}

// 创建图层
export function createLayer(layer) {
  return mars3d.LayerUtil.create(layer)
}

// 数据获取
function queryTilesetData() {
  mars3d.Util.fetchJson({ url: "config/tileset.json" })
    .then(function (arr) {
      const modelData = arr.layers
      eventTarget.fire("loadTypeList", { modelData })
    })
    .catch(function (error) {
      console.log("加载JSON出错", error)
    })
}

```


## index.html

```html
<!DOCTYPE html>
<html>
  <head>
    <!-- 标题及搜索关键字 -->

    <link rel="shortcut icon" type="image/x-icon" href="/img/favicon/favicon.ico" />
    <title>普通UI控件 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,ztree,jquery.minicolors,jedate,bootstrap,bootstrap-table,bootstrap-checkbox,bootstrap-slider,layer,haoutil,toastr,mars3d,font-awesome,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      .fixed-table-container tbody .selected td {
        background-color: #3f4854a9 !important;
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview" style="overflow: auto; max-height: 850px">
      <table class="mars-table">
        <tbody>
          <tr>
            <td>简单文本：</td>
            <td>
              <input id="txtUrl" type="text" value="" required class="form-control" placeholder="请输入" />
            </td>
          </tr>

          <tr>
            <td>下拉框：</td>
            <td>
              <select id="txtCrs" class="selectpicker form-control">
                <option value="" selected="selected">默认</option>
                <option value="EPSG:3857">火星</option>
                <option value="EPSG:4326">地球</option>
                <option value="EPSG:4490">太阳</option>
              </select>
            </td>
          </tr>

          <tr>
            <td class="nametd">日期：</td>
            <td>
              <input type="text" class="form-control" id="txtStartTime" placeholder="YYYY-MM-DD" />
            </td>
          </tr>

          <tr>
            <td>滑动条：</td>
            <td class="slider">
              <input
                id="slider_brightness"
                type="text"
                data-slider-min="-0.5"
                data-slider-max="1.5"
                data-slider-step="0.01"
                data-slider-value="-0.5"
              />
            </td>
          </tr>

          <tr>
            <td>刻度滑动条：</td>
            <td class="slider">
              <input id="slider_showLevel" type="text" />
            </td>
          </tr>

          <tr>
            <td>地图交互：</td>
            <td>
              <input type="text" name="" id="txtRectangle" class="form-control" value="" style="width: 150px" readonly />
              <input id="btnStartDraw" type="button" class="btn btn-primary" value="绘制" onclick="onDrawExtent()" />
              <!-- <input id="btnStartClear" type="button" class="btn btn-primary" value="清除" onclick="onClearExtent()" /> -->
            </td>
          </tr>

          <tr>
            <td>多选：</td>
            <td class="slider">
              <div class="checkbox checkbox-primary checkbox-inline">
                <input id="showGoHome" class="styled" type="checkbox" onclick="fireStar()" />
                <label for="showGoHome"> 火星 </label>
              </div>

              <div class="checkbox checkbox-primary checkbox-inline">
                <input id="showSceneModePicker" class="styled" type="checkbox" onclick="earthStar()" />
                <label for="showSceneModePicker"> 地球 </label>
              </div>

              <div class="checkbox checkbox-primary checkbox-inline">
                <input id="showBaseLayerPicker" class="styled" type="checkbox" onclick="sunStar()" />
                <label for="showBaseLayerPicker"> 太阳 </label>
              </div>
            </td>
          </tr>

          <tr>
            <td>单选：</td>
            <td>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="shadingMaterials1" name="shadingMaterials" onclick="chooseStar()" checked />
                <label for="shadingMaterials1">火星</label>
              </div>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="shadingMaterials2" name="shadingMaterials" onclick="chooseStar()" />
                <label for="shadingMaterials2">地球</label>
              </div>
              <div class="radio radio-info radio-inline">
                <input type="radio" id="shadingMaterials3" name="shadingMaterials" onclick="chooseStar()" />
                <label for="shadingMaterials3">太阳</label>
              </div>
            </td>
          </tr>
          <tr>
            <td>颜色：</td>
            <td colspan="2">
              <input type="text" id="txtColor" class="form-control" style="width: 100px" value="#FF0000" />
            </td>
          </tr>

          <tr>
            <td>弹窗：</td>
            <td id="tdViewAdd" colspan="2" style="text-align: left">
              <input type="button" class="btn btn-primary" value="提示信息" onclick="messageOut()" />
              <input type="button" class="btn btn-primary" value="Notify弹窗" onclick="Warning()" />
              <input type="button" class="btn btn-primary" value="Alert弹窗" onclick="Alert()" />
            </td>
          </tr>

          <tr>
            <td>进度条：</td>
            <td id="tdViewAdd" colspan="2" style="text-align: left">
              <input type="button" class="btn btn-primary" value="进度条" onclick="jinDuTiao()" />
            </td>
          </tr>

          <tr>
            <td colspan="2">
              <!-- table表格控件 -->
              <table id="listTable"></table>
            </td>
          </tr>

          <tr>
            <td colspan="2">
              <!-- tree树控件 -->
              <ul id="treeOverlays" class="ztree"></ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let $table

      function initUI(options) {
        // 树控件
        mars3d.Util.fetchJson({ url: "../config/tileset.json" })
          .then(function (data) {
            initTree(data.layers)
          })
          .catch(function (error) {
            console.log("加载JSON出错", error)
          })

        // eslint-disable-next-line no-undef
        jeDate("#txtStartTime", {
          theme: {
            bgcolor: "#135b91",
            pnColor: "#00CCFF"
          },
          format: "YYYY-MM-DD hh:mm:ss",
          zIndex: 20210825
        })
        let now = Cesium.JulianDate.toDate(map.clock.currentTime)
        $("#txtStartTime").val(now.format("yyyy-MM-dd HH:mm:ss"))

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
                selectOneTyphoon(item)
              }
            })
            showTyphoonTable(arr)
          })
          .catch(function (error) {
            console.log("加载JSON出错", error)
          })

        $("#slider_lodLevel")
          .slider({
            id: "slider-lodLevel-internal",
            ticks: [0, 5, 10, 15, 18, 21],
            ticks_positions: [0, 20, 40, 60, 80, 100],
            ticks_labels: ["0", "5", "10", "15", "18", "21"],
            range: true,
            value: [0, 21]
          })
          .on("slide", function () {
            let lodLevel = $("#slider_lodLevel").slider("getValue")
            $("#slider_showLevel").slider("setValue", lodLevel)
          })

        $("#slider_showLevel")
          .slider({
            id: "slider-showLevel-internal",
            ticks: [-25, 2, 4, 6, 8, 9],
            ticks_positions: [0, 20, 40, 60, 80, 100],
            ticks_labels: ["0", "20", "40", "60", "80", "100"],
            range: true,
            value: [-25, 9]
          })
          .on("change", function () {
            updateBrightness(Number($("#slider_showLevel").val()[0] / 50))
          })

        // 调整亮度 （演示滑动条）
        $("#slider_brightness")
          .slider()
          .on("change", function () {
            updateBrightness(Number($("#slider_brightness").val()))
          })

        $("#slider_opacity")
          .slider()
          .on("change", function () {
            // console.log(e);
          })

        $("#txtColor").minicolors({
          position: "bottom right",
          control: "saturation",
          change: function (color, opacity) {
            console.log(color)
          }
        })

        $("#txtCrs").change(function () {
          const txtCrs = $("#txtCrs").val()
          toastr.info(txtCrs)
        })
      }

      function fireStar() {
        if ($("#showGoHome").is(":checked")) {
          toastr.info("火星被选中了")
        }
      }

      function earthStar() {
        if ($("#showSceneModePicker").is(":checked")) {
          toastr.info("地球被选中了")
        }
      }

      function sunStar() {
        if ($("#showBaseLayerPicker").is(":checked")) {
          toastr.info("太阳被选中了")
        }
      }

      function chooseStar() {
        if ($("#shadingMaterials1").is(":checked")) {
          toastr.info("火星被选中了")
        } else if ($("#shadingMaterials2").is(":checked")) {
          toastr.info("地球被选中了")
        } else if ($("#shadingMaterials3").is(":checked")) {
          toastr.info("太阳被选中了")
        }
      }

      function messageOut() {
        globalMsg("展示Message信息")
      }
      function Alert() {
        globalAlert("我是Alert提示信息内容", "提示Alert标题")
      }
      function Warning() {
        globalNotify("提示Notify标题", "我是Notify提示信息内容")
      }

      function jinDuTiao() {
        haoutil.loading.show()
        setTimeout(function () {
          haoutil.loading.close()
        }, 1000)
      }

      // 瓦片数据的矩形区域范围
      function onDrawExtent() {
        drawExtent()
      }
      eventTarget.on("drawExtent", function (event) {
        $("#txtRectangle").val(event.extent)
      })

      //清除图层限定范围
      // function onClearExtent() {
      //   $("#txtRectangle").val("")
      //   map.graphicLayer.clear()
      // }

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
            selectOneTyphoon(row)
          },
          onUncheck: function (row) {
            unSelectOneTyphoon(row)
          },
          onClickRow: function (row) {
            if (typhoonListObj[row.id] && typhoonListObj[row.id].show) {
              selectOneTyphoon(row)
            }
          }
        })
      }

      let typhoonListObj = {}

      //取消勾选台风
      function unSelectOneTyphoon(row) {
        let typhoon = typhoonListObj[row.id]
        if (typhoon == selectTF) {
          $("#typhoonPath").hide()
        }
      }

      //勾选了台风
      function selectOneTyphoon(row) {
        $("#lblName").html("[" + row.typnumber + "]" + "" + row.name_cn)
        toastr.info(row.name_cn + "台风要来啦，大家要注意安全！")
      }

      let selectTF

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
        })
      }

      //===========================树控件处理============================
      let layers = []
      let layersObj = {}

      function initTree(layers) {
        //初始化树
        let setting = {
          check: {
            enable: true
          },
          data: {
            simpleData: {
              enable: true
            }
          },
          callback: {
            onCheck: treeOverlays_onCheck,
            onDblClick: treeOverlays_onDblClick
          }
        }

        let zNodes = []
        for (let i = layers.length - 1; i >= 0; i--) {
          let layerOptions = layers[i]
          layerOptions.flyTo = true
          let layer = mars3d.LayerUtil.create(layerOptions) //创建图层

          let node = _getNodeConfig(layer)
          if (node) {
            zNodes.push(node)
          }
        }
        $.fn.zTree.init($("#treeOverlays"), setting, zNodes)
      }

      function _getNodeConfig(layer) {
        if (layer == null || layer.isPrivate) {
          return
        }

        let item = layer.options

        if (item.name == "未命名") {
          return
        }

        let node = {
          id: layer.id,
          pId: layer.pid,
          name: layer.name
        }

        if (layer.hasEmptyGroup) {
          //空数组
          node.icon = "/lib/jquery/ztree/css/mars/images/folder.png"
          node.open = item.open == null ? true : item.open
          layersObj[node.id] = layer
        } else if (layer.hasChildLayer) {
          //有子节点的数组
          node.icon = "/lib/jquery/ztree/css/mars/images/layerGroup.png"
          node.open = item.open == null ? true : item.open
          layersObj[node.id] = layer
        } else {
          node.icon = "/lib/jquery/ztree/css/mars/images/layer.png"
          node.checked = layer.isAdded && layer.show

          if (layer.parent) {
            node._parentId = layer.parent.id
          }

          //记录图层
          layersObj[node.id] = layer
        }
        return node
      }

      function treeOverlays_onCheck(e, treeId, chktreeNode) {
        let treeObj = $.fn.zTree.getZTreeObj(treeId)
        //获得所有改变check状态的节点
        let changedNodes = treeObj.getChangeCheckedNodes()

        haoutil.array.remove(changedNodes, chktreeNode)
        changedNodes.push(chktreeNode)

        for (let i = changedNodes.length - 1; i >= 0; i--) {
          let treeNode = changedNodes[i]
          treeNode.checkedOld = treeNode.checked

          if (treeNode.check_Child_State == 1) {
            // 0:无子节点被勾选,  1:部分子节点被勾选,  2:全部子节点被勾选, -1:不存在子节点 或 子节点全部设置为 nocheck = true
            continue
          }

          let layer = layersObj[treeNode.id]
          if (layer == null) {
            continue
          }

          //显示隐藏透明度设置view
          if (treeNode.checked) {
            $("#" + treeNode.tId + "_range").show()
          } else {
            $("#" + treeNode.tId + "_range").hide()
          }

          updateLayerShow(layer, treeNode.checked)
        }
      }

      //更新图层:显示隐藏状态
      function updateLayerShow(layer, show) {
        layer.show = show

        if (show) {
          if (!layer.isAdded) {
            map.addLayer(layer)
          }
          // layer.flyTo();
        } else {
          if (layer.isAdded) {
            map.removeLayer(layer)
          }
        }
      }

      function treeOverlays_onDblClick(event, treeId, treeNode) {
        if (treeNode == null || treeNode.id == null) {
          return
        }
        let layer = layersObj[treeNode.id]
        if (layer == null || !layer.layer) {
          haoutil.msg("图层尚未加载，需要加载后才能定位！")
          return
        }

        layer.flyTo()
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { Component } from "react"
import * as mapWork from "./map.js"
import axios from "axios"
import { Space, Row, Col } from "antd"
import {
  MarsInput,
  MarsInputNumber,
  MarsSelect,
  MarsOption,
  MarsCheckbox,
  MarsCollapse,
  MarsCollapsePanel,
  MarsForm,
  MarsFormItem,
  MarsRadioGroup,
  MarsRadio,
  MarsSlider,
  MarsSwitch,
  MarsButton,
  MarsDatePicker,
  MarsPannel,
  MarsInputGroup,
  MarsColor,
  MarsIcon,
  $message,
  $alert,
  $notify,
  $showLoading,
  $hideLoading,
  MarsTable,
  MarsTree
} from "@mars/components/MarsUI"

class UIComponent extends Component<any, any> {
  constructor(props) {
    super(props)
    this.state = {
      visible: true,
      inputValue: 5,
      extent: "",
      color: "#ffff00",
      typhoonList: [],
      treeData: [],
      expandedKeys: [],
      checkedKeys: [],
      columns: [
        {
          title: "台风编号",
          dataIndex: "typnumber",
          key: "typnumber"
        },
        {
          title: "台风名(中文)",
          dataIndex: "name_cn",
          key: "name_cn"
        },
        {
          title: "台风名(英文)",
          dataIndex: "name_en",
          key: "name_en"
        }
      ],
      rowSelection: {
        onSelect: (selectedRow: any, isSelected: boolean) => {
          if (isSelected) {
            $message("勾选了行:" + selectedRow.name_cn)
          } else {
            $message("取消了勾选行:" + selectedRow.name_cn)
          }
        }
      }
    }
    mapWork.eventTarget.on("init", ({ value }) => {
      this.setInputValue(value)
    })

    mapWork.eventTarget.on("drawExtent", (event: any) => {
      this.setState({
        extent: event.extent
      })
    })
  }

  hidePannel() {
    this.setState(() => ({
      visible: false
    }))
  }

  setInputValue(value) {
    this.setState(() => ({
      inputValue: value
    }))
  }

  private layersObj = {}
  private expandedKeys = []
  private checkedKeys = []
  componentDidMount(): void {
    // 访问后端接口，取台风列表数据
    const url = "//data.mars3d.cn/file/apidemo/typhoon/list_2020.json"
    axios.get(url).then((res: any) => {
      const data = res.data
      this.setState({
        typhoonList: data.typhoonList.map((item: any) => ({
          id: item[0],
          key: item[0],
          name_en: item[1],
          name_cn: item[2],
          typnumber: item[3],
          state: item[7]
        }))
      })
    })

    // 取图层列表数据
    const layerUrl = "/config/tileset.json"
    axios.get(layerUrl).then((res: any) => {
      const data = res.data
      const layers = data.layers

      const treeData = []
      for (let i = layers.length - 1; i >= 0; i--) {
        const layer = mapWork.createLayer(layers[i]) // 创建图层
        if (layer && layer.pid === 20) {
          const node: any = {
            title: layer.name,
            key: layer.id,
            id: layer.id,
            pId: layer.pid 
          }
          node.children = this.findChild(node, layers)
          treeData.push(node)
          this.expandedKeys.push(node.key)
        }
      }

      this.setState({
        expandedKeys: this.expandedKeys,
        checkedKeys: this.checkedKeys,
        treeData: treeData
      })
    })
  }

  findChild(parent: any, list: any[]) {
    return list
      .filter((item: any) => item.pid === parent.id)
      .map((item: any) => {
        const node: any = {
          title: item.name,
          key: item.id,
          id: item.id,
          pId: item.pid 
        }
        const nodeLayer = mapWork.createLayer(item) // 创建图层
        this.layersObj[item.id] = nodeLayer
        node.children = this.findChild(node, list)
        this.expandedKeys.push(node.key)
        if (item.isAdded && item.show) {
          this.checkedKeys.push(node.key)
        }
        return node
      })
  }

  onCheckTreeItem(keys: string[]) {
    this.setState({
      checkedKeys: keys
    })
    Object.keys(this.layersObj).forEach((k) => {
      const newKeys = keys.map((item) => {
        return String(item)
      })
      const show = newKeys.indexOf(k) !== -1
      const layer = this.layersObj[k]
      layer.show = show
      if (show) {
        if (!layer.isAdded) {
          window.mapWork.map.addLayer(layer)
        }
        layer.flyTo()
      } else {
        if (layer.isAdded) {
          window.mapWork.map.removeLayer(layer)
        }
      }
    })
  }

  render() {
    return (
      <MarsPannel visible={this.state.visible} right="10" top="10" bottom="60" width="400" onClose={() => this.hidePannel()}>
        <MarsCollapse defaultActiveKey={["1", "2", "3"]} expandIconPosition="right">
          <MarsCollapsePanel key="1" header="表单控件">
            <MarsForm labelCol={{ span: 5 }}>
              <MarsFormItem label="简单文本">
                <MarsInput
                  value={this.state.inputValue}
                  onChange={(e) =>
                    this.setState({
                      inputValue: e.target.value
                    })
                  }
                ></MarsInput>
              </MarsFormItem>
              <MarsFormItem label="地图交互">
                <Row gutter={5}>
                  <Col span={19}>
                    <MarsInput
                      value={this.state.extent}
                      allowClear
                      onChange={(e) => {
                        this.setState({
                          extent: e.target.value
                        })
                      }}
                    ></MarsInput>
                  </Col>
                  <Col span={5}>
                    <MarsButton className="small-btn" onClick={mapWork.drawExtent}>
                      绘制
                    </MarsButton>
                  </Col>
                </Row>
              </MarsFormItem>
              <MarsFormItem label="数字">
                <MarsInputNumber></MarsInputNumber>
              </MarsFormItem>
              <MarsFormItem label="日期选择">
                <MarsDatePicker></MarsDatePicker>
              </MarsFormItem>
              <MarsFormItem label="下拉框">
                <MarsSelect defaultValue="2">
                  <MarsOption value="2">1</MarsOption>
                  <MarsOption value="3">2</MarsOption>
                  <MarsOption value="4">3</MarsOption>
                </MarsSelect>
              </MarsFormItem>
              <MarsFormItem label="多选">
                <MarsCheckbox>选项一</MarsCheckbox>
                <MarsCheckbox>选项二</MarsCheckbox>
              </MarsFormItem>
              <MarsFormItem label="单选">
                <MarsRadioGroup defaultValue={1}>
                  <MarsRadio value={1}>选项一</MarsRadio>
                  <MarsRadio value={2}>选项二</MarsRadio>
                </MarsRadioGroup>
              </MarsFormItem>
              <MarsFormItem label="滑动条">
                <MarsSlider min={-0.5} max={1.5} step={0.05} defaultValue={0} onChange={(v) => mapWork.updateBrightness(v)}></MarsSlider>
              </MarsFormItem>
              <MarsFormItem label="滑动条2">
                <MarsSlider
                  defaultValue={30}
                  marks={{ "-255": "-255", "-125": "-125", 0: "0", 125: "125", 255: "255" }}
                  min={-255}
                  max={255}
                  step={1}
                  onChange={(v) => mapWork.updateContrast(v)}
                ></MarsSlider>
              </MarsFormItem>
              <MarsFormItem className="f-push-20-t" label="鼠标操作">
                <MarsSwitch defaultChecked onChange={(v) => mapWork.enableMapMouseController(v)}></MarsSwitch>
              </MarsFormItem>
              <MarsFormItem label="输入框组">
                <MarsInputGroup value={["1", "2", "3"]} units={[",", ",", "."]} onChange={(v) => console.log(v)}></MarsInputGroup>
              </MarsFormItem>
              <MarsFormItem label="颜色选择器">
                <Space>
                  <MarsColor
                    value={this.state.color}
                    onChange={(e) => {
                      this.setState({
                        color: e
                      })
                    }}
                  ></MarsColor>
                  <label>已选择: {this.state.color}</label>
                </Space>
              </MarsFormItem>
            </MarsForm>
            <div className="f-tac">
              <Space wrap>
                <MarsButton onClick={() => $message("message提示信息")}>
                  <MarsIcon icon="aiming"></MarsIcon>
                  <span>提示</span>
                </MarsButton>
                <MarsButton onClick={() => $alert("alert提示信息")}>
                  <MarsIcon icon="aiming"></MarsIcon>
                  <span>弹框</span>
                </MarsButton>
                <MarsButton onClick={() => $notify("notify提示信息", "今天天气很好")}>
                  <MarsIcon icon="aiming"></MarsIcon>
                  <span>通知</span>
                </MarsButton>
                <MarsButton disabled>
                  <span>禁用</span>
                </MarsButton>
              </Space>
            </div>
          </MarsCollapsePanel>
          <MarsCollapsePanel key="2" header="表格控件">
            <MarsTable
              className="f-push-10-t"
              rowSelection={{
                type: "checkbox",
                ...this.state.rowSelection
              }}
              pagination={{ pageSize: 5 }}
              dataSource={this.state.typhoonList}
              columns={this.state.columns}
            />
          </MarsCollapsePanel>
          <MarsCollapsePanel key="3" header="树控件">
            <MarsTree
              checkable
              treeData={this.state.treeData}
              expandedKeys={this.state.expandedKeys}
              checkedKeys={this.state.checkedKeys}
              onCheck={(v: any) => this.onCheckTreeItem(v)}
              onExpand={(v: any) => this.setState({ expandedKeys: v })}
            ></MarsTree>
            <div className="f-tac">
              <Space wrap>
                <MarsButton onClick={() => $showLoading()}>
                  <MarsIcon icon="aiming"></MarsIcon>
                  <span>打开loading</span>
                </MarsButton>
                <MarsButton onClick={() => $hideLoading()}>
                  <MarsIcon icon="aiming"></MarsIcon>
                  <span>关闭loading</span>
                </MarsButton>
              </Space>
            </div>
          </MarsCollapsePanel>
        </MarsCollapse>
      </MarsPannel>
    )
  }
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="50" width="400">
    <div class="ui-container">
      <a-form :model="formState" :rules="rules" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }">
        <a-collapse v-model:activeKey="activeKey" expandIconPosition="right">
          <a-collapse-panel key="1" header="表单控件">
            <a-form-item label="简单文本" name="url">
              <mars-input v-model:value="formState.url" :allowClear="true" @change="onTextChange" />
            </a-form-item>

            <a-form-item label="地图交互" name="extent">
              <a-row :gutter="5">
                <a-col :span="19">
                  <mars-input v-model:value="formState.extent" :allowClear="true"></mars-input>
                </a-col>
                <a-col :span="5">
                  <a-space size="small">
                    <mars-button class="small-btn" @click="onClickDrawExtent">绘制</mars-button>
                  </a-space>
                </a-col>
              </a-row>
            </a-form-item>

            <a-form-item label="数字输入">
              <mars-input-number v-model:value="formState.countCar" :step="0.1" @change="onNumberChange" />
            </a-form-item>

            <a-form-item label="下拉选择">
              <mars-select v-model:value="formState.model" :options="modelOptions" @change="onSelectChange"></mars-select>
            </a-form-item>

            <a-form-item label="日期">
              <mars-date-picker v-model:value="formState.date" format="YYYY-MM-DD" @change="onDateChange" />
            </a-form-item>

            <a-form-item label="滑动条">
              <mars-slider v-model:value="formState.brightness" :min="-0.5" :max="1.5" :step="0.05" @change="onSliderChange" />
            </a-form-item>

            <a-form-item label="刻度滑动条">
              <mars-slider v-model:value="formState.contrast" :marks="marks" :min="-255" :max="255" :step="1" @change="onMarkSliderChange" />
            </a-form-item>

            <a-form-item label="多选" class="f-push-20-t">
              <a-checkbox-group v-model:value="formState.checkboxVal" @change="onCheckboxChange">
                <a-checkbox value="mars">火星</a-checkbox>
                <a-checkbox value="earth">地球</a-checkbox>
                <a-checkbox value="sun">太阳</a-checkbox>
              </a-checkbox-group>
            </a-form-item>

            <a-form-item label="单选">
              <a-radio-group v-model:value="formState.radioVal">
                <a-radio value="1">2D</a-radio>
                <a-radio value="2">2.5D</a-radio>
                <a-radio value="3">3D</a-radio>
              </a-radio-group>
              <!-- 已选择：{{ formState.radioVal }} -->
            </a-form-item>

            <a-form-item label="鼠标操作">
              <a-space>
                <mars-switch v-model:checked="formState.isScale" @change="onSwitchChange" />
                <span>是否允许</span>
              </a-space>
            </a-form-item>

            <a-form-item label="颜色选择">
              <a-space>
                <mars-color-picker v-model:value="formState.color" />
                <div class="color-state">已选择：{{ formState.color }}</div>
              </a-space>
            </a-form-item>

            <a-form-item label="颜色选择2">
              <a-space>
                <mars-color v-model:value="formState.color" @change="showColor" />
                <div class="color-state">已选择：{{ formState.color }}</div>
              </a-space>
            </a-form-item>

            <div class="f-tac">
              <a-space>
                <mars-button size="middle" @click="onClickMessage">
                  <template #icon><mars-icon icon="alarm" class="icon-vertical-a" /></template>
                  消息
                </mars-button>
                <mars-button size="middle" @click="onClickNotify">
                  <template #icon><mars-icon icon="download-one" class="icon-vertical-a" /></template>
                  提示
                </mars-button>
                <mars-button size="middle" @click="onClickAlert">
                  <template #icon><mars-icon icon="download-one" class="icon-vertical-a" /></template>
                  弹窗
                </mars-button>
                <mars-button size="middle" disabled> 禁用 </mars-button>
              </a-space>
            </div>
          </a-collapse-panel>

          <a-collapse-panel key="2" header="表格控件">
            <mars-table
              size="small"
              :customRow="customTableRow"
              :row-selection="rowSelection"
              bordered
              :pagination="{ pageSize: 5 }"
              :columns="columns"
              :dataSource="typhoonList"
              rowKey="id"
            >
              <template #bodyCell="{ column, text }">
                <template v-if="column.dataIndex === 'name'">
                  <a>{{ text }}</a>
                </template>
              </template>
            </mars-table>
          </a-collapse-panel>
          <a-collapse-panel key="3" header="树控件">
            <mars-tree checkable :tree-data="treeData" v-model:expandedKeys="expandedKeys" v-model:checkedKeys="checkedKeys" @check="onCheckTreeItem">
              <template #title="{ title }">
                <span>{{ title }}</span>
              </template>
            </mars-tree>
          </a-collapse-panel>
        </a-collapse>

        <div class="f-tac">
          <a-space>
            <mars-button size="middle" @click="onClickLoading">
              <template #icon><mars-icon icon="find" class="icon-vertical-a" /></template>
              进度条1
            </mars-button>
            <mars-button size="middle" @click="onClickTopLoading">
              <template #icon><mars-icon icon="planet" class="icon-vertical-a" /></template>
              进度条2
            </mars-button>
          </a-space>
        </div>
      </a-form>
    </div>
  </mars-dialog>
  <!-- <my-dialog v-model:visible="visible" left="50" width="200" top="50" icon="setting" :draggable="true" warpper="#sanbox-warpper">
    <ul>
      <li v-for="i in couter" :key="i">{{ i }}</li>
    </ul>
  </my-dialog> -->
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from "vue"
import { TableColumnType, TableProps } from "ant-design-vue"
import axios from "axios"
import type { Dayjs } from "dayjs"
import * as mapWork from "./map.js"
import { $message, $notify, $alert } from "@mars/components/mars-ui/index"

const activeKey = ref(["1", "2", "3"])

const visible = ref(true)
const couter = ref(10)

onMounted(() => {
  setTimeout(() => {
    couter.value = 100
  }, 2000)
})

interface FormState {
  url: string
  extent: string
  countCar: number
  model: string
  date: Dayjs | null
  brightness: number
  contrast: number
  checkboxVal: string[]
  radioVal: string
  isScale: boolean
  color: string
}
const formState = reactive<FormState>({
  url: "",
  extent: "",
  countCar: 1,
  model: "",
  date: null,
  brightness: 0,
  contrast: 128,
  checkboxVal: ["mars"],
  radioVal: "3",
  isScale: true,
  color: "#ffff00"
})

const rules = {
  url: [{ required: true, message: "请输入内容", trigger: "blur" }]
}

const showColor = (value) => {
  formState.color = value
}

// 输入框修改事件
const onTextChange = () => {
  $message("您输入了文本：" + formState.url)
}

// 渲染模型
const onClickDrawExtent = () => {
  mapWork.drawExtent()
}
mapWork.eventTarget.on("drawExtent", function (event: any) {
  formState.extent = event.extent
})

// 数字输入框修改事件
const onNumberChange = () => {
  $message("您修改了数字：" + formState.countCar)
}

// 下拉列表数据
const modelOptions = [
  {
    value: "jingche",
    label: "警车",
    style: { scale: 8, url: "//data.mars3d.cn/gltf/mars/jingche/jingche.gltf" }
  },
  {
    value: "qiche",
    label: "小汽车",
    style: { scale: 1, url: "//data.mars3d.cn/gltf/mars/qiche.gltf" }
  },
  {
    value: "dkc",
    label: "大卡车"
  }
]

// 下拉列表切换事件
const onSelectChange = (value: string, data: any) => {
  $message("您选择了：" + data.label)
  console.log("下拉列表切换事件", data)
}

// 日期切换事件
const onDateChange = (data: any, value: any) => {
  $message("您选择了日期：" + value)
}

// 多选框勾选事件
const onCheckboxChange = () => {
  $message("您勾选了：" + formState.checkboxVal)
  console.log("多选框勾选事件", formState.checkboxVal)
}

// 滑动条修改事件
const onSliderChange = () => {
  mapWork.updateBrightness(formState.brightness)
}

const marks: Record<number, any> = {
  "-255": "-255",
  "-125": "-125",
  0: "0",
  125: "125",
  255: "255"
}
// 带刻度滑动条修改事件
const onMarkSliderChange = () => {
  mapWork.updateContrast(formState.contrast) // 调用地图方法
}

// switch切换了
const onSwitchChange = () => {
  mapWork.enableMapMouseController(formState.isScale) // 调用地图方法
}

// 显示消息提示，自动消失
const onClickMessage = () => {
  $message("Message消息提示演示")
}

// 显示提示窗，不影响地图操作，会出现在页面右下角
const onClickNotify = async () => {
  $notify("Notify提示窗", `该窗口会出现在页面右下角，不影响地图交互操作。`)
}

// 显示遮罩提示窗，需要手动关闭
const onClickAlert = async () => {
  // $alert 返回一个Promise
  await $alert(`该窗口需要单击确定按钮进行关闭，会影响地图交互操作。`, "Alert提示窗")

  $message("点击了确定按钮") // 异步单击确定后提示
}

// 按钮点击事件，演示loading持续三秒
const onClickLoading = async () => {
  $message("演示遮盖loading 持续三秒")

  window.$showLoading()
  setTimeout(() => {
    // 关闭loading
    window.$hideLoading()

    // 默认的信息提示
    $message("演示加载完成提示")
  }, 3000)
}

// 按钮点击事件，演示顶部不遮盖的loading
const onClickTopLoading = () => {
  $message("演示顶部不遮盖的loaing,看上面", "warning")

  window.$showLoading("top") // top 调用出现在顶部的加载进度
  setTimeout(() => {
    window.$hideLoading("top")

    $message("演示加载失败提示", "error")
  }, 3000)
}

// ========================= 表格控件相关处理============================

// 表格列头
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

interface typhoon {
  id: number
  name_en: string
  name_cn: string
  typnumber: string
  state: string
}
const typhoonList = ref<typhoon[]>([]) // 列表数据
onMounted(() => {
  // 访问后端接口，取台风列表数据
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
})

// 勾选了表格列表的行
const rowSelection: TableProps["rowSelection"] = {
  onSelect: (selectedRow: any, selectedRows: boolean) => {
    if (selectedRows) {
      $message("勾选了行:" + selectedRow.name_cn)
    } else {
      $message("取消了勾选行:" + selectedRow.name_cn)
    }
  }
}

// 点击表格列表的行
const customTableRow = (selectedRow: any) => {
  return {
    onClick: (row: any) => {
      $message("点击表格的行：" + selectedRow.name_cn)
    }
  }
}

// ========================= 树控件相关处理============================

const layersObj: any = {}
const treeData = ref<any[]>([])
const expandedKeys = ref<string[]>([])
const checkedKeys = ref<string[]>([])

onMounted(() => {
  // 取图层列表数据
  const url = "/config/tileset.json"
  axios.get(url).then(function (res: any) {
    const data = res.data
    const layers = data.layers
    for (let i = layers.length - 1; i >= 0; i--) {
      const layer = mapWork.createLayer(layers[i]) // 创建图层
      if (layer && layer.pid === 20) {
        const node: any = {
          title: layer.name,
          key: layer.id,
          id: layer.id,
          pId: layer.pid
        }
        node.children = findChild(node, layers)
        treeData.value.push(node)
        expandedKeys.value.push(node.key)
      }
    }
  })
})

function findChild(parent: any, list: any[]) {
  return list
    .filter((item: any) => item.pid === parent.id)
    .map((item: any) => {
      const node: any = {
        title: item.name,
        key: item.id,
        id: item.id,
        pId: item.pid
      }
      const nodeLayer = mapWork.createLayer(item) // 创建图层
      layersObj[item.id] = nodeLayer
      node.children = findChild(node, list)
      expandedKeys.value.push(node.key)
      if (item.isAdded && item.show) {
        checkedKeys.value.push(node.key)
      }
      return node
    })
}

// 勾选了树节点
const onCheckTreeItem = (keys: string[]) => {
  Object.keys(layersObj).forEach((k) => {
    const newKeys = keys.map((item) => {
      return String(item)
    })
    const show = newKeys.indexOf(k) !== -1
    const layer = layersObj[k]
    layer.show = show
    if (show) {
      if (!layer.isAdded) {
        mapWork.map.addLayer(layer)
      }
      layer.flyTo()
    } else {
      if (layer.isAdded) {
        mapWork.map.removeLayer(layer)
      }
    }
  })
}
</script>
<style lang="less">
.infoView {
  overflow-y: auto;
}

.color-state {
  padding-bottom: 1.3px;
}
.ui-container {
  height: 100%;
  overflow-y: scroll;
}
</style>

```

