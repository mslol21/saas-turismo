import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { LoginInput, RegisterInput } from '../../shared/validators/index.ts';

const prisma = new PrismaClient();

const ACCESS_TOKEN_EXPIRES = '15m';
const REFRESH_TOKEN_EXPIRES_DAYS = 7;

export class AuthService {
  async register(input: RegisterInput & { role?: 'CUSTOMER' | 'ADMIN' }) {
    const hashedPassword = await bcrypt.hash(input.password, 12);
    const role = input.role || (input.organizationName ? 'ADMIN' : 'CUSTOMER');

    // Transação para garantir que ambos sejam criados ou nenhum
    return await prisma.$transaction(async (tx) => {
      let organizationId = null;

      // 1. Criar a Organização apenas se houver nome (fluxo de Guia)
      if (input.organizationName) {
        const org = await tx.organization.create({
          data: {
            name: input.organizationName,
            slug: input.organizationName.toLowerCase().replace(/\s+/g, '-'),
            plan: 'FREE',
          },
        });
        organizationId = org.id;
      }

      // 2. Criar o Usuário
      const user = await tx.user.create({
        data: {
          email: input.email,
          passwordHash: hashedPassword,
          name: input.name,
          role: role as any,
          organizationId: organizationId,
        },
      });

      return { user };
    });
  }

  /**
   * Realiza login e gera tokens
   */
  async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      include: { organization: true },
    });

    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      throw new Error('Credenciais inválidas');
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user.id);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
      },
      accessToken,
      refreshToken,
    };
  }

  private generateAccessToken(user: { id: string; role: string; organizationId: string | null }) {
    return jwt.sign(
      { 
        sub: user.id, 
        role: user.role, 
        organizationId: user.organizationId 
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: ACCESS_TOKEN_EXPIRES }
    );
  }

  private async generateRefreshToken(userId: string) {
    const token = jwt.sign(
      { 
        sub: userId,
        jti: crypto.randomUUID() // Garante unicidade mesmo se gerado no mesmo milissegundo
      },
      process.env.JWT_REFRESH_SECRET || 'refresh_secret',
      { expiresIn: `${REFRESH_TOKEN_EXPIRES_DAYS}d` }
    );

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRES_DAYS);

    await prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt,
      },
    });

    return token;
  }
}
