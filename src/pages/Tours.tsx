import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Clock, Users, Heart, Search, MapPin, SlidersHorizontal, X } from "lucide-react";
import tourHiking from "@/assets/tour-hiking.jpg";
import tourCity from "@/assets/tour-city.jpg";
import tourFood from "@/assets/tour-food.jpg";

const allTours = [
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
    guide: { name: "Carlos Silva", avatar: "https://i.pravatar.cc/100?img=3" },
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
    guide: { name: "Maria Santos", avatar: "https://i.pravatar.cc/100?img=5" },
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
    guide: { name: "João Oliveira", avatar: "https://i.pravatar.cc/100?img=8" },
  },
  {
    id: 4,
    title: "Trilha Ecológica na Mata",
    location: "Paraty, RJ",
    image: tourHiking,
    price: 180,
    duration: "6 horas",
    maxPeople: 10,
    rating: 4.7,
    reviews: 95,
    category: "Natureza",
    guide: { name: "Pedro Costa", avatar: "https://i.pravatar.cc/100?img=11" },
  },
  {
    id: 5,
    title: "Tour Arquitetônico",
    location: "São Paulo, SP",
    image: tourCity,
    price: 120,
    duration: "3 horas",
    maxPeople: 15,
    rating: 4.6,
    reviews: 182,
    category: "Cultural",
    guide: { name: "Ana Rocha", avatar: "https://i.pravatar.cc/100?img=23" },
  },
  {
    id: 6,
    title: "Comidas de Rua",
    location: "Rio de Janeiro, RJ",
    image: tourFood,
    price: 160,
    duration: "4 horas",
    maxPeople: 8,
    rating: 4.9,
    reviews: 203,
    category: "Gastronômico",
    guide: { name: "Lucas Mendes", avatar: "https://i.pravatar.cc/100?img=15" },
  },
];

const categories = ["Todos", "Aventura", "Natureza", "Cultural", "Gastronômico", "City Tour"];

const Tours = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [showFilters, setShowFilters] = useState(false);

  const filteredTours = allTours.filter((tour) => {
    const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || tour.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2">
              Explorar Passeios
            </h1>
            <p className="text-muted-foreground">
              Encontre experiências únicas com guias locais apaixonados
            </p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Buscar por passeio ou cidade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card"
              />
            </div>
            <Button
              variant="outline"
              className="lg:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </Button>
          </div>

          {/* Categories */}
          <div className={`flex flex-wrap gap-2 mb-8 ${showFilters ? 'block' : 'hidden lg:flex'}`}>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              {filteredTours.length} passeios encontrados
            </p>
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <article key={tour.id} className="card-tour group cursor-pointer">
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

                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {tour.location}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="font-semibold">{tour.rating}</span>
                      <span className="text-muted-foreground text-sm">({tour.reviews})</span>
                    </div>
                  </div>

                  <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                    {tour.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {tour.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Até {tour.maxPeople}
                    </div>
                  </div>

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

          {filteredTours.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2">Nenhum passeio encontrado</h3>
              <p className="text-muted-foreground mb-4">
                Tente ajustar seus filtros ou buscar por outro termo
              </p>
              <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("Todos"); }}>
                <X className="w-4 h-4" />
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Tours;
