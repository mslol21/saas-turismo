import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl">TourConnect</span>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed">
              Conectando turistas a experiências autênticas com guias locais apaixonados pelo que fazem.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Explorar</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/tours" className="text-background/70 hover:text-background transition-colors text-sm">
                  Todos os Passeios
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-background/70 hover:text-background transition-colors text-sm">
                  Nossos Guias
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="text-background/70 hover:text-background transition-colors text-sm">
                  Destinos Populares
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-background/70 hover:text-background transition-colors text-sm">
                  Categorias
                </Link>
              </li>
            </ul>
          </div>

          {/* For Guides */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Para Guias</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/become-guide" className="text-background/70 hover:text-background transition-colors text-sm">
                  Seja um Guia
                </Link>
              </li>
              <li>
                <Link to="/guide/dashboard" className="text-background/70 hover:text-background transition-colors text-sm">
                  Painel do Guia
                </Link>
              </li>
              <li>
                <Link to="/guide/resources" className="text-background/70 hover:text-background transition-colors text-sm">
                  Recursos
                </Link>
              </li>
              <li>
                <Link to="/guide/support" className="text-background/70 hover:text-background transition-colors text-sm">
                  Suporte
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Mail className="w-4 h-4" />
                shitara.massami@gmail.com
              </li>
              <li className="flex items-center gap-2 text-background/70 text-sm">
                <Phone className="w-4 h-4" />
                (16) 99155-1200
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2025 TourConnect. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <Link to="/terms" className="text-background/50 hover:text-background text-sm transition-colors">
              Termos de Uso
            </Link>
            <Link to="/privacy" className="text-background/50 hover:text-background text-sm transition-colors">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
