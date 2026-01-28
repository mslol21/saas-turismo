import { Search, Calendar, MapPin, Star } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Explore",
    description: "Busque passeios por cidade, categoria ou data. Filtre por preço e avaliações.",
  },
  {
    icon: Calendar,
    number: "02",
    title: "Reserve",
    description: "Escolha a data e horário disponível. Reserva segura e confirmação instantânea.",
  },
  {
    icon: MapPin,
    number: "03",
    title: "Vivencie",
    description: "Encontre seu guia no local combinado e aproveite uma experiência única.",
  },
  {
    icon: Star,
    number: "04",
    title: "Avalie",
    description: "Compartilhe sua experiência e ajude outros viajantes a encontrar os melhores guias.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="badge-category mb-4 inline-block">Como funciona</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Sua próxima aventura em 4 passos
          </h2>
          <p className="text-muted-foreground">
            Simples, rápido e seguro. Comece a explorar agora!
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}

              <div className="relative">
                {/* Number */}
                <span className="absolute -top-2 -left-2 font-heading text-6xl font-bold text-muted/50">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-card">
                  <step.icon className="w-9 h-9 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
