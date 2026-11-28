import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de cadastro de funcionário.
 * Apenas fazendeiros autenticados podem acessar.
 */
export default function CadastroFuncionario() {
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cargo, setCargo] = useState('');
  const [telefone, setTelefone] = useState('');
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(evento: React.FormEvent): Promise<void> {
    evento.preventDefault();
    setErro('');
    setSucesso('');
    setCarregando(true);

    try {
      await post<{ id: number; mensagem: string }>('/funcionarios', {
        nome,
        email,
        senha,
        cargo,
        telefone,
      });
      setSucesso('Funcionário cadastrado com sucesso!');
      setNome('');
      setEmail('');
      setSenha('');
      setCargo('');
      setTelefone('');
    } catch (e: any) {
      setErro(e.message || 'Erro ao cadastrar funcionário');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={estiloContainer}>
      <h2>Cadastrar Funcionário</h2>
      {erro && <div style={estiloErro}>{erro}</div>}
      {sucesso && <div style={estiloSucesso}>{sucesso}</div>}
      <form onSubmit={handleSubmit} style={estiloForm}>
        <div style={estiloGrupo}>
          <label>Nome</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>E-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Cargo</label>
          <input
            type="text"
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Telefone</label>
          <input
            type="text"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            style={estiloInput}
          />
        </div>
        <button
          type="submit"
          disabled={carregando}
          style={{ ...estiloBotao, opacity: carregando ? 0.7 : 1 }}
        >
          {carregando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          style={estiloBotaoCancelar}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

const estiloContainer: React.CSSProperties = {
  maxWidth: 400,
  margin: '40px auto',
  padding: '20px',
  fontFamily: 'system-ui, sans-serif',
};

const estiloErro: React.CSSProperties = {
  color: '#dc2626',
  background: '#fee2e2',
  padding: '10px',
  borderRadius: 6,
  marginBottom: 16,
  fontSize: 14,
};

const estiloSucesso: React.CSSProperties = {
  color: '#166534',
  background: '#dcfce7',
  padding: '10px',
  borderRadius: 6,
  marginBottom: 16,
  fontSize: 14,
};

const estiloForm: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: 12,
};

const estiloGrupo: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column' as const,
  gap: 6,
};

const estiloInput: React.CSSProperties = {
  padding: '8px 10px',
  fontSize: 14,
  border: '1px solid #cbd5e1',
  borderRadius: 6,
  outline: 'none',
};

const estiloBotao: React.CSSProperties = {
  marginTop: 8,
  padding: '10px 16px',
  fontSize: 14,
  background: '#2563eb',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer',
};

const estiloBotaoCancelar: React.CSSProperties = {
  marginTop: 8,
  padding: '10px 16px',
  fontSize: 14,
  background: '#f1f5f9',
  color: '#334155',
  border: '1px solid #cbd5e1',
  borderRadius: 6,
  cursor: 'pointer',
};
