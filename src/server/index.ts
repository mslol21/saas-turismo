import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { AuthService } from './services/AuthService.ts';
import { TourService } from './services/TourService.ts';
import { authMiddleware, tenantMiddleware, roleGuard } from './middlewares/auth.ts';
import { loginSchema, registerSchema, tourSchema } from '../shared/validators/index.ts';

const app = express();
const authService = new AuthService();
const tourService = new TourService();

// --- MIDDLEWARES GERAIS ---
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
    const tour = await tourService.createTour(req, validatedData);
    res.status(201).json(tour);
  } catch (error) {
    const err = error as any;
    res.status(400).json({ error: err.errors || err.message });
  }
});

// --- INICIALIZAÇÃO ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 SaaS API rodando em http://localhost:${PORT}`);
  console.log(`🔒 Multi-tenancy ativo e protegido.`);
});
