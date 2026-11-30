import { useEffect, useState } from 'react';
import { get, post } from '../api/client';

/**
 * Página de criação de tarefa com estética Frutiger Aero.
 */
export default function NovaTarefa() {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prazo, setPrazo] = useState('');
  const [responsavelId, setResponsavelId] = useState<number | null>(null);
  const [funcionarios, setFuncionarios] = useState<{ id: number; nome: string }[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  useEffect(() => {
    get<{ id: number; nome: string }[]>('/funcionarios')
      .then((r) => setFuncionarios(r))
      .catch(() => setErro('Não foi possível carregar os funcionários.'));
  }, []);

  async function handleCriar(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setSucesso(null);
    setCarregando(true);
    try {
      await post('/tarefas', { titulo, descricao, prazo, responsavel_id: responsavelId });
      setSucesso('Tarefa criada com sucesso!');
      setTitulo('');
      setDescricao('');
      setPrazo('');
      setResponsavelId(null);
    } catch {
      setErro('Não foi possível criar a tarefa. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="fa-layout">
      <div className="fa-vidro fa-caixa">
        <h1 className="fa-titulo">📋 Nova Tarefa</h1>
        <p className="fa-subtitulo">Atribua uma tarefa a um funcionário</p>

        {erro && <div className="fa-mensagem fa-mensagem-erro">{erro}</div>}
        {sucesso && <div className="fa-mensagem fa-mensagem-sucesso">{sucesso}</div>}

        <form onSubmit={handleCriar} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="fa-grupo">
            <label className="fa-label">Título</label>
            <input
              type="text"
              className="fa-input"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Irrigar a horta"
              required
            />
          </div>
          <div className="fa-grupo">
            <label className="fa-label">Descrição</label>
            <textarea
              className="fa-input"
              style={{ minHeight: '100px', resize: 'vertical' }}
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="O que precisa ser feito..."
              required
            />
          </div>
          <div className="fa-grupo">
            <label className="fa-label">Prazo</label>
            <input
              type="date"
              className="fa-input"
              value={prazo}
              onChange={(e) => setPrazo(e.target.value)}
              required
            />
          </div>
          <div className="fa-grupo">
            <label className="fa-label">Responsável</label>
            <select
              className="fa-select"
              value={responsavelId ?? ''}
              onChange={(e) => setResponsavelId(Number(e.target.value) || null)}
              required
            >
              <option value="">Selecione um funcionário</option>
              {funcionarios.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.nome}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={carregando}
            className={`fa-botao fa-botao-azul`}
          >
            {carregando ? 'Criando...' : 'Criar Tarefa'}
          </button>
        </form>
      </div>
    </div>
  );
}
