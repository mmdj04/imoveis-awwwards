"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const testimonials = [
  {
    text: "A Éternel superou todas as nossas expectativas. Encontraram a casa perfeita para nossa família em menos de um mês.",
    author: "Ana & Ricardo Mendes",
    role: "Compradores, Jardim Europa",
  },
  {
    text: "Profissionalismo e atenção aos detalhes incomparáveis. Recomendo para qualquer pessoa que busca excelência em imóveis.",
    author: "Fernanda Costa",
    role: "Compradora, Leblon",
  },
  {
    text: "A experiência de compra foi impecável do início ao fim. A equipe entendeu exatamente o que procurávamos.",
    author: "Carlos Eduardo Silva",
    role: "Comprador, Morumbi",
  },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <div>
              <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
                Sobre Nós
              </span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-text-primary leading-tight">
                A Excelência em{" "}
                <span className="italic">Imóveis de Luxo</span>
              </h2>
              <p className="mt-6 text-text-secondary leading-relaxed">
                Há mais de 15 anos, a Éternel é referência no mercado de imóveis
                de alto padrão no Brasil. Nossa missão é conectar pessoas a
                residências que refletem seus sonhos e estilo de vida.
              </p>
              <p className="mt-4 text-text-secondary leading-relaxed">
                Com uma curadoria rigorosa e atendimento personalizado, cada
                cliente recebe a atenção e dedicação que merece. Nosso time de
                especialistas conhece cada detalhe dos imóveis que representa.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-8">
                {[
                  { value: "98%", label: "Satisfação" },
                  { value: "500+", label: "Clientes" },
                  { value: "R$2B+", label: "Em Vendas" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl font-semibold text-accent">
                      {stat.value}
                    </p>
                    <p className="text-sm text-text-muted mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white rounded-2xl border border-border p-6 shadow-sm"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        className="w-4 h-4 text-accent fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="font-medium text-text-primary text-sm">
                      {t.author}
                    </p>
                    <p className="text-xs text-text-muted">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
