
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function MapView({ projects, selectedId, onSelect }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef({});
  const highlightRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    mapInstance.current = L.map(mapRef.current, {
      center: [39.8283, -98.5795],
      zoom: 4,
      preferCanvas: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(mapInstance.current);

    return () => {
      mapInstance.current.remove();
    };
  }, []);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;

    Object.values(markersRef.current).forEach(m => m.remove());
    markersRef.current = {};

    projects.forEach((p) => {
      const marker = L.circleMarker([p.latitude, p.longitude], {
        radius: 6,
        fillColor: p.status === 'Active' ? '#2ecc71' : p.status === 'Inactive' ? '#e74c3c' : '#f1c40f',
        color: '#fff',
        weight: 1,
        fillOpacity: 0.8
      })
      .addTo(map)
      .on('click', () => onSelect(p.id));

      markersRef.current[p.id] = marker;
    });
  }, [projects, onSelect]);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map || !selectedId) return;

    const project = projects.find(p => p.id === selectedId);
    if (!project) return;

    if (highlightRef.current) highlightRef.current.remove();

    map.setView([project.latitude, project.longitude], 8, { animate: true });

    highlightRef.current = L.circleMarker([project.latitude, project.longitude], {
      radius: 12,
      fillColor: 'transparent',
      color: '#3498db',
      weight: 3,
      className: 'marker-highlight-pulse'
    }).addTo(map);
  }, [selectedId, projects]);

  return <div className="map-view-container" ref={mapRef} />;
}
