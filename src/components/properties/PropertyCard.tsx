"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, BedDouble, Bath, Maximize } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { Property } from "@/data/properties";
import { formatPrice } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  index?: number;
  size?: "default" | "large";
}

export default function PropertyCard({
  property,
  index = 0,
  size = "default",
}: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <Link href={`/imovel/${property.id}`} className="group block">
        <div
          className={`relative overflow-hidden rounded-2xl bg-white shadow-sm border border-border/50 transition-all duration-500 group-hover:shadow-xl group-hover:shadow-accent/5 group-hover:border-accent/20 ${
            size === "large" ? "aspect-[4/3]" : "aspect-[3/2]"
          }`}
        >
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            sizes={size === "large" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {property.featured && (
            <div className="absolute top-4 left-4">
              <Badge variant="accent">Destaque</Badge>
            </div>
          )}

          <div className="absolute top-4 right-4">
            <Badge variant="default" className="bg-white/90 backdrop-blur-sm">
              {property.type === "cobertura"
                ? "Cobertura"
                : property.type === "casa"
                ? "Casa"
                : "Apt"}
            </Badge>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <span className="text-white text-sm font-medium">
              Ver Detalhes →
            </span>
          </div>
        </div>

        <div className="mt-4 px-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-serif text-xl font-semibold text-text-primary truncate group-hover:text-accent transition-colors duration-300">
                {property.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1 text-text-secondary text-sm">
                <MapPin size={14} className="text-accent shrink-0" />
                <span className="truncate">
                  {property.neighborhood}, {property.city}
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-lg font-medium text-accent">
                {formatPrice(property.price)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-3 text-text-muted text-xs">
            <span className="flex items-center gap-1.5">
              <BedDouble size={14} />
              {property.bedrooms} {property.bedrooms === 1 ? "quarto" : "quartos"}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={14} />
              {property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize size={14} />
              {property.area} m²
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
