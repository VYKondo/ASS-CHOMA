import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import {
  CadastroUsuarioInput,
  LoginInput,
  ErroResposta,
} from '../models';

/**
 * Controlador de autenticação.
 * Endpoints: POST /auth/cadastro, POST /auth/login, GET /auth/me
 */
export class AuthController {
  constructor(private authService: AuthService) {}

  /** Cadastro de novo usuário */
  async cadastro(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dados = req.body as CadastroUsuarioInput;
      const resultado = await this.authService.cadastrar(dados);
      res.status(201).json(resultado);
    } catch (erro: any) {
      if (erro.codigo === 'EMAIL_DUPLICADO') {
        res.status(409).json({ mensagem: erro.message });
        return;
      }
      next(erro);
    }
  }

  /** Login do usuário */
  async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dados = req.body as LoginInput;
      const resultado = await this.authService.login(dados);
      res.status(200).json(resultado);
    } catch (erro: any) {
      if (erro.codigo === 'CREDENCIAIS_INVALIDAS' || erro.codigo === 'USUARIO_INATIVO') {
        res.status(401).json({ mensagem: 'Credenciais inválidas' });
        return;
      }
      next(erro);
    }
  }

  /** Dados do usuário logado (requer token válido) */
  async me(req: Request, res: Response): Promise<void> {
    // req.usuario é preenchido pelo middleware autenticar
    const usuario = req.usuario;
    if (!usuario) {
      res.status(401).json({ mensagem: 'Não autenticado' });
      return;
    }
    res.status(200).json(usuario);
  }
}

/**
 * Middleware de tratamento de erros global.
 * Mapeia códigos de erro do Postgres para respostas HTTP adequadas.
 */
export function tratarErros(
  erro: any,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Erros de violação de unicidade (23505) -> 409 Conflict
  if (erro.code === '23505') {
    res.status(409).json({ mensagem: 'Registro já existente' });
    return;
  }

  // Erros de violação de CHECK constraint (23514) -> 422 Unprocessable Entity
  if (erro.code === '23514') {
    res.status(422).json({ mensagem: erro.message || 'Dados inválidos' });
    return;
  }

  // Erros de permissão (42501) -> 403 Forbidden
  if (erro.code === '42501') {
    res.status(403).json({ mensagem: 'Acesso negado ao banco de dados' });
    return;
  }

  // Erros genéricos -> 500 Internal Server Error
  console.error('Erro não tratado:', erro);
  res.status(500).json({ mensagem: 'Erro interno do servidor' });
}
