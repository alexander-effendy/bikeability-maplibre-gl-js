// src/components/MapLayers/POILayer.ts

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_TOKEN;

export const poiSchoolSource = {
  id: "sydney_poi_school", // 👈 unique id for addSource
  type: "vector" as const,
  url: `https://api.maptiler.com/tiles/019926e1-4b74-758e-9d86-2357f8cb0b80/tiles.json?key=${MAPTILER_KEY}`,
};

export const poiSchoolLayer = {
  id: "sydney_poi_school-points",
  type: "circle" as const,
  source: "sydney_poi_school",
  "source-layer": "Sydney_poi_school",
  paint: {
    "circle-radius": 5,
    "circle-color": "rgb(235, 229, 52)",
    "circle-opacity": 1,
  },
};
