import aboutPhoto from "@/assets/foto02.jpeg";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 lg:py-32 geometric-bg">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <motion.div
              className="relative flex justify-center items-center w-full max-w-sm"
              whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              <div
                className="absolute w-[80%] h-[80%] bg-gold/20 rounded-full blur-[70px]"
                style={{ transform: "translateZ(-40px)" }}
              />
              <div
                className="absolute w-[95%] h-[95%] border-2 border-gold/40 rounded-full border-dashed animate-[spin_30s_linear_infinite]"
                style={{ transform: "translateZ(-15px)" }}
              />
              <motion.img
                src={aboutPhoto}
                alt="Maily Andrade"
                loading="lazy"
                width={640}
                height={800}
                className="relative w-full h-auto object-contain filter drop-shadow-[0_20px_20px_rgba(200,150,50,0.25)] z-10"
                animate={{ y: [15, -15, 15] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
                style={{ transform: "translateZ(30px)" }}
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-8">
              <span className="text-gold-gradient">Quem Sou Eu</span>
            </h2>
            <p className="text-foreground text-lg leading-relaxed mb-6">
              Sou <strong>Maily Andrade</strong>, consultora de marketing estratégico ajudando empresas e profissionais a alcançarem resultados extraordinários.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Minha abordagem combina análise de dados com criatividade para criar estratégias personalizadas que realmente funcionam. Acredito que cada negócio é único e merece uma estratégia feita sob medida.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Com uma visão 360° do marketing digital, ajudo meus clientes a construírem marcas fortes, atraírem mais clientes e aumentarem suas vendas de forma consistente e sustentável.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
