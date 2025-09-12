// src/components/MapLayers/CCLayer.ts

const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;

// ========================= ROAD NETWORKS: NETWORK ALL ========================= //

export const roadNetworkSource = {
  id: "sydney_network_all",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_network_all/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const roadNetworkLayer: maplibregl.LineLayerSpecification = {
  id: "sydney_network_all-line",
  type: "line" as const,
  source: "sydney_network_all",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_network_all",
  layout: {
    visibility: "none",
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "rgba(97, 94, 92, 0.8)", // blue line
    "line-width": 2, // thickness
  },
};

export const roadNetworkConfig = {
  source: roadNetworkSource,
  layer: roadNetworkLayer,
  hoverProp: "name",
  atom: null,
};

// ========================= ROAD NETWORKS: NETWORK CYCLING ========================= //

export const roadNetworkCyclingSource = {
  id: "sydney_network_cycling",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_network_cycling/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const roadNetworkCyclingLayer: maplibregl.LineLayerSpecification = {
  id: "sydney_network_cycling-line",
  type: "line" as const,
  source: "sydney_network_cycling",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_network_cycling",
  layout: {
    visibility: "none",
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "rgba(97, 94, 92, 0.8)", // blue line
    "line-width": 2, // thickness
  },
};

export const roadNetworkCyclingConfig = {
  source: roadNetworkCyclingSource,
  layer: roadNetworkCyclingLayer,
  hoverProp: "name",
  atom: null,
};

// ========================= ROAD NETWORKS: NETWORK ISLAND ========================= //

export const roadNetworkIslandSource = {
  id: "sydney_network_island",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_network_island/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const roadNetworkIslandLayer: maplibregl.LineLayerSpecification = {
  id: "sydney_network_island-line",
  type: "line" as const,
  source: "sydney_network_island",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_network_island",
  layout: {
    visibility: "none",
    "line-cap": "round",
    "line-join": "round",
  },
  paint: {
    "line-color": "rgba(97, 94, 92, 0.8)", // blue line
    "line-width": 2, // thickness
  },
};

export const roadNetworkIslandConfig = {
  source: roadNetworkIslandSource,
  layer: roadNetworkIslandLayer,
  hoverProp: "name",
  atom: null,
};
