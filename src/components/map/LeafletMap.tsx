"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Link from "next/link";
import Image from "next/image";
import L from "leaflet";
import { Property } from "@/data/properties";
import { formatPrice } from "@/lib/utils";
import "leaflet/dist/leaflet.css";

interface LeafletMapProps {
  properties: Property[];
}

const customIcon = new L.DivIcon({
  className: "custom-marker",
  html: `<div style="width:32px;height:32px;background:#B8956A;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;"><div style="width:8px;height:8px;background:white;border-radius:50%;"></div></div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

function FlyToProperty({ properties }: { properties: Property[] }) {
  const map = useMap();

  useEffect(() => {
    if (properties.length > 0) {
      const bounds = L.latLngBounds(
        properties.map((p) => [p.coordinates.lat, p.coordinates.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [map, properties]);

  return null;
}

export default function LeafletMap({ properties }: LeafletMapProps) {
  const center: [number, number] = properties.length > 0
    ? [properties[0].coordinates.lat, properties[0].coordinates.lng]
    : [-23.5505, -46.6333];

  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ height: "100%", width: "100%" }}
      scrollWheelZoom={false}
      className="rounded-2xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToProperty properties={properties} />
      {properties.map((property) => (
        <Marker
          key={property.id}
          position={[property.coordinates.lat, property.coordinates.lng]}
          icon={customIcon}
        >
          <Popup>
            <Link href={`/imovel/${property.id}`} className="block min-w-[200px]">
              <div className="relative w-full h-24 rounded-lg overflow-hidden mb-2">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="font-semibold text-sm">{property.title}</h4>
              <p className="text-xs text-gray-500">
                {property.neighborhood}, {property.city}
              </p>
              <p className="text-accent font-mono font-medium text-sm mt-1">
                {formatPrice(property.price)}
              </p>
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
