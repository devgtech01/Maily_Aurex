import logotipo from "@/assets/logotipo.png";

const Footer = () => {
  return (
    <footer className="relative py-16 overflow-hidden">
      {/* Subtle gold wave */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold to-transparent animate-wave" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 text-center">
        <div className="mb-6 flex flex-col items-center">
          <img 
            src={logotipo} 
            alt="Maily Andrade / AUREX MÍDIA - Logo" 
            className="h-12 w-auto object-contain mb-2 transition-transform duration-300 hover:scale-105"
          />
          <p className="font-heading text-lg font-semibold text-gold-gradient">AUREX MÍDIA</p>
        </div>
        <div className="flex justify-center mb-8">
          <a
            href="https://www.instagram.com/aurexmidia/" 
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-gold transition-colors duration-300 hover:scale-110 transform"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
            </svg>
          </a>
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} AUREX MÍDIA. Todos os direitos reservados.
          </p>
          <p className="text-muted-foreground text-sm flex items-center gap-1.5">
            <span>Desenvolvido por</span>
            <a 
              href="https://gabrielsoaresdev.tech/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-semibold text-foreground hover:text-gold transition-colors duration-300 relative group"
            >
              DEVGTECH.
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
