"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, Search } from "lucide-react";
import PropertyCard from "./PropertyCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import {
  Property,
  propertyTypes,
  priceRanges,
  bedroomOptions,
} from "@/data/properties";
import { cn, formatPrice } from "@/lib/utils";

interface PropertyGridProps {
  properties: Property[];
}

export default function PropertyGrid({ properties }: PropertyGridProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("all");
  const [selectedPrice, setSelectedPrice] = useState("all");
  const [selectedBedrooms, setSelectedBedrooms] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (selectedType !== "all" && p.type !== selectedType) return false;
      const priceRange = priceRanges.find((r) => r.value === selectedPrice);
      if (priceRange && (p.price < priceRange.min || p.price >= priceRange.max))
        return false;
      if (selectedBedrooms > 0 && p.bedrooms < selectedBedrooms) return false;
      if (
        searchQuery &&
        !p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.neighborhood.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
        return false;
      return true;
    });
  }, [properties, selectedType, selectedPrice, selectedBedrooms, searchQuery]);

  const activeFilters =
    (selectedType !== "all" ? 1 : 0) +
    (selectedPrice !== "all" ? 1 : 0) +
    (selectedBedrooms > 0 ? 1 : 0);

  const clearFilters = () => {
    setSelectedType("all");
    setSelectedPrice("all");
    setSelectedBedrooms(0);
    setSearchQuery("");
  };

  return (
    <section id="imoveis" className="py-24 md:py-32 bg-bg-secondary">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
              Catálogo
            </span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-text-primary">
              Explorar <span className="italic">Propriedades</span>
            </h2>
            <p className="mt-4 text-text-secondary max-w-lg mx-auto">
              Encontre o imóvel perfeito entre nossa seleção exclusiva de residências de alto padrão.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                placeholder="Buscar por nome, bairro ou cidade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-11 pr-4 rounded-xl border border-border bg-white text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
              />
            </div>
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={cn(
                "h-12 px-6 rounded-xl border text-sm font-medium flex items-center gap-2 transition-all",
                filtersOpen || activeFilters > 0
                  ? "bg-accent text-white border-accent"
                  : "bg-white border-border text-text-primary hover:border-accent"
              )}
            >
              <SlidersHorizontal size={16} />
              Filtros
              {activeFilters > 0 && (
                <span className="ml-1 w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </ScrollReveal>

        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="overflow-hidden"
            >
              <div className="bg-white rounded-2xl border border-border p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-3 uppercase tracking-wide">
                      Tipo de Imóvel
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {propertyTypes.map((type) => (
                        <button
                          key={type.value}
                          onClick={() => setSelectedType(type.value)}
                          className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            selectedType === type.value
                              ? "bg-accent text-white"
                              : "bg-bg-secondary text-text-secondary hover:text-text-primary"
                          )}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-3 uppercase tracking-wide">
                      Faixa de Preço
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {priceRanges.map((range) => (
                        <button
                          key={range.value}
                          onClick={() => setSelectedPrice(range.value)}
                          className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                            selectedPrice === range.value
                              ? "bg-accent text-white"
                              : "bg-bg-secondary text-text-secondary hover:text-text-primary"
                          )}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-3 uppercase tracking-wide">
                      Quartos
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {bedroomOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSelectedBedrooms(opt.value)}
                          className={cn(
                            "w-12 h-10 rounded-lg text-sm font-medium transition-all",
                            selectedBedrooms === opt.value
                              ? "bg-accent text-white"
                              : "bg-bg-secondary text-text-secondary hover:text-text-primary"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeFilters > 0 && (
                  <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      {filtered.length} imóveis encontrados
                    </span>
                    <button
                      onClick={clearFilters}
                      className="text-sm text-accent hover:text-accent-hover flex items-center gap-1 font-medium"
                    >
                      <X size={14} />
                      Limpar filtros
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-text-secondary text-lg">
              Nenhum imóvel encontrado com esses filtros.
            </p>
            <Button
              onClick={clearFilters}
              variant="secondary"
              className="mt-4"
            >
              Limpar Filtros
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
