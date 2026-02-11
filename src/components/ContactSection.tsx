import { motion } from "framer-motion";
import { Mail, MapPin, Clock, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "E-mail",
    value: "contato@rezendecentrifugas.com.br",
    href: "mailto:contato@rezendecentrifugas.com.br",
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: "Rua Professor Oswaldo Quirino Simões, 290",
    href: undefined,
  },
  {
    icon: Clock,
    label: "Horário",
    value: "Segunda a sexta, 8h às 17h",
    href: undefined,
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "Fale conosco pelo WhatsApp",
    href: "https://wa.me/5511971459905",
  },
];

const ContactSection = () => {
  return (
    <section id="contato" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Entre em contato
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Estamos prontos para atender a sua demanda. Entre em contato e solicite um orçamento.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-6">
          {contactInfo.map((item, index) => {
            const Wrapper = item.href ? "a" : "div";
            const wrapperProps = item.href
              ? { href: item.href, target: "_blank" as const, rel: "noopener noreferrer" }
              : {};
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Wrapper
                  {...(wrapperProps as any)}
                  className="flex items-start gap-4 bg-card border border-border rounded-lg p-5 hover:shadow-md hover:border-accent/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm text-foreground font-medium">{item.value}</p>
                  </div>
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
