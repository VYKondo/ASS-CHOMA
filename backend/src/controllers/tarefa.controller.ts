import { Request, Response, NextFunction } from 'express';
import { TarefaService } from '../services/tarefa.service';
import { CriarTarefaInput } from '../models';

/**
 * Controlador de tarefas.
 * Endpoints: POST /tarefas, GET /tarefas
 */
export class TarefaController {
  constructor(private tarefaService: TarefaService) {}

  /** Cria uma nova tarefa (apenas fazendeiro) */
  async criar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dados = req.body as CriarTarefaInput;
      const fazendeiroId = Number(req.usuario?.sub);

      if (!fazendeiroId) {
        res.status(401).json({ mensagem: 'Não autenticado' });
        return;
      }

      const id = await this.tarefaService.criar(fazendeiroId, dados);
      res.status(201).json({ id, mensagem: 'Tarefa criada com sucesso' });
    } catch (erro: any) {
      if (erro.codigo === 'PRAZO_INVALIDO') {
        res.status(422).json({ mensagem: erro.message });
        return;
      }
      next(erro);
    }
  }

  /** Lista tarefas criadas pelo usuário logado */
  async listar(req: Request, res: Response): Promise<void> {
    const usuarioId = Number(req.usuario?.sub);
    const tarefas = await this.tarefaService.listarPorCriador(usuarioId);
    res.status(200).json(tarefas);
  }
}
