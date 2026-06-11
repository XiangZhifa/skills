# 视角书签

> **分类路径**: 地球场景控制 > 相机及视角控制  
> **Main 路径**: `map/fun/bookmark`  
> **缩略图**: `map-fun-bookmark.jpg`  

## 元数据

| 字段 | 值 |
| --- | --- |
| hasPannel | ✅ 是 |

## 资源文件

| 文件 | 大小 (字节) |
| --- | --- |
| `index.html` | 7983 |
| `index.less` | 1366 |
| `index.tsx` | 3266 |
| `index.vue` | 4287 |
| `map.js` | 1318 |

## map.js

```javascript
import * as mars3d from "mars3d"

export let map // mars3d.Map三维地图对象

// 需要覆盖config.json中地图属性参数（当前示例框架中自动处理合并）
export const mapOptions = {
  scene: {
    center: { lat: 31.628661, lng: 117.251952, alt: 46390, heading: 2, pitch: -68 }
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

  const graphicLayer = new mars3d.layer.GraphicLayer()
  map.addLayer(graphicLayer)
}

/**
 * 释放当前地图业务的生命周期函数
 * @returns {void} 无
 */
export function onUnmounted() {
  map = null
}

// 添加书签
export function butAddTxtName(name) {
  // 动态的获取index
  const item = {
    name: name,
    center: map.getCameraView()
  }

  map
    .expImage({
      download: false,
      width: 300
    })
    .then((result) => {
      item.img = result.image
      eventTarget.fire("addImgObject", { item })
    })
}

// 飞向视角
export function flytoView(center) {
  map.setCameraView(center)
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
    <title>视角书签 | Mars3D | 三维地图 | 火星科技 | 合肥火星科技有限公司</title>

    <!--第三方lib-->
    <script
      type="text/javascript"
      src="/lib/include-lib.js"
      libpath="/lib/"
      include="jquery,layer,toastr,font-awesome,bootstrap,layer,haoutil,mars3d,localforage"
    ></script>

    <link href="/css/style.css" rel="stylesheet" />
    <style>
      /* 输入框的设置 */
      .bookmarkInput {
        height: 40px;
      }

      .textInputName {
        height: 80%;
        width: 70%;
        margin: 8px 4px 0 10px;
        border: 1px solid white;
        border-radius: 5px;
      }

      .but_addtxtName {
        height: 80%;
        margin: 8px 10px 0 2px;
        color: #fff;
        border: 1px solid rgba(0, 225, 255);
        background: rgba(0, 225, 255, 0.199);
        border-radius: 5px;
      }

      /* 视角的添加设置 */
      .infoview {
        height: 95%;
      }

      .bookmarkView {
        width: 253px;
        height: calc(100% - 50px);
        border: 1px solid white;
        border-radius: 5px;
        margin: 10px 2px;
        overflow: auto;
        overflow-x: hidden;
      }

      .bookmarkView .no-found {
        border: none;
        border-bottom: 0.5px solid white;
        width: 100%;
        margin: 0;
      }

      .trItem {
        display: block;
        padding: 10px 0;
        padding-left: 8px;
        border-bottom: white solid 1px;
      }

      .trItem:hover {
        background: rgba(14, 9, 9, 0.658);
      }

      .bookmarkView table {
        text-align: center;
        width: 100%;
        margin-bottom: -1px;
        line-height: 20px;
      }

      .bookmarkView table td {
        border: 0.3px solid white;
        width: 100%;
        position: relative;
      }

      .bookmarkView table td p {
        display: inline-block;
        width: 160px;
        white-space: nowrap;
        overflow-x: hidden;
        text-overflow: ellipsis;
        margin: 0;
      }
      .bookmarkView table td p:hover {
        display: inline-block;
        width: 160px;
        cursor: pointer;
      }
      .bookmarkView table i {
        position: absolute;
        right: 10px;
        bottom: 10px;
        cursor: pointer;
      }

      .bookmarkView table img {
        width: 230px;
        border: 1px solid rgb(112 129 132 / 54%);
      }
    </style>
  </head>

  <body class="dark">
    <div id="mars3dContainer" class="mars3d-container"></div>

    <!-- 面板 -->
    <div class="infoview">
      <div class="bookmarkInput">
        <input class="textInputName" id="txtName" placeholder="输入名称" />
        <button class="but_addtxtName" id="addtxtName"> 添加 </button>
      </div>
      <div class="bookmarkView">
        <table>
          <tbody id="addView">
            <tr>
              <td class="no-found">没有找到匹配的记录</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <script src="/js/common.js"></script>
    <script src="./map.js"></script>
    <script type="text/javascript">
      "use script" //开发环境建议开启严格模式

      let index = 0
      let arrView = []

      function initUI(options) {
        //加载历史数据
        localforage.getItem("bookmark").then(function (markArr) {
          if (markArr && markArr.length > 0) {
            for (let i = 0; i < markArr.length; i++) {
              let item = markArr[i]
              arrView.push(item)
              addBookmark(item)
            }
            $("#addView .no-found").remove()
            index = markArr[markArr.length - 1].id + 1
          }
        })

        // localforage.setItem("bookmark", [])

        // 添加视角
        $("#addtxtName").click(() => {
          let name = $("#txtName").val()
          if (!name) {
            haoutil.msg("请输入名称")
            return
          }

          // 不能使用相同名称
          if (arrView) {
            for (let i = 0; i < arrView.length; i++) {
              if (arrView[i].name == name) {
                haoutil.msg(name + " 已存在，请更换名称!")
                return
              }
            }
          } else {
            arrView = []
          }

          // 添加视角和图片
          butAddTxtName(name)

          // UI处理
          $("#txtName").val("")
          $("#addView .no-found").remove()
        })

        // 触发事件
        eventTarget.on("addImgObject", (event) => {
          const item = event.item
          const arrViewItem = {
            id: index++,
            name: item.name,
            image: item.img
          }

          arrView.push(arrViewItem)
          addBookmark(arrViewItem)

          // 添加数据时，将添加按钮改为白色
          if (arrView.length > 0) {
            $("#addtxtName").css("color", "white")
          }
        })
      }

      function addBookmark(item) {
        let html = `<tr id="tr-${item.id}" class="trItem">
                     <td class="newAddView">
                      <div id='flyView-${item.id}'><img src="${item.image}"/></div>
                      <div><p title='${item.name}'>${item.name}</p><i id="deleView-${item.id}" class="fa fa-trash"></i></div>
                      </div>
                    </td>
                  </tr>`
        $("#addView").prepend(html)

        // 记录到历史
        localforage.setItem("bookmark", arrView)

        //删除视角
        $("#deleView-" + item.id).click(() => {
          for (let i = 0; i < arrView.length; i++) {
            if (arrView[i].name == item.name) {
              arrView.splice(i, 1)
              break
            }
          }
          $("#addView #tr-" + item.id).remove()

          if (arrView.length == 0) {
            $("#addView").append(`<tr><td class='no-found'>没有找到匹配的值</td></tr>`)
          }
          // 将删除之后的记录到历史
          localforage.setItem("bookmark", arrView)

          // 没有数据展示时，将按钮变成黑色
          if (arrView.length <= 0) {
            $("#addtxtName").css("color", "black")
          }
        })

        // 飞向视角
        $("#flyView-" + item.id).click(() => {
          flytoView(item.center)
        })
      }
    </script>
  </body>
</html>

```


## index.tsx (React)

```tsx
import { MarsPannel, MarsIcon, $message } from "@mars/components/MarsUI"
import { Input } from "antd"
import { useState, useMemo, useEffect } from "react"
import * as mapWork from "./map.js"
import "./index.less"

// 触发添加按钮点击事件和回车事件
function addNewItem(data: any, name: string) {
  if (!name) {
    $message("请输入名称!")
    return
  }
  // 不能使用相同名称
  if (data.some((item) => item.name === name)) {
    $message(name + " 已存在，请更换名称!")
    return
  }
  // 获取当前地图的图片和视角
  mapWork.butAddTxtName(name)
}

let newData = []

function UIComponent(props) {
  const [viewName, changeViewName] = useState("") // input名称
  const [viewData, changeViewData] = useState([{ name: "没有匹配的值", img: "", center: "" }]) // 数据

  useMemo(() => {
    mapWork.eventTarget.on("addImgObject", (data) => {
      // 在react看来viewData没有被改变不会再次渲染，浅拷贝赋值会重新渲染
      newData.push(data.item)

      changeViewData(newData) // changeViewName会导致react重新渲染，不需要浅拷贝赋值
      changeViewName("") // 清空input框

      // 记录到历史
      localStorage.setItem("bookmark", JSON.stringify(newData))
    })
  }, [])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookmark"))
    if (data && data.length > 0) {
      newData = data
      changeViewData(newData)
    }
  }, [])

  const deletedViewItem = (index: number) => {
    // 在react看来viewData没有被改变不会再次渲染，浅拷贝赋值会重新渲染
    newData.splice(index, 1)
    changeViewData([...newData])

    if (newData.length === 0) {
      changeViewData([{ name: "没有匹配的值", img: "", center: "" }])
      localStorage.removeItem("bookmark")
      return
    }

    // 记录到历史
    localStorage.setItem("bookmark", JSON.stringify(newData))
  }

  return (
    <MarsPannel visible={true} right="10" top="10" bottom="40">
      <Input.Search
        size="large"
        value={viewName}
        placeholder="输入 名称"
        onChange={(data) => {
          // 与value搭配使用，否则input中无法输入其他数值
          changeViewName(data.target.value)
        }}
        // 回车方法
        onPressEnter={(data: any) => addNewItem(viewData, data.target.value)}
        enterButton={"添加"}
        //   点击按钮方法
        onSearch={(name: string) => addNewItem(viewData, name)}
      />
      <div className="bookmarkView">
        {viewData.map((item, index) => {
          return (
            <div className={item.img ? "addNewImg" : "addNewImg1"} key={item.name + index}>
              {item.img ? <img className="markImg" alt="" src={item.img} onClick={() => mapWork.flytoView(item.center)} /> : null}
              <p className="textItem" title={item.name}>
                {item.name}
              </p>
              {item.img ? <MarsIcon icon="delete" className="deleteItem" color="#f2f2f2" onClick={() => deletedViewItem(index)} /> : null}
            </div>
          )
        })}
      </div>
    </MarsPannel>
  )
}

export default UIComponent

```


## index.vue (Vue)

```vue
<template>
  <mars-dialog :visible="true" right="10" top="10" bottom="40">
    <div class="f-mb f-tac">
      <a-space>
        <mars-input v-model:value="formState.input" placeholder="输入名称"></mars-input>
        <mars-button @click="butAddTxtName">添加</mars-button>
      </a-space>
    </div>
    <div class="bookmarkView">
      <div v-bind:class="formState.found ? 'addNewImg' : 'noFound'" :key="value.name" v-for="(value, index) in formState.imgObject">
        <img class="markImg" :src="value.img" @click="flytoView(value)" v-show="formState.found" />
        <p>{{ value.name }}</p>

        <mars-icon icon="delete" class="deleteImg" color="#f2f2f2" @click="butDeleteTxtName(index)" v-show="formState.found" />
      </div>
    </div>
  </mars-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive } from "vue"
import * as mapWork from "./map.js"
import { $message } from "@mars/components/mars-ui/index"

const formState = reactive({
  input: "",
  found: false,
  imgObject: [{ name: "没有匹配的值", img: "", center: "" }]
})

onMounted(() => {
  getLocalStorage()
})

// 读取历史记录
function getLocalStorage() {
  try {
    const data = JSON.parse(localStorage.getItem("bookmark"))
    if (data && data.length > 0) {
      console.log("历史数据", data)
      for (let i = 0; i < data.length; i++) {
        const item = data[i]
        // 删除未匹配项
        if (formState.imgObject[0].img === "") {
          formState.imgObject.splice(0, 1)
          formState.found = true
        }
        formState.imgObject.push(item)
      }
    }
  } catch (err) {}
}

// 添加视角书签
const butAddTxtName = () => {
  const name = formState.input
  const imgObject = formState.imgObject

  if (!name) {
    $message("请输入名称")
    return
  }

  // 删除未匹配项
  if (imgObject[0].img === "") {
    formState.imgObject.splice(0, 1)
    formState.found = true
  }

  // 不能使用相同名称
  if (formState.imgObject.some((item) => item.name === name)) {
    $message(name + " 已存在，请更换名称!")
    return
  }

  // 动态的获取index
  mapWork.butAddTxtName(name)

  // UI处理
  formState.input = ""
}

// 触发事件
mapWork.eventTarget.on("addImgObject", (event: any) => {
  formState.imgObject.push(event.item)

  // 记录到历史
  localStorage.setItem("bookmark", JSON.stringify(formState.imgObject))
})

// 视角操作
const flytoView = (val: any) => {
  mapWork.flytoView(val.center)
}

const butDeleteTxtName = (index: number) => {
  formState.imgObject.splice(index, 1)

  if (formState.imgObject.length === 0) {
    formState.imgObject = [{ name: "没有匹配的值", img: "", center: "" }]
    formState.found = false
    localStorage.removeItem("bookmark")
    return
  }
  // 记录到历史
  localStorage.setItem("bookmark", JSON.stringify(formState.imgObject))
}
</script>
<style scoped lang="less">
.infoview {
  height: 91%;
}
.bookmarkView {
  width: 250px;
  height: calc(100% - 53px);
  border: 1px solid white;
  border-radius: 5px;
  margin: 10px 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 10px;
}
.noFound {
  border: none;
  padding-bottom: 15px;
  border-bottom: 0.5px solid white;
  width: 100%;
  padding-left: 30%;
}
.markImg {
  height: 160px;
  width: 100%;
  z-index: 0;
}
.addNewImg {
  position: relative;
  border: 1px solid white;
  margin-top: 22px;
}
.markImg :hover {
  background-color: red;
}
.addNewImg p:after {
  content: "";
  width: calc(100% + 20px);
  height: 1px;
  background-color: white;
  position: absolute;
  bottom: -11px;
  left: -11px;
}
.addNewImg p {
  display: inline-block;
  width: 160px;
  white-space: nowrap;
  overflow-x: hidden;
  text-align: center;
  text-overflow: ellipsis;
  margin-left: 39px;
  color: white;
}
.addNewImg p:hover {
  display: inline-block;
  width: 160px;
  white-space: normal;
  word-wrap: break-word;
}
.deleteImg {
  width: 54px;
  height: 19px;
  border: none;
  position: absolute;
  top: 164px;
  right: -25px;
  background-color: rgba(0, 0, 0, 0);
  border-color: rgba(0, 0, 0, 0);
}
</style>

```

