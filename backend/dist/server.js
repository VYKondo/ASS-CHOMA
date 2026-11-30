"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
exports.criarApp = criarApp;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./config/db");
const auth_routes_1 = require("./routes/auth.routes");
const tarefa_routes_1 = require("./routes/tarefa.routes");
const funcionario_routes_1 = require("./routes/funcionario.routes");
const notificacao_routes_1 = require("./routes/notificacao.routes");
const auth_service_1 = require("./services/auth.service");
const tarefa_service_1 = require("./services/tarefa.service");
const funcionario_service_1 = require("./services/funcionario.service");
const notificacao_service_1 = require("./services/notificacao.service");
const usuarios_1 = require("./repositories/usuarios");
const tarefas_1 = require("./repositories/tarefas");
const funcionarios_1 = require("./repositories/funcionarios");
const notificacoes_1 = require("./repositories/notificacoes");
const auth_controller_1 = require("./controllers/auth.controller");
dotenv_1.default.config();
const porta = Number(process.env.PORT) || 3000;
function criarApp() {
    const app = (0, express_1.default)();
    // CORS com origem configurável via variável de ambiente
    const origemPermitida = process.env.CORS_ORIGIN || 'http://localhost:5173';
    app.use((0, cors_1.default)({
        origin: origemPermitida,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
    }));
    app.use(express_1.default.json());
    // Injeção de dependência: repositories
    const usuarioRepo = new usuarios_1.UsuarioRepository(db_1.pool);
    const tarefaRepo = new tarefas_1.TarefaRepository(db_1.pool);
    const funcionarioRepo = new funcionarios_1.FuncionarioRepository(db_1.pool);
    const notificacaoRepo = new notificacoes_1.NotificacaoRepository(db_1.pool);
    // Injeção de dependência: services
    const authService = new auth_service_1.AuthService(usuarioRepo);
    const tarefaService = new tarefa_service_1.TarefaService(tarefaRepo);
    const funcionarioService = new funcionario_service_1.FuncionarioService(funcionarioRepo);
    const notificacaoService = new notificacao_service_1.NotificacaoService(notificacaoRepo);
    // Rotas da API (prefixo /api conforme especificação)
    app.use('/api/auth', (0, auth_routes_1.criarRotasAuth)(authService));
    app.use('/api/tarefas', (0, tarefa_routes_1.criarRotasTarefa)(tarefaService));
    app.use('/api/funcionarios', (0, funcionario_routes_1.criarRotasFuncionario)(funcionarioService));
    app.use('/api/notificacoes', (0, notificacao_routes_1.criarRotasNotificacao)(notificacaoService));
    // Middleware de tratamento de erros (deve ser o último a ser registrado)
    app.use(auth_controller_1.tratarErros);
    return app;
}
const app = criarApp();
exports.app = app;
// Inicia o servidor apenas quando não estiver rodando no Vercel (serverless)
if (process.env.VERCEL !== '1') {
    async function iniciar() {
        try {
            await (0, db_1.testConnection)();
            app.listen(porta, () => {
                console.log(`Servidor rodando na porta ${porta}`);
            });
        }
        catch (erro) {
            console.error('Falha ao iniciar o servidor:', erro);
            process.exit(1);
        }
    }
    iniciar();
}
