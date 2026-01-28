import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middlewares/auth.ts';
import { TourInput } from '../../shared/validators/index.ts';

const prisma = new PrismaClient();

/**
 * Exemplo de como usar o Multi-tenancy nas consultas.
 * Em um sistema real, você pode estender o Prisma Client para injetar
 * automaticamente esses filtros (Prisma Client Extensions).
 */
export class TourService {
  /**
   * Lista apenas passeios da organização do usuário logado
   */
  async listMyTours(req: AuthRequest) {
    const organizationId = req.user?.organizationId;

    return await prisma.tour.findMany({
      where: {
        organizationId: organizationId, // Isolamento de tenant
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Cria um passeio garantindo o vínculo com o tenant correto
   */
  async createTour(req: AuthRequest, data: TourInput) {
    if (!req.user?.organizationId) throw new Error('Organização não identificada');

    return await prisma.tour.create({
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        highlights: data.highlights,
        price: data.price,
        duration: data.duration,
        maxCapacity: data.maxCapacity,
        minAge: data.minAge,
        organizationId: req.user.organizationId,
        images: {
          create: data.images?.map(url => ({
            url: url,
            isMain: false // O frontend pode definir qual é a principal depois
          }))
        }
      },
      include: {
        images: true
      }
    });
  }
}
