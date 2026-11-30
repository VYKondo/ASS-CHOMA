/**
 * Tema Frutiger Aero — estética natural, glossy e translúcida.
 * Cores inspiradas no céu, na água, na grama e no sol.
 */

export const cores = {
  // Céu / água
  azulCeu: '#4facfe',
  azulCeuEscuro: '#00f2fe',
  azulMarinho: '#0a192f',
  // Grama / natureza
  verdeGrama: '#7cfc00',
  verdeFolha: '#2ecc71',
  verdeEscuro: '#1b5e20',
  // Sol / destaque
  solAmarelo: '#ffe066',
  solDourado: '#ffd700',
  // Vidro / translúcido
  vidroClaro: 'rgba(255, 255, 255, 0.75)',
  vidroMedio: 'rgba(255, 255, 255, 0.55)',
  vidroEscuro: 'rgba(20, 30, 48, 0.6)',
  // Texto
  textoEscuro: '#0a192f',
  textoClaro: '#ffffff',
  textoSuave: '#4a5568',
  // Estados
  sucesso: '#2ecc71',
  erro: '#e74c3c',
  aviso: '#f1c40f',
} as const;

export const gradientes = {
  // Céu claro → horizonte
  ceu: 'linear-gradient(180deg, #87ceeb 0%, #4facfe 100%)',
  // Céu profundo (noite/tarde)
  ceuProfundo: 'linear-gradient(180deg, #0a192f 0%, #173a5e 100%)',
  // Grama ensolarada
  grama: 'linear-gradient(180deg, #7cfc00 0%, #2ecc71 100%)',
  // Sol nascente
  sol: 'linear-gradient(135deg, #ffe066 0%, #ffd700 100%)',
  // Vidro fosco
  vidro: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.4) 100%)',
} as const;

export const sombras = {
  leve: '0 4px 12px rgba(0, 0, 0, 0.15)',
  medio: '0 8px 24px rgba(0, 0, 0, 0.25)',
  forte: '0 12px 32px rgba(0, 0, 0, 0.35)',
  brilho: '0 0 20px rgba(255, 215, 0, 0.4)',
} as const;

export const bordas = {
  arredondada: '16px',
  muitoArredondada: '24px',
  pill: '9999px',
} as const;

/**
 * Estilo de "vidro fosco" (glassmorphism) Frutiger Aero.
 */
export function vidroFosco(opacidade = '0.75'): React.CSSProperties {
  return {
    background: `rgba(255, 255, 255, ${opacidade})`,
    backdropFilter: 'blur(12px) saturate(180%)',
    WebkitBackdropFilter: 'blur(12px) saturate(180%)',
    border: `1px solid rgba(255, 255, 255, 0.5)`,
    boxShadow: sombras.leve,
    borderRadius: bordas.arredondada,
  };
}

/**
 * Botão glossy estilo aqua/glass.
 */
export function botaoGlass(corFundo: string, corTexto = cores.textoEscuro): React.CSSProperties {
  return {
    background: `linear-gradient(180deg, ${corFundo} 0%, ${escurecer(corFundo, 0.85)} 100%)`,
    color: corTexto,
    border: `1px solid rgba(255, 255, 255, 0.6)`,
    borderRadius: bordas.pill,
    padding: '10px 24px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: sombras.leve,
    transition: 'all 0.2s ease',
    WebkitAppearance: 'none',
    '&:hover': {
      filter: 'brightness(1.15)',
      boxShadow: sombras.brilho,
    },
    '&:active': {
      transform: 'scale(0.96)',
    },
  } as unknown as React.CSSProperties;
}

function escurecer(cor: string, fator: number): string {
  // Simplificado: escurece cores hex básicas
  const match = cor.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) return cor;
  const r = Math.max(0, Math.min(255, parseInt(match[1], 16) * fator));
  const g = Math.max(0, Math.min(255, parseInt(match[2], 16) * fator));
  const b = Math.max(0, Math.min(255, parseInt(match[3], 16) * fator));
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

/**
 * Caixa de conteúdo principal com estética Frutiger Aero.
 */
export function caixaConteudo(): React.CSSProperties {
  return {
    ...vidroFosco('0.8'),
    padding: '32px',
    maxWidth: '700px',
    margin: '40px auto',
    borderRadius: bordas.muitoArredondada,
    boxShadow: sombras.medio,
  } as React.CSSProperties;
}

/**
 * Título grande com estilo natural.
 */
export function tituloPrincipal(): React.CSSProperties {
  return {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: cores.textoEscuro,
    textAlign: 'center',
    marginBottom: '8px',
    letterSpacing: '-0.5px',
    textShadow: '0 2px 4px rgba(255, 255, 255, 0.6)',
  } as React.CSSProperties;
}

/**
 * Subtítulo suave.
 */
export function subtitulo(): React.CSSProperties {
  return {
    fontSize: '1.1rem',
    color: cores.textoSuave,
    textAlign: 'center',
    marginBottom: '32px',
    fontWeight: '500',
  } as React.CSSProperties;
}

/**
 * Grupo de formulário.
 */
export function grupoForm(): React.CSSProperties {
  return {
    marginBottom: '20px',
    textAlign: 'left',
  } as React.CSSProperties;
}

/**
 * Label de campo.
 */
export function labelCampo(): React.CSSProperties {
  return {
    display: 'block',
    marginBottom: '6px',
    fontWeight: '700',
    color: cores.textoEscuro,
    fontSize: '0.95rem',
    textShadow: '0 1px 2px rgba(255, 255, 255, 0.7)',
  } as React.CSSProperties;
}

/**
 * Input de formulário com estilo vidro.
 */
export function inputCampo(): React.CSSProperties {
  return {
    width: '100%',
    padding: '12px 16px',
    fontSize: '1rem',
    border: `1px solid rgba(255, 255, 255, 0.7)`,
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.85)',
    color: cores.textoEscuro,
    outline: 'none',
    boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.2s ease',
  } as React.CSSProperties;
}

/**
 * Mensagem de erro.
 */
export function mensagemErro(): React.CSSProperties {
  return {
    color: cores.erro,
    background: 'rgba(231, 76, 60, 0.12)',
    padding: '12px 16px',
    borderRadius: '10px',
    marginBottom: '16px',
    fontWeight: '600',
    border: '1px solid rgba(231, 76, 60, 0.25)',
  } as React.CSSProperties;
}

/**
 * Mensagem de sucesso.
 */
export function mensagemSucesso(): React.CSSProperties {
  return {
    color: cores.sucesso,
    background: 'rgba(46, 204, 113, 0.15)',
    padding: '12px 16px',
    borderRadius: '10px',
    marginBottom: '16px',
    fontWeight: '600',
    border: '1px solid rgba(46, 204, 113, 0.3)',
  } as React.CSSProperties;
}

/**
 * Container de layout da página com fundo gradiente céu.
 */
export function layoutPagina(): React.CSSProperties {
  return {
    minHeight: '100vh',
    background: gradientes.ceu,
    padding: '20px',
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  } as React.CSSProperties;
}
