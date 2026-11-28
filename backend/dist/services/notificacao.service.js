"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificacaoService = void 0;
/**
 * Serviço de notificações.
 */
class NotificacaoService {
    constructor(notificacaoRepo) {
        this.notificacaoRepo = notificacaoRepo;
    }
    /**
     * Lista as notificações de um usuário.
     */
    async listarPorUsuario(usuarioId) {
        return this.notificacaoRepo.listarPorUsuario(usuarioId);
    }
    /**
     * Marca uma notificação como lida.
     */
    async marcarComoLida(notificacaoId) {
        return this.notificacaoRepo.marcarComoLida(notificacaoId);
    }
}
exports.NotificacaoService = NotificacaoService;
