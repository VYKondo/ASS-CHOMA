import { Link, useNavigate } from 'react-router-dom';
import { estaAutenticado, perfilFazendeiro } from '../App';

/**
 * Barra de navegação superior com estética Frutiger Aero.
 * Exibe links conforme o perfil do usuário logado.
 */
export default function Navbar() {
  const navigate = useNavigate();
  const autenticado = estaAutenticado();
  const fazendeiro = autenticado && perfilFazendeiro();

  if (!autenticado) {
    return null;
  }

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <nav className="fa-navbar">
      <div className="fa-marca">
        <span className="fa-marca-texto">🌾 Fazenda</span>
      </div>
      <div className="fa-links">
        <Link to="/dashboard" className={`fa-link ${fazendeiro ? 'ativo' : ''}`}>
          Dashboard
        </Link>
        {fazendeiro && (
          <>
            <Link to="/nova-tarefa" className="fa-link">
              Nova Tarefa
            </Link>
            <Link to="/cadastro-funcionario" className="fa-link">
              Funcionários
            </Link>
          </>
        )}
      </div>
      <button className="fa-sair" onClick={logout}>
        Sair
      </button>
    </nav>
  );
}
