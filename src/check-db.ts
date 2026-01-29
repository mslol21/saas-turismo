import prisma from './server/prisma.ts';

async function check() {
  const id = 'fe7871f1-bda3-4271-8c3e-4fb9cf1adb8b';
  const tour = await prisma.tour.findUnique({ where: { id } });
  console.log("Tour found:", !!tour);
  if (tour) console.log("Tour title:", tour.title);
  
  const allTours = await prisma.tour.findMany({ select: { id: true, title: true } });
  console.log("All Tours:", allTours);
}

check();
