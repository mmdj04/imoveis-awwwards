"use client";

import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contato" className="py-24 md:py-32 bg-bg-dark text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <ScrollReveal>
            <div>
              <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
                Contato
              </span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold leading-tight">
                Vamos Conversar
              </h2>
              <p className="mt-4 text-white/60 leading-relaxed">
                Estamos prontos para ajudá-lo a encontrar o imóvel dos seus
                sonhos. Entre em contato e comece sua jornada.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  { icon: Phone, label: "Telefone", value: "(11) 99999-9999", href: "tel:+5511999999999" },
                  { icon: Mail, label: "E-mail", value: "contato@eternel.com.br", href: "mailto:contato@eternel.com.br" },
                  { icon: MapPin, label: "Escritório", value: "Av. Paulista, 1000 · São Paulo, SP", href: "#" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-accent/50 group-hover:bg-accent/10 transition-all">
                      <item.icon size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-widest">
                        {item.label}
                      </p>
                      <p className="text-white/80 mt-1 group-hover:text-accent transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <Send size={24} className="text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold">
                    Mensagem Enviada!
                  </h3>
                  <p className="text-white/60 mt-2">
                    Entraremos em contato em breve.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">
                        Nome
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">
                        Telefone
                      </label>
                      <input
                        type="tel"
                        className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                        placeholder="(11) 99999-9999"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">
                      Interesse
                    </label>
                    <select className="w-full h-12 rounded-xl bg-white/5 border border-white/10 px-4 text-white text-sm focus:outline-none focus:border-accent transition-colors appearance-none">
                      <option value="" className="text-text-primary">
                        Selecione...
                      </option>
                      <option value="compra" className="text-text-primary">
                        Compra
                      </option>
                      <option value="venda" className="text-text-primary">
                        Venda
                      </option>
                      <option value="locacao" className="text-text-primary">
                        Locação
                      </option>
                      <option value="investimento" className="text-text-primary">
                        Investimento
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-white/40 uppercase tracking-widest mb-2">
                      Mensagem
                    </label>
                    <textarea
                      rows={4}
                      className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-accent transition-colors resize-none"
                      placeholder="Conte-nos o que procura..."
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <Send size={16} className="mr-2" />
                    Enviar Mensagem
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
