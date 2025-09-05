import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import { useAtom } from "jotai";
import { mapTileAtom } from "../../atom/MapAtom";

const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_TOKEN;

const Map = () => {
  const [mapTile] = useAtom(mapTileAtom);
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);

  // initialize map once
  useEffect(() => {
    if (mapContainer.current && !mapInstance.current) {
      mapInstance.current = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/${mapTile}/style.json?key=${MAPTILER_KEY}`,
        center: [151.21, -33.87],
        zoom: 12,
      });
      mapInstance.current.addControl(
        new maplibregl.NavigationControl(),
        "top-right",
      );
    }

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [mapTile]);

  // react to atom changes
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
