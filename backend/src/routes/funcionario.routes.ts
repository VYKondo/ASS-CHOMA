import { Router } from 'express';
import { FuncionarioController } from '../controllers/funcionario.controller';
import { FuncionarioService } from '../services/funcionario.service';
import { FuncionarioRepository } from '../repositories/funcionarios';
import { autenticar, exigirFazendeiro } from '../middlewares/auth';

/**
 * Rotas de funcionários.
 * POST /funcionarios - criar funcionário (requer token + fazendeiro)
 * GET /funcionarios - listar funcionários da fazenda
 */
export function criarRotasFuncionario(
  funcionarioService: FuncionarioService
): Router {
  const router = Router();
  const controller = new FuncionarioController(funcionarioService);

  router.post(
    '/',
    autenticar,
    exigirFazendeiro,
    controller.cadastrar.bind(controller)
  );
  router.get(
    '/',
    autenticar,
    controller.listar.bind(controller)
  );

  return router;
}
