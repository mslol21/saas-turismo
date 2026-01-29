import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-[#0a192f] text-white overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                <img src="/images/logo.png" alt="Routa Logo" className="w-8 h-8 object-contain" />
              </div>
              <span className="logo-text text-2xl tracking-tighter">Routa</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs font-medium">
              Conectando viajantes a experiências autênticas com guias locais que transformam cada passeio em uma jornada inesquecível.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 border border-white/10">
                  <Icon className="w-5 h-5 text-white/80" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h4 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-accent mb-8">Explorar</h4>
            <ul className="space-y-4">
              {[
                { label: "Todos os Passeios", href: "/tours" },
                { label: "Nossos Guias", href: "/guides" },
                { label: "Destinos Populares", href: "/destinations" },
                { label: "Categorias", href: "/categories" }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/60 hover:text-accent transition-colors text-sm font-bold flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-accent mr-0 group-hover:mr-2 transition-all duration-300 opacity-0 group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Guides */}
          <div>
            <h4 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-secondary mb-8">Para Guias</h4>
            <ul className="space-y-4">
              {[
                { label: "Seja um Guia", href: "/register?role=guide" },
                { label: "Painel do Guia", href: "/guide/dashboard" },
                { label: "Recursos", href: "/guide/resources" },
                { label: "Suporte", href: "/guide/support" }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-white/60 hover:text-secondary transition-colors text-sm font-bold flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[2px] bg-secondary mr-0 group-hover:mr-2 transition-all duration-300 opacity-0 group-hover:opacity-100" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-black text-xs uppercase tracking-[0.2em] text-brand-orange mb-8">Contato</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 text-white/60 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-orange/50 transition-colors">
                  <Mail className="w-4 h-4 text-white/80" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/30">Email</span>
                  <span className="text-sm font-bold text-white/90">shitara.massami@gmail.com</span>
                </div>
              </li>
              <li className="flex items-start gap-4 text-white/60 group">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-orange/50 transition-colors">
                  <Phone className="w-4 h-4 text-white/80" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/30">WhatsApp</span>
                  <span className="text-sm font-bold text-white/90">(16) 99155-1200</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-xs font-bold tracking-widest uppercase">
            © 2026 ROUTA. Desenvolvido com paixão por viajantes.
          </p>
          <div className="flex gap-8">
            <Link to="/terms" className="text-white/30 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
              Termos
            </Link>
            <Link to="/privacy" className="text-white/30 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
