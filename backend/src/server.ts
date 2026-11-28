import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool, testConnection } from './config/db';
import { criarRotasAuth } from './routes/auth.routes';
import { criarRotasTarefa } from './routes/tarefa.routes';
import { criarRotasFuncionario } from './routes/funcionario.routes';
import { criarRotasNotificacao } from './routes/notificacao.routes';
import { AuthService } from './services/auth.service';
import { TarefaService } from './services/tarefa.service';
import { FuncionarioService } from './services/funcionario.service';
import { NotificacaoService } from './services/notificacao.service';
import { UsuarioRepository } from './repositories/usuarios';
import { TarefaRepository } from './repositories/tarefas';
import { FuncionarioRepository } from './repositories/funcionarios';
import { NotificacaoRepository } from './repositories/notificacoes';
import { tratarErros } from './controllers/auth.controller';

dotenv.config();

const app = express();
const porta = Number(process.env.PORT) || 3000;

// CORS apenas para o frontend em http://localhost:5173
app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json());

// Injeção de dependência: repositories
const usuarioRepo = new UsuarioRepository(pool);
const tarefaRepo = new TarefaRepository(pool);
const funcionarioRepo = new FuncionarioRepository(pool);
const notificacaoRepo = new NotificacaoRepository(pool);

// Injeção de dependência: services
const authService = new AuthService(usuarioRepo);
const tarefaService = new TarefaService(tarefaRepo);
const funcionarioService = new FuncionarioService(funcionarioRepo);
const notificacaoService = new NotificacaoService(notificacaoRepo);

// Rotas da API (prefixo /api conforme especificação)
app.use('/api/auth', criarRotasAuth(authService));
app.use('/api/tarefas', criarRotasTarefa(tarefaService));
app.use('/api/funcionarios', criarRotasFuncionario(funcionarioService));
app.use('/api/notificacoes', criarRotasNotificacao(notificacaoService));

// Middleware de tratamento de erros (deve ser o último a ser registrado)
app.use(tratarErros);

// Inicia o servidor após testar a conexão com o banco
async function iniciar(): Promise<void> {
  try {
    await testConnection();
    app.listen(porta, () => {
      console.log(`Servidor rodando na porta ${porta}`);
    });
  } catch (erro) {
    console.error('Falha ao iniciar o servidor:', erro);
    process.exit(1);
  }
}

iniciar();

export { app };
