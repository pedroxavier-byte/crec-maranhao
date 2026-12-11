'use client';
import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { noticiasMock } from '@data/noticias';
import { legislacaoMock } from '@data/legislacao';
import { materiaisMock } from '@data/materiais';
import { URES_AGENTES } from '@data/agentesGovernanca';

type Item = { tipo: string; titulo: string; texto: string; href: string; externo?: boolean };

const PAGINAS: Item[] = [
  { tipo: 'Página', titulo: 'Indicadores educacionais', texto: 'Diagnóstico da Educação do Campo por território e município, dados do Censo Escolar.', href: '/indicadores' },
  { tipo: 'Página', titulo: 'Mapas interativos', texto: 'Mapa dos agentes e das escolas municipais do campo por município.', href: '/mapas' },
  { tipo: 'Página', titulo: 'Práticas educativas', texto: 'Pedagogia da Alternância, Inventário da Realidade, Escola da Terra, educação quilombola e indígena.', href: '/praticas' },
  { tipo: 'Página', titulo: 'Produção científica', texto: 'Artigos, pesquisas e livros sobre Educação do Campo.', href: '/producao' },
  { tipo: 'Página', titulo: 'Agentes do Novo Pronacampo', texto: 'Quadro dos Agentes de Governança Territorial por URE e Portal do Agente.', href: '/agentes' },
  { tipo: 'Página', titulo: 'Ações no estado', texto: 'Notícias, Fopec-MA, Comitê Executivo Estadual, Novo PRONACAMPO e legislação.', href: '/acoes' },
  { tipo: 'Página', titulo: 'Escolas municipais do campo', texto: 'Lista das escolas da rede municipal em área rural, Censo Escolar 2024.', href: '/escolas/municipais' },
  { tipo: 'Página', titulo: 'Painel do Censo Escolar', texto: 'Painéis estatísticos do INEP.', href: '/censo-escolar' },
  { tipo: 'Página', titulo: 'Fopec-MA', texto: 'Fórum Popular de Educação do Campo do Maranhão.', href: '/fopec' },
  { tipo: 'Página', titulo: 'Comitê Executivo Estadual', texto: 'Comitê de Educação do Campo do Maranhão.', href: '/conec' },
];

const INDICE: Item[] = [
  ...PAGINAS,
  ...noticiasMock.map(n => ({ tipo: n.tipo === 'edital' ? 'Edital' : 'Notícia', titulo: n.titulo, texto: n.resumo, href: `/noticias/${n.id}` })),
  ...legislacaoMock.map(l => ({ tipo: 'Legislação', titulo: `${l.numero} · ${l.titulo}`, texto: l.ementa, href: '/legislacao' })),
  ...materiaisMock.filter(m => m.url).map(m => ({ tipo: 'Produção científica', titulo: m.titulo, texto: `${m.autor} · ${m.ano}`, href: m.url!, externo: true })),
  ...URES_AGENTES.flatMap(u => u.agentes.map(a => ({ tipo: 'Agente', titulo: a.nome, texto: `URE ${u.ure} · ${a.municipio}`, href: '/agentes#quadro' }))),
];

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Resultados() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  useEffect(() => { setQ(params.get('q') || ''); }, [params]);

  const achados = useMemo(() => {
    const termos = norm(q).split(/\s+/).filter(Boolean);
    if (!termos.length) return [];
    return INDICE.filter(i => {
      const alvo = norm(`${i.titulo} ${i.texto}`);
      return termos.every(t => alvo.includes(t));
    }).slice(0, 60);
  }, [q]);

  return (
    <>
      <div className="busca-box" style={{ maxWidth: 640, marginBottom: 22 }}>
        <span className="busca-icon" aria-hidden="true">⌕</span>
        <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Busque por agente, município, edital, tema..." aria-label="Termo de busca" />
      </div>
      {q && <p style={{ fontSize: 14, color: 'var(--texto-suave)', marginBottom: 14 }}>{achados.length} resultado(s) para <strong>{q}</strong></p>}
      {achados.map((r, i) => (
        <a key={i} href={r.href} className="resultado" target={r.externo ? '_blank' : undefined} rel={r.externo ? 'noopener noreferrer' : undefined}>
          <span className="selo-real">{r.tipo}</span>
          <div style={{ fontWeight: 900, color: 'var(--verde-mata)', marginTop: 6 }}>{r.titulo}</div>
          <div style={{ fontSize: 14, color: 'var(--texto-suave)' }}>{r.texto}</div>
        </a>
      ))}
      {q && !achados.length && <p style={{ padding: 30, textAlign: 'center', color: 'var(--texto-suave)' }}>Nada encontrado. Tente outra palavra.</p>}
    </>
  );
}
