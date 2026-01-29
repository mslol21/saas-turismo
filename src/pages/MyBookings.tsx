import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  Calendar, MapPin, Clock, 
  Loader2, PackageOpen 
} from "lucide-react";
import api from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Link } from "react-router-dom";

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get("/bookings/my");
        setBookings(response.data);
      } catch (error) {
        console.error("Erro ao carregar reservas:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchBookings();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-10">
            <h1 className="font-heading text-4xl font-black mb-2 text-primary">Minhas Viagens</h1>
            <p className="text-muted-foreground">Acompanhe seus agendamentos e experiências futuras</p>
          </div>

          {bookings.length > 0 ? (
            <div className="grid gap-6">
              {bookings.map((booking) => (
                <div key={booking.id} className="stat-card p-6 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                    <img 
                      src={booking.tour.images?.[0]?.url || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800"} 
                      alt={booking.tour.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-xl font-bold">{booking.tour.title}</h3>
                      <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
                        booking.status === 'CONFIRMED' 
                          ? 'bg-green-100 text-green-700 border border-green-200' 
                          : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                      }`}>
                        {booking.status === 'CONFIRMED' ? 'Confirmado' : 'Pendente'}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        {format(new Date(booking.bookingDate), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {booking.tour.organization.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        {booking.tour.duration}h de duração
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2 pr-4">
                    <div className="text-sm font-bold text-muted-foreground uppercase opacity-60">Total pago</div>
                    <div className="font-heading text-2xl font-black text-primary">R$ {booking.totalAmount}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-muted/10 rounded-[3rem] border border-dashed border-border/50">
              <div className="w-20 h-20 mx-auto mb-6 rounded-[2rem] bg-muted/30 flex items-center justify-center">
                <PackageOpen className="w-10 h-10 text-muted-foreground opacity-30" />
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Nenhuma viagem encontrada</h3>
              <p className="text-muted-foreground mb-10 max-w-xs mx-auto text-lg leading-relaxed">
                Você ainda não reservou nenhuma experiência inesquecível.
              </p>
              <Button size="xl" asChild className="rounded-2xl btn-primary-vibrant h-14 px-10">
                <Link to="/tours">Explorar Passeios</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default MyBookings;
