import React, { useEffect, useRef } from "react";
import mapboxgl, { Map, Marker } from "mapbox-gl";
import * as turf from "@turf/turf";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;

interface MapViewProps {
  coordinates?: { lat: string; lng: string };
  distance?: number;
}

const MapView: React.FC<MapViewProps> = ({ coordinates, distance = 50 }) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<Map | null>(null);
  const markerRef = useRef<Marker | null>(null);

  useEffect(() => {
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current as HTMLElement,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [-98.5795, 39.8283],
      zoom: 3,
    });
  }, []);
  useEffect(() => {
    if (!map.current || !coordinates) return;

    const { lat, lng } = coordinates;
    const center: [number, number] = [lng, lat];
    if (!map.current.isStyleLoaded()) {
      map.current.once("load", () => {
        updateMap(center);
      });
    } else {
      updateMap(center);
    }

    function updateMap(center: [number, number]) {
      map.current!.flyTo({ center, zoom: 10, speed: 1.2 });

      // Add or update marker
      if (markerRef.current) markerRef.current.remove();
      markerRef.current = new mapboxgl.Marker()
        .setLngLat(center)
        .addTo(map.current!);

      // Draw circle
      const radiusKm = distance * 1.60934;
      const circle = turf.circle(center, radiusKm, {
        steps: 64,
        units: "kilometers",
      });
      if (map.current!.getLayer("radius-layer"))
        map.current!.removeLayer("radius-layer");
      if (map.current!.getSource("radius-circle"))
        map.current!.removeSource("radius-circle");

      map.current!.addSource("radius-circle", {
        type: "geojson",
        data: circle,
      });
      map.current!.addLayer({
        id: "radius-layer",
        type: "fill",
        source: "radius-circle",
        paint: {
          "fill-color": "#007AFF",
          "fill-opacity": 0.25,
        },
      });
    }
  }, [coordinates, distance]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "300px",
        borderRadius: "10px",
        overflow: "hidden",
        marginTop: "10px",
      }}
    />
  );
};

export default MapView;
