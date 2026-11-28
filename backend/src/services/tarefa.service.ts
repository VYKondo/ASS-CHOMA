import { TarefaRepository } from '../repositories/tarefas';
import { CriarTarefaInput } from '../models';

/**
 * Serviço de tarefas.
 * Regras de negócio: criar tarefa validando que o prazo não está no passado.
 */
export class TarefaService {
  constructor(private tarefaRepo: TarefaRepository) {}

  /**
   * Cria uma nova tarefa atribuída a um funcionário.
   * Valida que o prazo não é uma data passada antes de chamar o repositório.
   */
  async criar(fazendeiroId: number, dados: CriarTarefaInput): Promise<number> {
    // Valida que o prazo não está no passado
    const prazo = new Date(dados.prazo);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    if (prazo < hoje) {
      const erro: any = new Error('O prazo da tarefa não pode estar no passado');
      erro.codigo = 'PRAZO_INVALIDO';
      throw erro;
    }

    // Chama o repositório que executa a função criar_tarefa do banco
    return this.tarefaRepo.criar(fazendeiroId, dados);
  }

  /**
   * Lista todas as tarefas criadas por um fazendeiro.
   */
  async listarPorCriador(criadorId: number) {
    return this.tarefaRepo.listarPorCriador(criadorId);
  }

  /**
   * Lista todas as tarefas atribuídas a um funcionário.
   */
  async listarPorResponsavel(responsavelId: number) {
    return this.tarefaRepo.listarPorResponsavel(responsavelId);
  }
}
