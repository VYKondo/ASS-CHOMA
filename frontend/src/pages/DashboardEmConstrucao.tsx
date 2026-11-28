import { Link } from 'react-router-dom';

/**
 * Página genérica para funcionalidades ainda não implementadas
 * ou acessíveis apenas a perfis específicos (ex: funcionário).
 */
export default function DashboardEmConstrucao() {
  return (
    <div style={estiloContainer}>
      <h2>Em Construção</h2>
      <p>Esta funcionalidade ainda não está disponível para o seu perfil.</p>
      <Link to="/dashboard" style={estiloLink}>
        Voltar ao Dashboard
      </Link>
    </div>
  );
}

const estiloContainer: React.CSSProperties = {
  maxWidth: 600,
  margin: '80px auto',
  padding: '24px',
  fontFamily: 'Arial, sans-serif',
  textAlign: 'center',
};

const estiloLink: React.CSSProperties = {
  marginTop: '20px',
  color: '#2563eb',
  textDecoration: 'none',
  fontWeight: 'bold',
};
