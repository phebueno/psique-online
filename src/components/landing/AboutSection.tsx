import { GraduationCap, Heart, Users } from "lucide-react";

export const AboutSection = () => {
  const highlights = [
    {
      icon: GraduationCap,
      title: "Formação",
      description: "Formado em Psicologia pela Universidade Federal do Rio Grande do Sul, com ênfase nos Processos Clínicos",
    },
    {
      icon: Heart,
      title: "Acolhimento",
      description: "Ambiente seguro e sigiloso para sua jornada de autoconhecimento",
    },
    {
      icon: Users,
      title: "Atendimento",
      description: "Sessões online e presenciais em Campinas",
    },
  ];

  return (
    <section id="sobre" className="py-20 md:py-28 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
            Sobre o Profissional
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            A psicanálise é um caminho de descoberta de si mesmo. Em um mundo cada 
            vez mais acelerado, o espaço terapêutico oferece a possibilidade de parar, 
            refletir e compreender aspectos inconscientes que influenciam nossa vida 
            cotidiana, nossos relacionamentos e nossas escolhas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-lg border border-border hover:shadow-lg transition-shadow duration-300 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
