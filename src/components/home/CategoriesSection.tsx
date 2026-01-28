import { Compass, Mountain, Building2, Utensils, Church, Camera } from "lucide-react";

const categories = [
  {
    icon: Compass,
    name: "Aventura",
    description: "Trilhas, mergulho e adrenalina",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: Mountain,
    name: "Natureza",
    description: "Parques, cachoeiras e paisagens",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Building2,
    name: "City Tour",
    description: "Conheça a cidade a fundo",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: Utensils,
    name: "Gastronômico",
    description: "Sabores e receitas locais",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Church,
    name: "Cultural",
    description: "História, arte e tradições",
    color: "from-purple-500 to-pink-600",
  },
  {
    icon: Camera,
    name: "Fotografia",
    description: "Cenários incríveis para fotos",
    color: "from-pink-500 to-rose-600",
  },
];

const CategoriesSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="badge-category mb-4 inline-block">Categorias</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Que tipo de experiência você busca?
          </h2>
          <p className="text-muted-foreground">
            Explore nossas categorias e encontre o passeio perfeito para você
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <button
              key={category.name}
              className="group p-6 rounded-2xl bg-card hover:bg-muted transition-all duration-300 text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-semibold mb-1">{category.name}</h3>
              <p className="text-sm text-muted-foreground">{category.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
