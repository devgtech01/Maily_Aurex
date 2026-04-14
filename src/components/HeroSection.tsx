import heroPhoto from "@/assets/hero-photo.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center geometric-bg overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up order-2 lg:order-1">
            <p className="text-muted-foreground font-body text-sm tracking-[0.3em] uppercase mb-4">
              Maily Andrade · Marketing Estratégico
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-gold-gradient">ALAVANQUE SEUS RESULTADOS</span>
              <br />
              <span className="text-foreground">COM MARKETING ESTRATÉGICO</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl font-light mb-10 max-w-lg">
              Consultoria personalizada para você e seu negócio.
            </p>
            <Button variant="hero" size="lg" className="text-base px-10 py-6">
              COMECE AGORA
            </Button>
          </div>
          <div className="animate-fade-in-up delay-200 order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl gold-border-frame" />
              <img
                src={heroPhoto}
                alt="Maily Andrade - Consultora de Marketing"
                width={800}
                height={1024}
                className="relative rounded-2xl shadow-2xl max-w-sm lg:max-w-md w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
