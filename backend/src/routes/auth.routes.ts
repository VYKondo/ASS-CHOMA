import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { AuthService } from '../services/auth.service';
import { UsuarioRepository } from '../repositories/usuarios';
import { autenticar } from '../middlewares/auth';

/**
 * Rotas de autenticação.
 * POST /auth/cadastro - cadastro de usuário
 * POST /auth/login - login
 * GET /auth/me - dados do usuário logado (requer token)
 */
export function criarRotasAuth(
  authService: AuthService
): Router {
  const router = Router();
  const controller = new AuthController(authService);

  router.post('/cadastro', controller.cadastro.bind(controller));
  router.post('/login', controller.login.bind(controller));
  router.get('/me', autenticar, controller.me.bind(controller));

  return router;
}
