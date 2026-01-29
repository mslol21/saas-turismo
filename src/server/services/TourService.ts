import prisma from '../prisma.ts';
import { AuthRequest } from '../middlewares/auth.ts';
import { TourInput } from '../../shared/validators/index.ts';

export class TourService {
  async listMyTours(req: AuthRequest) {
    const organizationId = req.user?.organizationId;

    return await prisma.tour.findMany({
      where: {
        organizationId: organizationId,
      },
      include: {
        images: true,
        _count: { select: { reviews: true } }
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async listPublicTours() {
    return await prisma.tour.findMany({
      include: {
        organization: { select: { name: true, logo: true } },
        images: true,
        reviews: { select: { rating: true } },
        _count: { select: { reviews: true } }
      },
      orderBy: { createdAt: 'desc' },
    });
  }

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
            isMain: false
          }))
        },
        availability: {
          create: data.availability?.map(av => ({
            date: new Date(av.date),
            capacity: av.capacity
          }))
        }
      },
      include: {
        images: true,
        availability: true
      }
    });
  }

  async updateTour(req: AuthRequest, id: string, data: TourInput) {
    const organizationId = req.user?.organizationId;
    if (!organizationId) throw new Error('Organização não identificada');

    // Verificar se o tour pertence à organização
    const tour = await prisma.tour.findUnique({
      where: { id, organizationId }
    });

    if (!tour) throw new Error('Passeio não encontrado ou acesso negado');

    return await prisma.tour.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        description: data.description,
        highlights: data.highlights,
        price: data.price,
        duration: data.duration,
        maxCapacity: data.maxCapacity,
        minAge: data.minAge,
        // Simplificado: remove imagens e cria novas (ou logica mais complexa)
        images: {
          deleteMany: {},
          create: data.images?.map(url => ({ url, isMain: false }))
        },
        availability: {
          deleteMany: {},
          create: data.availability?.map(av => ({
            date: new Date(av.date),
            capacity: av.capacity
          }))
        }
      },
      include: {
        images: true,
        availability: true
      }
    });
  }

  async deleteTour(req: AuthRequest, id: string) {
    const organizationId = req.user?.organizationId;
    if (!organizationId) throw new Error('Organização não identificada');

    const tour = await prisma.tour.findUnique({
      where: { id, organizationId }
    });

    if (!tour) throw new Error('Passeio não encontrado ou acesso negado');

    return await prisma.tour.delete({
      where: { id }
    });
  }
}
