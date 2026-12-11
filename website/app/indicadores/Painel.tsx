'use client';
import { useMemo, useState } from 'react';
import { MUNICIPIOS, URE_DE, LISTA_URES, somar, fmt } from '../../lib/territorio';
import { IconeAgua, IconeRaio, IconeReciclar, IconeCano, IconeEscola, IconePessoas, IconeGrafico, IconeLivro, IconeMegafone, IconeFolha } from '../components/Icones';

// As seis dimensões do Diagnóstico da Educação do Campo (estrutura de informações do CRECAF-MA)
const DIMENSOES = [
  { id: 'gerais', nome: 'Dados gerais', cor: '#1d974e', indicadores: ['Funcionamento', 'Serviços: água, luz, energia, esgotamento e lixo', 'Infraestrutura', 'Salas de aula', 'Equipamentos', 'Profissionais', 'Projetos pedagógicos', 'Multisseriada / multietapa', 'Situação: ativo, paralisado ou extinto', 'Transporte'] },
  { id: 'matriculas', nome: 'Matrículas', cor: '#87451d', indicadores: ['Etapas', 'Gênero', 'Cor/raça', 'Faixa etária', 'Turno / tempo', 'Alimentação escolar'] },
  { id: 'docentes', nome: 'Docentes', cor: '#0079be', indicadores: ['Total', 'Etapa de ensino', 'Gênero', 'Cor/raça', 'Faixa etária', 'Formação', 'Vínculo', 'Organização da turma que atua'] },
  { id: 'turmas', nome: 'Turmas', cor: '#d97a06', indicadores: [], previstos: 5 },
  { id: 'gestores', nome: 'Gestores', cor: '#b08a00', indicadores: [], previstos: 6 },
  { id: 'comunidade', nome: 'Relação com a comunidade', cor: '#d02318', indicadores: [], previstos: 6 },
] as { id: string; nome: string; cor: string; indicadores: string[]; previstos?: number }[];

const SERVICOS = [
  { titulo: 'Abastecimento de água', icone: <IconeAgua />, itens: ['Rede pública', 'Poço artesiano', 'Cacimba, cisterna ou poço', 'Carro-pipa', 'Rio, igarapé, riacho ou córrego', 'Sem abastecimento'] },
  { titulo: 'Energia', icone: <IconeRaio />, itens: ['Rede pública', 'Fontes renováveis ou alternativas', 'Gerador a combustível fóssil', 'Sem energia'] },
  { titulo: 'Destinação de resíduos', icone: <IconeReciclar />, itens: ['Coleta pública ou comunitária', 'Destinação pelo poder público', 'Queima', 'Enterra', 'Descarte em outra área'] },
  { titulo: 'Esgotamento sanitário', icone: <IconeCano />, itens: ['Rede pública', 'Fossa séptica', 'Fossa rudimentar ou comum', 'Sem esgotamento'] },
  { titulo: 'Tratamento de resíduos', icone: <IconeFolha />, itens: ['Reutilização', 'Reciclagem', 'Separação', 'Sem tratamento'] },
];

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

function Linha({ rotulo, valor, total, cor }: { rotulo: string; valor?: number; total?: number; cor?: string }) {
  if (valor === undefined) return <div className="ind-linha"><span>{rotulo}</span><span className="pend">—</span></div>;
  return (
    <div style={{ padding: '6px 0', borderBottom: '1px dashed var(--borda)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
        <span>{rotulo}</span><strong style={{ color: 'var(--verde-mata)', fontWeight: 900 }}>{fmt(valor)}{total ? <span style={{ color: 'var(--texto-suave)', fontWeight: 700 }}> · {pct(valor, total)}%</span> : null}</strong>
      </div>
      {total ? <div className="barra"><span style={{ width: `${pct(valor, total)}%`, background: cor || 'var(--verde-folha)' }} /></div> : null}
    </div>
  );
}

function CardIntegrar({ titulo, itens, icone }: { titulo: string; itens: string[]; icone?: React.ReactNode }) {
  return (
    <div className="ind-card">
      <h3>{icone}{titulo}</h3>
      <div style={{ margin: '4px 0 8px' }}><span className="selo-integrar">Dados a integrar</span></div>
      {itens.map(i => <Linha key={i} rotulo={i} />)}
    </div>
  );
}

export default function Painel() {
  const [dim, setDim] = useState('gerais');
  const [ure, setUre] = useState('');
  const [mun, setMun] = useState('');

  const munsRecorte = useMemo(() => MUNICIPIOS.filter(m => (!ure || URE_DE[m.chave] === ure) && (!mun || m.chave === mun)), [ure, mun]);
  const t = useMemo(() => somar(munsRecorte.map(m => m.chave)), [munsRecorte]);
  const d = DIMENSOES.find(x => x.id === dim)!;
  const recorteNome = mun ? MUNICIPIOS.find(m => m.chave === mun)?.nome : ure ? `URE ${ure}` : 'Maranhão';
  const listaMun = [...MUNICIPIOS].filter(m => !ure || URE_DE[m.chave] === ure).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  return (
    <>
      <div className="barra-filtros" style={{ marginBottom: 22 }}>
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

      <div className="painel">
        <nav className="menu-lateral" aria-label="Dimensões">
          {DIMENSOES.map(x => (
            <button key={x.id} className={dim === x.id ? 'ativo' : ''} onClick={() => setDim(x.id)}>
              <span className="bolinha" style={{ background: x.cor }} />{x.nome}
            </button>
          ))}
        </nav>

        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
            <h2 className="secao-titulo" style={{ margin: 0 }}>
              <span style={{ display: 'inline-block', width: 14, height: 14, borderRadius: 4, background: d.cor, marginRight: 10 }} />
              {d.nome}
            </h2>
          </div>

          {dim === 'gerais' && (
            <>
              <div className="ind-grid" style={{ marginBottom: 16 }}>
                <div className="ind-card">
                  <h3><IconeEscola />Escolas municipais do campo</h3>
                  <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Censo Escolar 2024</span></div>
                  <div className="stat-numero" style={{ fontSize: 40, margin: '6px 0 10px' }}>{fmt(t.e)}</div>
                  <Linha rotulo="Com até 50 matrículas" valor={t.peq} total={t.e} />
                </div>
                <div className="ind-card">
                  <h3><IconeMapa2 />Localização diferenciada</h3>
                  <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Censo Escolar 2024</span></div>
                  <Linha rotulo="Sem localização diferenciada" valor={t.dif['0']} total={t.e} cor="#1d974e" />
                  <Linha rotulo="Área de assentamento" valor={t.dif['1']} total={t.e} cor="#fdab01" />
                  <Linha rotulo="Comunidade quilombola" valor={t.dif['3']} total={t.e} cor="#87451d" />
                  <Linha rotulo="Terra indígena" valor={t.dif['2']} total={t.e} cor="#d02318" />
                  <Linha rotulo="Povos e comunidades tradicionais" valor={t.dif['8']} total={t.e} cor="#0079be" />
                </div>
              </div>
              <h3 style={{ fontFamily: 'var(--fonte-texto)', fontWeight: 900, color: 'var(--verde-mata)', margin: '22px 0 10px' }}>Serviços e infraestrutura das escolas</h3>
              <div className="ind-grid">
                {SERVICOS.map(s => <CardIntegrar key={s.titulo} titulo={s.titulo} itens={s.itens} icone={s.icone} />)}
              </div>
              <h3 style={{ fontFamily: 'var(--fonte-texto)', fontWeight: 900, color: 'var(--verde-mata)', margin: '22px 0 10px' }}>Demais indicadores da dimensão</h3>
              <div className="ind-grid">
                <CardIntegrar titulo="Funcionamento e situação" itens={['Escolas ativas', 'Escolas paralisadas', 'Escolas extintas']} />
                <CardIntegrar titulo="Estrutura" itens={['Infraestrutura', 'Salas de aula', 'Equipamentos', 'Profissionais']} />
                <CardIntegrar titulo="Organização pedagógica" itens={['Projetos pedagógicos', 'Turmas multisseriadas / multietapa', 'Transporte escolar']} />
              </div>
            </>
          )}

          {dim === 'matriculas' && (
            <div className="ind-grid">
              <div className="ind-card">
                <h3><IconePessoas />Matrículas</h3>
                <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Censo Escolar 2024</span></div>
                <div className="stat-numero" style={{ fontSize: 40, margin: '6px 0 10px' }}>{fmt(t.mat)}</div>
                <div className="ind-linha"><span>Média por escola</span><strong>{t.e ? fmt(Math.round(t.mat / t.e)) : '—'}</strong></div>
              </div>
              <div className="ind-card">
                <h3><IconeLivro />Etapas oferecidas</h3>
                <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Escolas que oferecem a etapa</span></div>
                <Linha rotulo="Educação Infantil" valor={t.inf} total={t.e} cor="#fdab01" />
                <Linha rotulo="Ensino Fundamental" valor={t.fund} total={t.e} cor="#1d974e" />
                <Linha rotulo="Ensino Médio" valor={t.med} total={t.e} cor="#0079be" />
                <Linha rotulo="EJA" valor={t.eja} total={t.e} cor="#d02318" />
              </div>
              <CardIntegrar titulo="Perfil dos estudantes" itens={['Gênero', 'Cor/raça', 'Faixa etária']} />
              <CardIntegrar titulo="Oferta" itens={['Turno / tempo', 'Alimentação escolar']} />
            </div>
          )}

          {dim === 'docentes' && (
            <div className="ind-grid">
              <div className="ind-card">
                <h3><IconeGrafico />Docentes</h3>
                <div style={{ margin: '4px 0 8px' }}><span className="selo-real">Censo Escolar 2024</span></div>
                <div className="stat-numero" style={{ fontSize: 40, margin: '6px 0 10px' }}>{fmt(t.doc)}</div>
                <div className="ind-linha"><span>Média por escola</span><strong>{t.e ? (t.doc / t.e).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '—'}</strong></div>
                <div className="ind-linha"><span>Matrículas por docente</span><strong>{t.doc ? (t.mat / t.doc).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) : '—'}</strong></div>
              </div>
              <CardIntegrar titulo="Atuação" itens={['Etapa de ensino', 'Organização da turma que atua']} />
              <CardIntegrar titulo="Perfil" itens={['Gênero', 'Cor/raça', 'Faixa etária']} />
              <CardIntegrar titulo="Formação e vínculo" itens={['Formação', 'Vínculo']} />
            </div>
          )}

          {['turmas', 'gestores', 'comunidade'].includes(dim) && (
            <div className="ind-card" style={{ textAlign: 'center', padding: '36px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
                {dim === 'comunidade' ? <IconeMegafone t={40} /> : <IconePessoas t={40} />}
              </div>
              <h3 style={{ justifyContent: 'center', fontSize: 19 }}>{d.previstos} indicadores em construção</h3>
              <p style={{ fontSize: 14.5, color: 'var(--texto-suave)', maxWidth: 520, margin: '8px auto 0' }}>
                Esta dimensão será alimentada pelo formulário aplicado pelos agentes territoriais junto a gestores e professores das escolas.
              </p>
              <div style={{ marginTop: 12 }}><span className="selo-integrar">Dados a integrar</span></div>
            </div>
          )}

          <p style={{ fontSize: 12.5, color: 'var(--texto-suave)', marginTop: 18 }}>
            Fontes: Censo Escolar 2024 (INEP/MEC), escolas da rede municipal com localização rural. Fontes previstas para os demais indicadores: formulário com gestores e professores aplicado pelos Agentes de Governança Territorial.
          </p>
        </div>
      </div>
    </>
  );
}

function IconeMapa2() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#b06b00" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2.2" /></svg>;
}
