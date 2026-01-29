import { z } from "zod";

// --- AUTH SCHEMAS ---

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
});

export const registerSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z.string().min(8, "A senha deve ter pelo menos 8 caracteres"),
  organizationName: z.string().min(3, "Nome da organização inválido").optional(),
  role: z.enum(["CUSTOMER", "GUIDE", "ADMIN"]).optional(),
});

// --- TOUR SCHEMAS ---

export const tourSchema = z.object({
  title: z.string().min(10, "Título deve ter pelo menos 10 caracteres"),
  slug: z.string().regex(/^[a-z0-9-]+$/, "Slug inválido (apenas letras minúsculas, números e hífens)"),
  description: z.string().min(50, "A descrição deve ser detalhada (mín. 50 caracteres)"),
  highlights: z.array(z.string()).min(1, "Adicione pelo menos um destaque"),
  price: z.number().positive("O preço deve ser maior que zero"),
  duration: z.number().int().positive("A duração deve ser em minutos"),
  maxCapacity: z.number().int().positive("Capacidade máxima obrigatória"),
  minAge: z.number().int().nonnegative().optional(),
  images: z.array(z.string().url()).optional(), // URLs das imagens
  availability: z.array(z.object({
    date: z.string(),
    capacity: z.number().int().positive(),
  })).optional(),
});

export const updateTourSchema = tourSchema.partial();

// --- AVAILABILITY SCHEMAS ---

export const availabilitySchema = z.object({
  tourId: z.string().uuid(),
  date: z.string().datetime("Formato de data inválido (ISO 8601)"),
  capacity: z.number().int().positive(),
});

// --- BOOKING SCHEMAS ---

export const createBookingSchema = z.object({
  tourId: z.string().uuid(),
  bookingDate: z.string().datetime(),
  participants: z.number().int().min(1, "Pelo menos 1 participante"),
});

// --- ORGANIZATION SCHEMAS ---

export const updateOrgSettingsSchema = z.object({
  name: z.string().min(3).optional(),
  description: z.string().optional(),
  phone: z.string().optional(),
  timezone: z.string().default("UTC"),
  currency: z.string().length(3).default("BRL"),
  cancellationPolicy: z.string().optional(),
});

// --- TYPES ---

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type TourInput = z.infer<typeof tourSchema>;
export type AvailabilityInput = z.infer<typeof availabilitySchema>;
export type CreateBookingInput = z.infer<typeof createBookingSchema>;
export type UpdateOrgSettingsInput = z.infer<typeof updateOrgSettingsSchema>;
