import { FuncionarioRepository } from '../repositories/funcionarios';
import { CadastroFuncionarioInput } from '../models';

/**
 * Serviço de funcionários.
 * Regras de negócio: cadastro de funcionário pelo fazendeiro.
 */
export class FuncionarioService {
  constructor(private funcionarioRepo: FuncionarioRepository) {}

  /**
   * Cadastra um novo funcionário vinculado à fazenda do fazendeiro logado.
   * Gera o hash da senha com bcrypt (10 rounds) antes de chamar o repositório.
   */
  async cadastrar(
    fazendeiroId: number,
    dados: CadastroFuncionarioInput
  ): Promise<number> {
    // A senha já vem com hash do controller.
    // Apenas delega ao repositório que chama a função cadastrar_funcionario do banco.
    return this.funcionarioRepo.cadastrar(fazendeiroId, {
      ...dados,
      senha: dados.senha,
    });
  }

  /**
   * Lista funcionários ativos de uma fazenda.
   */
  async listarPorFazenda(fazendaId: number) {
    return this.funcionarioRepo.listarPorFazenda(fazendaId);
  }
}
