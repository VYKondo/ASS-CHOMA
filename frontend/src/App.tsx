import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import DashboardFazendeiro from './pages/DashboardFazendeiro';
import NovaTarefa from './pages/NovaTarefa';
import CadastroFuncionario from './pages/CadastroFuncionario';
import DashboardEmConstrucao from './pages/DashboardEmConstrucao';

/**
 * Verifica se o usuário está autenticado (possui token no localStorage).
 */
export function estaAutenticado(): boolean {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('token');
}

/** Redireciona para login se não autenticado, senão renderiza o componente. */
function ExigirAutenticacao({ Componente }: { Componente: React.ComponentType }) {
  return function ComAutenticacao(props: any) {
    if (!estaAutenticado()) {
      return <Navigate to="/login" replace />;
    }
    return <Componente {...props} />;
  };
}

/** Verifica se o usuário logado é fazendeiro. */
export function perfilFazendeiro(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const token = localStorage.getItem('token');
    if (!token) return false;
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.perfil === 'fazendeiro';
  } catch {
    return false;
  }
}

function ExigirFazendeiro({ Componente }: { Componente: React.ComponentType }) {
  return function ComFazendeiro(props: any) {
    if (!estaAutenticado()) {
      return <Navigate to="/login" replace />;
    }
    if (!perfilFazendeiro()) {
      return <Navigate to="/em-construcao" replace />;
    }
    return <Componente {...props} />;
  };
}

const DashboardComAutenticacao = ExigirAutenticacao({
  Componente: DashboardFazendeiro,
});
const NovaTarefaComFazendeiro = ExigirFazendeiro({ Componente: NovaTarefa });

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route
        path="/dashboard"
        element={
          <>
            <Navbar />
            <DashboardComAutenticacao />
          </>
        }
      />
      <Route
        path="/nova-tarefa"
        element={
          <>
            <Navbar />
            <NovaTarefaComFazendeiro />
          </>
        }
      />
      <Route
        path="/cadastro-funcionario"
        element={
          <>
            <Navbar />
            <CadastroFuncionario />
          </>
        }
      />
      <Route
        path="/em-construcao"
        element={
          <>
            <Navbar />
            <DashboardEmConstrucao />
          </>
        }
      />
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
