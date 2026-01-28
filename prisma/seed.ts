import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL,
    },
  },
});

async function main() {
  console.log('🌱 Iniciando o seed...');

  // 1. Limpar banco (opcional, cuidado em prod)
  // await prisma.booking.deleteMany();
  // await prisma.availability.deleteMany();
  // await prisma.tour.deleteMany();
  // await prisma.user.deleteMany();
  // await prisma.organization.deleteMany();

  // 2. Criar Organização
  const orgName = "Ribeirão Aventuras";
  const orgSlug = "ribeirao-aventuras";
  
  const org = await prisma.organization.upsert({
    where: { slug: orgSlug },
    update: {},
    create: {
      name: orgName,
      slug: orgSlug,
      plan: 'PRO',
    },
  });

  console.log(`🏢 Organização criada: ${org.name}`);

  // 3. Criar Usuário Guia
  const email = "guia@teste.com";
  const passwordHash = await bcrypt.hash("12345678", 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: "João Silva",
      passwordHash,
      role: 'ADMIN', // Admin da org
      organizationId: org.id,
    },
  });

  console.log(`👤 Usuário criado: ${user.email} (Senha: 12345678)`);

  // 4. Criar Passeios
  const toursData = [
    {
      title: "Trilha da Cachoeira Secreta",
      slug: "trilha-cachoeira-secreta",
      description: "Uma aventura inesquecível pela mata atlântica descobrindo quedas d'água escondidas. Inclui guia especializado e lanche natural.",
      price: 150.00,
      duration: 240, // 4 horas
      maxCapacity: 10,
      minAge: 12,
      highlights: ["Banho de cachoeira", "Trilha ecológica", "Fotografia natureza"],
      organizationId: org.id,
    },
    {
      title: "City Tour Histórico",
      slug: "city-tour-historico",
      description: "Conheça os principais pontos turísticos e históricos da cidade, com paradas em museus, teatros e o mercado municipal.",
      price: 80.00,
      duration: 180, // 3 horas
      maxCapacity: 20,
      minAge: 0,
      highlights: ["Centro histórico", "Degustação de café", "Arquitetura colonial"],
      organizationId: org.id,
    },
    {
      title: "Passeio Gastronômico Noturno",
      slug: "passeio-gastronomico",
      description: "Experimente os melhores sabores da cidade em um roteiro por bares e restaurantes premiados.",
      price: 200.00,
      duration: 240, 
      maxCapacity: 15,
      minAge: 18,
      highlights: ["Cervejas artesanais", "Comida de boteco", "Música ao vivo"],
      organizationId: org.id,
    },
  ];

  for (const t of toursData) {
    const tour = await prisma.tour.upsert({
      where: { 
        organizationId_slug: {
          organizationId: org.id,
          slug: t.slug 
        }
      },
      update: {},
      create: t,
    });
    console.log(`🗺️  Passeio criado: ${tour.title}`);
  }

  console.log('✅ Seed finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
