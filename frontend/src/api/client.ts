/**
 * Cliente HTTP centralizado para chamadas à API do backend.
 * Adiciona automaticamente o token JWT armazenado no localStorage em cada requisição.
 * A URL base é a mesma origem (proxy do Vite encaminha para http://localhost:3000).
 */

const API_BASE = '/api'; // proxy do Vite encaminha para http://localhost:3000

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export async function requisicao<T>(
  caminho: string,
  opcoes: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opcoes.headers as Record<string, string> || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const resposta = await fetch(`${API_BASE}${caminho}`, {
    ...opcoes,
    headers,
  });

  if (!resposta.ok) {
    let mensagem = 'Erro na requisição';
    try {
      const corpo = await resposta.json();
      mensagem = corpo.mensagem || mensagem;
    } catch {
      // corpo não é JSON, mantém mensagem genérica
    }
    throw new Error(mensagem);
  }

  if (resposta.status === 204) {
    return undefined as T;
  }

  return resposta.json();
}

/** Helper para chamadas GET */
export function get<T>(caminho: string): Promise<T> {
  return requisicao<T>(caminho, { method: 'GET' });
}

/** Helper para chamadas POST */
export function post<T>(caminho: string, corpo: unknown): Promise<T> {
  return requisicao<T>(caminho, {
    method: 'POST',
    body: JSON.stringify(corpo),
  });
}
