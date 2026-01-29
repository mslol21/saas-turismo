import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Calendar, DollarSign, Star, Users, Clock, 
  TrendingUp, Eye, Map, ChevronRight, Loader2,
  TrendingDown, User
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/services/api";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  ResponsiveContainer, AreaChart, Area, 
  XAxis, YAxis, CartesianGrid, Tooltip 
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const GuideDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<{
    stats: any;
    bookings: any[];
    tours: any[];
    chart: any[];
  } | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/dashboard");
        setData(response.data);
      } catch (error) {
        console.error("Erro ao carregar dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="h-[60vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  const { stats, bookings, tours, chart } = data || { 
    stats: { bookingsThisMonth: 0, earningsThisMonth: 0, averageRating: "0.0", views: 0 }, 
    bookings: [], 
    tours: [],
    chart: [] 
  };

  const statItems = [
    { label: "Reservas este mês", value: stats.bookingsThisMonth, icon: Calendar, change: "0%" },
    { label: "Ganhos do mês", value: `R$ ${stats.earningsThisMonth.toLocaleString('pt-BR')}`, icon: DollarSign, change: "0%" },
    { label: "Avaliação média", value: stats.averageRating, icon: Star, change: "0.0" },
    { label: "Visualizações", value: stats.views, icon: Eye, change: "0%" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-3xl">Olá, {user?.name || "Guia"}! 👋</h1>
              <p className="text-muted-foreground mt-1">Aqui está o resumo da sua operação na Routa.</p>
            </div>
          </div>
          <Button asChild className="rounded-xl shadow-soft group">
            <Link to="/guide/tours/new" className="flex items-center gap-2">
              <Map className="w-4 h-4" />
              Novo Passeio
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statItems.map((stat) => (
            <Card key={stat.label} className="border-border/50 shadow-soft hover:shadow-card transition-all rounded-[1.5rem] overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                    <p className="font-heading text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <span>Real-time data</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart Section */}
        <Card className="border-border/50 shadow-soft rounded-[1.5rem] overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="font-heading font-bold text-xl">Visão Geral de Ganhos</CardTitle>
              <p className="text-sm text-muted-foreground">Desempenho financeiro nos últimos 6 meses</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-lg text-xs font-bold border border-primary/20">
                <TrendingUp className="w-3 h-3" />
                Destaque
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chart}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `R$${value}`}
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="total" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorTotal)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Bookings */}
          <div className="p-6 rounded-[1.5rem] bg-card border border-border/50 shadow-soft">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-xl">Próximas Reservas</h2>
              <Button variant="ghost" size="sm" asChild className="gap-2 rounded-xl text-primary font-bold hover:bg-primary/5">
                <Link to="/guide/calendar">
                  Ver todas
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <div key={booking.id} className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all border border-transparent hover:border-border/50 cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-foreground line-clamp-1">{booking.tour.title}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3.5 h-3.5" />
                          {format(new Date(booking.bookingDate), "dd MMM, HH:mm", { locale: ptBR })}
                        </span>
                        <span className="flex items-center gap-1 font-medium">
                          <Users className="w-3.5 h-3.5" />
                          {booking.participants}
                        </span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                      booking.status === 'CONFIRMED' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.status === 'CONFIRMED' ? 'Confirmado' : 'Pendente'}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground bg-muted/10 rounded-2xl border border-dashed border-border">
                  <Calendar className="w-10 h-10 mx-auto mb-3 opacity-20" />
                  <p className="font-medium">Nenhuma reserva futura encontrada.</p>
                </div>
              )}
            </div>
          </div>

          {/* Top Tours */}
          <div className="p-6 rounded-[1.5rem] bg-card border border-border/50 shadow-soft">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-xl">Seus Melhores Passeios</h2>
              <Button variant="ghost" size="sm" asChild className="gap-2 rounded-xl text-primary font-bold hover:bg-primary/5">
                <Link to="/guide/tours">
                  Gerenciar
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-4">
              {tours.length > 0 ? (
                tours.map((tour) => (
                  <div key={tour.id} className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-transparent">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                      <Map className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold line-clamp-1">{tour.name}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-3 mt-1">
                        <span className="font-semibold text-primary/80">{tour.bookings} reservas</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-border" />
                        <span className="flex items-center gap-1 font-bold">
                          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                          {tour.rating}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-heading font-extrabold text-xl text-primary">R$ {tour.price}</div>
                      <div className="text-[10px] uppercase font-bold text-muted-foreground opacity-70">por pessoa</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 text-muted-foreground bg-muted/10 rounded-2xl border border-dashed border-border">
                  <Map className="w-10 h-10 mx-auto mb-3 opacity-20" />
                  <p className="font-medium">Você ainda não tem passeios.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default GuideDashboard;

