import { motion } from "framer-motion";

const CtaSection = () => {
  return (
    <section className="relative py-20 bg-primary overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="relative container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Precisa de uma solução para sua centrífuga?
          </h2>
          <p className="text-primary-foreground/75 text-lg mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar com reformas, peças, upgrades e treinamentos. Mais de 35 anos de experiência ao seu lado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-accent text-accent-foreground px-8 py-3.5 rounded-md font-heading font-semibold text-sm hover:brightness-110 transition-all"
            >
              Fale pelo WhatsApp
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center border-2 border-primary-foreground/40 text-primary-foreground px-8 py-3.5 rounded-md font-heading font-semibold text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              Enviar mensagem
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
