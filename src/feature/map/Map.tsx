import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import { useAtom } from "jotai";

import {
  mapTileActiveAtom,
  poiSchoolOnAtom,
  poiTransitOnAtom,
  poiServiceOnAtom,
  poiShoppingOnAtom,
  cyclingMetricsOnAtom,
} from "../../atom/LayerAtom";

import {
  poiSchoolLayer,
  poiTransitLayer,
  poiServiceLayer,
  poiShoppingLayer,
} from "./MapLayers/POILayer";

import { lgaBoundaryLayer } from "./MapLayers/CCLayer";

import { layersConfig } from "./MapLayers/LayerConfig";
import { getFirstLabelLayerId } from "./MapUtils";

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_TOKEN;

const Map = () => {
  const [mapTile] = useAtom(mapTileActiveAtom);
  const [poiSchoolOn] = useAtom(poiSchoolOnAtom);
  const [poiTransitOn] = useAtom(poiTransitOnAtom);
  const [poiServiceOn] = useAtom(poiServiceOnAtom);
  const [poiShoppingOn] = useAtom(poiShoppingOnAtom);

  const layerAtomValues = {
    poiSchool: poiSchoolOn,
  };

  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);

  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    name: string;
  } | null>(null);

  // --- initialize map ---
  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      const map = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/dataviz-light/style.json?key=${MAPTILER_KEY}`,
        center: [151.21, -33.87],
        zoom: 12,
        attributionControl: false,
      });

      map.addControl(new maplibregl.NavigationControl(), "top-right");

      map.on("load", () => {
        const labelLayerId = getFirstLabelLayerId(map);

        layersConfig.forEach((cfg) => {
          if (!map.getSource(cfg.source.id)) {
            map.addSource(cfg.source.id, cfg.source);
          }
          if (labelLayerId) {
            map.addLayer(cfg.layer, labelLayerId); // insert below labels
          } else {
            map.addLayer(cfg.layer);
          }
        });
      });

      mapInstance.current = map;
    }

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstance.current) return;
    const map = mapInstance.current;

    map.setStyle(
      `https://api.maptiler.com/maps/${mapTile}/style.json?key=${MAPTILER_KEY}`,
    );

    map.once("style.load", () => {
      const labelLayerId = getFirstLabelLayerId(map);

      layersConfig.forEach((cfg) => {
        if (!map.getSource(cfg.source.id)) {
          map.addSource(cfg.source.id, cfg.source);
        }
        if (!map.getLayer(cfg.layer.id)) {
          if (labelLayerId) {
            map.addLayer(cfg.layer, labelLayerId);
          } else {
            map.addLayer(cfg.layer);
          }
        }

        // Restore visibility from your atoms
      });
    });
  }, [mapTile]);

  // --- toggle visibility ---
  useEffect(() => {
    if (mapInstance.current?.getLayer(poiSchoolLayer.id)) {
      mapInstance.current.setLayoutProperty(
        poiSchoolLayer.id,
        "visibility",
        poiSchoolOn ? "visible" : "none",
      );
    }
  }, [poiSchoolOn]);

  useEffect(() => {
    if (mapInstance.current?.getLayer(poiTransitLayer.id)) {
      mapInstance.current.setLayoutProperty(
        poiTransitLayer.id,
        "visibility",
        poiTransitOn ? "visible" : "none",
      );
    }
  }, [poiTransitOn]);

  useEffect(() => {
    if (mapInstance.current?.getLayer(poiServiceLayer.id)) {
      mapInstance.current.setLayoutProperty(
        poiServiceLayer.id,
        "visibility",
        poiServiceOn ? "visible" : "none",
      );
    }
  }, [poiServiceOn]);

  useEffect(() => {
    if (mapInstance.current?.getLayer(poiShoppingLayer.id)) {
      mapInstance.current.setLayoutProperty(
        poiShoppingLayer.id,
        "visibility",
        poiShoppingOn ? "visible" : "none",
      );
    }
  }, [poiShoppingOn]);

  // --- update base map style ---
  useEffect(() => {
    if (!mapInstance.current) return;
    const map = mapInstance.current;

    map.setStyle(
      `https://api.maptiler.com/maps/${mapTile}/style.json?key=${MAPTILER_KEY}`,
    );

    map.once("style.load", () => {
      // re-add your layers after style resets
      layersConfig.forEach((cfg) => {
        if (!map.getSource(cfg.source.id)) {
          map.addSource(cfg.source.id, cfg.source);
        }
        if (!map.getLayer(cfg.layer.id)) {
          map.addLayer(cfg.layer);
        }

        // const isOn = layerAtomValues[cfg.layer.id];
        map.setLayoutProperty(
          cfg.layer.id,
          "visibility",
          isOn ? "visible" : "none",
        );
      });
    });
  }, [mapTile]);

  // --- hover interaction ---
  useEffect(() => {
    if (!mapInstance.current) return;
    const map = mapInstance.current;

    layersConfig.forEach((cfg) => {
      if (!cfg.hoverProp) return; // skip layers without hover

      const handleMouseMove = (e: maplibregl.MapLayerMouseEvent) => {
        if (!e.features?.length) {
          setHoverInfo(null);
          return;
        }

        const props = e.features[0].properties as Record<string, string>;
        const value = props?.[cfg.hoverProp];

        if (value) {
          setHoverInfo({
            x: e.point.x,
            y: e.point.y,
            name: value,
          });
        }
      };

      const handleMouseLeave = () => setHoverInfo(null);

      map.on("mousemove", cfg.layer.id, handleMouseMove);
      map.on("mouseleave", cfg.layer.id, handleMouseLeave);

      // cleanup per layer
      return () => {
        map.off("mousemove", cfg.layer.id, handleMouseMove);
        map.off("mouseleave", cfg.layer.id, handleMouseLeave);
      };
    });
  }, []);

  return (
    <div
      style={{ height: "calc(100vh - 72px)" }}
      ref={mapContainer}
      className="flex-1 relative border border-stone-800"
    >
      {hoverInfo && (
        <div
          className="absolute bg-white text-xs shadow-lg rounded-md px-2 py-1"
          style={{ left: hoverInfo.x + 10, top: hoverInfo.y + 10 }}
        >
          {hoverInfo.name}
        </div>
      )}
    </div>
  );
};

export default Map;
