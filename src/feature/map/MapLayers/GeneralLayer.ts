// lga_2025_aust_gda94_dissolved

const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;

// ========================= CURRENT CONDITIONS: LGA BOUNDARY ========================= //

export const maskingSource = {
  id: "lga_2025_aust_gda94_dissolved",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.lga_2025_aust_gda94_dissolved/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const maskingLayer: maplibregl.FillLayerSpecification = {
  id: "lga_2025_aust_gda94_dissolved-fill",
  type: "fill" as const,
  source: "lga_2025_aust_gda94_dissolved",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.lga_2025_aust_gda94_dissolved",
  layout: {
    visibility: "visible",
  },
  paint: {
    "fill-color": "rgba(87, 85, 81, 0.2)", // semi-transparent blue
    "fill-outline-color": "rgba(33, 32, 30, 0.8)", // darker outline
  },
};

export const maskingConfig = {
  source: maskingSource,
  layer: maskingLayer,
  hoverProp: "name",
  atom: null,
};
