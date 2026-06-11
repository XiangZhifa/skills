# Appendix: Cross-Reference of Inherited Members

For each layer subclass, this table shows which methods are inherited from which parent:

| Class                         | Inherits `addTo`,`remove`,`getPane`,`bindPopup`,`bindTooltip`,`getAttribution` from | Inherits `setStyle`,`redraw`,`bringToFront`,`bringToBack` from | Inherits `setLatLng`,`toGeoJSON`,`getCenter` from | Inherits `setUrl` from |
|-------------------------------|---------|---------|---------|---------|
| `L.Marker`                    | `Layer` | — | — | — |
| `L.Path`                       | `Layer` | self | — | — |
| `L.Polyline`                   | `Layer` | `Path` | — | — |
| `L.Polygon`                    | `Layer` | `Path` | — | — |
| `L.Rectangle`                  | `Layer` | `Path` | — | — |
| `L.Circle`                     | `Layer` | `Path` | `CircleMarker` | — |
| `L.CircleMarker`               | `Layer` | `Path` | self | — |
| `L.TileLayer`                 | `Layer` | — | — | self (overrides) |
| `L.TileLayer.WMS`             | `Layer` | — | — | `TileLayer` |
| `L.ImageOverlay`              | `Layer` | — | — | — |
| `L.VideoOverlay`              | `Layer` | — | — | — |
| `L.SVGOverlay`                 | `Layer` | — | — | — |
| `L.LayerGroup`                 | `Layer` | — | — | — |
| `L.FeatureGroup`               | `Layer` | — | — | — |
| `L.GeoJSON`                    | `Layer` | — | — | — |
| `L.GridLayer`                  | `Layer` | — | — | — |
| `L.DivOverlay`                 | `Layer` | — | — | — |
| `L.Popup`                      | `Layer` | — | — | — |
| `L.Tooltip`                    | `Layer` | — | — | — |
| `L.SVG`                        | `Layer` | — | — | — |
| `L.Canvas`                     | `Layer` | — | — | — |
| `L.Control`                    | — | — | — | — |
| `L.Handler`                    | — | — | — | — |
| `L.Evented`                    | — | — | — | — |
| `L.Layer`                      | `Evented` | — | — | — |
| `L.InteractiveLayer`           | `Layer` | — | — | — |
| `L.BlanketOverlay`             | `Layer` | — | — | — |
| `L.Renderer`                   | `Layer` | — | — | — |
| `L.Projection`                 | — | — | — | — |
| `L.CRS`                        | — | — | — | — |
| `L.Class`                      | — | — | — | — |
| `L.Browser`                    | — | — | — | — |
| `L.Util`                       | — | — | — | — |
| `L.DomEvent`                   | — | — | — | — |
| `L.DomUtil`                    | — | — | — | — |
| `L.LineUtil`                   | — | — | — | — |
| `L.PolyUtil`                   | — | — | — | — |

(`—` means not inherited; class defines its own behavior or has no such method.)
