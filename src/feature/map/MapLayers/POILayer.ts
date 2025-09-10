// Martin serves tiles directly as XYZ, no TMS, no -y
const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;
import {
  poiSchoolOnAtom,
  poiServiceOnAtom,
  poiShoppingOnAtom,
  poiTransitOnAtom,
} from "@/atom/LayerAtom";

// ========================= POI SCHOOL ========================= //

export const poiSchoolSource = {
  id: "sydney_poi_school",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_school/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const poiSchoolLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_school-points",
  type: "circle" as const,
  source: "sydney_poi_school",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_school",
  layout: {
    visibility: "none",
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(235, 229, 52)",
    "circle-opacity": 1,
  },
};

export const poiSchoolConfig = {
  source: poiSchoolSource,
  layer: poiSchoolLayer,
  hoverProp: "school_nam",
  atom: poiSchoolOnAtom,
};

// ========================= POI TRANSIT ========================= //

export const poiTransitSource = {
  id: "sydney_poi_transit",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_transit/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const poiTransitLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_transit-points",
  type: "circle" as const,
  source: "sydney_poi_transit",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_transit",
  layout: {
    visibility: "none", // "none" | "visible" | undefined
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(133, 62, 12)",
    "circle-opacity": 1,
  },
};

export const poiTransitConfig = {
  source: poiTransitSource,
  layer: poiTransitLayer,
  hoverProp: "name",
  atom: poiTransitOnAtom,
};

// ========================= POI SERVICE ========================= //

export const poiServiceSource = {
  id: "sydney_poi_service",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_service/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const poiServiceLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_service-points",
  type: "circle" as const,
  source: "sydney_poi_service",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_service",
  layout: {
    visibility: "none", // "none" | "visible" | undefined
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(49, 211, 214)",
    "circle-opacity": 1,
  },
};

export const poiServiceConfig = {
  source: poiServiceSource,
  layer: poiServiceLayer,
  hoverProp: "name",
  atom: poiServiceOnAtom,
};

// ========================= POI SHOPPING ========================= //

export const poiShoppingSource = {
  id: "sydney_poi_shopping",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_shopping/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const poiShoppingLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_shopping-points",
  type: "circle" as const,
  source: "sydney_poi_shopping",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_shopping",
  layout: {
    visibility: "none", // "none" | "visible" | undefined
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(247, 104, 233)",
    "circle-opacity": 1,
  },
};

export const poiShoppingConfig = {
  source: poiShoppingSource,
  layer: poiShoppingLayer,
  hoverProp: "name",
  atom: poiShoppingOnAtom,
};
