'use client';
import { useMemo, useState } from 'react';
import type { Material } from '@tipos/index';

const AREAS: Record<string, string> = {
  cultura_camponesa: 'Cultura camponesa e quilombola',
  povos_aguas_florestas: 'Povos das águas e das florestas',
  politicas_publicas: 'Políticas públicas',
  pedagogia_alternancia: 'Pedagogia da Alternância',
  questao_agraria: 'Questão agrária',
  educacao_popular: 'Educação popular',
  movimentos_sociais: 'Movimentos sociais',
  reforma_agraria: 'Reforma agrária',
  agroecologia: 'Agroecologia',
};
const TIPOS: Record<string, string> = { artigo: 'Artigo', pesquisa: 'Pesquisa', livro: 'Livro', cartilha: 'Cartilha', legislacao: 'Legislação', plano_aula: 'Plano de aula', video: 'Vídeo' };
const COR: Record<string, string> = { artigo: '#0079be', pesquisa: '#044a1e', livro: '#87451d', cartilha: '#b06b00', legislacao: '#d02318', plano_aula: '#1d974e', video: '#4d5b52' };

const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Acervo({ materiais }: { materiais: Material[] }) {
  const [q, setQ] = useState('');
  const [tipo, setTipo] = useState('');
  const [area, setArea] = useState('');

  const lista = useMemo(() => {
    const t = semAcento(q.trim());
    return materiais.filter(m =>
      (!tipo || m.tipo === tipo) &&
      (!area || m.areaTematica === area) &&
      (!t || semAcento(`${m.titulo} ${m.autor} ${m.descricao} ${(m.tags || []).join(' ')}`).includes(t))
    );
  }, [q, tipo, area, materiais]);

  const tiposPresentes = Array.from(new Set(materiais.map(m => m.tipo)));
  const areasPresentes = Object.keys(AREAS).filter(a => materiais.some(m => m.areaTematica === a));

  return (
    <>
      <div className="barra-filtros" style={{ marginBottom: 20 }}>
        <div className="campo-sel" style={{ flex: 1, minWidth: 220 }}>
          <label htmlFor="p-q">Buscar</label>
          <input id="p-q" value={q} onChange={e => setQ(e.target.value)} placeholder="Título, autoria ou tema" />
        </div>
        <div className="campo-sel">
          <label htmlFor="p-tipo">Tipo</label>
          <select id="p-tipo" value={tipo} onChange={e => setTipo(e.target.value)}>
            <option value="">Todos</option>
            {tiposPresentes.map(t => <option key={t} value={t}>{TIPOS[t] || t}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="p-area">Área temática</label>
          <select id="p-area" value={area} onChange={e => setArea(e.target.value)}>
            <option value="">Todas</option>
            {areasPresentes.map(a => <option key={a} value={a}>{AREAS[a]}</option>)}
          </select>
        </div>
        <div style={{ fontSize: 14, color: 'var(--texto-suave)' }}><strong style={{ color: 'var(--verde-mata)' }}>{lista.length}</strong> resultado(s)</div>
      </div>
      <div className="grade-3">
        {lista.map(m => (
          <div key={m.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge" style={{ background: COR[m.tipo] + '18', color: COR[m.tipo] }}>{TIPOS[m.tipo] || m.tipo}</span>
                <span className="badge badge-verde">{AREAS[m.areaTematica] || 'Outro'}</span>
              </div>
              <div className="material-titulo">{m.titulo}</div>
              <div className="material-autor">{m.autor} · {m.ano}</div>
              <div style={{ flex: 1 }} />
              <a href={m.url} target="_blank" rel="noopener noreferrer" className="material-link" style={{ alignSelf: 'flex-start' }}>Acessar →</a>
            </div>
          </div>
        ))}
      </div>
      {!lista.length && <p style={{ textAlign: 'center', padding: 40, color: 'var(--texto-suave)' }}>Nenhum material encontrado com esses filtros.</p>}
    </>
  );
}
