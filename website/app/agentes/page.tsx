import { URES_AGENTES, TOTAL_AGENTES, MUNICIPIOS_COM_AGENTE, FONTE_AGENTES} from '@data/agentesGovernanca';
import { Cabeca, Ornamento, ArteLogo } from '../components/Marca';
import { IconeEscola, IconeMegafone, IconeGrafico } from '../components/Icones';

export const metadata = { title: 'Agentes do Novo Pronacampo · CRECAF-MA' };

const iniciais = (nome: string) => {
  const p = nome.split(' ').filter(x => x.length > 2);
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
};

const ures = [...URES_AGENTES].sort((a, b) => a.ure.localeCompare(b.ure, 'pt-BR'));

export default function AgentesPage() {
  return (
    <>
      <Cabeca
        rotulo="Agentes do Novo Pronacampo"
        titulo="Agentes de Governança"
        destaque="Territorial"
        sub="Educação do Campo, das Águas e das Florestas do Maranhão. Os agentes articulam escolas, secretarias municipais e comunidades em cada Unidade Regional de Educação."
        arte={<ArteLogo />}
      />

      <section className="numeros">
        <div className="numeros-inner" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="numero"><strong>{TOTAL_AGENTES}</strong><span>agentes de governança territorial em atividade</span></div>
          <div className="numero"><strong>{URES_AGENTES.length}</strong><span>Unidades Regionais de Educação (URE) atendidas</span></div>
          <div className="numero"><strong>{MUNICIPIOS_COM_AGENTE.length}</strong><span>municípios de referência dos agentes</span></div>
        </div>
      </section>

      <div className="container">
        <section className="secao" style={{ paddingTop: 44 }} id="quadro">
          <div className="secao-header">
            <div>
              <div className="rotulo">Quadro atualizado em dezembro de 2026</div>
              <h2 className="secao-titulo">Relação dos agentes por Unidade Regional de Educação</h2>
              <p className="secao-sub">Ao lado de cada foto, o nome e o município de referência do agente.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href="/mapas" className="ver-mais">Ver no mapa →</a>
              <a href="/mapas/mapa-agentes-governanca-territorial-ma-2026.pdf" target="_blank" className="ver-mais">Baixar PDF</a>
            </div>
          </div>

          <div className="quadro-ures">
            {ures.map(u => (
              <div key={u.ure} className="ure-bloco">
                <div className="ure-topo">
                  <h3>URE {u.ure}</h3>
                  <span className="ure-num" aria-label={`${u.agentes.length} agentes`}>{u.agentes.length}</span>
                </div>
                {u.agentes.map(a => (
                  <div key={a.nome} className="agente">
                    {a.foto
                      ? <img src={a.foto} alt={`Foto de ${a.nome}`} className="agente-foto" loading="lazy" width={56} height={56} />
                      : <span className="agente-foto agente-iniciais" aria-hidden="true">{iniciais(a.nome)}</span>}
                    <div>
                      <strong>{a.nome}</strong>
                      <span>{a.municipio}</span>
                    </div>
                  </div>
                ))}
                <details className="ure-muns">
                  <summary>Municípios da URE ({u.municipios.length})</summary>
                  <p style={{ marginTop: 6 }}>{u.municipios.join(', ')}</p>
                </details>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--texto-suave)', marginTop: 4 }}>Fonte: {FONTE_AGENTES}</p>
        </section>

        <section className="secao" style={{ paddingTop: 0 }}>
          <div style={{ marginBottom: 28 }}><Ornamento largura={140} /></div>
          <div className="secao-header">
            <div>
              <div className="rotulo">Área restrita</div>
              <h2 className="secao-titulo">Portal do Agente</h2>
              <p className="secao-sub">Espaço para os agentes registrarem pesquisas nas escolas e ações nas secretarias municipais de educação.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href="/agentes/login" className="btn btn-verde">Entrar no portal</a>
              <a href="/agentes/cadastro" className="btn btn-claro">Solicitar cadastro</a>
            </div>
          </div>
          <div className="grade-3">
            {[
              { icone: <IconeEscola />, titulo: 'Pesquisa nas escolas', desc: 'Registre visitas e dados coletados nas escolas do campo, quilombolas e indígenas do seu município.' },
              { icone: <IconeMegafone />, titulo: 'Ações nas secretarias', desc: 'Documente reuniões e articulações realizadas nas secretarias municipais de educação.' },
              { icone: <IconeGrafico />, titulo: 'Acompanhamento', desc: 'Visualize as atividades registradas e a situação de aprovação dos seus relatórios.' },
            ].map(item => (
              <div key={item.titulo} className="card">
                <div className="card-body">
                  <div className="aba-icone" style={{ background: 'var(--caixa-anotacao)', marginBottom: 12 }}>{item.icone}</div>
                  <h3 style={{ fontFamily: 'var(--fonte-texto)', fontSize: 17, fontWeight: 900, color: 'var(--verde-mata)', marginBottom: 6 }}>{item.titulo}</h3>
                  <p style={{ fontSize: 14, color: 'var(--texto-claro)', lineHeight: 1.5 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="aviso" style={{ marginTop: 22 }}>
            <strong>Como funciona o acesso.</strong> Solicite o cadastro, aguarde a aprovação da coordenação do CRECAF-MA e, depois do e-mail de confirmação, entre com e-mail e senha no Portal do Agente.
          </div>
          <p style={{ fontSize: 13, color: 'var(--texto-suave)', marginTop: 18 }}>
            Seleção coordenada pela SEDUC-MA em observância à Portaria MEC nº 538, de 24 de julho de 2025, que institui a Política Nacional de Educação do Campo, das Águas e das Florestas (Novo PRONACAMPO).
          </p>
        </section>
      </div>
    </>
  );
}
