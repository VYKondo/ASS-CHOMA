import { Link } from 'react-router-dom';

/**
 * Página em construção com estética Frutiger Aero.
 */
export default function DashboardEmConstrucao() {
  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">🚧 Em Construção</h1>
        <p className="fa-subtitulo">Esta página está sendo desenvolvida com carinho</p>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link
            to="/dashboard"
            className="fa-botao-acao fa-botao-acao-azul"
            style={{ width: 'auto', display: 'inline-block', padding: '12px 24px' }}
          >
            Voltar ao Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
