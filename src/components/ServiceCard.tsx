import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

const ServiceCard = ({ icon, title, description, index = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      whileHover={{ y: -10, scale: 1.02, rotateX: 2 }}
      style={{ transformPerspective: 1000 }}
      className="glass-card rounded-xl p-8 cursor-default group"
    >
      <motion.div className="text-gold mb-6" whileHover={{ scale: 1.1, rotate: 5 }}>
        {icon}
      </motion.div>
      <h3 className="font-heading text-xl font-semibold text-foreground mb-4">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;
