# Appendix: Event Type Quick-Lookup

| Event name                | Fired by                              | Data class          |
|---------------------------|---------------------------------------|---------------------|
| `add`                     | Layer (added to map)                  | `Event`             |
| `autopanstart`            | Map (popup autopan)                  | `Event`             |
| `baselayerchange`         | Map (Layers control base change)     | `LayersControlEvent` |
| `beforeadd`               | Layer                                 | `Event`             |
| `click`                   | Map / InteractiveLayer                 | `PointerEvent`      |
| `close`                   | DivOverlay                            | `Event`             |
| `contentupdate`           | DivOverlay                            | `Event`             |
| `contextmenu`             | Map / InteractiveLayer                 | `PointerEvent`      |
| `dblclick`                | Map / InteractiveLayer                 | `PointerEvent`      |
| `down`                    | Draggable                             | `Event`             |
| `drag`                    | Draggable / Marker                    | `Event`             |
| `dragend`                 | Draggable / Marker                    | `DragEndEvent`      |
| `dragstart`               | Draggable / Marker                    | `Event`             |
| `end`                     | PosAnimation                          | `Event`             |
| `error`                   | ImageOverlay                          | `Event`             |
| `keydown`                 | Map                                   | `KeyboardEvent`     |
| `keypress`                | Map                                   | `KeyboardEvent`     |
| `keyup`                   | Map                                   | `KeyboardEvent`     |
| `layeradd`                | Map / FeatureGroup                    | `LayerEvent`        |
| `layerremove`             | Map / FeatureGroup                    | `LayerEvent`        |
| `load`                    | Map / GridLayer / ImageOverlay        | `Event`             |
| `loading`                 | GridLayer                             | `Event`             |
| `locationerror`           | Map                                   | `ErrorEvent`        |
| `locationfound`           | Map                                   | `LocationEvent`     |
| `move`                    | Map / Marker                          | `Event`             |
| `moveend`                 | Map / Marker                          | `Event`             |
| `movestart`               | Map / Marker                          | `Event`             |
| `overlayadd`              | Map (Layers control)                 | `LayersControlEvent` |
| `overlayremove`           | Map (Layers control)                 | `LayersControlEvent` |
| `pointerdown`/`up`/`over`/`out`/`move` | Map / InteractiveLayer | `PointerEvent` |
| `popupclose`              | Layer                                 | `PopupEvent`        |
| `popupopen`               | Layer                                 | `PopupEvent`        |
| `preclick`                | Map                                   | `PointerEvent`      |
| `predrag`                 | Draggable                             | `Event`             |
| `remove`                  | Layer (removed from map)              | `Event`             |
| `resize`                  | Map                                   | `ResizeEvent`      |
| `start`                   | PosAnimation                          | `Event`             |
| `step`                    | PosAnimation                          | `Event`             |
| `tileabort`               | TileLayer                             | `TileEvent`         |
| `tileerror`               | GridLayer                             | `TileErrorEvent`    |
| `tileload`                | GridLayer                             | `TileEvent`         |
| `tileloadstart`           | GridLayer                             | `TileEvent`         |
| `tileunload`              | GridLayer                             | `TileEvent`         |
| `tooltipclose`            | Layer                                 | `TooltipEvent`      |
| `tooltipopen`             | Layer                                 | `TooltipEvent`      |
| `unload`                  | Map (destroyed)                       | `Event`             |
| `update`                  | Renderer                              | `Event`             |
| `viewreset`               | Map                                   | `Event`             |
| `zoom`                    | Map                                   | `Event`             |
| `zoomanim`                | Map (per frame during zoom)           | `ZoomAnimEvent`     |
| `zoomend`                 | Map                                   | `Event`             |
| `zoomlevelschange`        | Map                                   | `Event`             |
| `zoomstart`               | Map                                   | `Event`             |
