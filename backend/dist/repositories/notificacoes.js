"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificacaoRepository = void 0;
/**
 * Repositório de notificações.
 */
class NotificacaoRepository {
    constructor(pool) {
        this.pool = pool;
    }
    /**
     * Lista as notificações de um usuário, ordenadas da mais recente para a mais antiga.
     */
    async listarPorUsuario(usuarioId) {
        const resultado = await this.pool.query(`SELECT id, usuario_id, tarefa_id, mensagem, lida, criada_em
       FROM notificacoes
       WHERE usuario_id = $1
       ORDER BY criada_em DESC`, [usuarioId]);
        return resultado.rows.map(this.mapearNotificacao);
    }
    /**
     * Marca uma notificação como lida.
     */
    async marcarComoLida(notificacaoId) {
        await this.pool.query(`UPDATE notificacoes SET lida = TRUE WHERE id = $1`, [notificacaoId]);
    }
    mapearNotificacao(linha) {
        return {
            id: linha.id,
            usuario_id: linha.usuario_id,
            tarefa_id: linha.tarefa_id,
            mensagem: linha.mensagem,
            lida: linha.lida,
            criada_em: new Date(linha.criada_em),
        };
    }
}
exports.NotificacaoRepository = NotificacaoRepository;
