import { useState, useEffect } from 'react';
import { post, get } from '../api/client';

interface Funcionario {
  funcionario_id: number;
  nome: string;
  email: string;
}

/**
 * Página para criar uma nova tarefa.
 * Apenas fazendeiros podem acessar.
 */
export default function NovaTarefa() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prazo, setPrazo] = useState('');
  const [responsavelId, setResponsavelId] = useState<number | null>(null);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    carregarFuncionarios();
  }, []);

  async function carregarFuncionarios() {
    try {
      const lista = await get<Funcionario[]>('/funcionarios');
      setFuncionarios(lista);
    } catch (e: any) {
      setErro('Erro ao carregar funcionários: ' + (e.message || ''));
    }
  }

  async function handleSubmit(evento: React.FormEvent): Promise<void> {
    evento.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);

    if (!responsavelId) {
      setErro('Selecione um responsável');
      setCarregando(false);
      return;
    }

    try {
      await post<{ id: number }>('/tarefas', {
        titulo,
        descricao,
        prazo,
        responsavel_id: responsavelId,
      });
      setSucesso('Tarefa criada com sucesso!');
      setTitulo('');
      setDescricao('');
      setPrazo('');
      setResponsavelId(null);
    } catch (e: any) {
      setErro(e.message || 'Erro ao criar tarefa');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={estiloContainer}>
      <h2>Nova Tarefa</h2>
      {erro && <div style={estiloErro}>{erro}</div>}
      {sucesso && <div style={estiloSucesso}>{sucesso}</div>}
      <form onSubmit={handleSubmit} style={estiloForm}>
        <div style={estiloGrupo}>
          <label>Título</label>
          <input
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Descrição</label>
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            style={estiloTextarea}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Prazo</label>
          <input
            type="date"
            value={prazo}
            onChange={(e) => setPrazo(e.target.value)}
            required
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Responsável</label>
          <select
            value={responsavelId ?? ''}
            onChange={(e) =>
              setResponsavelId(e.target.value ? Number(e.target.value) : null)
            }
            style={estiloInput}
          >
            <option value="">Selecione um funcionário</option>
            {funcionarios.map((f) => (
              <option key={f.funcionario_id} value={f.funcionario_id}>
                {f.nome} - {f.email}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={carregando} style={estiloBotao}>
          {carregando ? 'Criando...' : 'Criar Tarefa'}
        </button>
      </form>
      <p style={estiloLink}>
        <a>Voltar ao Dashboard</a>
      </p>
    </div>
  );
}

const estiloContainer: React.CSSProperties = {
  maxWidth: 500,
  margin: '40px auto',
  padding: '20px',
  fontFamily: 'Arial, sans-serif',
};

const estiloForm: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
};

const estiloGrupo: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const estiloInput: React.CSSProperties = {
  padding: '8px',
  fontSize: '14px',
  border: '1px solid #ccc',
  borderRadius: '4px',
};

const estiloTextarea: React.CSSProperties = {
  padding: '8px',
  fontSize: '14px',
  border: '1px solid #ccc',
  borderRadius: '4px',
  height: '100px',
  resize: 'vertical',
};

const estiloBotao: React.CSSProperties = {
  marginTop: '8px',
  padding: '10px',
  fontSize: '16px',
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
};

const estiloErro: React.CSSProperties = {
  color: '#dc2626',
  marginBottom: '12px',
  fontSize: '14px',
};

const estiloSucesso: React.CSSProperties = {
  color: '#16a34a',
  marginBottom: '12px',
  fontSize: '14px',
};

const estiloLink: React.CSSProperties = {
  marginTop: '16px',
  fontSize: '14px',
  textAlign: 'center',
};
