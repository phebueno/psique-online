import { Quote } from "lucide-react";

export const ApproachSection = () => {
  return (
    <section id="abordagem" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-12 text-center">
            A Abordagem Psicanalítica
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                A psicanálise, fundada por Sigmund Freud, é uma teoria e um método 
                terapêutico que busca compreender o funcionamento psíquico humano, 
                especialmente os processos inconscientes que determinam nosso comportamento, 
                pensamentos e emoções.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed mb-6">
                Na clínica psicanalítica, o trabalho se dá através da fala livre do 
                paciente — a associação livre — e da escuta atenta do analista. É um 
                processo de construção conjunta de sentido sobre a história e as 
                experiências de cada pessoa.
              </p>
              <p className="text-foreground/80 text-lg leading-relaxed">
                O objetivo não é dar conselhos ou soluções prontas, mas possibilitar 
                que o sujeito possa se implicar em seu sofrimento e encontrar suas 
                próprias respostas e caminhos.
              </p>
            </div>

            <div className="bg-primary/5 p-8 md:p-10 rounded-lg border border-primary/10">
              <Quote className="w-10 h-10 text-accent mb-4" />
              <blockquote className="font-heading text-xl md:text-2xl text-foreground italic leading-relaxed mb-4">
                "Quem quer que tenha tentado interpretar seus próprios sonhos sabe que é impossível fazê-lo sozinho."
              </blockquote>
              <cite className="text-muted-foreground font-medium">
                — Sigmund Freud
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
