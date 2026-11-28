import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de login.
 * Permite autenticação de usuário com email e senha.
 */
export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(evento: React.FormEvent): Promise<void> {
    evento.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      const resposta = await post<{ usuario: any; token: string }>(
        '/auth/login',
        { email, senha }
      );
      localStorage.setItem('token', resposta.token);
      navigate('/dashboard');
    } catch (e: any) {
      setErro(e.message || 'Credenciais inválidas');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div style={estiloContainer}>
      <h2>Login</h2>
      {erro && <div style={estiloErro}>{erro}</div>}
      <form onSubmit={handleSubmit} style={estiloForm}>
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
        <button type="submit" disabled={carregando} style={estiloBotao}>
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <p style={estiloLink}>
        Não tem conta? <a onClick={() => navigate('/cadastro')}>Cadastre-se</a>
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
