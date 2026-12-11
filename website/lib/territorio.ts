import { URES_AGENTES } from '@data/agentesGovernanca';
import censo from './censo-campo-2025.json';
import mapa from './mapa-ma.json';

// Dados por município das escolas do campo (rurais ou em área de localização diferenciada), de todas as redes,
// calculados dos microdados do Censo Escolar 2025 (INEP).
export type Indicador = { id: string; dim: string; grupo: string; rotulo: string; tipo: 'esc' | 'soma'; base: string | null };
export type Mun = { id: string; nome: string; chave: string; d: string; cx: number; cy: number };
export type Valores = Record<string, number>;

const C = censo as { ano: number; campos: string[]; indicadores: Indicador[]; municipios: Record<string, number[]> };
export const ANO_CENSO = C.ano;
export const INDICADORES = C.indicadores;
export const MUNICIPIOS = (mapa as { municipios: Mun[] }).municipios;

const zero = () => Object.fromEntries(C.campos.map(c => [c, 0])) as Valores;

export function dadosMunicipio(chave: string): Valores | null {
  const v = C.municipios[chave];
  if (!v) return null;
  const o: Valores = {};
  C.campos.forEach((c, i) => { o[c] = v[i]; });
  return o;
}

export function somar(chaves: string[]): Valores {
  const t = zero();
  chaves.forEach(k => {
    const v = C.municipios[k];
    if (!v) return;
    C.campos.forEach((c, i) => { t[c] += v[i]; });
  });
  return t;
}

// Denominadores dos percentuais
export const BASE: Record<string, string> = { esc: 'ativa', mat: 'QT_MAT_BAS', doc: 'QT_DOC_BAS', gest: 'QT_GEST_BAS', tur: 'QT_TUR_BAS' };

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

export const fmt = (n: number) => n.toLocaleString('pt-BR');
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
