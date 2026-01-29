import { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, Lock, CreditCard, 
  ChevronRight, Info, Loader2, CheckCircle2 
} from "lucide-react";
import api from "@/services/api";
import { toast } from "sonner";

// Use uma chave pública de teste do Stripe
// Use a chave pública do Stripe vinda das variáveis de ambiente
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "pk_test_placeholder");

const CheckoutForm = ({ clientSecret, reservationFee, totalAmount, amountToPayGuide, tourId, selectedDate, participants }: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    // MODO MOCK: Simula sucesso se estivermos usando segredo de teste
    if (clientSecret.startsWith('pi_mock_secret_')) {
      setTimeout(async () => {
        try {
          await api.post("/bookings/confirm", {
            tourId,
            bookingDate: selectedDate,
            participants: participants,
            paymentIntentId: clientSecret,
          });
          toast.success("Pagamento SIMULADO com sucesso!");
          navigate("/my-bookings");
        } catch (err: any) {
          toast.error("Erro ao confirmar reserva simulada");
          setLoading(false);
        }
      }, 1500);
      return;
    }

    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement!,
      },
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
    } else if (paymentIntent.status === "succeeded") {
      try {
        await api.post("/bookings/confirm", {
          tourId,
          bookingDate: selectedDate,
          participants: participants,
          paymentIntentId: paymentIntent.id,
        });
        toast.success("Pagamento e reserva confirmados!");
        navigate("/my-bookings");
      } catch (err: any) {
        toast.error("Erro ao confirmar reserva após pagamento");
        setLoading(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="p-6 rounded-2xl bg-muted/30 border border-border/50">
        <label className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4 block">
          Dados do Cartão
        </label>
        <div className="p-4 bg-white rounded-xl border border-border shadow-sm">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-lg">
          <span className="text-muted-foreground">Valor Total do Passeio</span>
          <span className="font-bold">R$ {totalAmount.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-xl p-4 bg-primary/5 rounded-2xl border border-primary/20">
          <span className="font-black">Taxa de Reserva (Pagar Agora)</span>
          <span className="font-black text-primary">R$ {reservationFee.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm p-4 bg-yellow-50 text-yellow-800 rounded-2xl border border-yellow-200">
          <div className="flex gap-3">
            <Info className="w-5 h-5 flex-shrink-0" />
            <p>O valor restante de <strong>R$ {amountToPayGuide.toFixed(2)}</strong> deverá ser pago diretamente ao guia no dia do passeio.</p>
          </div>
        </div>
      </div>

      <Button
        type="submit"
        disabled={!stripe || loading}
        className="w-full h-16 rounded-2xl btn-primary-vibrant text-lg font-black"
      >
        {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "PAGAR TAXA DE RESERVA"}
      </Button>

      <div className="flex items-center justify-center gap-6 text-xs font-bold text-muted-foreground uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          Seguro
        </div>
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-green-500" />
          Criptografado
        </div>
      </div>
    </form>
  );
};

const Checkout = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initCheckout = async () => {
      try {
        const state = location.state || {};
        const response = await api.post("/bookings/create-payment-intent", {
          tourId: id,
          participants: state.participants || 1,
          bookingDate: state.selectedDate
        });
        setPaymentData({ 
          ...response.data, 
          participants: state.participants || 1,
          selectedDate: state.selectedDate || new Date().toISOString()
        });
      } catch (error: any) {
        toast.error("Erro ao iniciar checkout");
        navigate(`/tour/${id}`);
      } finally {
        setLoading(false);
      }
    };

    initCheckout();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <ChevronRight className="w-4 h-4 rotate-180" />
            <button onClick={() => navigate(-1)} className="hover:text-primary transition-colors">Voltar ao passeio</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h1 className="font-heading text-4xl font-black mb-4">Finalizar Reserva</h1>
                <p className="text-muted-foreground">Complete o pagamento da taxa para garantir sua vaga.</p>
              </div>

              <div className="stat-card p-8">
                <Elements stripe={stripePromise}>
                  <CheckoutForm {...paymentData} tourId={id} />
                </Elements>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="p-6 rounded-3xl bg-muted/20 border border-border/50">
                <h2 className="font-heading text-xl font-bold mb-6">Por que pagar taxa?</h2>
                <div className="space-y-4">
                  {[
                    "Garante sua vaga imediatamente",
                    "Segurança para o guia se programar",
                    "Suporte Routa incluso",
                    "Cancelamento grátis até 7 dias"
                  ].map((text) => (
                    <div key={text} className="flex gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 flex items-start gap-4">
                <Info className="w-6 h-6 text-primary flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-bold text-primary mb-1">Transparência Total</p>
                  <p className="text-muted-foreground">O Routa retém apenas a taxa de reserva. O valor principal vai direto para o guia local, fortalecendo a economia da região.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Checkout;
