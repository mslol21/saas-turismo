import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { AuthService } from './services/AuthService.ts';
import { TourService } from './services/TourService.ts';
import { BookingService } from './services/BookingService.ts';
import { dashboardService } from './services/DashboardService.ts';
import { authMiddleware, tenantMiddleware, roleGuard } from './middlewares/auth.ts';
import { loginSchema, registerSchema, tourSchema } from '../shared/validators/index.ts';
import prisma from './prisma.ts';

const app = express();
const authService = new AuthService();
const tourService = new TourService();
const bookingService = new BookingService();

// --- MIDDLEWARES GERAIS ---
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});
app.use(helmet()); // Segurança de Headers HTTP
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:8080',
    'http://localhost:8081',
    'http://localhost:8082',
    process.env.CLIENT_URL || ''
  ].filter(Boolean),
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Rate Limiting para evitar força bruta
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100 // limite de 100 requisições por IP
});
app.use('/api', limiter);

// --- ROTAS DE AUTENTICAÇÃO (PÚBLICAS) ---

app.post('/api/auth/register', async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const result = await authService.register(validatedData);
    res.status(201).json(result);
  } catch (error) {
    const err = error as any;
    console.error("DEBUG - Register Error:", err);
    res.status(400).json({ error: err.errors || err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await authService.login(validatedData);
    
    // Refresh Token em HttpOnly Cookie para segurança
    res.cookie('refreshToken', result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 dias
    });

    res.json({ user: result.user, accessToken: result.accessToken });
  } catch (error) {
    const err = error as Error;
    console.error("DEBUG - Login Error:", err);
    res.status(401).json({ error: err.message });
  }
});

// --- ROTAS DO TENANT (PROTEGIDAS) ---

// Aplicar auth e tenant middleware em todas as rotas abaixo
app.use('/api/my-tours', authMiddleware, tenantMiddleware);

app.get('/api/my-tours', async (req, res) => {
  try {
    const tours = await tourService.listMyTours(req);
    res.json(tours);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/my-tours', roleGuard(['ADMIN', 'GUIDE']), async (req, res) => {
  try {
    const validatedData = tourSchema.parse(req.body);
    const tour = await tourService.createTour(req as any, validatedData);
    res.status(201).json(tour);
  } catch (error) {
    const err = error as any;
    res.status(400).json({ error: err.errors || err.message });
  }
});

app.put('/api/my-tours/:id', roleGuard(['ADMIN', 'GUIDE']), async (req, res) => {
  try {
    const validatedData = tourSchema.parse(req.body);
    const tour = await tourService.updateTour(req as any, req.params.id, validatedData);
    res.json(tour);
  } catch (error) {
    const err = error as any;
    res.status(400).json({ error: err.errors || err.message });
  }
});

app.delete('/api/my-tours/:id', roleGuard(['ADMIN', 'GUIDE']), async (req, res) => {
  try {
    await tourService.deleteTour(req as any, req.params.id);
    res.status(204).send();
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/tours', async (req, res) => {
  try {
    const tours = await tourService.listPublicTours();
    res.json(tours);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/tours/:id', async (req, res) => {
  try {
    const tour = await prisma.tour.findUnique({
      where: { id: req.params.id },
      include: {
        organization: { select: { name: true, logo: true, description: true } },
        images: true,
        availability: true,
        reviews: {
          include: { user: { select: { name: true } } }
        },
        _count: { select: { reviews: true, bookings: true } }
      }
    });
    
    if (!tour) return res.status(404).json({ error: 'Passeio não encontrado' });

    // Buscar todas as reservas para este passeio para calcular vagas restantes
    const bookings = await prisma.booking.findMany({
      where: { tourId: tour.id, status: 'CONFIRMED' },
      select: { bookingDate: true, participants: true }
    });

    const availabilityWithRemaining = tour.availability.map(av => {
      const bookedOnDate = bookings
        .filter(b => b.bookingDate.getTime() === av.date.getTime())
        .reduce((sum, b) => sum + b.participants, 0);
      
      return {
        ...av,
        remainingCapacity: av.capacity - bookedOnDate
      };
    });

    res.json({ ...tour, availability: availabilityWithRemaining });
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

// --- ROTAS DE RESERVAS (PROTEGIDAS) ---
app.post('/api/bookings/create-payment-intent', authMiddleware, async (req, res) => {
  try {
    const result = await bookingService.createPaymentIntent(req as any, req.body);
    res.json(result);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/bookings/confirm', authMiddleware, async (req, res) => {
  try {
    const booking = await bookingService.confirmBooking(req as any, req.body);
    res.status(201).json(booking);
  } catch (error) {
    const err = error as Error;
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/bookings/my', authMiddleware, async (req, res) => {
  try {
    const bookings = await bookingService.listMyBookings(req as any);
    res.json(bookings);
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/dashboard', authMiddleware, tenantMiddleware, async (req: any, res) => {
  try {
    const orgId = req.user.organizationId;
    const stats = await dashboardService.getStats(orgId);
    const bookings = await dashboardService.getUpcomingBookings(orgId);
    const tours = await dashboardService.getTopTours(orgId);
    const chart = await dashboardService.getChartData(orgId);
    
    res.json({ stats, bookings, tours, chart });
  } catch (error) {
    const err = error as Error;
    res.status(500).json({ error: err.message });
  }
});

// --- GLOBAL ERROR HANDLER ---
app.use((err: any, req: any, res: any, next: any) => {
  console.error("💥 GLOBAL ERROR:", err);
  res.status(500).json({ error: err.message || 'Erro interno do servidor' });
});

// --- INICIALIZAÇÃO ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 SaaS API rodando em http://localhost:${PORT}`);
  console.log(`🔒 Multi-tenancy ativo e protegido.`);
});
