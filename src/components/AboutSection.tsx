import aboutPhoto from "@/assets/about-photo.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="sobre" className="py-24 lg:py-32 geometric-bg" ref={ref}>
      <div className="container mx-auto px-6 lg:px-12">
        <div
          className={`grid lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-2 rounded-xl gold-border-frame" />
              <img
                src={aboutPhoto}
                alt="Maily Andrade"
                loading="lazy"
                width={640}
                height={800}
                className="relative rounded-xl shadow-xl max-w-xs lg:max-w-sm w-full object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              <span className="text-gold-gradient">Quem Sou Eu</span>
            </h2>
            <p className="text-foreground text-lg leading-relaxed mb-6">
              Sou <strong>Maily Andrade</strong>, consultora de marketing estratégico com mais de 10 anos de experiência ajudando empresas e profissionais a alcançarem resultados extraordinários.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Minha abordagem combina análise de dados com criatividade para criar estratégias personalizadas que realmente funcionam. Acredito que cada negócio é único e merece uma estratégia feita sob medida.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Com uma visão 360° do marketing digital, ajudo meus clientes a construírem marcas fortes, atraírem mais clientes e aumentarem suas vendas de forma consistente e sustentável.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
