import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Centrífuga industrial em ambiente de fábrica profissional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground leading-tight mb-4">
            Rezende Centrífugas
          </h1>
          <h2 className="text-xl md:text-2xl text-primary-foreground/90 font-body mb-3">
            A solução perto do cliente
          </h2>
          <p className="text-primary-foreground/75 text-base md:text-lg mb-8 max-w-lg">
            Mais de 35 anos de experiência em centrífugas industriais. Reformas, peças, upgrades e treinamentos com excelência técnica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-accent text-accent-foreground px-8 py-3.5 rounded-md font-heading font-semibold text-sm hover:bg-gold-light transition-colors"
            >
              Solicite um orçamento
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/40 px-8 py-3.5 rounded-md font-heading font-semibold text-sm hover:bg-primary-foreground/20 transition-colors"
            >
              Nossos serviços
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
