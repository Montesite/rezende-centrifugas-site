import { motion } from "framer-motion";
import { Wrench, Package, ArrowUpCircle, Factory, GraduationCap } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Reforma de centrífugas",
    description: "Reformas completas de centrífugas tubulares e decanters, devolvendo desempenho e vida útil ao seu equipamento.",
  },
  {
    icon: Package,
    title: "Venda de peças",
    description: "Fornecimento de peças originais e compatíveis para centrífugas industriais de diversas marcas e modelos.",
  },
  {
    icon: ArrowUpCircle,
    title: "Serviços de upgrade",
    description: "Modernização e atualização tecnológica dos seus equipamentos para maior eficiência e produtividade.",
  },
  {
    icon: Factory,
    title: "Montagem de refinarias",
    description: "Projeto e montagem de refinarias industriais com acompanhamento técnico especializado do início ao fim.",
  },
  {
    icon: GraduationCap,
    title: "Treinamento de operadores",
    description: "Capacitação profissional de operadores para manuseio seguro e eficiente de centrífugas industriais.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="section-padding bg-primary">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
            Nossos serviços
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-primary-foreground/70 max-w-xl mx-auto">
            Soluções completas em centrífugas industriais com mais de 35 anos de experiência no mercado.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-lg p-6 hover:bg-primary-foreground/10 hover:border-accent/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/15 flex items-center justify-center mb-4 group-hover:bg-accent/25 transition-colors">
                <service.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-primary-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-primary-foreground/65 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
