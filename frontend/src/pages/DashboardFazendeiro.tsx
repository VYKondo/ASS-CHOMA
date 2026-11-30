import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get } from '../api/client';

/**
 * Dashboard do fazendeiro com estética Frutiger Aero.
 * Exibe resumo da fazenda e atalhos para criar tarefas e gerenciar funcionários.
 */
export default function DashboardFazendeiro() {
  const [resumo, setResumo] = useState<{ totalFuncionarios: number; totalTarefas: number; tarefasPendentes: number } | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    get<{ totalFuncionarios: number; totalTarefas: number; tarefasPendentes: number }>('/dashboard/resumo')
      .then((r) => setResumo(r))
      .catch(() => setErro('Não foi possível carregar o resumo.'));
  }, []);

  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">🌾 Dashboard da Fazenda</h1>
        <p className="fa-subtitulo">Visão geral da sua propriedade</p>

        {erro && <div className="fa-mensagem fa-mensagem-erro">{erro}</div>}

        <div className="fa-grid">
          <div className="fa-cartao">
            <div className="fa-cartao-valor" style={{ color: '#4facfe' }}>
              {resumo?.totalFuncionarios ?? 0}
            </div>
            <div className="fa-cartao-titulo">Funcionários</div>
          </div>
          <div className="fa-cartao">
            <div className="fa-cartao-valor" style={{ color: '#7cfc00' }}>
              {resumo?.totalTarefas ?? 0}
            </div>
            <div className="fa-cartao-titulo">Tarefas</div>
          </div>
          <div className="fa-cartao">
            <div className="fa-cartao-valor" style={{ color: '#ffe066' }}>
              {resumo?.tarefasPendentes ?? 0}
            </div>
            <div className="fa-cartao-titulo">Pendentes</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Link to="/nova-tarefa" className="fa-botao-acao fa-botao-acao-azul">
            ➕ Nova Tarefa
          </Link>
          <Link to="/cadastro-funcionario" className="fa-botao-acao fa-botao-acao-verde">
            👥 Cadastrar Funcionário
          </Link>
        </div>
      </div>
    </div>
  );
}
