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
  severeCyclingCrashesOnAtom,
  roadNetworkOnAtom,
  roadNetworkCyclingOnAtom,
  roadNetworkIslandOnAtom,
  jobDensityOnAtom,
  populationDensityOnAtom,
  bikespotPositiveOnAtom,
  bikespotNegativeOnAtom,
} from "../../atom/LayerAtom";

import {
  poiSchoolLayer,
  poiTransitLayer,
  poiServiceLayer,
  poiShoppingLayer,
} from "./MapLayers/POILayer";

import {
  lgaBoundaryLayer,
  severeCyclingCrashesLayer,
} from "./MapLayers/CCLayer";

import {
  roadNetworkCyclingLayer,
  roadNetworkLayer,
  roadNetworkIslandLayer,
} from "./MapLayers/NetworkLayer";

import { layersConfig } from "./MapLayers/LayerConfig";
import { getFirstLabelLayerId } from "./MapUtils";
import {
  jobDensityLayer,
  populationDensityLayer,
} from "./MapLayers/DensityLayer";
import {
  bikespotNegativeLayer,
  bikespotPositiveLayer,
} from "./MapLayers/BikeSpotLayer";

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_TOKEN;

const Map = () => {
  const [mapTile] = useAtom<string>(mapTileActiveAtom);
  const [poiSchoolOn] = useAtom<boolean>(poiSchoolOnAtom);
  const [poiTransitOn] = useAtom<boolean>(poiTransitOnAtom);
  const [poiServiceOn] = useAtom<boolean>(poiServiceOnAtom);
  const [poiShoppingOn] = useAtom<boolean>(poiShoppingOnAtom);

  const [cyclingMetricsOn] = useAtom<boolean>(cyclingMetricsOnAtom);
  const [severeCyclingCrashesOn] = useAtom<boolean>(severeCyclingCrashesOnAtom);

  const [roadNetworkOn] = useAtom<boolean>(roadNetworkOnAtom);
  const [roadNetworkCyclingOn] = useAtom<boolean>(roadNetworkCyclingOnAtom);
  const [roadNetworkIslandOn] = useAtom<boolean>(roadNetworkIslandOnAtom);

  const [populationDensityOn] = useAtom<boolean>(populationDensityOnAtom);
  const [jobDensityOn] = useAtom<boolean>(jobDensityOnAtom);

  const [bikespotPositiveOn] = useAtom<boolean>(bikespotPositiveOnAtom);
  const [bikespotNegativeOn] = useAtom<boolean>(bikespotNegativeOnAtom);

  // Extend your config so each layer knows its atom and id
  // --- toggle visibility ---
  useEffect(() => {
    if (!mapInstance.current) return;
    const map = mapInstance.current;

    const layerAtomMap: Record<string, boolean> = {
      [poiSchoolLayer.id]: poiSchoolOn,
      [poiTransitLayer.id]: poiTransitOn,
      [poiServiceLayer.id]: poiServiceOn,
      [poiShoppingLayer.id]: poiShoppingOn,
      [lgaBoundaryLayer.id]: cyclingMetricsOn,
      [severeCyclingCrashesLayer.id]: severeCyclingCrashesOn,
      [roadNetworkLayer.id]: roadNetworkOn,
      [roadNetworkCyclingLayer.id]: roadNetworkCyclingOn,
      [roadNetworkIslandLayer.id]: roadNetworkIslandOn,
      [populationDensityLayer.id]: populationDensityOn,
      [jobDensityLayer.id]: jobDensityOn,
      [bikespotPositiveLayer.id]: bikespotPositiveOn,
      [bikespotNegativeLayer.id]: bikespotNegativeOn,
    };

    Object.entries(layerAtomMap).forEach(([id, visible]) => {
      if (map.getLayer(id)) {
        map.setLayoutProperty(id, "visibility", visible ? "visible" : "none");
      }
    });
  }, [
    poiSchoolOn,
    poiTransitOn,
    poiServiceOn,
    poiShoppingOn,
    cyclingMetricsOn,
    severeCyclingCrashesOn,
    roadNetworkOn,
    roadNetworkCyclingOn,
    roadNetworkIslandOn,
    populationDensityOn,
    jobDensityOn,
    bikespotPositiveOn,
    bikespotNegativeOn,
  ]);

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
      className="flex-1 relative border border-foreground"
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
