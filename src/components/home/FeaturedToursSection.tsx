import { Star, Clock, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import tourHiking from "@/assets/tour-hiking.jpg";
import tourCity from "@/assets/tour-city.jpg";
import tourFood from "@/assets/tour-food.jpg";

const tours = [
  {
    id: 1,
    title: "Trilha do Pico da Neblina",
    location: "Amazonas, Brasil",
    image: tourHiking,
    price: 280,
    duration: "8 horas",
    maxPeople: 8,
    rating: 4.9,
    reviews: 128,
    category: "Aventura",
    guide: {
      name: "Carlos Silva",
      avatar: "https://i.pravatar.cc/100?img=3",
    },
  },
  {
    id: 2,
    title: "Centro Histórico Completo",
    location: "Ouro Preto, MG",
    image: tourCity,
    price: 150,
    duration: "4 horas",
    maxPeople: 12,
    rating: 4.8,
    reviews: 256,
    category: "Cultural",
    guide: {
      name: "Maria Santos",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
  },
  {
    id: 3,
    title: "Sabores da Bahia",
    location: "Salvador, BA",
    image: tourFood,
    price: 200,
    duration: "5 horas",
    maxPeople: 10,
    rating: 5.0,
    reviews: 89,
    category: "Gastronômico",
    guide: {
      name: "João Oliveira",
      avatar: "https://i.pravatar.cc/100?img=8",
    },
  },
];

const FeaturedToursSection = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="badge-category mb-4 inline-block">Destaque</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2">
              Passeios mais populares
            </h2>
            <p className="text-muted-foreground">
              Experiências que nossos viajantes mais amam
            </p>
          </div>
          <Button variant="outline">
            Ver todos os passeios
          </Button>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {tours.map((tour, index) => (
            <article
              key={tour.id}
              className="card-tour group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-sm font-medium">
                    {tour.category}
                  </span>
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Location & Rating */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{tour.location}</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="font-semibold">{tour.rating}</span>
                    <span className="text-muted-foreground text-sm">({tour.reviews})</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                  {tour.title}
                </h3>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {tour.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    Até {tour.maxPeople} pessoas
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <img
                      src={tour.guide.avatar}
                      alt={tour.guide.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-sm">{tour.guide.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-muted-foreground">a partir de</span>
                    <div className="font-heading font-bold text-lg text-primary">
                      R$ {tour.price}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedToursSection;
