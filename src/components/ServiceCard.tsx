import { type ReactNode } from "react";

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay: string;
  isVisible: boolean;
}

const ServiceCard = ({ icon, title, description, delay, isVisible }: ServiceCardProps) => {
  return (
    <div
      className={`glass-card rounded-xl p-8 transition-all duration-500 hover:-translate-y-2 cursor-default group ${delay} ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
    >
      <div className="text-gold mb-6 transition-transform duration-300 group-hover:animate-subtle-pulse">
        {icon}
      </div>
      <h3 className="font-heading text-xl font-semibold text-foreground mb-4">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
