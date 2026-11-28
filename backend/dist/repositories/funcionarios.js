"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuncionarioRepository = void 0;
/**
 * Repositório de funcionários.
 * Usa a função de banco cadastrar_funcionario para inserção e a view vw_funcionarios_fazenda para leitura.
 */
class FuncionarioRepository {
    constructor(pool) {
        this.pool = pool;
    }
    /**
     * Lista funcionários ativos vinculados à fazenda do fazendeiro logado.
     */
    async listarPorFazenda(fazendaId) {
        const resultado = await this.pool.query(`SELECT funcionario_id, fazenda_id, usuario_id, nome, email, cargo, ativo
       FROM vw_funcionarios_fazenda
       WHERE fazenda_id = $1
       ORDER BY nome`, [fazendaId]);
        return resultado.rows.map(this.mapearFuncionario);
    }
    /**
     * Chama a função de banco cadastrar_funcionario para criar um novo funcionário.
     * O parâmetro p_fazendeiro_id é o id do fazendeiro logado.
     */
    async cadastrar(fazendeiroId, dados) {
        const resultado = await this.pool.query(`SELECT cadastrar_funcionario($1, $2, $3, $4, $5, $6) AS id`, [
            fazendeiroId,
            dados.nome,
            dados.email,
            dados.senha, // já vem com hash do service
            dados.cargo ?? null,
            dados.telefone ?? null,
        ]);
        return Number(resultado.rows[0].id);
    }
    mapearFuncionario(linha) {
        return {
            funcionario_id: linha.funcionario_id,
            fazenda_id: linha.fazenda_id,
            usuario_id: linha.usuario_id,
            nome: linha.nome,
            email: linha.email,
            cargo: linha.cargo,
            ativo: linha.ativo,
        };
    }
}
exports.FuncionarioRepository = FuncionarioRepository;
