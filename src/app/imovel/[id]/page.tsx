"use client";

import { use, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Car,
  Calendar,
  Share2,
  Heart,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { properties, Property } from "@/data/properties";
import { formatPrice, formatArea } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ScrollReveal from "@/components/ui/ScrollReveal";

function PropertyDetailContent({ property }: { property: Property }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [liked, setLiked] = useState(false);

  const specs = [
    { icon: BedDouble, label: "Quartos", value: property.bedrooms },
    { icon: Bath, label: "Banheiros", value: property.bathrooms },
    { icon: Maximize, label: "Área", value: formatArea(property.area) },
    { icon: Car, label: "Vagas", value: property.parkingSpaces },
    { icon: Calendar, label: "Ano", value: property.yearBuilt },
  ];

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors text-sm font-medium mb-6"
        >
          <ArrowLeft size={16} />
          Voltar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <ScrollReveal>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                <Image
                  src={property.images[currentImage]}
                  alt={property.title}
                  fill
                  priority
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  {property.featured && <Badge variant="accent">Destaque</Badge>}
                  <Badge variant="default" className="bg-white/90 backdrop-blur-sm">
                    {property.type === "cobertura"
                      ? "Cobertura"
                      : property.type === "casa"
                      ? "Casa"
                      : "Apartamento"}
                  </Badge>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Heart
                      size={18}
                      className={liked ? "fill-red-500 text-red-500" : "text-text-secondary"}
                    />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors">
                    <Share2 size={18} className="text-text-secondary" />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <button
                    onClick={() =>
                      setCurrentImage((prev) =>
                        prev === 0 ? property.images.length - 1 : prev - 1
                      )
                    }
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="text-white text-sm font-medium bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                    {currentImage + 1} / {property.images.length}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentImage((prev) =>
                        prev === property.images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="flex gap-2 mt-4 overflow-x-auto hide-scrollbar pb-2">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`relative shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      i === currentImage ? "border-accent" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-2">
            <ScrollReveal delay={0.1}>
              <div className="lg:sticky lg:top-24">
                <div className="bg-white rounded-2xl border border-border p-6 lg:p-8">
                  <p className="font-mono text-3xl font-semibold text-accent">
                    {formatPrice(property.price)}
                  </p>

                  <h1 className="mt-4 font-serif text-3xl font-semibold text-text-primary">
                    {property.title}
                  </h1>

                  <div className="flex items-center gap-2 mt-3 text-text-secondary">
                    <MapPin size={16} className="text-accent" />
                    <span className="text-sm">
                      {property.location}, {property.neighborhood}, {property.city}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-3 mt-8">
                    {specs.map((spec) => (
                      <div key={spec.label} className="text-center">
                        <div className="w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center mx-auto">
                          <spec.icon size={18} className="text-accent" />
                        </div>
                        <p className="mt-2 text-sm font-medium text-text-primary">
                          {spec.value}
                        </p>
                        <p className="text-xs text-text-muted">{spec.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <Button className="w-full" size="lg">
                      <Phone size={16} className="mr-2" />
                      Agendar Visita
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      <Mail size={16} className="mr-2" />
                      Enviar Mensagem
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-12 max-w-3xl">
          <ScrollReveal>
            <h2 className="font-serif text-2xl font-semibold text-text-primary mb-4">
              Sobre esta propriedade
            </h2>
            <p className="text-text-secondary leading-relaxed">
              {property.description}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

export default function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-semibold text-text-primary">
            Imóvel não encontrado
          </h1>
          <Link href="/" className="mt-4 inline-block">
            <Button>Voltar ao início</Button>
          </Link>
        </div>
      </div>
    );
  }

  return <PropertyDetailContent property={property} />;
}
