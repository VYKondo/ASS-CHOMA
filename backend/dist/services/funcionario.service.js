"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FuncionarioService = void 0;
/**
 * Serviço de funcionários.
 * Regras de negócio: cadastro de funcionário pelo fazendeiro.
 */
class FuncionarioService {
    constructor(funcionarioRepo) {
        this.funcionarioRepo = funcionarioRepo;
    }
    /**
     * Cadastra um novo funcionário vinculado à fazenda do fazendeiro logado.
     * Gera o hash da senha com bcrypt (10 rounds) antes de chamar o repositório.
     */
    async cadastrar(fazendeiroId, dados) {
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
    async listarPorFazenda(fazendaId) {
        return this.funcionarioRepo.listarPorFazenda(fazendaId);
    }
}
exports.FuncionarioService = FuncionarioService;
