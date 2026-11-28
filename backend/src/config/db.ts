import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Pool de conexões PostgreSQL configurado com a variável de ambiente DATABASE_URL.
 * Todas as consultas do banco devem usar este pool.
 */
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Testa a conexão com o banco de dados.
 * Útil para verificar se o banco está acessível ao iniciar a aplicação.
 */
export async function testConnection(): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
  } finally {
    client.release();
  }
}
