import { useScrollAnimation } from "@/hooks/useScrollAnimation";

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
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="depoimentos" className="py-24 lg:py-32 geometric-bg" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <h2
          className={`font-heading text-3xl md:text-4xl font-bold text-center mb-16 transition-all duration-700 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <span className="text-gold-gradient">Depoimentos</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass-card rounded-xl p-8 transition-all duration-500 hover:-translate-y-1 group ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${(i + 1) * 150}ms` }}
            >
              <span className="text-gold text-5xl font-heading leading-none block mb-4">"</span>
              <p className="text-foreground leading-relaxed mb-6 italic">{t.quote}</p>
              <div>
                <p className="font-heading font-semibold text-foreground group-hover:text-gold-gradient transition-colors duration-300">
                  {t.name}
                </p>
                <p className="text-muted-foreground text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
