import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de login com estética Frutiger Aero.
 */
export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    try {
      const resposta = await post<{ token: string }>('/auth/login', { email, senha });
      localStorage.setItem('token', resposta.token);
      navigate('/dashboard');
    } catch {
      setErro('E-mail ou senha inválidos.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">🌾 Fazenda</h1>
        <p className="fa-subtitulo">Faça login para acessar sua fazenda</p>

        {erro && <div className="fa-mensagem fa-mensagem-erro">{erro}</div>}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="fa-grupo">
            <label className="fa-label">E-mail</label>
            <input
              type="email"
              className="fa-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
            />
          </div>
          <div className="fa-grupo">
            <label className="fa-label">Senha</label>
            <input
              type="password"
              className="fa-input"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={carregando}
            className={`fa-botao fa-botao-azul`}
          >
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="fa-subtitulo" style={{ marginTop: '24px', color: 'var(--texto-suave)' }}>
          Ainda não tem conta?{' '}
          <Link to="/cadastro" className="fa-link-texto">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}
