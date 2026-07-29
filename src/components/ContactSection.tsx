import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const ContactSection = () => {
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
    <section id="contato" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12 max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-4"
        >
          <span className="text-gold-gradient">Entre em Contato</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-muted-foreground text-center mb-12"
        >
          Pronta para transformar seus resultados? Vamos conversar.
        </motion.p>
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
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
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button variant="hero" size="lg" type="submit" className="w-full text-base py-6 shadow-lg hover:shadow-gold-glow transition-all">
              ENVIAR
            </Button>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
