'use client';
import { useMemo, useState } from 'react';
import { MUNICIPIOS, URE_DE, LISTA_URES, INDICADORES, BASE, ANO_CENSO, somar, fmt, pct, type Valores } from '../../lib/territorio';

// As seis dimensões do Diagnóstico da Educação do Campo
const DIMENSOES = [
  { id: 'gerais', nome: 'Dados gerais', cor: '#1d974e' },
  { id: 'matriculas', nome: 'Matrículas', cor: '#87451d' },
  { id: 'docentes', nome: 'Docentes', cor: '#0079be' },
  { id: 'turmas', nome: 'Turmas', cor: '#d97a06' },
  { id: 'gestores', nome: 'Gestores', cor: '#b08a00' },
  { id: 'comunidade', nome: 'Relação com a comunidade', cor: '#d02318' },
];

// Itens da dimensão Relação com a comunidade: dados ainda a pesquisar e inserir.
// destaque = itens marcados em vermelho na estrutura do formulário.
const ITENS_COMUNIDADE: { rotulo: string; destaque?: boolean }[] = [
  { rotulo: 'Localização da escola' },
  { rotulo: 'Órgãos colegiados em funcionamento na escola' },
  { rotulo: 'Espaços para atividades de integração escola-comunidade' },
  { rotulo: 'Escola realiza atividade na comunidade' },
  { rotulo: 'Escola possui unidade executora' },
  { rotulo: 'Escola tem auto-organização estudantil', destaque: true },
  { rotulo: 'Escola tem participação dos movimentos sociais', destaque: true },
  { rotulo: 'Financiamento e articulação institucional' },
];

const NOME_BASE: Record<string, string> = { esc: 'das escolas', mat: 'das matrículas', doc: 'dos docentes', gest: 'dos gestores', tur: 'das turmas' };

function Linha({ rotulo, valor, total, cor }: { rotulo: string; valor: number; total?: number; cor: string }) {
  const p = total ? pct(valor, total) : null;
  return (
    <div style={{ padding: '6px 0', borderBottom: '1px dashed var(--borda)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 14 }}>
        <span>{rotulo}</span>
        <strong style={{ color: 'var(--verde-mata)', fontWeight: 900, whiteSpace: 'nowrap' }}>
          {fmt(valor)}{p !== null && <span style={{ color: 'var(--texto-suave)', fontWeight: 700 }}> · {p.toLocaleString('pt-BR')}%</span>}
        </strong>
      </div>
      {p !== null && <div className="barra"><span style={{ width: `${Math.min(100, p)}%`, background: cor }} /></div>}
    </div>
  );
}

function Destaque({ rotulo, valor, cor }: { rotulo: string; valor: number; cor: string }) {
  return (
    <div className="ind-card" style={{ borderTop: `5px solid ${cor}`, padding: '14px 16px' }}>
      <div className="stat-numero" style={{ fontSize: 30 }}>{fmt(valor)}</div>
      <div style={{ fontSize: 13.5, color: 'var(--texto-suave)', marginTop: 4 }}>{rotulo}</div>
    </div>
  );
}

export default function Painel() {
  const [dim, setDim] = useState('gerais');
  const [ure, setUre] = useState('');
  const [mun, setMun] = useState('');

  const munsRecorte = useMemo(() => MUNICIPIOS.filter(m => (!ure || URE_DE[m.chave] === ure) && (!mun || m.chave === mun)), [ure, mun]);
  const t: Valores = useMemo(() => somar(munsRecorte.map(m => m.chave)), [munsRecorte]);
  const d = DIMENSOES.find(x => x.id === dim)!;
  const recorteNome = mun ? MUNICIPIOS.find(m => m.chave === mun)?.nome : ure ? `URE ${ure}` : 'Maranhão';
  const listaMun = [...MUNICIPIOS].filter(m => !ure || URE_DE[m.chave] === ure).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  const grupos = useMemo(() => {
    const g: { nome: string; base: string | null; itens: typeof INDICADORES }[] = [];
    INDICADORES.filter(i => i.dim === dim).forEach(i => {
      let x = g.find(y => y.nome === i.grupo);
      if (!x) { x = { nome: i.grupo, base: i.base, itens: [] }; g.push(x); }
      x.itens.push(i);
    });
    return g;
  }, [dim]);

  return (
    <>
      <div className="barra-filtros" style={{ marginBottom: 18 }}>
        <div className="campo-sel">
          <label htmlFor="i-estado">Estado</label>
          <select id="i-estado" disabled><option>Maranhão</option></select>
        </div>
        <div className="campo-sel">
          <label htmlFor="i-ure">Território (URE)</label>
          <select id="i-ure" value={ure} onChange={e => { setUre(e.target.value); setMun(''); }}>
            <option value="">Todos</option>
            {LISTA_URES.map(u => <option key={u} value={u}>URE {u}</option>)}
          </select>
        </div>
        <div className="campo-sel">
          <label htmlFor="i-mun">Município</label>
          <select id="i-mun" value={mun} onChange={e => setMun(e.target.value)}>
            <option value="">Todos</option>
            {listaMun.map(m => <option key={m.id} value={m.chave}>{m.nome}</option>)}
          </select>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 14, color: 'var(--texto-suave)' }}>
          Recorte: <strong style={{ color: 'var(--verde-mata)' }}>{recorteNome}</strong> · {munsRecorte.length} município(s)
        </div>
      </div>

      <div className="ind-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', marginBottom: 22 }}>
        <Destaque rotulo="escolas do campo em atividade" valor={t.ativa} cor="#1d974e" />
        <Destaque rotulo="escolas paralisadas" valor={t.paralisada} cor="#d02318" />
        <Destaque rotulo="matrículas" valor={t.QT_MAT_BAS} cor="#87451d" />
        <Destaque rotulo="docentes (contagem por escola)" valor={t.QT_DOC_BAS} cor="#0079be" />
        <Destaque rotulo="turmas" valor={t.QT_TUR_BAS} cor="#d97a06" />
        <Destaque rotulo="gestores" valor={t.QT_GEST_BAS} cor="#b08a00" />
      </div>

      <div className="painel">
        <nav className="menu-lateral" aria-label="Dimensões">
          {DIMENSOES.map(x => (
            <button key={x.id} className={dim === x.id ? 'ativo' : ''} onClick={() => setDim(x.id)}>
              <span className="bolinha" style={{ background: x.cor }} />{x.nome}
            </button>
          ))}
        </nav>

        <div>
          <h2 className="secao-titulo" style={{ marginBottom: 14 }}>
            <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 4, background: d.cor, marginRight: 10 }} />
            {d.nome}
          </h2>

          <div className="ind-grid">
            {dim === 'gerais' && (
              <>
                <div className="ind-card">
                  <h3>Funcionamento</h3>
                  <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Censo Escolar {ANO_CENSO}</span></div>
                  <Linha rotulo="Em atividade" valor={t.ativa} total={t.ativa + t.paralisada} cor={d.cor} />
                  <Linha rotulo="Paralisadas" valor={t.paralisada} total={t.ativa + t.paralisada} cor="#d02318" />
                  <Linha rotulo="Com até 50 matrículas" valor={t.peq50} total={t.ativa} cor={d.cor} />
                </div>
                <div className="ind-card">
                  <h3>Localização diferenciada</h3>
                  <div style={{ margin: '4px 0 8px' }}><span className="selo-real">% das escolas</span></div>
                  <Linha rotulo="Área de assentamento" valor={t.dif_assent} total={t.ativa} cor="#fdab01" />
                  <Linha rotulo="Comunidade quilombola" valor={t.dif_quil} total={t.ativa} cor="#87451d" />
                  <Linha rotulo="Terra indígena" valor={t.dif_indig} total={t.ativa} cor="#d02318" />
                  <Linha rotulo="Povos e comunidades tradicionais" valor={t.dif_trad} total={t.ativa} cor="#0079be" />
                  <Linha rotulo="Urbanas em área diferenciada" valor={t.urbana_dif} total={t.ativa} cor="#4d5b52" />
                </div>
                <div className="ind-card">
                  <h3>Rede de ensino</h3>
                  <div style={{ margin: '4px 0 8px' }}><span className="selo-real">% das escolas</span></div>
                  <Linha rotulo="Municipal" valor={t.rede_mun} total={t.ativa} cor={d.cor} />
                  <Linha rotulo="Estadual" valor={t.rede_est} total={t.ativa} cor={d.cor} />
                  <Linha rotulo="Federal" valor={t.rede_fed} total={t.ativa} cor={d.cor} />
                  <Linha rotulo="Privada, comunitária ou conveniada" valor={t.rede_priv} total={t.ativa} cor={d.cor} />
                </div>
              </>
            )}
            {dim === 'comunidade' && ITENS_COMUNIDADE.map((item, n) => (
              <div key={item.rotulo} className="ind-card" style={{ borderTop: `5px solid ${d.cor}` }}>
                <h3 style={item.destaque ? { color: '#d02318' } : undefined}>{n + 1}. {item.rotulo}</h3>
                <div style={{ margin: '4px 0 8px' }}><span className="selo-integrar">A pesquisar</span></div>
                <p style={{ fontSize: 14, color: 'var(--texto-suave)', margin: 0 }}>
                  Dados a serem pesquisados e inseridos a partir dos instrumentos aplicados pelos agentes territoriais.
                </p>
              </div>
            ))}
            {grupos.map(g => {
              const total = g.base ? t[BASE[g.base]] : undefined;
              return (
                <div key={g.nome} className="ind-card">
                  <h3>{g.nome}</h3>
                  <div style={{ margin: '4px 0 8px' }}>
                    <span className="selo-real">{g.base ? `% ${NOME_BASE[g.base]}` : 'Total no recorte'}</span>
                  </div>
                  {g.itens.map(i => <Linha key={i.id + i.rotulo} rotulo={i.rotulo} valor={t[i.id] || 0} total={total} cor={d.cor} />)}
                </div>
              );
            })}
          </div>

          <p style={{ fontSize: 12.5, color: 'var(--texto-suave)', marginTop: 18 }}>
            Fonte: microdados do Censo Escolar {ANO_CENSO} (INEP/MEC). Escolas do campo de todas as redes, isto é, escolas rurais e escolas em área de
            assentamento, terra indígena, comunidade quilombola ou de povos e comunidades tradicionais. Os percentuais de infraestrutura são calculados sobre as
            escolas em atividade. Docentes e gestores são contados por escola, então quem atua em mais de uma escola aparece mais de uma vez. As turmas multi ou
            multietapa somam as turmas que juntam Educação Infantil e anos iniciais e as turmas multi dos anos finais, conforme a classificação do INEP. O que o
            Censo não registra, como o estado de conservação, a qualidade dos serviços e a participação da comunidade, virá dos instrumentos do Anuário aplicados
            pelos agentes territoriais.
          </p>
        </div>
      </div>
    </>
  );
}
