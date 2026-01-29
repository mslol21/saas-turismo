import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { 
  Star, Clock, Users, MapPin, 
  ChevronRight, Check, ShieldCheck, Loader2 
} from "lucide-react";
import api from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  Calendar as CalendarIcon, 
  Minus, Plus, Info 
} from "lucide-react";

const TourDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tour, setTour] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [participants, setParticipants] = useState(1);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const response = await api.get(`/tours/${id}`);
        setTour(response.data);
        // Selecionar primeira data disponível por padrão
        const firstAvailable = response.data.availability?.find((a: any) => a.remainingCapacity > 0);
        if (firstAvailable) setSelectedDate(firstAvailable.date);
      } catch (error) {
        console.error("Erro ao carregar passeio:", error);
        toast.error("Passeio não encontrado");
        navigate("/tours");
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [id, navigate]);

  const handleBooking = async () => {
    if (!user) {
      toast.error("Faça login para reservar");
      navigate("/login");
      return;
    }

    if (!selectedDate) {
      toast.error("Selecione uma data disponível");
      return;
    }

    const slot = tour.availability.find((a: any) => a.date === selectedDate);
    if (slot && participants > slot.remainingCapacity) {
      toast.error(`Desculpe, restam apenas ${slot.remainingCapacity} vagas para esta data.`);
      return;
    }

    setBookingLoading(true);
    // Passar dados via state para o checkout
    navigate(`/checkout/${id}`, { state: { selectedDate, participants } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const mainImage = tour.images?.find((img: any) => img.isMain)?.url || tour.images?.[0]?.url || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800";
  const avgRating = tour.reviews?.length > 0 
    ? (tour.reviews.reduce((acc: number, r: any) => acc + r.rating, 0) / tour.reviews.length).toFixed(1)
    : "5.0";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/tours" className="hover:text-primary transition-colors">Passeios</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium truncate">{tour.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div className="space-y-4">
                <h1 className="font-heading text-4xl md:text-5xl font-black tracking-tight leading-tight">
                  {tour.title}
                </h1>
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-accent text-accent" />
                    <span className="font-bold text-lg">{avgRating}</span>
                    <span className="text-muted-foreground text-sm">({tour._count?.reviews || 0} avaliações)</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground font-medium">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Localização Premium</span>
                  </div>
                </div>
              </div>

              <div className="aspect-[16/9] rounded-[2.5rem] overflow-hidden shadow-elevated border border-border/50">
                <img src={mainImage} alt={tour.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-bold">Sobre o passeio</h2>
                <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {tour.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.highlights?.map((item: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-muted/30 border border-border/50">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-bold text-foreground/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6">
                <div className="p-8 rounded-[2.5rem] bg-card border border-border/50 shadow-elevated">
                  <div className="flex items-end justify-between mb-8">
                    <div>
                      <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Preço por pessoa</span>
                      <div className="font-heading text-4xl font-black text-primary">R$ {tour.price}</div>
                    </div>
                  </div>

                  <div className="space-y-6 mb-8">
                    <div className="space-y-3">
                      <Label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Selecione a Data</Label>
                      <div className="grid grid-cols-1 gap-2">
                        {tour.availability?.length > 0 ? (
                          tour.availability.map((slot: any) => {
                            const isFull = slot.remainingCapacity <= 0;
                            const isSelected = selectedDate === slot.date;
                            
                            return (
                              <button
                                key={slot.id}
                                disabled={isFull}
                                onClick={() => setSelectedDate(slot.date)}
                                className={`
                                  flex items-center justify-between p-4 rounded-2xl border-2 transition-all text-left
                                  ${isSelected 
                                    ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                                    : 'border-border/50 bg-muted/20 hover:border-primary/30'}
                                  ${isFull ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer'}
                                `}
                              >
                                <div className="flex items-center gap-3">
                                  <CalendarIcon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                                  <div>
                                    <div className="font-bold text-sm">
                                      {format(new Date(slot.date), "dd 'de' MMMM", { locale: ptBR })}
                                    </div>
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                      {format(new Date(slot.date), "EEEE 'às' HH:mm", { locale: ptBR })}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right text-[10px] font-black uppercase">
                                  {isFull ? (
                                    <span className="text-destructive">Esgotado</span>
                                  ) : (
                                    <span className={isSelected ? 'text-primary' : 'text-muted-foreground'}>
                                      {slot.remainingCapacity} vagas
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })
                        ) : (
                          <div className="p-4 rounded-2xl bg-yellow-50 text-yellow-800 text-xs font-medium border border-yellow-200 flex gap-2">
                            <Info className="w-4 h-4 flex-shrink-0" />
                            Sem horários disponíveis no momento.
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Quantidade de pessoas</Label>
                      <div className="flex items-center justify-between p-2 rounded-2xl bg-muted/30 border-2 border-border/50">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-12 h-12 rounded-xl"
                          onClick={() => setParticipants(Math.max(1, participants - 1))}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-black text-xl">{participants}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-12 h-12 rounded-xl"
                          disabled={participants >= (tour.availability?.find((a: any) => a.date === selectedDate)?.remainingCapacity || 0)}
                          onClick={() => setParticipants(participants + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full h-16 rounded-2xl btn-primary-vibrant text-lg font-black"
                    onClick={handleBooking}
                    disabled={bookingLoading}
                  >
                    {bookingLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "RESERVAR AGORA"}
                  </Button>

                  <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    Pagamento 100% Seguro
                  </div>
                </div>

                <div className="p-6 rounded-[2rem] bg-muted/20 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-border flex items-center justify-center text-2xl font-black text-primary shadow-sm overflow-hidden">
                      {tour.organization?.logo ? (
                        <img src={tour.organization.logo} alt={tour.organization.name} className="w-full h-full object-cover" />
                      ) : (
                        tour.organization?.name?.[0]
                      )}
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-60">Organizado por</div>
                      <div className="font-black text-lg text-foreground/80">{tour.organization?.name}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default TourDetail;
