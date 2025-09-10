// src/components/MapLayers/CCLayer.ts

const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;

// ========================= CURRENT CONDITIONS: LGA BOUNDARY ========================= //

export const lgaBoundarySource = {
  id: "sydney_boundary_lga",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_boundary_lga/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const lgaBoundaryLayer: maplibregl.FillLayerSpecification = {
  id: "sydney_boundary_lga-fill",
  type: "fill" as const,
  source: "sydney_boundary_lga",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_boundary_lga",
  layout: {
    visibility: "none", // toggle later with atom/UI
  },
  paint: {
    "fill-color": "rgba(0, 100, 255, 0.2)", // semi-transparent blue
    "fill-outline-color": "rgba(0, 100, 255, 0.8)", // darker outline
  },
};

export const lgaBoundaryConfig = {
  source: lgaBoundarySource,
  layer: lgaBoundaryLayer,
  hoverProp: "lga_name", // 👈 replace with the actual column in your Postgres table
  atom: null, // add `lgaBoundaryOnAtom` in your Jotai store if you want to toggle it
};
