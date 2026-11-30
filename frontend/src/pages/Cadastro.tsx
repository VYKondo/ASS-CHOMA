import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de cadastro com estética Frutiger Aero.
 */
export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [perfil, setPerfil] = useState<'fazendeiro' | 'funcionario'>('fazendeiro');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    try {
      await post('/auth/cadastro', { nome, email, senha, perfil });
      navigate('/login');
    } catch {
      setErro('Não foi possível cadastrar. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">🌱 Fazenda</h1>
        <p className="fa-subtitulo">Junte-se à sua fazenda</p>

        {erro && <div className="fa-mensagem fa-mensagem-erro">{erro}</div>}

        <form onSubmit={handleCadastro} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="fa-grupo">
            <label className="fa-label">Nome completo</label>
            <input
              type="text"
              className="fa-input"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="João da Silva"
              required
            />
          </div>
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
          <div className="fa-grupo">
            <label className="fa-label">Perfil</label>
            <select
              className="fa-select"
              value={perfil}
              onChange={(e) => setPerfil(e.target.value as 'fazendeiro' | 'funcionario')}
            >
              <option value="fazendeiro">Fazendeiro</option>
              <option value="funcionario">Funcionário</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={carregando}
            className={`fa-botao fa-botao-verde`}
          >
            {carregando ? 'Criando...' : 'Criar conta'}
          </button>
        </form>

        <p className="fa-subtitulo" style={{ marginTop: '24px', color: 'var(--texto-suave)' }}>
          Já tem conta?{' '}
          <Link to="/login" className="fa-link-texto">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
