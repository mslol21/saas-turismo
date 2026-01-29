import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, MapPin, User, LogOut, LayoutDashboard, Briefcase } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-500">
              <img src="/images/logo.png" alt="Routa Logo" className="w-7 h-7 object-contain" />
            </div>
            <span className="logo-text text-xl">Routa</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/tours" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Explorar Passeios
            </Link>
            <Link to="/guides" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Guias
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
              Sobre
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden border border-border">
                    <div className="flex h-full w-full items-center justify-center bg-primary/10 text-primary">
                      <User className="h-5 w-5" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
                  <DropdownMenuLabel className="font-normal px-2 py-1.5">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-semibold leading-none">{user.name || "Usuário"}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-1" />
                  <DropdownMenuItem asChild>
                    <Link to="/my-bookings" className="flex items-center gap-2 cursor-pointer rounded-lg p-2 hover:bg-muted transition-colors">
                      <Briefcase className="h-4 w-4" />
                      Minhas Viagens
                    </Link>
                  </DropdownMenuItem>
                  {(user.role === 'GUIDE' || user.role === 'ADMIN') && (
                    <DropdownMenuItem asChild>
                      <Link to="/guide/dashboard" className="flex items-center gap-2 cursor-pointer rounded-lg p-2 hover:bg-muted transition-colors">
                        <LayoutDashboard className="h-4 w-4" />
                        Painel de Controle
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem 
                    onClick={handleLogout}
                    className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive rounded-lg p-2 hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link to="/login">Entrar</Link>
                </Button>
                <Button asChild>
                  <Link to="/register">
                    <User className="w-4 h-4" />
                    Cadastre-se
                  </Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-border/50 animate-fade-in bg-background">
            <nav className="flex flex-col gap-4">
              <Link 
                to="/tours" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Explorar Passeios
              </Link>
              <Link 
                to="/guides" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Guias
              </Link>
              <Link 
                to="/about" 
                className="text-muted-foreground hover:text-foreground transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Sobre
              </Link>
              <div className="flex flex-col gap-3 pt-6 border-t border-border/50">
                {user ? (
                  <>
                    <div className="px-2 mb-2 flex flex-col">
                      <span className="font-semibold text-foreground">{user.name || "Usuário"}</span>
                      <span className="text-xs text-muted-foreground">{user.role === 'GUIDE' ? 'Guia' : 'Turista'}</span>
                    </div>
                    <Button variant="outline" asChild className="justify-start gap-2">
                      <Link to="/my-bookings" onClick={() => setIsMenuOpen(false)}>
                        <Briefcase className="h-4 w-4" />
                        Minhas Viagens
                      </Link>
                    </Button>
                    {(user.role === 'GUIDE' || user.role === 'ADMIN') && (
                      <Button variant="outline" asChild className="justify-start gap-2">
                        <Link to="/guide/dashboard" onClick={() => setIsMenuOpen(false)}>
                          <LayoutDashboard className="h-4 w-4" />
                          Painel de Controle
                        </Link>
                      </Button>
                    )}
                    <Button 
                      variant="destructive" 
                      onClick={handleLogout}
                      className="justify-start gap-2 bg-destructive/10 text-destructive border-transparent hover:bg-destructive hover:text-white"
                    >
                      <LogOut className="h-4 w-4" />
                      Sair da Conta
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" asChild>
                      <Link to="/login" onClick={() => setIsMenuOpen(false)}>Entrar</Link>
                    </Button>
                    <Button asChild>
                      <Link to="/register" onClick={() => setIsMenuOpen(false)}>Cadastre-se</Link>
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
