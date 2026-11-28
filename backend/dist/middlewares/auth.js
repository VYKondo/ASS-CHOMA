"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.autenticar = autenticar;
exports.exigirFazendeiro = exigirFazendeiro;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
/**
 * Middleware de autenticação.
 * Valida o JWT enviado no header Authorization: Bearer <token>.
 * Anexa os dados do usuário autenticado em req.usuario.
 */
function autenticar(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ mensagem: 'Token de acesso não fornecido' });
        return;
    }
    const token = authHeader.slice(7); // remove "Bearer "
    const segredo = process.env.JWT_SECRET;
    if (!segredo) {
        res.status(500).json({ mensagem: 'Configuração de JWT ausente no servidor' });
        return;
    }
    try {
        const decodificado = jsonwebtoken_1.default.verify(token, segredo);
        req.usuario = decodificado;
        next();
    }
    catch (erro) {
        res.status(401).json({ mensagem: 'Token inválido ou expirado' });
    }
}
/**
 * Middleware de autorização: exige que o usuário autenticado seja fazendeiro.
 * Retorna 403 se o perfil não for 'fazendeiro'.
 */
function exigirFazendeiro(req, res, next) {
    if (!req.usuario || req.usuario.perfil !== 'fazendeiro') {
        res.status(403).json({ mensagem: 'Acesso restrito a fazendeiros' });
        return;
    }
    next();
}
