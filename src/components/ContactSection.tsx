import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Por favor, insira seu nome.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Por favor, insira um e-mail válido.";
    if (!form.message.trim()) e.message = "Por favor, escreva sua mensagem.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    toast({ title: "Mensagem enviada!", description: "Entraremos em contato em breve." });
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  return (
    <section id="contato" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12 max-w-2xl">
        <h2
          className={`font-heading text-3xl md:text-4xl font-bold text-center mb-4 transition-all duration-700 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="text-gold-gradient">Entre em Contato</span>
        </h2>
        <p
          className={`text-muted-foreground text-center mb-12 transition-all duration-700 delay-100 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          Pronta para transformar seus resultados? Vamos conversar.
        </p>
        <form
          onSubmit={handleSubmit}
          className={`space-y-6 transition-all duration-700 delay-200 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label>
            <input
              type="text"
              inputMode="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-card border border-gold/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold focus:shadow-[0_0_0_3px_hsl(40_60%_50%/0.1)] transition-all duration-300"
              placeholder="Seu nome completo"
              maxLength={100}
            />
            {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Seu Melhor E-mail</label>
            <input
              type="email"
              inputMode="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-card border border-gold/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold focus:shadow-[0_0_0_3px_hsl(40_60%_50%/0.1)] transition-all duration-300"
              placeholder="seuemail@exemplo.com"
              maxLength={255}
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Mensagem</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-card border border-gold/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold focus:shadow-[0_0_0_3px_hsl(40_60%_50%/0.1)] transition-all duration-300 resize-none"
              placeholder="Como posso ajudar você?"
              maxLength={1000}
            />
            {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
          </div>
          <Button variant="hero" size="lg" type="submit" className="w-full text-base py-6">
            ENVIAR
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
