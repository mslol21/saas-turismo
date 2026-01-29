import { useNavigate, Link } from "react-router-dom";
import { Search, MapPin, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Rich Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Routa Experience"
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
        />
        {/* Dynamic Multi-stop Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 via-primary/40 to-accent/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </div>

      {/* Floating Elements for "Life" */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-700" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest animate-fade-in shadow-xl">
            <Sparkles className="w-4 h-4 text-accent" />
            Explore o Extraordinário
          </div>

          {/* Headline */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter animate-fade-in transition-all" style={{ animationDelay: "0.1s" }}>
            VIVA A SUA <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary drop-shadow-sm">MELHOR JORNADA</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-2xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Conecte-se com guias locais credenciados e transforme cada destino em uma história inesquecível.
          </p>

          {/* Search Box - More vibrant and premium */}
          <div className="backdrop-blur-2xl bg-white/10 p-2 md:p-3 rounded-[2.5rem] border border-white/20 max-w-4xl mx-auto shadow-2xl animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="bg-white rounded-[2rem] p-3 md:p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="relative md:col-span-1.5 flex items-center px-4 border-r border-border/50">
                <MapPin className="w-5 h-5 text-primary" />
                <Input
                  placeholder="Destino ou cidade..."
                  className="border-0 focus-visible:ring-0 text-foreground font-semibold placeholder:text-muted-foreground placeholder:font-normal h-12 text-base"
                />
              </div>
              <div className="relative md:col-span-1.5 flex items-center px-4">
                <Calendar className="w-5 h-5 text-primary" />
                <Input
                  type="date"
                  className="border-0 focus-visible:ring-0 text-foreground font-semibold h-12 text-base"
                />
              </div>
              <Button asChild className="md:col-span-1 btn-primary-vibrant h-14 rounded-2xl">
                <Link to="/tours">
                  <Search className="w-5 h-5" />
                  <span>Explorar</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Trust Stats */}
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 pt-10 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">500+</span>
              <span className="text-accent font-bold text-xs uppercase tracking-widest mt-1">Experiências</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">100%</span>
              <span className="text-secondary font-bold text-xs uppercase tracking-widest mt-1">Guias Reais</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">4.9/5</span>
              <span className="text-brand-orange font-bold text-xs uppercase tracking-widest mt-1">Satisfação</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Gradients Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
