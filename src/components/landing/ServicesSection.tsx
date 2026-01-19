import { Video, MapPin, Clock, Shield } from "lucide-react";

export const ServicesSection = () => {
  const services = [
    {
      icon: Video,
      title: "Atendimento Online",
      description:
        "Sessões por videoconferência com a mesma qualidade do atendimento presencial. Ideal para quem busca flexibilidade e conforto.",
      features: ["Plataforma segura", "Horários flexíveis", "De qualquer lugar"],
    },
    {
      icon: MapPin,
      title: "Atendimento Presencial",
      description:
        "Sessões em consultório localizado em Campinas - SP. Um espaço acolhedor e reservado para seu processo terapêutico.",
      features: ["Campinas - SP", "Ambiente privativo", "Acessibilidade"],
    },
  ];

  const benefits = [
    {
      icon: Clock,
      text: "Sessões de 50 minutos",
    },
    {
      icon: Shield,
      text: "Sigilo profissional garantido",
    },
  ];

  return (
    <section id="servicos" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Modalidades de Atendimento
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Ofereço atendimento psicológico individual para adultos, tanto online 
            quanto presencial, adaptando-se às suas necessidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg border border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-14 h-14 mb-6 rounded-full bg-accent/10 flex items-center justify-center">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-foreground/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-3 text-foreground/70">
              <benefit.icon className="w-5 h-5 text-primary" />
              <span className="font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
