import prisma from '../prisma.ts';
import { AuthRequest } from '../middlewares/auth.ts';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock', {
  apiVersion: '2025-01-27.acacia' as any,
});

export class BookingService {
  private readonly RESERVATION_FEE_PERCENT = 0.20;

  async createPaymentIntent(req: AuthRequest, data: { tourId: string; participants: number; bookingDate?: string }) {
    console.log("DEBUG - Início createPaymentIntent:", data);
    
    const tour = await prisma.tour.findUnique({
      where: { id: data.tourId },
    });

    if (!tour) {
      console.log("DEBUG - Tour não encontrado:", data.tourId);
      throw new Error('Passeio não encontrado');
    }

    // Se informou a data, validar disponibilidade e capacidade
    if (data.bookingDate) {
      const date = new Date(data.bookingDate);
      const availability = await prisma.availability.findFirst({
        where: { tourId: data.tourId, date: date }
      });

      if (!availability) throw new Error('Horário não disponível');

      const totalBooked = await prisma.booking.aggregate({
        where: { tourId: data.tourId, bookingDate: date, status: 'CONFIRMED' },
        _sum: { participants: true }
      });

      const bookedCount = totalBooked._sum.participants || 0;
      if (bookedCount + data.participants > availability.capacity) {
        throw new Error('Não há vagas suficientes para este horário');
      }
    }

    const totalAmount = Number(tour.price) * data.participants;
    const reservationFee = totalAmount * this.RESERVATION_FEE_PERCENT;

    const isMock = !process.env.STRIPE_SECRET_KEY || 
                   process.env.STRIPE_SECRET_KEY === 'sk_test_mock' ||
                   process.env.STRIPE_SECRET_KEY === 'undefined' ||
                   process.env.STRIPE_SECRET_KEY.includes('...');

    if (isMock) {
      console.log("⚠️ Stripe Key não configurada. Entrando em modo de simulação.");
      return {
        clientSecret: "pi_mock_secret_" + Math.random().toString(36).substring(7),
        reservationFee,
        totalAmount,
        amountToPayGuide: totalAmount - reservationFee,
        isMock: true
      };
    }

    const amountInCents = Math.round(reservationFee * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: 'brl',
      metadata: {
        tourId: data.tourId,
        participants: data.participants.toString(),
        userId: req.user?.id || '',
        totalAmount: totalAmount.toString(),
        bookingDate: data.bookingDate || '',
      },
    });

    return {
      clientSecret: paymentIntent.client_secret,
      reservationFee,
      totalAmount,
      amountToPayGuide: totalAmount - reservationFee,
    };
  }

  async confirmBooking(req: AuthRequest, data: { 
    tourId: string; 
    bookingDate: string; 
    participants: number;
    paymentIntentId: string;
  }) {
    const customerId = req.user?.id;
    if (!customerId) throw new Error('Usuário não autenticado');

    const tour = await prisma.tour.findUnique({
      where: { id: data.tourId },
    });

    if (!tour) throw new Error('Passeio não encontrado');

    // Validação final de capacidade
    const date = new Date(data.bookingDate);
    console.log("DEBUG - Confirmando para data:", date.toISOString(), "TourId:", data.tourId);
    
    const availability = await prisma.availability.findFirst({
      where: { tourId: data.tourId, date: date }
    });

    if (!availability) {
      const allAvail = await prisma.availability.findMany({ where: { tourId: data.tourId } });
      console.log("DEBUG - Disponibilidade não encontrada. Disponíveis:", allAvail.map(a => a.date.toISOString()));
      throw new Error('Data não disponível');
    }

    const totalBooked = await prisma.booking.aggregate({
      where: { tourId: data.tourId, bookingDate: date, status: 'CONFIRMED' },
      _sum: { participants: true }
    });

    const bookedCount = totalBooked._sum.participants || 0;
    console.log("DEBUG - Lotação atual:", bookedCount, "Novos:", data.participants, "Capacidade:", availability.capacity);
    if (bookedCount + data.participants > availability.capacity) {
      throw new Error('Esgotado: Não há vagas suficientes');
    }

    if (!data.paymentIntentId.startsWith('pi_mock_secret_')) {
      const paymentIntent = await stripe.paymentIntents.retrieve(data.paymentIntentId);
      if (paymentIntent.status !== 'succeeded') {
        throw new Error('Pagamento não confirmado');
      }
    } else {
      console.log("✅ Confirmando reserva em modo MOCK.");
    }

    const totalAmount = Number(tour.price) * data.participants;
    const reservationFee = totalAmount * this.RESERVATION_FEE_PERCENT;

    return await prisma.booking.create({
      data: {
        shortId: Math.random().toString(36).substring(2, 9).toUpperCase(),
        tourId: data.tourId,
        customerId,
        bookingDate: date,
        participants: data.participants,
        totalAmount,
        commissionAmount: reservationFee,
        netAmount: totalAmount - reservationFee,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        paymentIntentId: data.paymentIntentId,
      },
      include: {
        tour: {
          include: {
            organization: true,
            images: true
          }
        }
      }
    });
  }

  async listMyBookings(req: AuthRequest) {
    const customerId = req.user?.id;
    if (!customerId) throw new Error('Usuário não autenticado');

    return await prisma.booking.findMany({
      where: { customerId },
      include: {
        tour: {
          include: {
            organization: true,
            images: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}
