import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { useAtom } from "jotai";
import { mapTileActiveAtom } from "../../atom/LayerAtom";

import { poiSchoolSource, poiSchoolLayer } from "./MapLayers/POILayer";

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_TOKEN;
const GEOSERVER_URL = import.meta.env.VITE_GEOSERVER_URL;
const projection_epsg_no = import.meta.env.VITE_PROJECTION_EPSG_NO;

const Map = () => {
  const [mapTile] = useAtom(mapTileActiveAtom);
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      const map = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/${mapTile}/style.json?key=${MAPTILER_KEY}`,
        center: [151.21, -33.87],
        zoom: 12,
        attributionControl: false,
      });

      map.addControl(new maplibregl.NavigationControl(), "top-right");

      map.on("load", () => {
        // add your externalized source + layer
        const layers = map.getStyle().layers;
        let labelLayerId: string | undefined;

        for (let i = 0; i < layers.length; i++) {
          if (layers[i].type === "symbol") {
            labelLayerId = layers[i].id;
            break;
          }
        }
        map.addSource(poiSchoolSource.id, poiSchoolSource);
        if (labelLayerId) {
          map.addLayer(poiSchoolLayer, labelLayerId);
        } else {
          map.addLayer(poiSchoolLayer);
        }
      });

      mapInstance.current = map;
    }

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [mapTile]);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setStyle(
        `https://api.maptiler.com/maps/${mapTile}/style.json?key=${MAPTILER_KEY}`,
      );
    }
  }, [mapTile]);

  return <div className="w-full h-screen" ref={mapContainer}></div>;
};

export default Map;
