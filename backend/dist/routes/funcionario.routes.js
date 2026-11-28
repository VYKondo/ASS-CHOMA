"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.criarRotasFuncionario = criarRotasFuncionario;
const express_1 = require("express");
const funcionario_controller_1 = require("../controllers/funcionario.controller");
const auth_1 = require("../middlewares/auth");
/**
 * Rotas de funcionários.
 * POST /funcionarios - criar funcionário (requer token + fazendeiro)
 * GET /funcionarios - listar funcionários da fazenda
 */
function criarRotasFuncionario(funcionarioService) {
    const router = (0, express_1.Router)();
    const controller = new funcionario_controller_1.FuncionarioController(funcionarioService);
    router.post('/funcionarios', auth_1.autenticar, auth_1.exigirFazendeiro, controller.cadastrar.bind(controller));
    router.get('/funcionarios', auth_1.autenticar, controller.listar.bind(controller));
    return router;
}
