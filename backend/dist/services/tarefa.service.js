"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TarefaService = void 0;
/**
 * Serviço de tarefas.
 * Regras de negócio: criar tarefa validando que o prazo não está no passado.
 */
class TarefaService {
    constructor(tarefaRepo) {
        this.tarefaRepo = tarefaRepo;
    }
    /**
     * Cria uma nova tarefa atribuída a um funcionário.
     * Valida que o prazo não é uma data passada antes de chamar o repositório.
     */
    async criar(fazendeiroId, dados) {
        // Valida que o prazo não está no passado
        const prazo = new Date(dados.prazo);
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);
        if (prazo < hoje) {
            const erro = new Error('O prazo da tarefa não pode estar no passado');
            erro.codigo = 'PRAZO_INVALIDO';
            throw erro;
        }
        // Chama o repositório que executa a função criar_tarefa do banco
        return this.tarefaRepo.criar(fazendeiroId, dados);
    }
    /**
     * Lista todas as tarefas criadas por um fazendeiro.
     */
    async listarPorCriador(criadorId) {
        return this.tarefaRepo.listarPorCriador(criadorId);
    }
    /**
     * Lista todas as tarefas atribuídas a um funcionário.
     */
    async listarPorResponsavel(responsavelId) {
        return this.tarefaRepo.listarPorResponsavel(responsavelId);
    }
}
exports.TarefaService = TarefaService;
