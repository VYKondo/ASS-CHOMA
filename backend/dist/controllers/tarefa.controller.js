"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TarefaController = void 0;
/**
 * Controlador de tarefas.
 * Endpoints: POST /tarefas, GET /tarefas
 */
class TarefaController {
    constructor(tarefaService) {
        this.tarefaService = tarefaService;
    }
    /** Cria uma nova tarefa (apenas fazendeiro) */
    async criar(req, res, next) {
        try {
            const dados = req.body;
            const fazendeiroId = Number(req.usuario?.sub);
            if (!fazendeiroId) {
                res.status(401).json({ mensagem: 'Não autenticado' });
                return;
            }
            const id = await this.tarefaService.criar(fazendeiroId, dados);
            res.status(201).json({ id, mensagem: 'Tarefa criada com sucesso' });
        }
        catch (erro) {
            if (erro.codigo === 'PRAZO_INVALIDO') {
                res.status(422).json({ mensagem: erro.message });
                return;
            }
            next(erro);
        }
    }
    /** Lista tarefas criadas pelo usuário logado */
    async listar(req, res) {
        const usuarioId = Number(req.usuario?.sub);
        const tarefas = await this.tarefaService.listarPorCriador(usuarioId);
        res.status(200).json(tarefas);
    }
}
exports.TarefaController = TarefaController;
