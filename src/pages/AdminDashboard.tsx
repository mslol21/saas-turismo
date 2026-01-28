import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MapPin, LayoutDashboard, Users, Map, DollarSign, 
  Settings, Shield, ChevronRight, Bell, Search,
  TrendingUp, TrendingDown, MoreVertical, Menu, Tag
} from "lucide-react";

const stats = [
  { label: "Total de Guias", value: "248", icon: Users, change: "+18", trend: "up" },
  { label: "Passeios Ativos", value: "562", icon: Map, change: "+45", trend: "up" },
  { label: "Reservas do Mês", value: "1.847", icon: Tag, change: "+23%", trend: "up" },
  { label: "Faturamento", value: "R$ 45.2k", icon: DollarSign, change: "+15%", trend: "up" },
];

const pendingGuides = [
  { id: 1, name: "Amanda Costa", email: "amanda@email.com", city: "Rio de Janeiro", date: "Há 2 horas" },
  { id: 2, name: "Roberto Lima", email: "roberto@email.com", city: "Salvador", date: "Há 5 horas" },
  { id: 3, name: "Juliana Mendes", email: "juliana@email.com", city: "São Paulo", date: "Há 1 dia" },
];

const recentBookings = [
  { id: 1, tour: "Trilha do Mirante", guide: "Carlos Silva", amount: 560, status: "completed" },
  { id: 2, tour: "City Tour Histórico", guide: "Maria Santos", amount: 480, status: "completed" },
  { id: 3, tour: "Sabores Locais", guide: "João Oliveira", amount: 400, status: "pending" },
  { id: 4, tour: "Passeio de Barco", guide: "Ana Costa", amount: 720, status: "completed" },
];

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 h-screen bg-card border-r border-border w-64 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg">TourConnect</span>
                <span className="block text-xs text-muted-foreground">Admin Panel</span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </Link>
            <Link to="/admin/guides" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Users className="w-5 h-5" />
              Guias
              <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">3</span>
            </Link>
            <Link to="/admin/tours" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Map className="w-5 h-5" />
              Passeios
            </Link>
            <Link to="/admin/bookings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Tag className="w-5 h-5" />
              Reservas
            </Link>
            <Link to="/admin/categories" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Tag className="w-5 h-5" />
              Categorias
            </Link>
            <Link to="/admin/finances" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <DollarSign className="w-5 h-5" />
              Financeiro
            </Link>
            <Link to="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-muted transition-colors">
              <Settings className="w-5 h-5" />
              Configurações
            </Link>
          </nav>

          {/* User */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">Administrador</div>
                <div className="text-sm text-muted-foreground">Super Admin</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-foreground/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-lg border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Buscar..." className="pl-10 w-64" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
              </Button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 lg:p-8 space-y-8">
          {/* Page Title */}
          <div>
            <h1 className="font-heading text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Visão geral da plataforma</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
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
                  {stat.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">este mês</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Pending Guides */}
            <div className="stat-card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-heading font-semibold text-lg">Guias Pendentes</h2>
                  <p className="text-sm text-muted-foreground">Aguardando aprovação</p>
                </div>
                <Button variant="outline" size="sm">
                  Ver todos
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                {pendingGuides.map((guide) => (
                  <div key={guide.id} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
                    <img 
                      src={`https://i.pravatar.cc/100?img=${guide.id + 30}`} 
                      alt={guide.name} 
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{guide.name}</div>
                      <div className="text-sm text-muted-foreground">{guide.city}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Recusar</Button>
                      <Button size="sm">Aprovar</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="stat-card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-heading font-semibold text-lg">Reservas Recentes</h2>
                  <p className="text-sm text-muted-foreground">Últimas transações</p>
                </div>
                <Button variant="outline" size="sm">
                  Ver todas
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                {recentBookings.map((booking) => (
                  <div key={booking.id} className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
                    <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                      <Map className="w-5 h-5 text-secondary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium">{booking.tour}</div>
                      <div className="text-sm text-muted-foreground">{booking.guide}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-heading font-bold">R$ {booking.amount}</div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        booking.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status === 'completed' ? 'Concluído' : 'Pendente'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
