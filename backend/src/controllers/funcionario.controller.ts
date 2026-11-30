import { Request, Response, NextFunction } from 'express';
import { FuncionarioService } from '../services/funcionario.service';
import bcrypt from 'bcryptjs';
import { CadastroFuncionarioInput } from '../models';

const SALT_ROUNDS = 10;

/**
 * Controlador de funcionários.
 * Endpoints: POST /funcionarios, GET /funcionarios
 */
export class FuncionarioController {
  constructor(private funcionarioService: FuncionarioService) {}

  /** Cadastra um novo funcionário (apenas fazendeiro) */
  async cadastrar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const dados = req.body as CadastroFuncionarioInput;
      const fazendeiroId = Number(req.usuario?.sub);

      if (!fazendeiroId) {
        res.status(401).json({ mensagem: 'Não autenticado' });
        return;
      }

      // Gera hash da senha antes de passar ao service
      const senhaHash = await bcrypt.hash(dados.senha, SALT_ROUNDS);

      const id = await this.funcionarioService.cadastrar(fazendeiroId, {
        ...dados,
        senha: senhaHash,
      });

      res.status(201).json({ id, mensagem: 'Funcionário cadastrado com sucesso' });
    } catch (erro: any) {
      if (erro.codigo === 'EMAIL_DUPLICADO') {
        res.status(409).json({ mensagem: 'E-mail já cadastrado' });
        return;
      }
      next(erro);
    }
  }

  /** Lista funcionários da fazenda do fazendeiro logado */
  async listar(req: Request, res: Response): Promise<void> {
    const fazendaId = Number(req.usuario?.fazenda_id);
    if (!fazendaId) {
      res.status(400).json({ mensagem: 'Fazenda não identificada para o usuário logado' });
      return;
    }
    const funcionarios = await this.funcionarioService.listarPorFazenda(fazendaId);
    res.status(200).json(funcionarios);
  }
}
