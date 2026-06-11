# Mars3D Class Hierarchy

Generated from mars3d-index.json (v3.11.3)
Total classes: 399 | Coverage: 100.0%

├── BaseClass
│   ├── BaseGraphic
│   │   ├── BaseEntity
│   │   │   ├── BasePointEntity
│   │   │   │   ├── BillboardEntity
│   │   │   │   │   ├── CanvasLabelEntity
│   │   │   │   │   └── DivBillboardEntity
│   │   │   │   ├── BoxEntity
│   │   │   │   ├── CircleEntity
│   │   │   │   │   └── EllipseEntity
│   │   │   │   ├── CylinderEntity
│   │   │   │   │   └── ConeTrack
│   │   │   │   ├── EllipsoidEntity
│   │   │   │   ├── FontBillboardEntity
│   │   │   │   ├── LabelEntity
│   │   │   │   ├── ModelEntity
│   │   │   │   ├── PathEntity
│   │   │   │   ├── PlaneEntity
│   │   │   │   ├── PointEntity
│   │   │   │   │   └── PointMeasure
│   │   │   │   ├── PointPlot
│   │   │   │   └── RectangularSensor
│   │   │   └── BasePolyEntity
│   │   │       ├── CorridorEntity
│   │   │       ├── PitEntity
│   │   │       ├── PolyPlot
│   │   │       ├── PolygonEntity
│   │   │       │   ├── AreaMeasure
│   │   │       │   │   ├── AreaSurfaceMeasure
│   │   │       │   │   ├── VolumeDepthMeasure
│   │   │       │   │   └── VolumeMeasure
│   │   │       │   ├── AttackArrow
│   │   │       │   ├── AttackArrowPW
│   │   │       │   ├── AttackArrowYW
│   │   │       │   ├── CloseVurve
│   │   │       │   ├── DoubleArrow
│   │   │       │   ├── FineArrow
│   │   │       │   ├── FineArrowYW
│   │   │       │   ├── GatheringPlace
│   │   │       │   ├── IsosTriangle
│   │   │       │   ├── Lune
│   │   │       │   ├── ParallelogramEntity
│   │   │       │   ├── PointPolygonEntity
│   │   │       │   │   ├── Regular
│   │   │       │   │   ├── Sector
│   │   │       │   │   └── Video2D
│   │   │       │   └── StraightArrow
│   │   │       ├── PolylineEntity
│   │   │       │   ├── AngleMeasure
│   │   │       │   ├── BrushLineEntity
│   │   │       │   ├── CurveEntity
│   │   │       │   ├── DistanceMeasure
│   │   │       │   │   ├── DistanceSurfaceMeasure
│   │   │       │   │   └── SectionMeasure
│   │   │       │   └── HeightMeasure
│   │   │       │       └── HeightTriangleMeasure
│   │   │       ├── PolylineVolumeEntity
│   │   │       ├── RectangleEntity
│   │   │       └── WallEntity
│   │   ├── BasePrimitive
│   │   │   ├── BaseCombine
│   │   │   │   ├── BasePolyCombine
│   │   │   │   │   ├── BasePointCombine
│   │   │   │   │   │   ├── BoxCombine
│   │   │   │   │   │   ├── CircleCombine
│   │   │   │   │   │   ├── CylinderCombine
│   │   │   │   │   │   ├── EllipsoidCombine
│   │   │   │   │   │   ├── FrustumCombine
│   │   │   │   │   │   └── PlaneCombine
│   │   │   │   │   ├── CorridorCombine
│   │   │   │   │   ├── PolygonCombine
│   │   │   │   │   │   └── WaterCombine
│   │   │   │   │   ├── PolylineCombine
│   │   │   │   │   ├── PolylineVolumeCombine
│   │   │   │   │   ├── RectangleCombine
│   │   │   │   │   └── WallCombine
│   │   │   │   └── FlatBillboard
│   │   │   ├── BasePointPrimitive
│   │   │   │   ├── ArcFrustum
│   │   │   │   ├── BillboardPrimitive
│   │   │   │   │   ├── BillboardIndicator
│   │   │   │   │   └── DivBillboardPrimitive
│   │   │   │   ├── BoxPrimitive
│   │   │   │   ├── CamberRadar
│   │   │   │   ├── CirclePrimitive
│   │   │   │   ├── CloudPrimitive
│   │   │   │   ├── ConicSensor
│   │   │   │   ├── CylinderPrimitive
│   │   │   │   │   └── ConeTrackPrimitive
│   │   │   │   ├── DoubleSidedPlane
│   │   │   │   ├── EllipsoidPrimitive
│   │   │   │   ├── FrustumPrimitive
│   │   │   │   ├── HollowCylinder
│   │   │   │   ├── JammingRadar
│   │   │   │   │   └── FixedJammingRadar
│   │   │   │   ├── LabelPrimitive
│   │   │   │   ├── LightCone
│   │   │   │   ├── ModelPrimitive
│   │   │   │   ├── ParticleSystem
│   │   │   │   ├── PlanePrimitive
│   │   │   │   ├── PointLight
│   │   │   │   │   └── SpotLight
│   │   │   │   ├── PointPrimitive
│   │   │   │   ├── PointVisibility
│   │   │   │   │   └── ConeVisibility
│   │   │   │   ├── RectSensor
│   │   │   │   ├── Route
│   │   │   │   │   ├── FixedRoute
│   │   │   │   │   └── Satellite
│   │   │   │   ├── SatelliteSensor
│   │   │   │   ├── Tetrahedron
│   │   │   │   ├── ViewDome
│   │   │   │   └── ViewShed
│   │   │   │       └── Video3D
│   │   │   ├── BasePolyPrimitive
│   │   │   │   ├── CorridorPrimitive
│   │   │   │   ├── DiffuseWall
│   │   │   │   ├── DynamicRiver
│   │   │   │   │   └── Road
│   │   │   │   ├── ParallelogramPrimitive
│   │   │   │   ├── Pit
│   │   │   │   ├── PolygonPrimitive
│   │   │   │   │   ├── Mask
│   │   │   │   │   ├── ReflectionWater
│   │   │   │   │   ├── SkylineBody
│   │   │   │   │   └── Water
│   │   │   │   ├── PolylinePrimitive
│   │   │   │   ├── PolylineVolumePrimitive
│   │   │   │   ├── RectanglePrimitive
│   │   │   │   ├── ScrollWall
│   │   │   │   ├── ThickWall
│   │   │   │   ├── VideoPrimitive
│   │   │   │   └── WallPrimitive
│   │   │   └── VolumeCloud
│   │   ├── DivGraphic
│   │   │   ├── DivBoderLabel
│   │   │   ├── DivGif
│   │   │   ├── DivLightPoint
│   │   │   ├── DivPlane
│   │   │   ├── DivUpLabel
│   │   │   └── Popup
│   │   │       └── Tooltip
│   │   └── GroupGraphic
│   ├── BaseLayer
│   │   ├── BaseGraphicLayer
│   │   │   ├── CzmGeoJsonLayer
│   │   │   │   ├── CzmlLayer
│   │   │   │   └── KmlLayer
│   │   │   ├── GraphicLayer
│   │   │   │   ├── BusineDataLayer
│   │   │   │   ├── GeoJsonLayer
│   │   │   │   │   ├── ArcGisWfsSingleLayer
│   │   │   │   │   └── WfsSingleLayer
│   │   │   │   ├── Lod2GraphicLayer
│   │   │   │   │   └── Wfs2Layer
│   │   │   │   ├── LodGraphicLayer
│   │   │   │   │   ├── ArcGisWfsLayer
│   │   │   │   │   ├── PoiLayer
│   │   │   │   │   └── WfsLayer
│   │   │   │   └── ModelLayer
│   │   │   ├── GroupLayer
│   │   │   ├── I3SLayer
│   │   │   └── TilesetLayer
│   │   │       └── OsmBuildingsLayer
│   │   ├── BaseTileLayer
│   │   │   ├── ArcGisCacheLayer
│   │   │   ├── ArcGisLayer
│   │   │   ├── ArcGisTileLayer
│   │   │   ├── BaiduLayer
│   │   │   ├── BingLayer
│   │   │   ├── EmptyTileLayer
│   │   │   ├── GaodeLayer
│   │   │   ├── GeeLayer
│   │   │   ├── GoogleLayer
│   │   │   ├── GridLayer
│   │   │   ├── ImageLayer
│   │   │   ├── MapboxLayer
│   │   │   ├── OsmLayer
│   │   │   ├── SmImgLayer
│   │   │   ├── TdtLayer
│   │   │   ├── TencentLayer
│   │   │   ├── TileInfoLayer
│   │   │   ├── TmsLayer
│   │   │   ├── WmsLayer
│   │   │   ├── WmtsLayer
│   │   │   └── XyzLayer
│   │   ├── CanvasWindLayer
│   │   ├── EchartsLayer
│   │   ├── GraticuleLayer
│   │   ├── HeatLayer
│   │   ├── MapVLayer
│   │   ├── S3MLayer
│   │   ├── SmMvtLayer
│   │   ├── TdtDmLayer
│   │   ├── TerrainLayer
│   │   └── WindLayer
│   ├── BaseThing
│   │   ├── BaseControl
│   │   │   ├── BaseCzmControl
│   │   │   │   ├── Animation
│   │   │   │   ├── BaseLayerPicker
│   │   │   │   ├── FullscreenButton
│   │   │   │   ├── Geocoder
│   │   │   │   ├── HomeButton
│   │   │   │   ├── NavigationHelpButton
│   │   │   │   ├── ProjectionPicker
│   │   │   │   ├── SceneModePicker
│   │   │   │   ├── Timeline
│   │   │   │   ├── Toolbar
│   │   │   │   └── VRButton
│   │   │   ├── ClockAnimate
│   │   │   ├── Compass
│   │   │   ├── ContextMenu
│   │   │   ├── CubeView
│   │   │   ├── DistanceLegend
│   │   │   ├── LocationBar
│   │   │   ├── MapCompare
│   │   │   ├── MapSplit
│   │   │   ├── MouseDownView
│   │   │   ├── OverviewMap
│   │   │   ├── Subtitles
│   │   │   ├── ToolButton
│   │   │   └── Zoom
│   │   ├── BaseEffect
│   │   │   ├── BlackAndWhite
│   │   │   ├── Bloom
│   │   │   ├── BloomTarget
│   │   │   ├── Brightness
│   │   │   ├── ColorCorrection
│   │   │   ├── DepthOfField
│   │   │   ├── Fog
│   │   │   ├── HighFog
│   │   │   ├── Lightning
│   │   │   ├── Mosaic
│   │   │   ├── NightVision
│   │   │   ├── Outline
│   │   │   ├── Rain
│   │   │   ├── Snow
│   │   │   └── SnowCover
│   │   ├── CameraHistory
│   │   ├── FirstPersonRoam
│   │   ├── FloodByGraphic
│   │   ├── GroupThing
│   │   ├── KeyboardRoam
│   │   ├── LimitHeight
│   │   ├── MatrixMove
│   │   │   └── MatrixRotate
│   │   ├── MatrixMove2
│   │   ├── Measure
│   │   ├── RotateOut
│   │   ├── RotatePoint
│   │   ├── Shadows
│   │   ├── ShortestPath
│   │   ├── Sightline
│   │   ├── Skyline
│   │   ├── Slope
│   │   ├── StreetView
│   │   ├── Task
│   │   ├── TerrainEditBase
│   │   │   ├── ContourLine
│   │   │   ├── FloodByMaterial
│   │   │   ├── TerrainClip
│   │   │   ├── TerrainFlat
│   │   │   └── TerrainUplift
│   │   ├── TerrainPlanClip
│   │   ├── TilesetBoxClip
│   │   ├── TilesetColorCorrection
│   │   ├── TilesetEditBase
│   │   │   ├── TilesetClip
│   │   │   ├── TilesetFlat
│   │   │   └── TilesetFlood
│   │   ├── TilesetPlanClip
│   │   │   └── ModelPlanClip
│   │   ├── TilesetShake
│   │   └── Underground
│   ├── Map
│   ├── QueryArcServer
│   ├── QueryGeoServer
│   ├── QueryIServer
│   └── TaskItem

├── BaseMaterialProperty
│   ├── CircleWaveMaterialProperty
│   ├── CylinderWaveMaterialProperty
│   ├── DigitalFlowMaterialProperty
│   ├── EllipsoidElectricMaterialProperty
│   ├── EllipsoidWaveMaterialProperty
│   ├── Image2MaterialProperty
│   │   └── TextMaterialProperty
│   ├── LineBloomMaterialProperty
│   ├── LineCrossMaterialProperty
│   ├── LineDashArrowMaterialProperty
│   ├── LineDotDashMaterialProperty
│   ├── LineFlickerMaterialProperty
│   ├── LineFlowColorMaterialProperty
│   ├── LineFlowMaterialProperty
│   ├── LineThreeDashMaterialProperty
│   ├── LineTrailMaterialProperty
│   ├── NeonLightMaterialProperty
│   ├── ODLineMaterialProperty
│   ├── PolyAsphaltMaterialProperty
│   ├── PolyBlobMaterialProperty
│   ├── PolyFacetMaterialProperty
│   ├── PolyGradient2MaterialProperty
│   ├── PolyGradientMaterialProperty
│   ├── PolyGrassMaterialProperty
│   ├── PolyWoodMaterialProperty
│   ├── RadarLineMaterialProperty
│   ├── RadarWaveMaterialProperty
│   ├── RandomColorMaterialProperty
│   ├── RectSlideMaterialProperty
│   ├── ScanLineMaterialProperty
│   ├── SectorMaterialProperty
│   ├── WallScrollMaterialProperty
│   ├── WaterLightMaterialProperty
│   └── WaterMaterialProperty

├── BaseOptsConver
│   ├── BaseMaterialConver
│   │   ├── ColorOptsConver
│   │   └── ImageOptsConver
│   └── BaseStyleConver
│       ├── BillboardStyleConver
│       ├── BoxStyleConver
│       ├── CircleStyleConver
│       ├── CloudStyleConver
│       ├── CorridorStyleConver
│       ├── CylinderStyleConver
│       ├── DivGraphicStyleConver
│       ├── EllipsoidStyleConver
│       ├── LabelStyleConver
│       ├── ModelStyleConver
│       ├── PathStyleConver
│       ├── PlaneStyleConver
│       ├── PointStyleConver
│       ├── PolyStyleConver
│       ├── PolygonStyleConver
│       ├── PolylineStyleConver
│       ├── PolylineVolumeStyleConver
│       ├── RectangleStyleConver
│       ├── RectangularSensorStyleConver
│       └── WallStyleConver

├── BaseQueryPOI

├── BaseQueryRoute

├── ColorRamp

├── ControlUtil

├── CylinderWaveMaterial

├── DomUtil

├── DrawUtil

├── EditBase
│   ├── EditBox
│   ├── EditDivGraphic
│   ├── EditEllipsoid
│   ├── EditModel
│   ├── EditPlane
│   ├── EditPoint
│   ├── EditPoly
│   │   ├── EditCircle
│   │   ├── EditCorridor
│   │   ├── EditCylinder
│   │   ├── EditPolygon
│   │   │   ├── EditParallelogram
│   │   │   ├── EditRegular
│   │   │   └── EditSector
│   │   ├── EditPolygonGrid
│   │   ├── EditPolylineVolume
│   │   ├── EditRectangle
│   │   ├── EditTimePoint
│   │   ├── EditTimePoly
│   │   └── EditWall
│   ├── EditTileset
│   └── EditVideo2D

├── EffectUtil

├── FlickerEntity

├── Globe

├── GraphicUtil

├── GroundSkyBox

├── LayerUtil

├── LngLatArray

├── LngLatPoint

├── LocalWorldTransform

├── Log

├── MarsArray

├── MaterialType

├── MaterialUtil

├── MeasureUtil

├── MouseEvent

├── MultipleSkyBox

├── PlotUtil

├── PointTrans

├── PointUtil

├── PolyUtil

├── QueryPOI

├── QueryRoute

├── TdtTerrainProvider

├── TextMaterial

├── ThingUtil

├── Tle

├── Token

├── Util

└── WindUtil

