/**
 * Interfaces de modelo TypeScript para o Sistema de Gestão de Fazenda.
 * Nenhum tipo `any` é usado.
 */

/** Perfil de acesso do usuário */
export type Perfil = 'fazendeiro' | 'funcionario';

/** Status de uma tarefa */
export type StatusTarefa = 'pendente' | 'em_andamento' | 'concluida';

/** Representa um usuário do sistema */
export interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha_hash: string;
  perfil: Perfil;
  ativo: boolean;
  fazenda_id?: number;
  criado_em: Date;
}

/** Dados mínimos retornados ao cliente após login/cadastro (sem senha_hash) */
export interface UsuarioPublico {
  id: number;
  nome: string;
  email: string;
  perfil: Perfil;
  ativo: boolean;
  fazenda_id?: number;
}

/** Representa uma tarefa */
export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  prazo: Date;
  status: StatusTarefa;
  criador_id: number;
  responsavel_id: number;
  criado_em: Date;
  atualizado_em: Date;
}

/** Tarefa com nomes do criador e responsável (para listagem detalhada) */
export interface TarefaDetalhe extends Tarefa {
  responsavel_nome: string;
}

/** Representa um funcionário */
export interface Funcionario {
  funcionario_id: number;
  fazenda_id: number;
  usuario_id: number;
  nome: string;
  email: string;
  cargo?: string;
  ativo: boolean;
}

/** Representa uma notificação */
export interface Notificacao {
  id: number;
  usuario_id: number;
  tarefa_id?: number;
  mensagem: string;
  lida: boolean;
  criada_em: Date;
}

/** Payload do token JWT */
export interface TokenPayload {
  sub: number;
  email: string;
  perfil: Perfil;
  fazenda_id?: number;
}

/** Dados de entrada para cadastro de usuário */
export interface CadastroUsuarioInput {
  nome: string;
  email: string;
  senha: string;
  perfil: Perfil;
  nome_fazenda?: string;
}

/** Dados de entrada para login */
export interface LoginInput {
  email: string;
  senha: string;
}

/** Dados de entrada para criar funcionário */
export interface CadastroFuncionarioInput {
  nome: string;
  email: string;
  senha: string;
  cargo?: string;
  telefone?: string;
}

/** Dados de entrada para criar tarefa */
export interface CriarTarefaInput {
  titulo: string;
  descricao: string;
  prazo: string; // YYYY-MM-DD
  responsavel_id: number;
}

/** Resposta padronizada de erro da API */
export interface ErroResposta {
  mensagem: string;
  codigo?: string;
}
