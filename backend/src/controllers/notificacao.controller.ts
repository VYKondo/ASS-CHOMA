import { Request, Response } from 'express';
import { NotificacaoService } from '../services/notificacao.service';

/**
 * Controlador de notificações.
 * Endpoint: GET /notificacoes
 */
export class NotificacaoController {
  constructor(private notificacaoService: NotificacaoService) {}

  /** Lista notificações do usuário logado */
  async listar(req: Request, res: Response): Promise<void> {
    const usuarioId = Number(req.usuario?.sub);
    const notificacoes = await this.notificacaoService.listarPorUsuario(usuarioId);
    res.status(200).json(notificacoes);
  }
}
