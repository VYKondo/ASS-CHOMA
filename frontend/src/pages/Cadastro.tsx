import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de cadastro.
 * Permite cadastro de fazendeiro ou funcionário.
 */
export default function Cadastro() {
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState<'fazendeiro' | 'funcionario'>('fazendeiro');
  const [nomeFazenda, setNomeFazenda] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(evento: React.FormEvent): Promise<void> {
    evento.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      await post<{ id: number }>('/auth/cadastro', {
        nome,
        email,
        senha,
        perfil,
        nome_fazenda: perfil === 'fazendeiro' ? nomeFazenda : undefined,
      });
      navigate('/login');
    } catch (e: any) {
      setErro(e.message || 'Erro ao cadastrar');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={estiloContainer}>
      <h2>Cadastro</h2>
      {erro && <div style={estiloErro}>{erro}</div>}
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
          <label>Senha (mín. 8 caracteres)</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            minLength={8}
            style={estiloInput}
          />
        </div>
        <div style={estiloGrupo}>
          <label>Perfil</label>
          <select
            value={perfil}
            onChange={(e) => setPerfil(e.target.value as any)}
            style={estiloInput}
          >
            <option value="fazendeiro">Fazendeiro</option>
            <option value="funcionario">Funcionário</option>
          </select>
        </div>
        {perfil === 'fazendeiro' && (
          <div style={estiloGrupo}>
            <label>Nome da Fazenda</label>
            <input
              type="text"
              value={nomeFazenda}
              onChange={(e) => setNomeFazenda(e.target.value)}
              placeholder="Ex: Fazenda Boa Vista"
              style={estiloInput}
            />
          </div>
        )}
        <button type="submit" disabled={carregando} style={estiloBotao}>
          {carregando ? 'Cadastrando...' : 'Cadastrar'}
        </button>
      </form>
      <p style={estiloLink}>
        Já tem conta? <a onClick={() => navigate('/login')}>Faça login</a>
      </p>
    </div>
  );
}

const estiloContainer: React.CSSProperties = {
  maxWidth: 400,
  margin: '60px auto',
  padding: '24px',
  fontFamily: 'Arial, sans-serif',
};

const estiloForm: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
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

const estiloLink: React.CSSProperties = {
  marginTop: '16px',
  fontSize: '14px',
  textAlign: 'center',
};
