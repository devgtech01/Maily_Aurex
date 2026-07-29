import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "A Maily transformou completamente a presença digital da minha empresa. Em 3 meses, nosso faturamento cresceu 40%.",
    name: "Carlos Mendes",
    role: "CEO, TechBrasil",
  },
  {
    quote: "Profissionalismo e resultados reais. A consultoria me deu clareza sobre o que precisava ser feito e os números provaram.",
    name: "Ana Beatriz Silva",
    role: "Fundadora, Beleza Natural",
  },
  {
    quote: "Investir em marketing estratégico com a Maily foi a melhor decisão para o meu negócio. Recomendo de olhos fechados!",
    name: "Roberto Almeida",
    role: "Diretor, Almeida & Co.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="py-24 lg:py-32 geometric-bg">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-gold-gradient">Depoimentos</span>
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card rounded-xl p-8 group cursor-default"
            >
              <span className="text-gold text-5xl font-heading leading-none block mb-4">"</span>
              <p className="text-foreground leading-relaxed mb-6 italic">{t.quote}</p>
              <div>
                <p className="font-heading font-semibold text-foreground group-hover:text-gold-gradient transition-colors duration-300">
                  {t.name}
                </p>
                <p className="text-muted-foreground text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
