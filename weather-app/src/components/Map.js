import React, { useEffect } from 'react';
import { MapContainer, TileLayer, useMapEvents, Marker } from 'react-leaflet';
import L from 'leaflet';
import markerUrl from 'leaflet/dist/images/marker-icon.png';
import markerRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadowUrl from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import 'leaflet-control-geocoder/dist/Control.Geocoder.css';
import 'leaflet-control-geocoder/dist/Control.Geocoder.js';

const locationIcon = L.icon({
  iconUrl: markerUrl,
  iconRetinaUrl: markerRetinaUrl,
  shadowUrl: markerShadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

const MapInteractions = ({ lat, lon, onSelect }) => {
  const map = useMapEvents({
    click({ latlng }) {
      const { lat, lng } = latlng.wrap();
      onSelect({ lat, lon: lng });
    },
  });

  useEffect(() => {
    if (!map.getCenter().equals([lat, lon])) {
      map.panTo([lat, lon]);
    }
  }, [lat, lon, map]);

  useEffect(() => {
    const geocoder = L.Control.Geocoder.nominatim();
    const control = L.Control.geocoder({ geocoder, defaultMarkGeocode: false })
      .on('markgeocode', ({ geocode }) => {
        map.fitBounds(geocode.bbox, { animate: false });
        onSelect({ lat: geocode.center.lat, lon: geocode.center.lng, name: geocode.name });
      })
      .addTo(map);
    return () => control.remove();
  }, [map, onSelect]);

  return null;
};

const MyMap = ({ position, onSelect }) => {
  const { lat, lon } = position;
  const markerPosition = [lat, lon];

  return (
    <MapContainer center={markerPosition} zoom={13} className="weather-map">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
      />
      <MapInteractions lat={lat} lon={lon} onSelect={onSelect} />
      <Marker position={markerPosition} icon={locationIcon} eventHandlers={{ click: () => onSelect({ ...position }) }} />
    </MapContainer>
  );
};

export default MyMap;
