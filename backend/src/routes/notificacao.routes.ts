import { Router } from 'express';
import { NotificacaoController } from '../controllers/notificacao.controller';
import { NotificacaoService } from '../services/notificacao.service';
import { NotificacaoRepository } from '../repositories/notificacoes';
import { autenticar } from '../middlewares/auth';

/**
 * Rotas de notificações.
 * GET /notificacoes - listar notificações do usuário logado
 */
export function criarRotasNotificacao(
  notificacaoService: NotificacaoService
): Router {
  const router = Router();
  const controller = new NotificacaoController(notificacaoService);

  router.get('/notificacoes', autenticar, controller.listar.bind(controller));

  return router;
}
