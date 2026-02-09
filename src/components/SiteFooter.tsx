import logo from "@/assets/logo.png";

const SiteFooter = () => {
  return (
    <footer className="bg-primary py-10 border-t border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src={logo} alt="Rezende Centrífugas" className="h-10 w-auto mb-3 bg-white/90 rounded-md p-1" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              A solução perto do cliente. Mais de 35 anos de experiência em centrífugas industriais.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-primary-foreground text-sm uppercase tracking-wide mb-3">
              Serviços
            </h3>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>Reforma de centrífugas</li>
              <li>Venda de peças</li>
              <li>Serviços de upgrade</li>
              <li>Montagem de refinarias</li>
              <li>Treinamento de operadores</li>
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-primary-foreground text-sm uppercase tracking-wide mb-3">
              Contato
            </h3>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li>contato@rezendecentrifugas.com.br</li>
              <li>Rua Prof. Oswaldo Quirino Simões, 290</li>
              <li>Segunda a sexta, 8h às 17h</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-6 text-center">
          <p className="text-primary-foreground/40 text-xs">
            CNPJ: 30.035.771/0001-85 · © {new Date().getFullYear()} Rezende Centrífugas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
