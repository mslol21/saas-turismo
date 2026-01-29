import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Map, Shield, Users, Heart } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl -z-10" />

        {/* Hero Section */}
        <section className="container mx-auto px-4 mb-24 text-center relative z-10">
          <span className="badge-category mb-6 inline-block shadow-sm">Nossa Missão</span>
          <h1 className="font-heading text-4xl md:text-6xl font-black mb-8 tracking-tight leading-tight">
            Reconectando <span className="logo-text">Pessoas</span> e Lugares
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium leading-relaxed">
            Somos uma plataforma dedicada a transformar a maneira como você viaja, 
            conectando exploradores a guias locais apaixonados por suas culturas.
          </p>
        </section>

        {/* Mission Values */}
        <section className="bg-muted/30 py-20 mb-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-card rounded-2xl shadow-soft text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">Comunidade Real</h3>
                <p className="text-muted-foreground">
                  Valorizamos conexões autênticas. Nossos guias não são apenas prestadores de serviço, são anfitriões locais.
                </p>
              </div>

              <div className="p-8 bg-card rounded-2xl shadow-soft text-center relative z-10 md:-mt-8">
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Map className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">Exploração Genuína</h3>
                <p className="text-muted-foreground">
                  Fugimos dos roteiros turísticos padronizados. Queremos mostrar o lado real e vibrante de cada destino.
                </p>
              </div>

              <div className="p-8 bg-card rounded-2xl shadow-soft text-center">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-heading text-xl font-bold mb-3">Confiança e Segurança</h3>
                <p className="text-muted-foreground">
                  Todos os guias são verificados e cada passeio é avaliado, garantindo a melhor experiência com total segurança.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="container mx-auto px-4 mb-20">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
                  alt="Equipe trabalhando" 
                  className="relative rounded-2xl shadow-elevated z-10"
                />
              </div>
            </div>
            <div className="flex-1 space-y-6">
              <h2 className="font-heading text-3xl font-bold">Nossa História</h2>
              <p className="text-muted-foreground leading-relaxed">
                Tudo começou em 2024, quando um grupo de viajantes percebeu que as melhores experiências que tiveram não estavam nos guias turísticos tradicionais, mas sim nas conversas com moradores locais em pequenos cafés e praças.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Decidimos criar uma ponte digital para facilitar esses encontros. O que nasceu como um pequeno projeto piloto em Ribeirão Preto hoje conecta milhares de viajantes a experiências autênticas em todo o Brasil.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="text-center">
                  <strong className="block text-2xl font-bold text-primary">500+</strong>
                  <span className="text-sm text-muted-foreground">Guias Parceiros</span>
                </div>
                <div className="w-px h-10 bg-border"></div>
                <div className="text-center">
                  <strong className="block text-2xl font-bold text-primary">10k+</strong>
                  <span className="text-sm text-muted-foreground">Viajantes Felizes</span>
                </div>
                <div className="w-px h-10 bg-border"></div>
                <div className="text-center">
                  <strong className="block text-2xl font-bold text-primary">4.9</strong>
                  <span className="text-sm text-muted-foreground">Nota Média</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <Heart className="w-12 h-12 mx-auto fill-white text-white opacity-80" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold">
                Junte-se a essa jornada
              </h2>
              <p className="text-primary-foreground/90 text-lg">
                Seja descobrindo novos lugares ou compartilhando sua cidade, há um lugar para você na nossa comunidade.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                <Button variant="secondary" size="lg" asChild className="font-semibold rounded-2xl h-14 px-8 shadow-xl hover:scale-105 transition-transform">
                  <Link to="/tours">Começar a Explorar</Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-2xl h-14 px-8 transition-all">
                  <Link to="/register?role=guide">Tornar-se Guia</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
