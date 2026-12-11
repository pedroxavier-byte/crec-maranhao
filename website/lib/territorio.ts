import { URES_AGENTES } from '@data/agentesGovernanca';
import escolasJson from './escolas-por-municipio.json';
import mapa from './mapa-ma.json';

export type Est = { e: number; mat: number; doc: number; dif: Record<string, number>; inf: number; fund: number; med: number; eja: number; peq: number };
export type Mun = { id: string; nome: string; chave: string; d: string; cx: number; cy: number };

export const ESCOLAS = escolasJson as Record<string, Est>;
export const MUNICIPIOS = (mapa as { municipios: Mun[] }).municipios;

export const chave = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/'/g, ' ').replace(/-/g, ' ').trim();

// município -> URE e município -> agentes, a partir do quadro dos agentes
export const URE_DE: Record<string, string> = {};
export const AGENTES_DE: Record<string, { nome: string; ure: string }[]> = {};
URES_AGENTES.forEach(u => {
  u.municipios.forEach(m => { URE_DE[chave(m)] = u.ure; });
  u.agentes.forEach(a => {
    const k = chave(a.municipio);
    (AGENTES_DE[k] = AGENTES_DE[k] || []).push({ nome: a.nome, ure: u.ure });
  });
});

export const LISTA_URES = URES_AGENTES.map(u => u.ure).sort((a, b) => a.localeCompare(b, 'pt-BR'));

export function somar(chaves: string[]): Est {
  const t: Est = { e: 0, mat: 0, doc: 0, dif: { '0': 0, '1': 0, '2': 0, '3': 0, '8': 0 }, inf: 0, fund: 0, med: 0, eja: 0, peq: 0 };
  chaves.forEach(k => {
    const s = ESCOLAS[k];
    if (!s) return;
    t.e += s.e; t.mat += s.mat; t.doc += s.doc; t.inf += s.inf; t.fund += s.fund; t.med += s.med; t.eja += s.eja; t.peq += s.peq;
    Object.keys(t.dif).forEach(d => { t.dif[d] += s.dif[d] || 0; });
  });
  return t;
}

export const fmt = (n: number) => n.toLocaleString('pt-BR');
