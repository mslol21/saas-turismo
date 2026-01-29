import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ana Carolina",
    location: "São Paulo, SP",
    avatar: "https://i.pravatar.cc/100?img=20",
    rating: 5,
    text: "Experiência incrível! O guia conhecia cada cantinho da cidade e nos levou a lugares que nunca encontraríamos sozinhos. Super recomendo!",
    tour: "City Tour Histórico",
  },
  {
    id: 2,
    name: "Ricardo Mendes",
    location: "Curitiba, PR",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    text: "Plataforma excelente para quem quer experiências autênticas. Já fiz 3 passeios e todos superaram minhas expectativas.",
    tour: "Trilha das Cachoeiras",
  },
  {
    id: 3,
    name: "Fernanda Lima",
    location: "Belo Horizonte, MG",
    avatar: "https://i.pravatar.cc/100?img=25",
    rating: 5,
    text: "Como guia, a Routa mudou minha vida. Consigo organizar meus horários e ganhar bem fazendo o que amo.",
    tour: "Guia verificada",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="badge-category mb-4 inline-block shadow-sm">Depoimentos</span>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-6 tracking-tight">
            O que dizem nossos <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">viajantes</span>
          </h2>
          <p className="text-muted-foreground text-lg font-medium">
            Histórias reais de pessoas que transformaram suas viagens em memórias eternas através da nossa rede de guias.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-tour p-8 relative animate-fade-in flex flex-col h-full bg-white/60 backdrop-blur-sm"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/5" />

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>

              {/* Text */}
              <blockquote className="text-foreground/80 leading-relaxed mb-8 flex-grow font-medium italic text-lg">
                "{testimonial.text}"
              </blockquote>

              <div className="mt-auto space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-2xl object-cover shadow-md border-2 border-white"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="font-extrabold text-foreground tracking-tight">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{testimonial.location}</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-primary/60 bg-primary/5 px-2.5 py-1 rounded-md">
                    {testimonial.tour}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default TestimonialsSection;
