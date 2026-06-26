"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";

const footerLinks = {
  imoveis: [
    { label: "Casas de Luxo", href: "#" },
    { label: "Coberturas", href: "#" },
    { label: "Apartamentos", href: "#" },
    { label: "Lançamentos", href: "#" },
  ],
  empresa: [
    { label: "Sobre Nós", href: "#" },
    { label: "Equipe", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Carreiras", href: "#" },
  ],
  suporte: [
    { label: "Contato", href: "#" },
    { label: "FAQ", href: "#" },
    { label: "Política de Privacidade", href: "#" },
    { label: "Termos de Uso", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="py-20">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
              <div className="lg:col-span-2">
                <Link href="/" className="inline-block">
                  <span className="font-serif text-3xl font-semibold tracking-tight">
                    Éternel
                  </span>
                  <span className="text-accent text-3xl">.</span>
                </Link>
                <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-sm">
                  Transformando sonhos em endereços há mais de 15 anos.
                  Excelência em imóveis de alto padrão.
                </p>
                <div className="mt-6 flex flex-col gap-3 text-sm text-white/60">
                  <a
                    href="tel:+5511999999999"
                    className="flex items-center gap-3 hover:text-accent transition-colors"
                  >
                    <Phone size={16} />
                    (11) 99999-9999
                  </a>
                  <a
                    href="mailto:contato@eternel.com.br"
                    className="flex items-center gap-3 hover:text-accent transition-colors"
                  >
                    <Mail size={16} />
                    contato@eternel.com.br
                  </a>
                  <span className="flex items-center gap-3">
                    <MapPin size={16} />
                    São Paulo, SP - Brasil
                  </span>
                </div>
              </div>

              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-5">
                    {category}
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="text-sm text-white/70 hover:text-accent transition-colors duration-200 flex items-center gap-1 group"
                        >
                          {link.label}
                          <ArrowUpRight
                            size={12}
                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        <div className="border-t border-white/10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2026 Éternel. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/40">
            CRECI: J-00.000 · Desenvolvido com excelência
          </p>
        </div>
      </div>
    </footer>
  );
}
