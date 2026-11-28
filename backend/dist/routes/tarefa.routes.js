"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.criarRotasTarefa = criarRotasTarefa;
const express_1 = require("express");
const tarefa_controller_1 = require("../controllers/tarefa.controller");
const auth_1 = require("../middlewares/auth");
/**
 * Rotas de tarefas.
 * POST /tarefas - criar tarefa (requer token + fazendeiro)
 * GET /tarefas - listar tarefas do usuário logado
 */
function criarRotasTarefa(tarefaService) {
    const router = (0, express_1.Router)();
    const controller = new tarefa_controller_1.TarefaController(tarefaService);
    router.post('/tarefas', auth_1.autenticar, controller.criar.bind(controller));
    router.get('/tarefas', auth_1.autenticar, controller.listar.bind(controller));
    return router;
}
