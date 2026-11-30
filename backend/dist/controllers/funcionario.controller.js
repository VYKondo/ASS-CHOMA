"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuncionarioController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const SALT_ROUNDS = 10;
/**
 * Controlador de funcionários.
 * Endpoints: POST /funcionarios, GET /funcionarios
 */
class FuncionarioController {
    constructor(funcionarioService) {
        this.funcionarioService = funcionarioService;
    }
    /** Cadastra um novo funcionário (apenas fazendeiro) */
    async cadastrar(req, res, next) {
        try {
            const dados = req.body;
            const fazendeiroId = Number(req.usuario?.sub);
            if (!fazendeiroId) {
                res.status(401).json({ mensagem: 'Não autenticado' });
                return;
            }
            // Gera hash da senha antes de passar ao service
            const senhaHash = await bcryptjs_1.default.hash(dados.senha, SALT_ROUNDS);
            const id = await this.funcionarioService.cadastrar(fazendeiroId, {
                ...dados,
                senha: senhaHash,
            });
            res.status(201).json({ id, mensagem: 'Funcionário cadastrado com sucesso' });
        }
        catch (erro) {
            if (erro.codigo === 'EMAIL_DUPLICADO') {
                res.status(409).json({ mensagem: 'E-mail já cadastrado' });
                return;
            }
            next(erro);
        }
    }
    /** Lista funcionários da fazenda do fazendeiro logado */
    async listar(req, res) {
        const fazendaId = Number(req.usuario?.fazenda_id);
        if (!fazendaId) {
            res.status(400).json({ mensagem: 'Fazenda não identificada para o usuário logado' });
            return;
        }
        const funcionarios = await this.funcionarioService.listarPorFazenda(fazendaId);
        res.status(200).json(funcionarios);
    }
}
exports.FuncionarioController = FuncionarioController;
