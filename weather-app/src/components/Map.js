import React, { useEffect } from 'react';
import { MapContainer, TileLayer, useMapEvents, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-control-geocoder/dist/Control.Geocoder.css';
import 'leaflet-control-geocoder/dist/Control.Geocoder.js';

const initialPosition = [51.505, -0.09];

const MapInteractions = ({ onMapClick }) => {
  const map = useMapEvents({
    click(event) {
      onMapClick(event);
      map.flyTo(event.latlng, map.getZoom());
    },
  });

  useEffect(() => {
    const geocoder = L.Control.Geocoder.nominatim();
    const control = L.Control.geocoder({ geocoder }).addTo(map);
    return () => control.remove();
  }, [map]);

  return null;
};

const MyMap = ({ setCoords }) => {
  const [markerPosition, setMarkerPosition] = React.useState(initialPosition);

  const handleMapClick = ({ latlng: { lat, lng } }) => {
    setMarkerPosition([lat, lng]);
    setCoords({ lat, lon: lng });
  };

  return (
    <MapContainer center={initialPosition} zoom={13} style={{ height: '450px', width: '100%', borderRadius: '20px' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
      />
      <MapInteractions onMapClick={handleMapClick} />
      <Marker position={markerPosition} eventHandlers={{ click: handleMapClick }} />
    </MapContainer>
  );
};

export default MyMap;
