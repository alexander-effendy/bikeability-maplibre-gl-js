// Martin serves tiles directly as XYZ, no TMS, no -y
const MARTIN_URL = import.meta.env.VITE_MARTIN_URL;
import {
  bikespotNegativeOnAtom,
  bikespotPositiveOnAtom,
} from "@/atom/LayerAtom";

// ========================= BIKESPOT POSITIVE ========================= //

export const bikespotPositiveSource = {
  id: "sydney_poi_bikespot",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_bikespot/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const bikespotPositiveLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_bikespot-positive-points",
  type: "circle" as const,
  source: "sydney_poi_bikespot",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_bikespot",
  layout: {
    visibility: "none",
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(235, 229, 52)",
    "circle-opacity": 1,
  },
};

export const bikespotPositiveConfig = {
  source: bikespotPositiveSource,
  layer: bikespotPositiveLayer,
  hoverProp: "school_nam",
  atom: bikespotPositiveOnAtom,
};

// ========================= BIKESPOT NEGATIVE ========================= //

export const bikespotNegativeSource = {
  id: "sydney_poi_bikespot",
  type: "vector" as const,
  tiles: [
    // Martin uses /schema.table/{z}/{x}/{y}.pbf
    `${MARTIN_URL}/bikedemo.sydney_poi_bikespot/{z}/{x}/{y}.pbf`,
  ],
  minzoom: 0,
  maxzoom: 22,
};

export const bikespotNegativeLayer: maplibregl.CircleLayerSpecification = {
  id: "sydney_poi_bikespot-negative-points",
  type: "circle" as const,
  source: "sydney_poi_bikespot",
  // IMPORTANT: Martin sets source-layer = table name WITHOUT schema
  "source-layer": "bikedemo.sydney_poi_bikespot",
  layout: {
    visibility: "none",
  },
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(235, 229, 52)",
    "circle-opacity": 1,
  },
};

export const bikespotNegativeConfig = {
  source: bikespotNegativeSource,
  layer: bikespotNegativeLayer,
  hoverProp: "school_nam",
  atom: bikespotNegativeOnAtom,
};
