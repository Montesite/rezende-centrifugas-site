import { motion } from "framer-motion";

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
              className="group relative bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-border"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
    </section>
  );
};

export default PortfolioSection;
