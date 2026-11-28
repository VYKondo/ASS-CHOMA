"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.testConnection = testConnection;
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
/**
 * Pool de conexões PostgreSQL configurado com a variável de ambiente DATABASE_URL.
 * Todas as consultas do banco devem usar este pool.
 */
exports.pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
/**
 * Testa a conexão com o banco de dados.
 * Útil para verificar se o banco está acessível ao iniciar a aplicação.
 */
async function testConnection() {
    const client = await exports.pool.connect();
    try {
        await client.query('SELECT 1');
    }
    finally {
        client.release();
    }
}
