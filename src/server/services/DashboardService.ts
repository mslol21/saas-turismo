import prisma from '../prisma.ts';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export class DashboardService {
  async getStats(organizationId: string) {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const bookingsThisMonth = await prisma.booking.count({
      where: {
        tour: { organizationId },
        createdAt: { gte: firstDayOfMonth },
      },
    });

    const earnings = await prisma.booking.aggregate({
      _sum: { netAmount: true },
      where: {
        tour: { organizationId },
        status: 'CONFIRMED',
        createdAt: { gte: firstDayOfMonth },
      },
    });

    const reviews = await prisma.review.aggregate({
      _avg: { rating: true },
      where: {
        tour: { organizationId },
      },
    });

    return {
      bookingsThisMonth,
      earningsThisMonth: Number(earnings._sum.netAmount || 0),
      averageRating: Number(reviews._avg.rating || 0).toFixed(1),
      views: 0,
    };
  }

  async getUpcomingBookings(organizationId: string) {
    return prisma.booking.findMany({
      where: {
        tour: { organizationId },
        bookingDate: { gte: new Date() },
      },
      include: {
        tour: { select: { title: true } },
      },
      orderBy: { bookingDate: 'asc' },
      take: 5,
    });
  }

  async getTopTours(organizationId: string) {
    const tours = await prisma.tour.findMany({
      where: { organizationId },
      include: {
        _count: { select: { bookings: true } },
        reviews: { select: { rating: true } },
      },
      take: 5,
    });

    return tours.map(tour => {
      const avgRating = tour.reviews.length > 0
        ? tour.reviews.reduce((acc, r) => acc + r.rating, 0) / tour.reviews.length
        : 0;

      return {
        id: tour.id,
        name: tour.title,
        bookings: tour._count.bookings,
        rating: Number(avgRating).toFixed(1),
        price: Number(tour.price),
      };
    }).sort((a, b) => b.bookings - a.bookings);
  }

  async getChartData(organizationId: string) {
    const months = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      const name = format(date, 'MMM', { locale: ptBR });
      
      const monthEarnings = await prisma.booking.aggregate({
        _sum: { netAmount: true },
        where: {
          tour: { organizationId },
          status: 'CONFIRMED',
          createdAt: {
            gte: date,
            lt: nextMonth,
          },
        },
      });

      months.push({
        name,
        total: Number(monthEarnings._sum.netAmount || 0),
      });
    }

    return months;
  }
}

export const dashboardService = new DashboardService();
