import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Calendar, DollarSign, Star, Users, Clock, 
  TrendingUp, Eye, Map, ChevronRight
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const stats = [
  { label: "Reservas este mês", value: "24", icon: Calendar, change: "+12%" },
  { label: "Ganhos do mês", value: "R$ 4.280", icon: DollarSign, change: "+8%" },
  { label: "Avaliação média", value: "4.9", icon: Star, change: "+0.2" },
  { label: "Visualizações", value: "1.2k", icon: Eye, change: "+25%" },
];

const upcomingBookings = [
  {
    id: 1,
    tour: "Trilha da Cachoeira",
    date: "Hoje, 14:00",
    guests: 4,
    status: "confirmed",
  },
  {
    id: 2,
    tour: "City Tour Histórico",
    date: "Amanhã, 09:00",
    guests: 8,
    status: "confirmed",
  },
  {
    id: 3,
    tour: "Tour Gastronômico",
    date: "28 Jan, 18:00",
    guests: 6,
    status: "pending",
  },
];

const myTours = [
  { id: 1, name: "Trilha da Cachoeira", bookings: 12, rating: 4.9, price: 180 },
  { id: 2, name: "City Tour Histórico", bookings: 28, rating: 4.8, price: 120 },
  { id: 3, name: "Tour Gastronômico", bookings: 15, rating: 5.0, price: 200 },
];

const GuideDashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="font-heading font-bold text-3xl">Dashboard Overview</h1>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="p-6 rounded-2xl bg-card border border-border shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="font-heading text-2xl font-bold">{stat.value}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1 text-sm">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-500 font-medium">{stat.change}</span>
                <span className="text-muted-foreground">vs mês anterior</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Bookings */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-semibold text-lg">Próximas Reservas</h2>
              <Button variant="ghost" size="sm" className="gap-2">
                Ver todas
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors border border-transparent hover:border-border cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground">{booking.tour}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {booking.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {booking.guests} pessoas
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'confirmed' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {booking.status === 'confirmed' ? 'Confirmado' : 'Pendente'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Tours */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-semibold text-lg">Seus Melhores Passeios</h2>
              <Button variant="ghost" size="sm" className="gap-2">
                Gerenciar
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {myTours.map((tour) => (
                <div key={tour.id} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-transparent">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                    <Map className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium">{tour.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-3">
                      <span>{tour.bookings} reservas</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-accent text-accent" />
                        {tour.rating}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-heading font-bold text-primary">R$ {tour.price}</div>
                    <div className="text-xs text-muted-foreground text-opacity-70">por pessoa</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default GuideDashboard;
