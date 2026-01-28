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
    text: "Como guia, a TourConnect mudou minha vida. Consigo organizar meus horários e ganhar bem fazendo o que amo.",
    tour: "Guia verificada",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="badge-category mb-4 inline-block">Depoimentos</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            O que dizem nossos viajantes
          </h2>
          <p className="text-muted-foreground">
            Histórias reais de quem já viveu experiências inesquecíveis
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="stat-card relative animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </div>
              </div>

              {/* Tour Badge */}
              <div className="mt-4">
                <span className="text-xs text-primary font-medium">{testimonial.tour}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
