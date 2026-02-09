import { motion } from "framer-motion";
import { Award, Users, Settings, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Award, label: "Anos de experiência", value: "35+" },
  { icon: Users, label: "Equipe técnica especializada", value: "100%" },
  { icon: Settings, label: "Serviços industriais", value: "5+" },
  { icon: ShieldCheck, label: "Compromisso com qualidade", value: "Total" },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Sobre a empresa
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              A Rezende Centrífugas surgiu através de todo o conhecimento e experiências na área de centrífugas industriais do diretor Ailton Rezende, com mais de 35 anos de atuação no ramo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Hoje contamos com pessoal técnico qualificado para todos os assuntos específicos do setor, oferecendo soluções completas em centrífugas tubulares, decanters e equipamentos industriais.
            </p>
            <div className="bg-secondary rounded-lg p-6 border-l-4 border-accent">
              <p className="font-heading font-semibold text-foreground italic">
                "A solução perto do cliente"
              </p>
              <p className="text-muted-foreground text-sm mt-1">— Rezende Centrífugas</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-5 text-center hover:shadow-lg hover:border-accent/30 transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
                <p className="text-muted-foreground text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
