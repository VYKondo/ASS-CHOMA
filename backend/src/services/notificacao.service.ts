import { NotificacaoRepository } from '../repositories/notificacoes';

/**
 * Serviço de notificações.
 */
export class NotificacaoService {
  constructor(private notificacaoRepo: NotificacaoRepository) {}

  /**
   * Lista as notificações de um usuário.
   */
  async listarPorUsuario(usuarioId: number) {
    return this.notificacaoRepo.listarPorUsuario(usuarioId);
  }

  /**
   * Marca uma notificação como lida.
   */
  async marcarComoLida(notificacaoId: number) {
    return this.notificacaoRepo.marcarComoLida(notificacaoId);
  }
}
