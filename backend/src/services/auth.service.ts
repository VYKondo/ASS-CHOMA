import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UsuarioRepository } from '../repositories/usuarios';
import {
  Usuario,
  CadastroUsuarioInput,
  LoginInput,
  UsuarioPublico,
  TokenPayload,
} from '../models';

const SALT_ROUNDS = 10;
const JWT_EXPIRES_IN = '8h';

/**
 * Serviço de autenticação.
 * Regras de negócio: cadastro de usuário e login.
 */
export class AuthService {
  constructor(private usuarioRepo: UsuarioRepository) {}

  /**
   * Cadastra um novo usuário no sistema.
   * Gera o hash da senha com bcrypt (10 rounds) e chama a função cadastrar_usuario do banco.
   * Retorna os dados públicos do usuário cadastrado.
   */
  async cadastrar(dados: CadastroUsuarioInput): Promise<UsuarioPublico> {
    // Verifica se o email já está em uso
    const existente = await this.usuarioRepo.buscarPorEmail(dados.email);
    if (existente) {
      const erro: any = new Error('E-mail já cadastrado');
      erro.codigo = 'EMAIL_DUPLICADO';
      throw erro;
    }

    // Gera hash da senha
    const senhaHash = await bcrypt.hash(dados.senha, SALT_ROUNDS);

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
    (usuario as any).fazenda_id = fazendaId;

    return this.paraPublico(usuario);
  }

  /**
   * Autentica um usuário por email e senha.
   * Gera um JWT válido por 8 horas contendo id, email, perfil e fazenda_id.
   * Retorna os dados públicos do usuário e o token.
   */
  async login(dados: LoginInput): Promise<{ usuario: UsuarioPublico; token: string }> {
    const usuario = await this.usuarioRepo.buscarPorEmail(dados.email);
    if (!usuario) {
      const erro: any = new Error('Credenciais inválidas');
      erro.codigo = 'CREDENCIAIS_INVALIDAS';
      throw erro;
    }

    // Compara a senha informada com o hash armazenado
    const senhaValida = await bcrypt.compare(dados.senha, usuario.senha_hash);
    if (!senhaValida) {
      const erro: any = new Error('Credenciais inválidas');
      erro.codigo = 'CREDENCIAIS_INVALIDAS';
      throw erro;
    }

    if (!usuario.ativo) {
      const erro: any = new Error('Usuário inativo');
      erro.codigo = 'USUARIO_INATIVO';
      throw erro;
    }

    const fazendaId = await this.usuarioRepo.buscarFazendaIdPorUsuario(usuario.id, usuario.perfil);
    (usuario as any).fazenda_id = fazendaId;

    const payload: TokenPayload = {
      sub: usuario.id,
      email: usuario.email,
      perfil: usuario.perfil,
      fazenda_id: fazendaId ?? undefined,
    };

    const segredo = process.env.JWT_SECRET;
    if (!segredo) {
      throw new Error('JWT_SECRET não configurado');
    }

    const token = jwt.sign(payload, segredo, { expiresIn: JWT_EXPIRES_IN });

    return {
      usuario: this.paraPublico(usuario),
      token,
    };
  }

  /**
   * Busca os dados públicos de um usuário pelo id.
   */
  async buscarUsuarioPorId(id: number): Promise<UsuarioPublico | null> {
    const usuario = await this.usuarioRepo.buscarPorId(id);
    if (!usuario) return null;
    const fazendaId = await this.usuarioRepo.buscarFazendaIdPorUsuario(usuario.id, usuario.perfil);
    (usuario as any).fazenda_id = fazendaId;
    return this.paraPublico(usuario);
  }

  private paraPublico(usuario: Usuario): UsuarioPublico {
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
