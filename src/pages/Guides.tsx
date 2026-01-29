import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Award } from "lucide-react";

// Mock Data for Guides
const guides = [
  {
    id: 1,
    name: "Carlos Silva",
    location: "Amazonas, Brasil",
    avatar: "https://i.pravatar.cc/150?img=3",
    rating: 4.9,
    reviews: 128,
    specialties: ["Aventura", "Sobrevivência", "Vida Selvagem"],
    bio: "Guia certificado com mais de 10 anos de experiência na floresta amazônica. Especialista em trilhas de longa duração e observação de pássaros.",
  },
  {
    id: 2,
    name: "Maria Santos",
    location: "Ouro Preto, MG",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 4.8,
    reviews: 256,
    specialties: ["História", "Arquitetura", "Cultura Barroca"],
    bio: "Historiadora apaixonada por Ouro Preto. Meus tours são uma viagem no tempo pelo ciclo do ouro e arte barroca.",
  },
  {
    id: 3,
    name: "João Oliveira",
    location: "Salvador, BA",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 5.0,
    reviews: 89,
    specialties: ["Gastronomia", "Cultura Afro-brasileira"],
    bio: "Chef de cozinha e guia cultural. Levo você para conhecer os segredos da culinária baiana e as raízes da nossa cultura.",
  },
  {
    id: 4,
    name: "Ana Rocha",
    location: "São Paulo, SP",
    avatar: "https://i.pravatar.cc/150?img=23",
    rating: 4.6,
    reviews: 182,
    specialties: ["Urbanismo", "Arte de Rua", "Arquitetura Moderna"],
    bio: "Arquiteta e urbanista. Explore o caos e a beleza de São Paulo através de um olhar técnico e apaixonado.",
  },
];

const Guides = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 -z-10" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 relative z-10">
          {/* Page Header */}
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <span className="badge-category mb-4 inline-block shadow-sm">Nossa Comunidade</span>
            <h1 className="font-heading text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
              Guias que transbordam <span className="text-secondary">paixão</span>
            </h1>
            <p className="text-muted-foreground text-lg font-medium">
              Conecte-se com especialistas locais certificados que transformam roteiros simples em histórias extraordinárias.
            </p>
          </div>

          {/* Guides Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide) => (
              <div key={guide.id} className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-300 border border-border">
                <div className="relative h-48 bg-muted overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10"></div>
                  <img 
                    src={guide.avatar} 
                    alt={guide.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-background absolute bottom-[-20%] left-1/2 -translate-x-1/2 shadow-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                
                <div className="pt-16 p-6 text-center">
                  <h3 className="font-heading font-bold text-xl mb-1">{guide.name}</h3>
                  <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-4">
                    <MapPin className="w-3 h-3" />
                    {guide.location}
                  </div>

                  <div className="flex justify-center gap-2 mb-4">
                    {guide.specialties.map((spec, index) => (
                      <span key={index} className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
                    {guide.bio}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span className="font-bold">{guide.rating}</span>
                      <span className="text-muted-foreground text-xs">({guide.reviews})</span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10">
                      Ver Perfil
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 bg-muted/50 rounded-3xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Você é um guia local?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Junte-se à nossa comunidade de especialistas e comece a compartilhar suas paixões com viajantes de todo o mundo.
            </p>
            <Button size="lg" asChild className="rounded-full font-semibold px-8 h-12">
              <Link to="/register?role=guide">Torne-se um Parceiro</Link>
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Guides;
