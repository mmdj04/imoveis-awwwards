"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Property } from "@/data/properties";
import { formatPrice } from "@/lib/utils";

interface MapViewProps {
  properties: Property[];
}

export default function MapView({ properties }: MapViewProps) {
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [MapComponent, setMapComponent] = useState<any>(null);

  useEffect(() => {
    setMounted(true);
    import("./LeafletMap").then((mod) => {
      setMapComponent(() => mod.default);
    });
  }, []);

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
              Localização
            </span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-text-primary">
              Encontre no <span className="italic">Mapa</span>
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-[500px] lg:h-[600px]">
            <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-border bg-bg-secondary">
              {mounted && MapComponent ? (
                <MapComponent properties={properties} />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-text-muted">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm">Carregando mapa...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-2 overflow-y-auto hide-scrollbar space-y-3">
              {properties.map((property, i) => (
                <Link
                  key={property.id}
                  href={`/imovel/${property.id}`}
                  className="group flex gap-4 p-3 rounded-xl border border-border bg-white hover:border-accent/30 hover:shadow-md transition-all"
                >
                  <div className="relative w-28 h-24 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={property.images[0]}
                      alt={property.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <h4 className="font-serif font-semibold text-text-primary truncate group-hover:text-accent transition-colors">
                      {property.title}
                    </h4>
                    <div className="flex items-center gap-1 mt-1 text-text-secondary text-xs">
                      <MapPin size={12} className="text-accent shrink-0" />
                      <span className="truncate">
                        {property.neighborhood}, {property.city}
                      </span>
                    </div>
                    <p className="font-mono text-accent font-medium mt-2 text-sm">
                      {formatPrice(property.price)}
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-text-muted text-xs">
                      <span className="flex items-center gap-1">
                        <BedDouble size={12} />
                        {property.bedrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath size={12} />
                        {property.bathrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Maximize size={12} />
                        {property.area}m²
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
