// Ícones de traço simples, no verde da marca por padrão.
type P = { cor?: string; t?: number };
const base = (cor: string, t: number) => ({ width: t, height: t, viewBox: '0 0 24 24', fill: 'none', stroke: cor, strokeWidth: 1.9, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true });

export const IconeLivro = ({ cor = '#044a1e', t = 30 }: P) => (
  <svg {...base(cor, t)}><path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1v13c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z" /><path d="M12 6.5v13" /></svg>
);
export const IconeAlvo = ({ cor = '#d02318', t = 30 }: P) => (
  <svg {...base(cor, t)}><circle cx="11" cy="13" r="8" /><circle cx="11" cy="13" r="4.5" /><circle cx="11" cy="13" r="1.2" fill={cor} /><path d="M14 10l6-6M17 4h3v3" /></svg>
);
export const IconeFolha = ({ cor = '#1d974e', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15z" /><path d="M5 19c4-4 7-7 10-10" /></svg>
);
export const IconeDoc = ({ cor = '#87451d', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 15.5h6M9 9h2" /></svg>
);
export const IconePessoas = ({ cor = '#0079be', t = 28 }: P) => (
  <svg {...base(cor, t)}><circle cx="8" cy="8" r="3" /><circle cx="16.5" cy="9" r="2.5" /><path d="M2.5 19c.5-3.5 2.8-5.5 5.5-5.5s5 2 5.5 5.5M13.5 14.5c.9-.7 1.9-1 3-1 2.3 0 4.2 1.7 4.6 5" /></svg>
);
export const IconeMapa = ({ cor = '#b06b00', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" /><path d="M9 4v14M15 6v14" /></svg>
);
export const IconeGrafico = ({ cor = '#044a1e', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></svg>
);
export const IconeMegafone = ({ cor = '#d02318', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M3 10v4h3l7 4V6L6 10z" /><path d="M16.5 9a4 4 0 010 6M19 7a7 7 0 010 10" /></svg>
);
export const IconeEscola = ({ cor = '#044a1e', t = 28 }: P) => (
  <svg {...base(cor, t)}><path d="M3 10l9-5 9 5" /><path d="M5 9.5V20h14V9.5" /><path d="M10 20v-5h4v5" /></svg>
);
export const IconeAgua = ({ cor = '#0079be', t = 26 }: P) => (
  <svg {...base(cor, t)}><path d="M12 3c3.5 4.5 6 8 6 11a6 6 0 01-12 0c0-3 2.5-6.5 6-11z" /></svg>
);
export const IconeRaio = ({ cor = '#b06b00', t = 26 }: P) => (
  <svg {...base(cor, t)}><path d="M13 2L5 14h6l-1 8 8-12h-6z" /></svg>
);
export const IconeReciclar = ({ cor = '#1d974e', t = 26 }: P) => (
  <svg {...base(cor, t)}><path d="M7 19H4l3.5-6M17 19h3l-3.5-6M9 5l3-2 3 5" /><path d="M7.5 13L5 9M16.5 13l2.5-4M9 19h6" /></svg>
);
export const IconeCano = ({ cor = '#87451d', t = 26 }: P) => (
  <svg {...base(cor, t)}><path d="M3 7h9a4 4 0 014 4v9" /><path d="M3 11h8a1 1 0 011 1v8" /><path d="M14 20h4" /></svg>
);
