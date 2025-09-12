// src/components/MapLayers/CCLayer.ts

const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;

// ========================= POPULATION DENSITY ========================= //

export const populationDensitySource = {
  id: "sydney_boundary_poa",
  type: "vector" as const,
  tiles: [
    // Martin serves as /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_boundary_poa/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const populationDensityLayer: maplibregl.FillLayerSpecification = {
  id: "sydney_boundary_poa-fill",
  type: "fill" as const,
  source: "sydney_boundary_poa",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_boundary_poa",
  layout: {
    visibility: "none",
  },
  paint: {
    "fill-color": "rgba(0, 100, 255, 0.2)", // semi-transparent blue
    "fill-outline-color": "rgba(0, 100, 255, 0.8)", // darker outline
  },
};

export const populationDensityConfig = {
  source: populationDensitySource,
  layer: populationDensityLayer,
  hoverProp: "name",
  atom: null,
};

// ========================= JOB DENSITY ========================= //

export const jobDensitySource = {
  id: "sydney_job_density_sa2",
  type: "vector" as const,
  tiles: [`${MARTIN_URL}/bikedemo.sydney_job_density_sa2/{z}/{x}/{y}.pbf`],
  minzoom: 0,
  maxzoom: 22,
};

export const jobDensityLayer: maplibregl.FillLayerSpecification = {
  id: "sydney_job_density_sa2-fill",
  type: "fill" as const,
  source: "sydney_job_density_sa2",
  // Martin sets source-layer = schema.table
  "source-layer": "bikedemo.sydney_job_density_sa2",
  layout: {
    visibility: "none",
  },
  paint: {
    "fill-color": "rgba(0, 100, 255, 0.2)", // semi-transparent blue
    "fill-outline-color": "rgba(0, 100, 255, 0.8)", // darker outline
  },
};

export const jobDensityConfig = {
  source: jobDensitySource,
  layer: jobDensityLayer,
  hoverProp: "name",
  atom: null,
};
