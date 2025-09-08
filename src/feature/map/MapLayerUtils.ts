import type { SourceSpecification, LayerSpecification } from "maplibre-gl";

/**
 * Create a vector tile source (MVT).
 */
export function createMVTSource(
  url: string,
  minzoom = 0,
  maxzoom = 22,
): SourceSpecification {
  return {
    type: "vector",
    tiles: [url],
    minzoom,
    maxzoom,
  };
}

/**
 * Line layer for networks (roads, rivers, etc.)
 */
export function createLineLayer(
  id: string,
  source: string,
  sourceLayer: string,
  color = "#555",
  width = 2,
): LayerSpecification {
  return {
    id,
    type: "line",
    source,
    "source-layer": sourceLayer,
    paint: {
      "line-color": color,
      "line-width": width,
    },
  };
}

/**
 * Circle layer for POIs.
 */
export function createPOILayer(
  id: string,
  source: string,
  sourceLayer: string,
): LayerSpecification {
  return {
    id,
    type: "circle",
    source,
    "source-layer": sourceLayer,
    paint: {
      "circle-color": "#007cbf",
      "circle-radius": 6,
      "circle-stroke-width": 1,
      "circle-stroke-color": "#fff",
    },
  };
}
