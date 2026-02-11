import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import workTubularBranca from "@/assets/work-centrifuga-tubular-branca.png";
import workDecanter3400 from "@/assets/work-decanter-3400.png";
import workRotores from "@/assets/work-rotores.jpeg";
import workAS26 from "@/assets/work-as26.jpeg";
import workTampaColetora from "@/assets/work-tampa-coletora.jpg";
import workAS16Lote from "@/assets/work-as16-lote.jpg";
import workDecanter3000 from "@/assets/work-decanter-3000.png";
import workRotoresTubulares from "@/assets/work-rotores-tubulares.jpg";
import workCentrifugaAS16 from "@/assets/work-centrifuga-as16.jpg";

const portfolioItems = [
  {
    image: workTubularBranca,
    title: "Centrífuga Tubular AS-26",
    description: "Centrífuga tubular reformada com acabamento premium",
  },
  {
    image: workDecanter3400,
    title: "Centrífuga Decanter P-3400",
    description: "Decanter industrial com componentes detalhados",
  },
  {
    image: workAS26,
    title: "Centrífuga AS-26 Rezende",
    description: "Centrífuga tubular com selo de qualidade Rezende",
  },
  {
    image: workAS16Lote,
    title: "Lote de Centrífugas AS-16",
    description: "Produção em lote de centrífugas tubulares AS-16",
  },
  {
    image: workCentrifugaAS16,
    title: "Centrífuga Tubular AS-16",
    description: "Centrífuga em processo de manutenção na oficina",
  },
  {
    image: workDecanter3000,
    title: "Centrífuga Decanter CB-3000",
    description: "Decanter compacto para aplicações industriais",
  },
  {
    image: workTampaColetora,
    title: "Tampa Coletora Cromada",
    description: "Peça cromada de alta qualidade para centrífuga AS-26",
  },
  {
    image: workRotores,
    title: "Rotores AS-26",
    description: "Rotores usinados com precisão para centrífugas tubulares",
  },
  {
    image: workRotoresTubulares,
    title: "Rotores Tubulares",
    description: "Rotores em aço inox para centrífugas tubulares",
  },
];

const PortfolioSection = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? portfolioItems[selectedIndex] : null;

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % portfolioItems.length : 0));
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + portfolioItems.length) % portfolioItems.length : 0));
  }, []);

  return (
    <section id="trabalhos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
            Nossos Trabalhos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Conheça alguns dos equipamentos que reformamos, fabricamos e mantemos com excelência técnica.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-border cursor-pointer"
              onClick={() => setSelectedIndex(index)}
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  style={{ imageOrientation: "from-image" }}
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-foreground text-base mb-1">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Prev arrow */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-4 z-10 bg-foreground/60 hover:bg-foreground text-background rounded-full p-2 transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Next arrow */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-4 z-10 bg-foreground/60 hover:bg-foreground text-background rounded-full p-2 transition-colors"
              aria-label="Próxima foto"
            >
              <ChevronRight size={28} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-2 -right-2 z-10 bg-foreground/80 hover:bg-foreground text-background rounded-full p-2 transition-colors"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                <h3 className="font-heading font-semibold text-white text-lg">
                  {selectedItem.title}
                </h3>
                <p className="text-white/70 text-sm mt-1">
                  {selectedItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
