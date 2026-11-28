"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.criarRotasNotificacao = criarRotasNotificacao;
const express_1 = require("express");
const notificacao_controller_1 = require("../controllers/notificacao.controller");
const auth_1 = require("../middlewares/auth");
/**
 * Rotas de notificações.
 * GET /notificacoes - listar notificações do usuário logado
 */
function criarRotasNotificacao(notificacaoService) {
    const router = (0, express_1.Router)();
    const controller = new notificacao_controller_1.NotificacaoController(notificacaoService);
    router.get('/notificacoes', auth_1.autenticar, controller.listar.bind(controller));
    return router;
}
