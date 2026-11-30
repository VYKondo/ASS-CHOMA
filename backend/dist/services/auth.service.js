"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SALT_ROUNDS = 10;
const JWT_EXPIRES_IN = '8h';
/**
 * Serviço de autenticação.
 * Regras de negócio: cadastro de usuário e login.
 */
class AuthService {
    constructor(usuarioRepo) {
        this.usuarioRepo = usuarioRepo;
    }
    /**
     * Cadastra um novo usuário no sistema.
     * Gera o hash da senha com bcrypt (10 rounds) e chama a função cadastrar_usuario do banco.
     * Retorna os dados públicos do usuário cadastrado.
     */
    async cadastrar(dados) {
        // Verifica se o email já está em uso
        const existente = await this.usuarioRepo.buscarPorEmail(dados.email);
        if (existente) {
            const erro = new Error('E-mail já cadastrado');
            erro.codigo = 'EMAIL_DUPLICADO';
            throw erro;
        }
        // Gera hash da senha
        const senhaHash = await bcryptjs_1.default.hash(dados.senha, SALT_ROUNDS);
        // Chama a função do banco para criar o usuário
        const id = await this.usuarioRepo.cadastrar({
            ...dados,
            senha: senhaHash,
        });
        // Busca o usuário criado para retornar dados públicos
        const usuario = await this.usuarioRepo.buscarPorId(id);
        if (!usuario) {
            throw new Error('Erro ao buscar usuário após cadastro');
        }
        const fazendaId = await this.usuarioRepo.buscarFazendaIdPorUsuario(id, dados.perfil);
        usuario.fazenda_id = fazendaId;
        return this.paraPublico(usuario);
    }
    /**
     * Autentica um usuário por email e senha.
     * Gera um JWT válido por 8 horas contendo id, email, perfil e fazenda_id.
     * Retorna os dados públicos do usuário e o token.
     */
    async login(dados) {
        const usuario = await this.usuarioRepo.buscarPorEmail(dados.email);
        if (!usuario) {
            const erro = new Error('Credenciais inválidas');
            erro.codigo = 'CREDENCIAIS_INVALIDAS';
            throw erro;
        }
        // Compara a senha informada com o hash armazenado
        const senhaValida = await bcryptjs_1.default.compare(dados.senha, usuario.senha_hash);
        if (!senhaValida) {
            const erro = new Error('Credenciais inválidas');
            erro.codigo = 'CREDENCIAIS_INVALIDAS';
            throw erro;
        }
        if (!usuario.ativo) {
            const erro = new Error('Usuário inativo');
            erro.codigo = 'USUARIO_INATIVO';
            throw erro;
        }
        const fazendaId = await this.usuarioRepo.buscarFazendaIdPorUsuario(usuario.id, usuario.perfil);
        usuario.fazenda_id = fazendaId;
        const payload = {
            sub: usuario.id,
            email: usuario.email,
            perfil: usuario.perfil,
            fazenda_id: fazendaId ?? undefined,
        };
        const segredo = process.env.JWT_SECRET;
        if (!segredo) {
            throw new Error('JWT_SECRET não configurado');
        }
        const token = jsonwebtoken_1.default.sign(payload, segredo, { expiresIn: JWT_EXPIRES_IN });
        return {
            usuario: this.paraPublico(usuario),
            token,
        };
    }
    /**
     * Busca os dados públicos de um usuário pelo id.
     */
    async buscarUsuarioPorId(id) {
        const usuario = await this.usuarioRepo.buscarPorId(id);
        if (!usuario)
            return null;
        const fazendaId = await this.usuarioRepo.buscarFazendaIdPorUsuario(usuario.id, usuario.perfil);
        usuario.fazenda_id = fazendaId;
        return this.paraPublico(usuario);
    }
    paraPublico(usuario) {
        return {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
            perfil: usuario.perfil,
            ativo: usuario.ativo,
            fazenda_id: usuario.fazenda_id,
        };
    }
}
exports.AuthService = AuthService;
