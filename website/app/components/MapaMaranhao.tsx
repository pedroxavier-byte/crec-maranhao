'use client';
import { useMemo, useRef, useState } from 'react';
import mapa from '../../lib/mapa-ma.json';
import { URES_AGENTES, FONTE_AGENTES } from '@data/agentesGovernanca';
import { dadosMunicipio, MUNICIPIOS as MUNS, URE_DE, AGENTES_DE, LISTA_URES, ANO_CENSO, fmt, type Valores, type Mun } from '../../lib/territorio';


// Posição dos nomes no mapa (dx, dy, alinhamento) para evitar sobreposição
const ROTULO: Record<string, [number, number, 'start' | 'end' | 'middle']> = {
  'turiacu': [-11, 4, 'end'], 'bacuri': [9, -9, 'start'],
  'presidente medici': [11, -4, 'start'], 'maranhaozinho': [-11, 9, 'end'],
  'sao luis': [-11, 2, 'end'], 'sao jose de ribamar': [11, -6, 'start'],
  'santa rita': [11, -2, 'start'], 'itapecuru mirim': [11, 6, 'start'], 'cantanhede': [11, 9, 'start'],
  'viana': [-11, -1, 'end'], 'cajari': [11, 4, 'start'], 'moncao': [-11, 5, 'end'], 'igarape do meio': [0, 20, 'middle'],
  'centro novo do maranhao': [-11, 4, 'end'],
  'vitorino freire': [-11, 0, 'end'], 'sao luis gonzaga do maranhao': [-11, -3, 'end'], 'paulo ramos': [-11, 10, 'end'],
  'lago do junco': [-6, 20, 'middle'], 'pedreiras': [2, 26, 'middle'],
  'capinzal do norte': [11, 13, 'start'], 'codo': [11, -3, 'start'], 'alto alegre do maranhao': [11, -8, 'start'],
  'sao bernardo': [-11, 4, 'end'], 'sao joao do soter': [11, -5, 'start'], 'buriticupu': [-11, 4, 'end'], 'acailandia': [-11, 4, 'end'], 'imperatriz': [-11, 4, 'end'],
};

type Camada = 'agentes' | 'escolas' | 'matriculas' | 'quilombola' | 'assentamento' | 'indigena' | 'paralisada' | 'multi' | 'semagua';
const CAMADAS: { id: Camada; rotulo: string }[] = [
  { id: 'agentes', rotulo: 'Municípios com agente' },
  { id: 'escolas', rotulo: 'Escolas do campo em atividade' },
  { id: 'matriculas', rotulo: 'Matrículas no campo' },
  { id: 'quilombola', rotulo: 'Escolas em comunidade quilombola' },
  { id: 'assentamento', rotulo: 'Escolas em assentamento' },
  { id: 'indigena', rotulo: 'Escolas em terra indígena' },
  { id: 'paralisada', rotulo: 'Escolas do campo paralisadas' },
  { id: 'multi', rotulo: 'Turmas multi ou multietapa' },
  { id: 'semagua', rotulo: 'Escolas sem abastecimento de água' },
];

// Escalas na identidade CRECAF
const ESCALA_VERDE = ['#eef3e6', '#c9e2b3', '#8cc63f', '#1d974e', '#044a1e'];
const ESCALA_SOL = ['#fbf3dc', '#fde39a', '#fdab01', '#d97a06', '#87451d'];
const ESCALA_RIO = ['#eaf4fa', '#b9dcf0', '#5fb1dd', '#0079be', '#004a78'];
const ESCALA_URUCUM = ['#fbe9e7', '#f6b9b2', '#ea7a6e', '#d02318', '#7f150e'];

const CAMPO: Record<Exclude<Camada, 'agentes'>, string> = {
  escolas: 'ativa', matriculas: 'QT_MAT_BAS', quilombola: 'dif_quil', assentamento: 'dif_assent', indigena: 'dif_indig',
  paralisada: 'paralisada', multi: 'MULTI_TURMAS', semagua: 'IN_AGUA_INEXISTENTE',
};
function valor(c: Camada, e?: Valores | null) {
  if (!e || c === 'agentes') return 0;
  return e[CAMPO[c]] || 0;
}
const CORTES: Record<Exclude<Camada, 'agentes'>, number[]> = {
  escolas: [1, 15, 30, 50, 90],
  matriculas: [1, 1000, 2500, 5000, 10000],
  quilombola: [1, 3, 8, 15, 30],
  assentamento: [1, 3, 8, 15, 30],
  indigena: [1, 2, 4, 8, 15],
  paralisada: [1, 3, 6, 12, 25],
  multi: [1, 15, 40, 80, 150],
  semagua: [1, 2, 4, 8, 15],
};
const ESCALA: Record<Exclude<Camada, 'agentes'>, string[]> = {
  escolas: ESCALA_VERDE, matriculas: ESCALA_RIO, quilombola: ESCALA_SOL, assentamento: ESCALA_SOL, indigena: ESCALA_SOL,
  paralisada: ESCALA_URUCUM, multi: ESCALA_VERDE, semagua: ESCALA_URUCUM,
};
function classe(c: Exclude<Camada, 'agentes'>, v: number) {
  const cortes = CORTES[c];
  let i = -1;
  cortes.forEach((x, j) => { if (v >= x) i = j; });
  return i;
}

export default function MapaMaranhao() {
  const [camada, setCamada] = useState<Camada>('agentes');
  const [pontos, setPontos] = useState(true);
  const [nomes, setNomes] = useState(true);
  const [ure, setUre] = useState('');
  const [sel, setSel] = useState<string>('');
  const [dica, setDica] = useState<{ x: number; y: number; t: string } | null>(null);
  const palco = useRef<HTMLDivElement>(null);
  const { largura, altura, contorno } = mapa as { largura: number; altura: number; contorno: string };

  const noRecorte = (k: string) => !ure || URE_DE[k] === ure;
  const recorte = useMemo(() => MUNS.filter(m => noRecorte(m.chave)), [ure]);
  const resumo = useMemo(() => {
    let e = 0, mat = 0, ag = 0, peq = 0, par = 0, mul = 0;
    recorte.forEach(m => {
      const s = dadosMunicipio(m.chave);
      if (s) { e += s.ativa; mat += s.QT_MAT_BAS; peq += s.peq50; par += s.paralisada; mul += s.MULTI_TURMAS; }
      ag += (AGENTES_DE[m.chave] || []).length;
    });
    return { e, mat, ag, mun: recorte.length, peq, par, mul };
  }, [recorte]);

  function cor(m: Mun) {
    if (camada === 'agentes') {
      if (AGENTES_DE[m.chave]) return '#1d974e';
      return '#d6e7cf';
    }
    const i = classe(camada, valor(camada, dadosMunicipio(m.chave)));
    return i < 0 ? '#f1efe6' : ESCALA[camada][i];
  }

  const s = sel ? MUNS.find(m => m.chave === sel) : null;
  const se = s ? dadosMunicipio(s.chave) : null;
  const sa = s ? AGENTES_DE[s.chave] || [] : [];

  function mover(ev: React.MouseEvent, m: Mun) {
    const r = palco.current?.getBoundingClientRect();
    if (!r) return;
    setDica({ x: ev.clientX - r.left, y: ev.clientY - r.top, t: m.nome });
  }

  const ures = LISTA_URES;
  const listaMun = [...MUNS].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  return (
    <>
      <div className="barra-filtros" style={{ marginBottom: 18 }}>
        <div className="campo-sel">
          <label htmlFor="f-estado">Estado</label>
          <select id="f-estado" disabled><option>Maranhão</option></select>
        </div>
        <div className="campo-sel">
          <label htmlFor="f-ure">Território (URE)</label>
          <select id="f-ure" value={ure} onChange={e => { setUre(e.target.value); setSel(''); }}>
            <option value="">Todos</option>
            {ures.map(u => <option key={u} value={u}>URE {u}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="f-mun">Município</label>
          <select id="f-mun" value={sel} onChange={e => setSel(e.target.value)}>
            <option value="">Todos</option>
            {listaMun.filter(m => noRecorte(m.chave)).map(m => <option key={m.id} value={m.chave}>{m.nome}</option>)}
          </select>
        </div>
        {(ure || sel) && (
          <button className="filtro-btn" onClick={() => { setUre(''); setSel(''); }}>Limpar</button>
        )}
      </div>

      <div className="mapa-wrap">
        <aside className="camadas" aria-label="Camadas do mapa">
          <h3>Camadas temáticas</h3>
          {CAMADAS.map(c => (
            <label key={c.id}>
              <input type="radio" name="camada" checked={camada === c.id} onChange={() => setCamada(c.id)} />
              {c.rotulo}
            </label>
          ))}
          <h3 style={{ marginTop: 16 }}>Sobreposições</h3>
          <label><input type="checkbox" checked={pontos} onChange={e => setPontos(e.target.checked)} /> Pontos dos agentes</label>
          <label><input type="checkbox" checked={nomes} onChange={e => setNomes(e.target.checked)} /> Nomes dos municípios com agente</label>

          <h3 style={{ marginTop: 16 }}>Legenda</h3>
          {camada === 'agentes' ? (
            <>
              <div className="legenda-item"><span className="legenda-cor" style={{ background: '#1d974e' }} />Município com agente</div>
              <div className="legenda-item"><span className="legenda-cor" style={{ background: '#d6e7cf' }} />Demais municípios</div>
            </>
          ) : (
            <>
              <div className="legenda-item"><span className="legenda-cor" style={{ background: '#f1efe6', border: '1px solid #ddd' }} />Nenhuma</div>
              {CORTES[camada].map((c, i) => {
                const prox = CORTES[camada][i + 1];
                return (
                  <div key={c} className="legenda-item">
                    <span className="legenda-cor" style={{ background: ESCALA[camada][i] }} />
                    {prox ? `${fmt(c)} a ${fmt(prox - 1)}` : `${fmt(c)} ou mais`}
                  </div>
                );
              })}
            </>
          )}
          {pontos && (
            <div className="legenda-item" style={{ marginTop: 6 }}>
              <svg width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="#fecd28" stroke="#044a1e" strokeWidth="2" /></svg>
              Município de referência do agente
            </div>
          )}
        </aside>

        <div className="mapa-palco" ref={palco} onMouseLeave={() => setDica(null)}>
          <svg viewBox={`0 0 ${largura} ${altura}`} role="img" aria-label="Mapa do Maranhão por município">
            <path d={contorno} fill="#044a1e" opacity="0.18" transform="translate(5 7)" />
            {MUNS.map(m => {
              const fora = !noRecorte(m.chave);
              return (
                <path
                  key={m.id}
                  d={m.d}
                  className={`mun ${sel === m.chave ? 'sel' : ''}`}
                  fill={cor(m)}
                  opacity={fora ? 0.25 : 1}
                  onClick={() => setSel(sel === m.chave ? '' : m.chave)}
                  onMouseMove={ev => mover(ev, m)}
                >
                  <title>{m.nome}</title>
                </path>
              );
            })}
            <path d={contorno} fill="none" stroke="#044a1e" strokeWidth="1.6" />
            {s && <path d={s.d} fill="none" stroke="#d02318" strokeWidth="2.6" pointerEvents="none" />}
            {pontos && MUNS.filter(m => AGENTES_DE[m.chave] && noRecorte(m.chave)).map(m => {
              const n = AGENTES_DE[m.chave].length;
              return (
                <g key={m.id} pointerEvents="none">
                  <circle cx={m.cx} cy={m.cy} r={n > 1 ? 8 : 6} fill="#fecd28" stroke="#044a1e" strokeWidth="2" />
                  {n > 1 && <text x={m.cx} y={m.cy + 3.6} textAnchor="middle" fontSize="10" fontWeight="900" fill="#044a1e" fontFamily="Nunito, sans-serif">{n}</text>}
                  {nomes && (
                    <text x={m.cx + (ROTULO[m.chave]?.[0] ?? 11)} y={m.cy + (ROTULO[m.chave]?.[1] ?? 4)} textAnchor={ROTULO[m.chave]?.[2] ?? 'start'} fontSize="10.5" fontWeight="800" fill="#044a1e" fontFamily="Nunito, sans-serif" stroke="#ffffff" strokeWidth="3" paintOrder="stroke">{m.nome}</text>
                  )}
                </g>
              );
            })}
          </svg>
          {dica && <div className="dica-mapa" style={{ left: dica.x, top: dica.y }}>{dica.t}</div>}
        </div>

        <aside className="detalhe" aria-live="polite">
          {s ? (
            <>
              <div className="rotulo">Município selecionado</div>
              <h3>{s.nome}</h3>
              <p style={{ fontSize: 13.5, color: 'var(--texto-suave)', marginTop: 2 }}>
                {URE_DE[s.chave] ? `URE ${URE_DE[s.chave]}` : 'URE não informada'} · código IBGE {s.id}
              </p>
              <div style={{ marginTop: 12 }}>
                <div className="rotulo" style={{ color: 'var(--vermelho-urucum)' }}>Agentes de governança territorial</div>
                {sa.length ? sa.map(a => (
                  <div key={a.nome} className="agente"><strong>{a.nome}</strong></div>
                )) : <p style={{ fontSize: 14, color: 'var(--texto-suave)', padding: '4px 0' }}>Nenhum agente tem este município como referência.</p>}
              </div>
              <div style={{ marginTop: 12 }}>
                <div className="rotulo">Escolas do campo (Censo {ANO_CENSO})</div>
                {se ? (
                  <>
                    <div className="dado"><span>Em atividade</span><strong>{fmt(se.ativa)}</strong></div>
                    <div className="dado"><span>Paralisadas</span><strong>{fmt(se.paralisada)}</strong></div>
                    <div className="dado"><span>Matrículas</span><strong>{fmt(se.QT_MAT_BAS)}</strong></div>
                    <div className="dado"><span>Docentes</span><strong>{fmt(se.QT_DOC_BAS)}</strong></div>
                    <div className="dado"><span>Turmas multi ou multietapa</span><strong>{fmt(se.MULTI_TURMAS)}</strong></div>
                    <div className="dado"><span>Em comunidade quilombola</span><strong>{fmt(se.dif_quil)}</strong></div>
                    <div className="dado"><span>Em assentamento</span><strong>{fmt(se.dif_assent)}</strong></div>
                    <div className="dado"><span>Em terra indígena</span><strong>{fmt(se.dif_indig)}</strong></div>
                    <div className="dado"><span>Sem abastecimento de água</span><strong>{fmt(se.IN_AGUA_INEXISTENTE)}</strong></div>
                    <div className="dado"><span>Com internet</span><strong>{fmt(se.IN_INTERNET)}</strong></div>
                    <a href={`/escolas/campo?municipio=${encodeURIComponent(s.nome)}`} className="material-link">Ver as escolas →</a>
                  </>
                ) : <p style={{ fontSize: 14, color: 'var(--texto-suave)' }}>Sem escolas do campo no Censo {ANO_CENSO}.</p>}
              </div>
            </>
          ) : (
            <>
              <div className="rotulo">Detalhes</div>
              <h3>{ure ? `URE ${ure}` : 'Maranhão'}</h3>
              <p style={{ fontSize: 14, color: 'var(--texto-suave)', margin: '6px 0 12px' }}>
                Clique em um município no mapa para ver os agentes e os dados das escolas.
              </p>
              <div className="dado"><span>Municípios no recorte</span><strong>{resumo.mun}</strong></div>
              <div className="dado"><span>Agentes no recorte</span><strong>{resumo.ag}</strong></div>
              <div className="dado"><span>Escolas do campo em atividade</span><strong>{fmt(resumo.e)}</strong></div>
              <div className="dado"><span>Escolas paralisadas</span><strong>{fmt(resumo.par)}</strong></div>
              <div className="dado"><span>Matrículas</span><strong>{fmt(resumo.mat)}</strong></div>
              <div className="dado"><span>Escolas com até 50 matrículas</span><strong>{fmt(resumo.peq)}</strong></div>
              <div className="dado"><span>Turmas multi ou multietapa</span><strong>{fmt(resumo.mul)}</strong></div>
              {ure && (
                <div style={{ marginTop: 12 }}>
                  <div className="rotulo" style={{ color: 'var(--vermelho-urucum)' }}>Agentes da URE</div>
                  {URES_AGENTES.find(u => u.ure === ure)?.agentes.map(a => (
                    <div key={a.nome} className="agente"><strong>{a.nome}</strong><span>{a.municipio}</span></div>
                  ))}
                </div>
              )}
            </>
          )}
        </aside>
      </div>

      <p style={{ fontSize: 12.5, color: 'var(--texto-suave)', marginTop: 14 }}>
        Fontes: {FONTE_AGENTES} Escolas: microdados do Censo Escolar {ANO_CENSO} (INEP/MEC), escolas do campo de todas as redes. Cada ponto indica o município de referência informado para o agente.
      </p>
    </>
  );
}
