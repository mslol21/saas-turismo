import prisma from '../prisma.ts';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { LoginInput, RegisterInput } from '../../shared/validators/index.ts';

const ACCESS_TOKEN_EXPIRES = '7d';
const REFRESH_TOKEN_EXPIRES_DAYS = 7;

export class AuthService {
  async register(input: RegisterInput & { role?: 'CUSTOMER' | 'ADMIN' | 'GUIDE' }) {
    const hashedPassword = await bcrypt.hash(input.password, 12);
    const role = input.role || (input.organizationName ? 'ADMIN' : 'CUSTOMER');

    return await prisma.$transaction(async (tx) => {
      let organizationId = null;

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

      const user = await tx.user.create({
        data: {
          email: input.email,
          passwordHash: hashedPassword,
          name: input.name,
          role: role as any,
          organizationId: organizationId,
        },
      });

      const accessToken = this.generateAccessToken(user);
      const refreshToken = await this.generateRefreshToken(user.id);

      return { 
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          organizationId: user.organizationId,
        },
        accessToken,
        refreshToken 
      };
    });
  }

  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: { organization: true },
    });

    if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
      throw new Error('Credenciais inválidas');
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user.id);

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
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
        jti: Math.random().toString(36).substring(7)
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
