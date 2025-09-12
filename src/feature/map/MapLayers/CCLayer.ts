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
    visibility: "none",
  },
  paint: {
    "fill-color": "rgba(0, 100, 255, 0.2)", // semi-transparent blue
    "fill-outline-color": "rgba(0, 100, 255, 0.8)", // darker outline
  },
};

export const lgaBoundaryConfig = {
  source: lgaBoundarySource,
  layer: lgaBoundaryLayer,
  hoverProp: "name",
  atom: null,
};

// ========================= CURRENT CONDITIONS: SEVERE CYCLING CRASHES ========================= //

export const severeCyclingCrashesSource = {
  id: "sydney_poi_accidents",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_accidents/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const severeCyclingCrashesLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_accidents-points",
  type: "circle" as const,
  source: "sydney_poi_accidents",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_poi_accidents",
  layout: {
    visibility: "none",
  },
  paint: {
    // Accident-style dots: red fill with a white outline, zoom-responsive radius
    "circle-radius": [
      "interpolate",
      ["linear"],
      ["zoom"],
      10,
      3,
      16,
      6,
      22,
      10,
    ],
    "circle-color": "rgb(235, 52, 52)", // red accident dot
    "circle-stroke-color": "white",
    "circle-stroke-width": 2,
    "circle-opacity": 0.95,
  },
};

export const severeCyclingCrashesConfig = {
  source: severeCyclingCrashesSource,
  layer: severeCyclingCrashesLayer,
  hoverProp: "town",
  atom: null,
};
