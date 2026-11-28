import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { get } from '../api/client';

interface Tarefa {
  id: number;
  titulo: string;
  descricao: string;
  prazo: string;
  status: string;
  responsavel_nome: string;
}

interface Notificacao {
  id: number;
  mensagem: string;
  lida: boolean;
  criada_em: string;
}

/**
 * Dashboard do fazendeiro.
 * Lista tarefas criadas por ele e suas notificações.
 */
export default function DashboardFazendeiro() {
  const navigate = useNavigate();
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    carregarDados();
  }, []);

  async function carregarDados() {
    try {
      const [listaTarefas, listaNotificacoes] = await Promise.all([
        get<Tarefa[]>('/tarefas'),
        get<Notificacao[]>('/notificacoes'),
      ]);
      setTarefas(listaTarefas);
      setNotificacoes(listaNotificacoes);
    } catch (e: any) {
      setErro(e.message || 'Erro ao carregar dados');
    } finally {
      setCarregando(false);
    }
  }

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  if (carregando) {
    return <div style={estiloContainer}>Carregando...</div>;
  }

  return (
    <div style={estiloContainer}>
      <header style={estiloCabecalho}>
        <h1>Dashboard - Fazendeiro</h1>
        <button onClick={logout} style={estiloBotaoSair}>Sair</button>
      </header>

      {erro && <div style={estiloErro}>{erro}</div>}

      <nav style={estiloNav}>
        <Link to="/dashboard" style={estiloLink}>Tarefas</Link>
        <Link to="/nova-tarefa" style={estiloLink}>Nova Tarefa</Link>
        <Link to="/cadastro-funcionario" style={estiloLink}>Funcionários</Link>
      </nav>

      <section style={estiloSessao}>
        <h2>Minhas Tarefas</h2>
        {tarefas.length === 0 ? (
          <p style={estiloVazio}>Nenhuma tarefa encontrada.</p>
        ) : (
          <table style={estiloTabela}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Descrição</th>
                <th>Prazo</th>
                <th>Status</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {tarefas.map((t) => (
                <tr key={t.id} style={estiloLinha}>
                  <td style={estiloCelula}>{t.titulo}</td>
                  <td style={estiloCelula}>{t.descricao}</td>
                  <td style={estiloCelula}>{t.prazo}</td>
                  <td style={estiloCelula}>{t.status}</td>
                  <td style={estiloCelula}>{t.responsavel_nome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section style={estiloSessao}>
        <h2>Notificações</h2>
        {notificacoes.length === 0 ? (
          <p style={estiloVazio}>Nenhuma notificação.</p>
        ) : (
          <ul style={estiloLista}>
            {notificacoes.map((n) => (
              <li key={n.id} style={estiloItem}>
                {n.mensagem} ({n.lida ? 'lida' : 'não lida'})
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const estiloContainer: React.CSSProperties = {
  maxWidth: 900,
  margin: '40px auto',
  padding: '20px',
  fontFamily: 'Arial, sans-serif',
};

const estiloCabecalho: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
};

const estiloBotaoSair: React.CSSProperties = {
  padding: '8px 16px',
  backgroundColor: '#dc2626',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const estiloNav: React.CSSProperties = {
  marginBottom: '24px',
  display: 'flex',
  gap: '16px',
};

const estiloLink: React.CSSProperties = {
  textDecoration: 'none',
  color: '#2563eb',
  fontWeight: 'bold',
};

const estiloSessao: React.CSSProperties = {
  marginBottom: '32px',
};

const estiloTabela: React.CSSProperties = {
  width: '100%',
  borderCollapse: 'collapse',
};

const estiloLinha: React.CSSProperties = {
  borderBottom: '1px solid #ddd',
};

const estiloCelula: React.CSSProperties = {
  padding: '10px',
  textAlign: 'left',
};

const estiloVazio: React.CSSProperties = {
  color: '#666',
  fontStyle: 'italic',
};

const estiloLista: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
};

const estiloItem: React.CSSProperties = {
  padding: '10px',
  borderBottom: '1px solid #eee',
};

const estiloErro: React.CSSProperties = {
  color: '#dc2626',
  marginBottom: '16px',
};
