"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import PropertyCard from "./PropertyCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Property } from "@/data/properties";

interface FeaturedCarouselProps {
  properties: Property[];
}

export default function FeaturedCarousel({ properties }: FeaturedCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
    setTimeout(checkScroll, 400);
  };

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
                Selecionados
              </span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-text-primary">
                Imóveis em <span className="italic">Destaque</span>
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-text-secondary hover:border-accent hover:text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {properties.map((property, i) => (
            <div
              key={property.id}
              className="shrink-0 w-[85vw] sm:w-[70vw] md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start"
            >
              <PropertyCard property={property} index={i} size="large" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
