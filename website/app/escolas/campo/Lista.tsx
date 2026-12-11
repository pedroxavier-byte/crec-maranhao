'use client';
import { Fragment, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LISTA_URES } from '../../../lib/territorio';

type Escola = {
  n: string; c: string; m: string; u: string; r: number; l: number; d: number | null; s: number;
  mat?: number; doc?: number; tur?: number; mul?: number; et?: number; ag?: string; en?: string; pot?: number; ban?: number; net?: number; al?: number;
};

const REDE: Record<number, string> = { 1: 'Federal', 2: 'Estadual', 3: 'Municipal', 4: 'Privada' };
const DIF: Record<number, string> = { 0: 'Campo', 1: 'Assentamento', 2: 'Terra indígena', 3: 'Quilombola', 8: 'Povos tradicionais' };
const DIF_COR: Record<number, string> = { 0: '#1d974e', 1: '#b06b00', 2: '#d02318', 3: '#87451d', 8: '#0079be' };
const ETAPAS = ['Creche', 'Pré-escola', 'Anos iniciais', 'Anos finais', 'Ensino Médio', 'EJA'];
const POR_PAGINA = 50;
const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const fmt = (n?: number) => (n ?? 0).toLocaleString('pt-BR');

export default function Lista() {
  const params = useSearchParams();
  const [escolas, setEscolas] = useState<Escola[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');
  const [ure, setUre] = useState('');
  const [municipio, setMunicipio] = useState(params.get('municipio') || '');
  const [rede, setRede] = useState('');
  const [dif, setDif] = useState('');
  const [sit, setSit] = useState('1');
  const [pagina, setPagina] = useState(1);
  const [aberta, setAberta] = useState('');

  useEffect(() => {
    fetch('/escolas-campo-ma-2025.json').then(r => r.json()).then(d => { setEscolas(d); setCarregando(false); }).catch(() => setCarregando(false));
  }, []);

  const municipios = useMemo(() => Array.from(new Set(escolas.filter(e => !ure || e.u === ure).map(e => e.m))).sort((a, b) => a.localeCompare(b, 'pt-BR')), [escolas, ure]);

  const filtradas = useMemo(() => {
    const t = semAcento(busca.trim());
    return escolas.filter(e =>
      (!ure || e.u === ure) && (!municipio || e.m === municipio) && (!rede || e.r === Number(rede)) &&
      (!sit || e.s === Number(sit)) && (dif === '' || (e.d ?? -1) === Number(dif)) &&
      (!t || semAcento(e.n).includes(t) || e.c.includes(t)));
  }, [escolas, busca, ure, municipio, rede, dif, sit]);

  useEffect(() => setPagina(1), [busca, ure, municipio, rede, dif, sit]);
  const totalPag = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  const visiveis = filtradas.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
  const soma = (k: keyof Escola) => filtradas.reduce((s, e) => s + ((e[k] as number) || 0), 0);

  return (
    <>
      <div className="barra-filtros" style={{ marginBottom: 16 }}>
        <div className="campo-sel" style={{ flex: 1, minWidth: 220 }}>
          <label htmlFor="b">Nome ou código INEP</label>
          <input id="b" value={busca} onChange={e => setBusca(e.target.value)} placeholder="Ex.: Unidade Escolar São José" />
        </div>
        <div className="campo-sel">
          <label htmlFor="u">URE</label>
          <select id="u" value={ure} onChange={e => { setUre(e.target.value); setMunicipio(''); }}>
            <option value="">Todas</option>
            {LISTA_URES.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="m">Município</label>
          <select id="m" value={municipio} onChange={e => setMunicipio(e.target.value)}>
            <option value="">Todos</option>
            {municipios.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="r">Rede</label>
          <select id="r" value={rede} onChange={e => setRede(e.target.value)}>
            <option value="">Todas</option>
            {[3, 2, 4, 1].map(r => <option key={r} value={r}>{REDE[r]}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="d">Localização diferenciada</label>
          <select id="d" value={dif} onChange={e => setDif(e.target.value)}>
            <option value="">Todas</option>
            {[0, 1, 3, 2, 8].map(d => <option key={d} value={d}>{DIF[d]}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="s">Situação</label>
          <select id="s" value={sit} onChange={e => setSit(e.target.value)}>
            <option value="1">Em atividade</option>
            <option value="2">Paralisadas</option>
            <option value="">Todas</option>
          </select>
        </div>
      </div>

      {!carregando && (
        <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', fontSize: 14, color: 'var(--texto-suave)', marginBottom: 14 }}>
          <span><strong style={{ color: 'var(--verde-mata)' }}>{fmt(filtradas.length)}</strong> escolas</span>
          <span><strong style={{ color: 'var(--verde-mata)' }}>{fmt(soma('mat'))}</strong> matrículas</span>
          <span><strong style={{ color: 'var(--verde-mata)' }}>{fmt(soma('doc'))}</strong> docentes</span>
          <span><strong style={{ color: 'var(--verde-mata)' }}>{fmt(soma('mul'))}</strong> turmas multi ou multietapa</span>
        </div>
      )}

      {carregando && <p style={{ textAlign: 'center', padding: 60 }}>Carregando dados do Censo Escolar...</p>}
      {!carregando && !filtradas.length && <p style={{ textAlign: 'center', padding: 60, color: 'var(--texto-suave)' }}>Nenhuma escola encontrada com esses filtros.</p>}

      {!carregando && filtradas.length > 0 && (
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Escola</th><th>Município</th><th>Rede</th><th>Localização</th><th>Matrículas</th><th>Docentes</th><th>Turmas multi</th><th></th>
              </tr>
            </thead>
            <tbody>
              {visiveis.map(e => {
                const d = e.d ?? (e.l === 2 ? 0 : -1);
                const aberto = aberta === e.c;
                return (
                  <Fragment key={e.c}>
                    <tr onClick={() => setAberta(aberto ? '' : e.c)} style={{ cursor: 'pointer' }}>
                      <td><strong>{e.n}</strong><div style={{ fontSize: 12, color: 'var(--texto-suave)' }}>INEP {e.c}{e.s === 2 && <span className="badge badge-vermelho" style={{ marginLeft: 6 }}>Paralisada</span>}</div></td>
                      <td>{e.m}<div style={{ fontSize: 12, color: 'var(--texto-suave)' }}>URE {e.u}</div></td>
                      <td>{REDE[e.r]}</td>
                      <td>{d >= 0 ? <span className="badge" style={{ background: DIF_COR[d] + '1a', color: DIF_COR[d] }}>{DIF[d]}</span> : '—'}<div style={{ fontSize: 12, color: 'var(--texto-suave)' }}>{e.l === 2 ? 'Rural' : 'Urbana'}</div></td>
                      <td style={{ fontWeight: 800, color: 'var(--verde-mata)' }}>{e.s === 1 ? fmt(e.mat) : '—'}</td>
                      <td>{e.s === 1 ? fmt(e.doc) : '—'}</td>
                      <td>{e.s === 1 ? fmt(e.mul) : '—'}</td>
                      <td style={{ color: 'var(--verde-folha)', fontWeight: 900 }}>{aberto ? '−' : '+'}</td>
                    </tr>
                    {aberto && (
                      <tr>
                        <td colSpan={8} style={{ background: 'var(--papel-creme)' }}>
                          {e.s === 1 ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, fontSize: 13.5 }}>
                              <div><strong>Etapas</strong><br />{ETAPAS.filter((_, i) => (e.et || 0) & (1 << i)).join(', ') || '—'}</div>
                              <div><strong>Turmas</strong><br />{fmt(e.tur)}</div>
                              <div><strong>Água</strong><br />{e.ag || '—'}{e.pot === 0 ? ' · sem água potável' : ''}</div>
                              <div><strong>Energia</strong><br />{e.en || '—'}</div>
                              <div><strong>Banheiro</strong><br />{e.ban ? 'Sim' : 'Não'}</div>
                              <div><strong>Internet</strong><br />{e.net ? 'Sim' : 'Não'}</div>
                              <div><strong>Alimentação escolar</strong><br />{e.al ? 'Oferece' : 'Não oferece'}</div>
                            </div>
                          ) : <span style={{ fontSize: 13.5 }}>Escola paralisada em 2025. O Censo não traz matrículas nem infraestrutura de escolas paralisadas.</span>}
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {totalPag > 1 && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 22 }}>
          <button className="filtro-btn" disabled={pagina === 1} onClick={() => setPagina(p => Math.max(1, p - 1))}>← Anterior</button>
          <span style={{ fontSize: 14, color: 'var(--texto-suave)' }}>Página <strong>{pagina}</strong> de <strong>{fmt(totalPag)}</strong></span>
          <button className="filtro-btn" disabled={pagina === totalPag} onClick={() => setPagina(p => Math.min(totalPag, p + 1))}>Próxima →</button>
        </div>
      )}
    </>
  );
}
