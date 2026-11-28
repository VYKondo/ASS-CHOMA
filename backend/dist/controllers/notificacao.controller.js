"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificacaoController = void 0;
/**
 * Controlador de notificações.
 * Endpoint: GET /notificacoes
 */
class NotificacaoController {
    constructor(notificacaoService) {
        this.notificacaoService = notificacaoService;
    }
    /** Lista notificações do usuário logado */
    async listar(req, res) {
        const usuarioId = Number(req.usuario?.sub);
        const notificacoes = await this.notificacaoService.listarPorUsuario(usuarioId);
        res.status(200).json(notificacoes);
    }
}
exports.NotificacaoController = NotificacaoController;
