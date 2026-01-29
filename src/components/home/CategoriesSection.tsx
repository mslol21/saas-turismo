import { Link } from "react-router-dom";
import { Compass, Mountain, Building2, Utensils, Church, Camera } from "lucide-react";

const categories = [
  {
    icon: Compass,
    name: "Aventura",
    description: "Trilhas e adrenalina",
    color: "from-[#059669] to-[#10b981]",
    bg: "bg-emerald-50",
  },
  {
    icon: Mountain,
    name: "Natureza",
    description: "Parques e cachoeiras",
    color: "from-[#047857] to-[#059669]",
    bg: "bg-green-50",
  },
  {
    icon: Building2,
    name: "City Tour",
    description: "História e arquitetura",
    color: "from-[#1d4ed8] to-[#3b82f6]",
    bg: "bg-blue-50",
  },
  {
    icon: Utensils,
    name: "Gastronomia",
    description: "Sabores regionais",
    color: "from-[#ea580c] to-[#f97316]",
    bg: "bg-orange-50",
  },
  {
    icon: Church,
    name: "Cultural",
    description: "Arte e tradições",
    color: "from-[#7c3aed] to-[#8b5cf6]",
    bg: "bg-purple-50",
  },
  {
    icon: Camera,
    name: "Fotografia",
    description: "Cenários instagráveis",
    color: "from-[#db2777] to-[#ec4899]",
    bg: "bg-pink-50",
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden bg-white/40">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="badge-category mb-4 inline-block shadow-sm">Categorias</span>
          <h2 className="font-heading text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight">
            Qual será o seu <span className="text-primary underline decoration-accent/30 decoration-8 underline-offset-4">próximo destino?</span>
          </h2>
          <p className="text-muted-foreground text-lg font-medium">
            Explore nossas categorias e encontre a jornada que mais combina com seu espírito explorador.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/tours?category=${category.name}`}
              className="group relative p-8 rounded-[2.5rem] bg-white border border-border/50 hover:border-primary/20 transition-all duration-500 shadow-soft hover:shadow-elevated text-center animate-fade-in block"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-primary/20`}>
                <category.icon className="w-9 h-9 text-white" />
              </div>
              <h3 className="font-heading font-extrabold text-xl mb-2 group-hover:text-primary transition-colors">{category.name}</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">{category.description}</p>
              
              {/* Subtle hover effect */}
              <div className={`absolute inset-0 ${category.bg} opacity-0 group-hover:opacity-10 transition-opacity rounded-[2.5rem]`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;

