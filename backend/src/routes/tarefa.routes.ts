import { Router } from 'express';
import { TarefaController } from '../controllers/tarefa.controller';
import { TarefaService } from '../services/tarefa.service';
import { TarefaRepository } from '../repositories/tarefas';
import { autenticar } from '../middlewares/auth';

/**
 * Rotas de tarefas.
 * POST /tarefas - criar tarefa (requer token + fazendeiro)
 * GET /tarefas - listar tarefas do usuário logado
 */
export function criarRotasTarefa(
  tarefaService: TarefaService
): Router {
  const router = Router();
  const controller = new TarefaController(tarefaService);

  router.post('/tarefas', autenticar, controller.criar.bind(controller));
  router.get('/tarefas', autenticar, controller.listar.bind(controller));

  return router;
}
