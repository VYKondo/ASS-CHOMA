"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.criarRotasAuth = criarRotasAuth;
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_1 = require("../middlewares/auth");
/**
 * Rotas de autenticação.
 * POST /auth/cadastro - cadastro de usuário
 * POST /auth/login - login
 * GET /auth/me - dados do usuário logado (requer token)
 */
function criarRotasAuth(authService) {
    const router = (0, express_1.Router)();
    const controller = new auth_controller_1.AuthController(authService);
    router.post('/cadastro', controller.cadastro.bind(controller));
    router.post('/login', controller.login.bind(controller));
    router.get('/me', auth_1.autenticar, controller.me.bind(controller));
    return router;
}
