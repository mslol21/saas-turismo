import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Clock, Users, Heart, Search, X, Loader2 } from "lucide-react";
import api from "@/services/api";

const Tours = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await api.get("/tours");
        setTours(response.data);
      } catch (error) {
        console.error("Erro ao carregar passeios:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  const filteredTours = tours.filter((tour) => {
    const matchesSearch = tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-4 text-primary">
              Descubra sua próxima aventura
            </h1>
            <p className="text-lg text-muted-foreground">
              Experiências autênticas criadas e guiadas por especialistas locais.
            </p>
          </div>

          <div className="max-w-3xl mx-auto mb-12">
            <div className="relative group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Para onde vamos hoje?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 h-16 bg-card border-border/50 rounded-[2rem] text-lg shadow-soft focus:shadow-elevated transition-all"
              />
            </div>
          </div>

          {loading ? (
            <div className="h-[40vh] flex items-center justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour) => {
                const mainImage = tour.images?.find((img: any) => img.isMain)?.url || tour.images?.[0]?.url || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800";
                const avgRating = tour.reviews?.length > 0 
                  ? (tour.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / tour.reviews.length).toFixed(1)
                  : "5.0";

                return (
                  <Link key={tour.id} to={`/tour/${tour.id}`} className="group h-full">
                    <article className="stat-card h-full flex flex-col overflow-hidden hover:shadow-elevated transition-all duration-500 rounded-[2.5rem]">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={mainImage}
                          alt={tour.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <button className="absolute top-5 right-5 w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-lg active:scale-95">
                          <Heart className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="p-7 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-accent/10 border border-accent/20">
                            <Star className="w-4 h-4 fill-accent text-accent" />
                            <span className="font-black text-sm text-accent">{avgRating}</span>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground bg-muted/30 px-2 py-1 rounded-lg">
                            {tour.duration} Horas
                          </span>
                        </div>

                        <h3 className="font-heading font-black text-xl mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                          {tour.title}
                        </h3>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary" />
                            Até {tour.maxCapacity} pessoas
                          </div>
                        </div>

                        <div className="mt-auto pt-6 border-t border-border/50 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-xs border border-primary/20 overflow-hidden">
                              {tour.organization?.logo ? (
                                <img src={tour.organization.logo} alt={tour.organization.name} className="w-full h-full object-cover" />
                              ) : (
                                tour.organization?.name?.[0]
                              )}
                            </div>
                            <span className="text-sm font-bold text-foreground/70">{tour.organization?.name}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-heading font-black text-2xl text-primary">R$ {tour.price}</div>
                            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-tighter">Total</span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                );
              })}
            </div>
          )}

          {!loading && filteredTours.length === 0 && (
            <div className="text-center py-24 bg-muted/10 rounded-[3rem] border border-dashed border-border/50">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Search className="w-10 h-10 text-muted-foreground opacity-30" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Nenhum passeio encontrado</h3>
              <p className="text-muted-foreground mb-10 text-lg">
                Tente buscar com termos diferentes.
              </p>
              <Button variant="outline" onClick={() => setSearchQuery("")} className="rounded-2xl h-14 px-8 border-2">
                <X className="w-5 h-5 mr-2" />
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
