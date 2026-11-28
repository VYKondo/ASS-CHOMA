import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { TokenPayload } from '../models';

/**
 * Middleware de autenticação.
 * Valida o JWT enviado no header Authorization: Bearer <token>.
 * Anexa os dados do usuário autenticado em req.usuario.
 */
export function autenticar(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ mensagem: 'Token de acesso não fornecido' });
    return;
  }

  const token = authHeader.slice(7); // remove "Bearer "
  const segredo = process.env.JWT_SECRET;

  if (!segredo) {
    res.status(500).json({ mensagem: 'Configuração de JWT ausente no servidor' });
    return;
  }

  try {
    const decodificado = jwt.verify(token, segredo) as unknown as TokenPayload;
    req.usuario = decodificado;
    next();
  } catch (erro) {
    res.status(401).json({ mensagem: 'Token inválido ou expirado' });
  }
}

/**
 * Middleware de autorização: exige que o usuário autenticado seja fazendeiro.
 * Retorna 403 se o perfil não for 'fazendeiro'.
 */
export function exigirFazendeiro(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (!req.usuario || req.usuario.perfil !== 'fazendeiro') {
    res.status(403).json({ mensagem: 'Acesso restrito a fazendeiros' });
    return;
  }
  next();
}
