import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, MapPin } from "lucide-react";
import guideImage from "@/assets/guide-portrait.jpg";

const benefits = [
  "Gerencie sua própria agenda",
  "Defina seus preços",
  "Receba pagamentos seguros",
  "Suporte dedicado",
  "Ferramentas de marketing",
  "Sem mensalidades",
];

const BecomeGuideSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={guideImage}
                alt="Tour guide"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              
              {/* Stats Card */}
              <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-5">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="font-heading text-2xl font-bold text-foreground">R$ 3k+</div>
                    <div className="text-sm text-muted-foreground">Média mensal</div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-bold text-foreground">4.9</div>
                    <div className="text-sm text-muted-foreground">Avaliação</div>
                  </div>
                  <div>
                    <div className="font-heading text-2xl font-bold text-foreground">150+</div>
                    <div className="text-sm text-muted-foreground">Passeios</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-accent animate-float shadow-card" />
          </div>

          {/* Content */}
          <div className="animate-slide-in-right">
            <span className="badge-category mb-4 inline-block">Seja um guia</span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Transforme sua paixão em{" "}
              <span className="text-gradient">renda extra</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Você conhece sua cidade como ninguém? Compartilhe seu conhecimento e ganhe dinheiro mostrando o melhor do seu lugar para turistas do mundo todo.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            <Button size="xl" variant="hero" asChild>
              <Link to="/register?role=guide">
                Começar agora
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BecomeGuideSection;
