import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Mail, Lock, ArrowRight, User, Building2 } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    organizationName: "",
  });
  
  const initialType = searchParams.get("role") === "guide" ? "guide" : "tourist";
  const [userType, setUserType] = useState<"tourist" | "guide">(initialType);

  useEffect(() => {
    const role = searchParams.get("role");
    if (role === "guide") {
      setUserType("guide");
    } else if (role === "tourist") {
      setUserType("tourist");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("As senhas não coincidem");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        organizationName: userType === "guide" ? formData.organizationName : undefined,
        role: (userType === "guide" ? "GUIDE" : "CUSTOMER") as "GUIDE" | "CUSTOMER",
      };

      const result = await register(payload);
      toast.success("Cadastro realizado com sucesso!");
      
      // Se o backend retornar tokens no cadastro (ajustado no serviço)
      if (result.accessToken) {
        localStorage.setItem('accessToken', result.accessToken);
        localStorage.setItem('user', JSON.stringify(result.user));
        window.location.href = result.user.role === 'GUIDE' || result.user.role === 'ADMIN' 
          ? "/guide/dashboard" 
          : "/";
      } else {
        navigate("/login");
      }
    } catch (error: any) {
      console.error("Register error:", error);
      const backendError = error.response?.data?.error;
      
      let message = "Erro ao realizar cadastro";
      
      if (Array.isArray(backendError)) {
        message = backendError[0]?.message || message;
      } else if (typeof backendError === 'string') {
        message = backendError;
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-20 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-md mx-auto">
            {/* Logo */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-500">
                  <img src="/images/logo.png" alt="Routa Logo" className="w-10 h-10 object-contain" />
                </div>
                <span className="logo-text text-3xl">Routa</span>
              </Link>
              <h1 className="font-heading text-2xl md:text-3xl font-bold mb-2">
                Crie sua conta
              </h1>
              <p className="text-muted-foreground">
                Junte-se a milhares de viajantes e guias
              </p>
            </div>

            {/* User Type Selection */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setUserType("tourist")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === "tourist"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-2">🧳</div>
                <div className="font-semibold">Sou Turista</div>
                <div className="text-sm text-muted-foreground">Quero explorar</div>
              </button>
              <button
                type="button"
                onClick={() => setUserType("guide")}
                className={`p-4 rounded-xl border-2 transition-all ${
                  userType === "guide"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="text-2xl mb-2">🗺️</div>
                <div className="font-semibold">Sou Guia</div>
                <div className="text-sm text-muted-foreground">Quero guiar</div>
              </button>
            </div>

            {/* Form */}
            <div className="stat-card">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo</Label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="pl-12 h-12"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="pl-12 h-12"
                      required
                    />
                  </div>
                </div>

                {userType === "guide" && (
                  <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <Label htmlFor="organizationName">Nome da Empresa / Nome de Guia</Label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="organizationName"
                        type="text"
                        placeholder="Nome da sua marca ou agência"
                        value={formData.organizationName}
                        onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
                        className="pl-12 h-12"
                        required={userType === "guide"}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="pl-12 h-12"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                      className="pl-12 h-12"
                      required
                    />
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  Ao criar sua conta, você concorda com nossos{" "}
                  <Link to="/terms" className="text-primary hover:underline">
                    Termos de Uso
                  </Link>{" "}
                  e{" "}
                  <Link to="/privacy" className="text-primary hover:underline">
                    Política de Privacidade
                  </Link>
                  .
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Criar conta
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-muted-foreground">
                  Já tem uma conta?{" "}
                  <Link to="/login" className="text-primary font-medium hover:underline">
                    Fazer login
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
