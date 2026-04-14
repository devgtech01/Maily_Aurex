import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ServiceCard from "./ServiceCard";

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="servicos" className="py-24 lg:py-32" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2
            className={`font-heading text-3xl md:text-4xl font-bold mb-4 transition-all duration-700 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <span className="text-gold-gradient">Nossos Serviços</span>
          </h2>
          <p
            className={`text-muted-foreground text-lg max-w-2xl mx-auto transition-all duration-700 delay-100 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            Soluções completas para impulsionar sua presença digital e seus resultados.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard
            icon={
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            }
            title="Consultoria"
            description="Análise completa do seu negócio com plano de ação estratégico personalizado para alcançar seus objetivos de crescimento."
            delay="delay-100"
            isVisible={isVisible}
          />
          <ServiceCard
            icon={
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            }
            title="Gestão de Redes Sociais"
            description="Criação de conteúdo estratégico, gestão completa das suas redes sociais e engajamento com seu público-alvo."
            delay="delay-200"
            isVisible={isVisible}
          />
          <ServiceCard
            icon={
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V10" />
                <path d="M18 20V4" />
                <path d="M6 20v-4" />
              </svg>
            }
            title="Anúncios Online"
            description="Campanhas de alto desempenho no Google Ads, Facebook Ads e Instagram Ads com foco em ROI e conversão."
            delay="delay-300"
            isVisible={isVisible}
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
