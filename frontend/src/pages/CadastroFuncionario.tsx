import { useState } from 'react';
import { Link } from 'react-router-dom';
import { post } from '../api/client';

/**
 * Página de cadastro de funcionário com estética Frutiger Aero.
 */
export default function CadastroFuncionario() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function handleCadastro(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setSucesso(null);
    setCarregando(true);
    try {
      await post('/funcionarios', { nome, email, senha });
      setSucesso('Funcionário cadastrado com sucesso!');
      setNome('');
      setEmail('');
      setSenha('');
    } catch {
      setErro('Não foi possível cadastrar o funcionário. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">👥 Cadastrar Funcionário</h1>
        <p className="fa-subtitulo">Adicione um novo funcionário à fazenda</p>

        {erro && <div className="fa-mensagem fa-mensagem-erro">{erro}</div>}
        {sucesso && <div className="fa-mensagem fa-mensagem-sucesso">{sucesso}</div>}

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
              placeholder="joao@fazenda.com"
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
            className={`fa-botao fa-botao-verde`}
          >
            {carregando ? 'Cadastrando...' : 'Cadastrar Funcionário'}
          </button>
        </form>

        <p className="fa-subtitulo" style={{ marginTop: '24px', color: 'var(--texto-suave)' }}>
          <Link to="/dashboard" className="fa-link-texto">
            Voltar ao Dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}
