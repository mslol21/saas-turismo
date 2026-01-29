import { useState, useEffect } from "react";
import { Star, Clock, Users, Heart, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import api from "@/services/api";

const FeaturedToursSection = () => {
  const [loading, setLoading] = useState(true);
  const [tours, setTours] = useState<any[]>([]);

  useEffect(() => {
    const fetchFeaturedTours = async () => {
      try {
        const response = await api.get("/tours");
        setTours(response.data.slice(0, 3));
      } catch (error) {
        console.error("Erro ao carregar tours em destaque:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedTours();
  }, []);

  return (
    <section className="section-padding relative overflow-hidden bg-muted/20">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="badge-category mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 inline-block" />
              Seleção Especial
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Experiências <span className="text-secondary">Imperdíveis</span>
            </h2>
            <p className="text-muted-foreground text-lg font-medium">
              Curadoria exclusiva dos destinos mais desejados, com guias que transformam cada passeio em uma descoberta memorável.
            </p>
          </div>
          <Button variant="outline" asChild className="rounded-2xl px-8 h-14 border-primary/20 hover:bg-primary/5 font-bold transition-all shadow-sm">
            <Link to="/tours">Explorar todos os passeios</Link>
          </Button>
        </div>

        {/* Tours Grid */}
        {loading ? (
          <div className="flex justify-center py-32">
            <Loader2 className="w-12 h-12 animate-spin text-primary opacity-50" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {tours.map((tour, index) => {
              const mainImage = tour.images?.find((img: any) => img.isMain)?.url || tour.images?.[0]?.url || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800";
              const avgRating = tour.reviews?.length > 0 
                ? (tour.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / tour.reviews.length).toFixed(1)
                : "N/A";

              return (
                <Link
                  key={tour.id}
                  to={`/tour/${tour.id}`}
                  className="card-tour group animate-fade-in block"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <article>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={mainImage}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="absolute top-5 left-5">
                      <span className="px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-black uppercase tracking-[0.2em] text-primary shadow-xl border border-white/20">
                        Mais Procurado
                      </span>
                    </div>
                    <button className="absolute top-5 right-5 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center hover:bg-destructive hover:text-white transition-all duration-300 shadow-xl group/heart">
                      <Heart className="w-5 h-5 transition-transform group-hover/heart:scale-125" />
                    </button>
                    
                    <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="px-3 py-1 bg-white/20 backdrop-blur-xl border border-white/30 rounded-lg text-white text-xs font-bold">
                        Vagas: {tour.maxCapacity}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 relative">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-brand-orange text-brand-orange" />
                          <span className="font-black text-lg">{avgRating}</span>
                        </div>
                        <span className="text-muted-foreground text-xs font-bold bg-muted px-2 py-0.5 rounded-md">
                          {tour._count?.reviews || 0} reviews
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <Clock className="w-4 h-4" />
                        {tour.duration}h
                      </div>
                    </div>

                    <h3 className="font-heading font-black text-2xl mb-6 group-hover:text-primary transition-colors leading-tight line-clamp-2 min-h-[3rem]">
                      {tour.title}
                    </h3>

                    <div className="flex items-center justify-between pt-6 border-t border-border/40">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-primary font-black border border-primary/10 overflow-hidden shadow-inner">
                          {tour.organization?.logo ? (
                            <img src={tour.organization.logo} alt={tour.organization.name} className="w-full h-full object-cover" />
                          ) : (
                            tour.organization?.name?.[0] || "R"
                          )}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">Guia Responsável</span>
                          <span className="text-sm font-bold text-foreground/80 tracking-tight">{tour.organization?.name}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60 mb-0.5">Total</div>
                        <div className="font-heading font-black text-2xl text-primary tracking-tighter">
                          R$ {tour.price}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
        )}

        {!loading && tours.length === 0 && (
          <div className="text-center py-24 bg-white/40 rounded-[3rem] border-2 border-dashed border-border/50 backdrop-blur-sm">
            <Loader2 className="w-16 h-16 mx-auto mb-6 text-primary opacity-20" />
            <p className="text-muted-foreground text-xl font-medium mb-8">Nenhum passeio em destaque no momento.</p>
            <Button asChild size="lg" className="rounded-2xl px-10 font-bold btn-primary-vibrant">
              <Link to="/tours">Explorar tudo</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedToursSection;

