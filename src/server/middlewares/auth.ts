import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
    organizationId?: string;
  };
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token de acesso não fornecido' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret') as { sub: string; role: string; organizationId?: string };
    req.user = {
      id: decoded.sub,
      role: decoded.role,
      organizationId: decoded.organizationId,
    };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido ou expirado' });
  }
};

/**
 * Middleware para garantir que o usuário pertence a uma organização
 * e injetar o filtro nas rotas subsequentes.
 */
export const tenantMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user?.organizationId && req.user?.role !== 'SUPERADMIN') {
    return res.status(403).json({ error: 'Acesso negado: Organização não identificada' });
  }
  
  next();
};

/**
 * RBAC: Restringe acesso por papel
 */
export const roleGuard = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Você não tem permissão para esta ação' });
    }
    next();
  };
};
