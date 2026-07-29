import heroPhoto from "@/assets/foto01.jpeg";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center geometric-bg overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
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
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-block">
              <Button variant="hero" size="lg" className="text-base px-10 py-6 shadow-xl hover:shadow-gold-glow">
                COMECE AGORA
              </Button>
            </motion.div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <motion.div 
              className="relative flex justify-center items-center w-full max-w-md"
              whileHover={{ scale: 1.05, rotateY: -10, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              <div 
                className="absolute inset-0 bg-gold/15 rounded-full blur-[80px]" 
                style={{ transform: "translateZ(-50px)" }} 
              />
              <motion.img
                src={heroPhoto}
                alt="Maily Andrade - Consultora de Marketing"
                width={800}
                height={1024}
                className="relative w-full h-auto object-contain filter drop-shadow-[0_20px_25px_rgba(200,150,50,0.3)] z-10"
                animate={{ y: [-15, 15, -15] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                style={{ transform: "translateZ(50px)" }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
