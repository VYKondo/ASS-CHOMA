"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioRepository = void 0;
/**
 * Repositório de usuários.
 * Todas as consultas usam SQL parametrizado para evitar injeção de SQL.
 */
class UsuarioRepository {
    constructor(pool) {
        this.pool = pool;
    }
    /**
     * Busca um usuário pelo email. Retorna null se não encontrar.
     */
    async buscarPorEmail(email) {
        const resultado = await this.pool.query('SELECT id, nome, email, senha_hash, perfil, ativo, criado_em FROM usuarios WHERE email = $1', [email.toLowerCase()]);
        if (resultado.rows.length === 0)
            return null;
        return this.mapearUsuario(resultado.rows[0]);
    }
    /**
     * Busca um usuário pelo id.
     */
    async buscarPorId(id) {
        const resultado = await this.pool.query('SELECT id, nome, email, senha_hash, perfil, ativo, criado_em FROM usuarios WHERE id = $1', [id]);
        if (resultado.rows.length === 0)
            return null;
        return this.mapearUsuario(resultado.rows[0]);
    }
    /**
     * Resolve o fazenda_id de um usuário com base no perfil.
     * Fazendeiros: fazenda_id vem da tabela fazendas (pelo fazendeiro_id).
     * Funcionários: fazenda_id vem da tabela funcionarios (pelo usuario_id).
     * Retorna null se não encontrar.
     */
    async buscarFazendaIdPorUsuario(id, perfil) {
        if (perfil === 'fazendeiro') {
            const resultado = await this.pool.query('SELECT id FROM fazendas WHERE fazendeiro_id = $1', [id]);
            if (resultado.rows.length === 0)
                return null;
            return Number(resultado.rows[0].id);
        }
        const resultado = await this.pool.query('SELECT fazenda_id FROM funcionarios WHERE usuario_id = $1', [id]);
        if (resultado.rows.length === 0)
            return null;
        return Number(resultado.rows[0].fazenda_id);
    }
    /**
     * Chama a função de banco cadastrar_usuario para criar um novo usuário.
     * Retorna o id do usuário criado.
     */
    async cadastrar(dados) {
        const resultado = await this.pool.query(`SELECT cadastrar_usuario($1, $2, $3, $4::perfil_acesso, $5) AS id`, [
            dados.nome,
            dados.email,
            dados.senha, // já vem com hash do service
            dados.perfil,
            dados.nome_fazenda ?? null,
        ]);
        return Number(resultado.rows[0].id);
    }
    mapearUsuario(linha) {
        return {
            id: linha.id,
            nome: linha.nome,
            email: linha.email,
            senha_hash: linha.senha_hash,
            perfil: linha.perfil,
            ativo: linha.ativo,
            criado_em: new Date(linha.criado_em),
        };
    }
}
exports.UsuarioRepository = UsuarioRepository;
