import { Pool } from 'pg';
import { CriarTarefaInput, Tarefa, TarefaDetalhe } from '../models';

/**
 * Repositório de tarefas.
 * Usa a função de banco criar_tarefa para inserção e views para leitura detalhada.
 */
export class TarefaRepository {
  constructor(private pool: Pool) {}

  /**
   * Lista todas as tarefas criadas pelo fazendeiro logado, com detalhes do responsável.
   */
  async listarPorCriador(criadorId: number): Promise<TarefaDetalhe[]> {
    const resultado = await this.pool.query(
      `SELECT v.id, v.titulo, v.descricao, v.prazo, v.status, v.criador_id,
              v.responsavel_id, v.responsavel_nome, v.criado_em, v.atualizado_em
       FROM vw_tarefas_detalhe v
       WHERE v.criador_id = $1
       ORDER BY v.criado_em DESC`,
      [criadorId]
    );
    return resultado.rows.map(this.mapearTarefaDetalhe);
  }

  /**
   * Lista todas as tarefas atribuídas a um funcionário (pelo id do usuário funcionário).
   */
  async listarPorResponsavel(responsavelId: number): Promise<TarefaDetalhe[]> {
    const resultado = await this.pool.query(
      `SELECT v.id, v.titulo, v.descricao, v.prazo, v.status, v.criador_id,
              v.responsavel_id, v.responsavel_nome, v.criado_em, v.atualizado_em
       FROM vw_tarefas_detalhe v
       WHERE v.responsavel_id = $1
       ORDER BY v.criado_em DESC`,
      [responsavelId]
    );
    return resultado.rows.map(this.mapearTarefaDetalhe);
  }

  /**
   * Chama a função de banco criar_tarefa para criar uma nova tarefa.
   * Retorna o id da tarefa criada.
   */
  async criar(
    fazendeiroId: number,
    dados: CriarTarefaInput
  ): Promise<number> {
    const resultado = await this.pool.query(
      `SELECT criar_tarefa($1::integer, $2::varchar, $3::text, $4::date, $5::integer) AS id`,
      [
        fazendeiroId,
        dados.titulo,
        dados.descricao,
        dados.prazo,
        dados.responsavel_id,
      ]
    );
    return Number(resultado.rows[0].id);
  }

  private mapearTarefaDetalhe(linha: any): TarefaDetalhe {
    return {
      id: linha.id,
      titulo: linha.titulo,
      descricao: linha.descricao,
      prazo: new Date(linha.prazo),
      status: linha.status,
      criador_id: linha.criador_id,
      responsavel_id: linha.responsavel_id,
      criado_em: new Date(linha.criado_em),
      atualizado_em: new Date(linha.atualizado_em),
      responsavel_nome: linha.responsavel_nome,
    };
  }
}
