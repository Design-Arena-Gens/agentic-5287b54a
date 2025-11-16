'use client';

import { useEffect, useRef } from "react";
import maplibre, { Map, Marker, NavigationControl } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Property } from "@/lib/data/properties";

interface PropertyMapProps {
  properties: Property[];
}

export function PropertyMap({ properties }: PropertyMapProps) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return;

    mapInstance.current = new maplibre.Map({
      container: mapContainer.current,
      style: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
      center: [76.1301, 28.7994],
      zoom: 12.4,
      attributionControl: false,
    });

    mapInstance.current.addControl(new NavigationControl(), "top-right");

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstance.current) return;

    const activeMap = mapInstance.current;

    const markers: Marker[] = [];

    properties.forEach((property) => {
      const el = document.createElement("div");
      el.className =
        "grid h-9 w-9 -translate-y-2 place-items-center rounded-full border-2 border-white bg-emerald-500 text-xs font-semibold text-white shadow-lg ring-2 ring-emerald-300/40 backdrop-blur";
      el.textContent = property.category[0];

      const marker = new Marker({ element: el })
        .setLngLat([property.longitude, property.latitude])
        .addTo(activeMap);

      markers.push(marker);
    });

    if (properties.length) {
      if (properties.length === 1) {
        activeMap.flyTo({
          center: [properties[0].longitude, properties[0].latitude],
          zoom: 14,
          essential: true,
        });
      } else {
        const bounds = properties.reduce(
          (acc, property) =>
            acc.extend([property.longitude, property.latitude]),
          new maplibre.LngLatBounds(
            [properties[0].longitude, properties[0].latitude],
            [properties[0].longitude, properties[0].latitude],
          ),
        );

        activeMap.fitBounds(bounds, {
          padding: 60,
          maxZoom: 15,
          duration: 700,
        });
      }
    }

    return () => {
      markers.forEach((marker) => marker.remove());
    };
  }, [properties]);

  return (
    <div className="h-[480px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-lg shadow-emerald-500/10 dark:border-zinc-800">
      <div ref={mapContainer} className="h-full w-full" />
    </div>
  );
}
