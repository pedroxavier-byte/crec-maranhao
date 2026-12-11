import { noticiasMock } from '@data/noticias';
import { TOTAL_AGENTES, URES_AGENTES, MUNICIPIOS_COM_AGENTE } from '@data/agentesGovernanca';
import Paisagem from './components/Paisagem';
import { Ornamento } from './components/Marca';
import { IconeLivro, IconeAlvo, IconeFolha, IconeDoc, IconePessoas, IconeMapa } from './components/Icones';
import escolasPorMunicipio from '../lib/escolas-por-municipio.json';

const est = Object.values(escolasPorMunicipio as Record<string, { e: number; mat: number }>);
const totalEscolas = est.reduce((s, m) => s + m.e, 0);
const totalMatriculas = est.reduce((s, m) => s + m.mat, 0);
const fmt = (n: number) => n.toLocaleString('pt-BR');

const ultimas = [...noticiasMock].sort((a, b) => b.dataPublicacao.localeCompare(a.dataPublicacao)).slice(0, 3);
const TIPO_COR: Record<string, string> = { noticia: '#87451d', evento: '#044a1e', edital: '#d02318', comunicado: '#0079be' };
function formatDate(d: string) {
  return new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

const MARCOS = [
  { data: 'Jul 2025', texto: 'Portaria MEC nº 538 institui a Política Nacional de Educação do Campo, das Águas e das Florestas', cor: '#1d974e' },
  { data: 'Ago 2026', texto: 'Edital nº 001/2026 seleciona os Agentes de Governança Territorial', cor: '#fdab01' },
  { data: 'Set 2026', texto: 'Relação dos agentes por Unidade Regional de Educação', cor: '#fdab01' },
  { data: 'Nov 2026', texto: 'Lançamento do Centro de Referência na UFMA, Campus Bacabal', cor: '#d02318' },
  { data: 'Dez 2026', texto: `Ofício nº 31/2026 da SEDUC-MA completa o quadro de ${TOTAL_AGENTES} agentes`, cor: '#0079be' },
];

const ABAS_CARDS = [
  { href: '/praticas', titulo: 'Práticas educativas', texto: 'Conheça experiências e metodologias', icone: <IconeFolha />, fundo: '#e4ece5' },
  { href: '/producao', titulo: 'Produção científica', texto: 'Acesse estudos e pesquisas', icone: <IconeDoc />, fundo: '#f3ecd8' },
  { href: '/agentes', titulo: 'Agentes do Novo Pronacampo', texto: 'Conheça os agentes e suas ações', icone: <IconePessoas />, fundo: '#e2f0f9' },
  { href: '/acoes', titulo: 'Ações no estado', texto: 'Acompanhe iniciativas e articulações', icone: <IconeMapa />, fundo: '#fff3cf' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="hero-rotulo">Educação do Campo, das Águas e das Florestas</span>
            <h1 className="hero-titulo">Territorializar a educação: <em>monitorar e avaliar</em></h1>
            <p className="hero-sub">
              Indicadores, mapas, práticas e pesquisas sobre as escolas do campo, quilombolas, indígenas e das águas do Maranhão, reunidos em um só lugar.
            </p>
            <div className="hero-btns">
              <a href="/indicadores" className="btn btn-verde">Explorar indicadores <span aria-hidden="true">→</span></a>
              <a href="/mapas" className="btn btn-claro">Acessar mapas <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="hero-arte"><Paisagem /></div>
        </div>
      </section>

      <section className="numeros" aria-label="Números do Centro de Referência">
        <div className="numeros-inner">
          <div className="numero"><strong>{TOTAL_AGENTES}</strong><span>agentes de governança territorial em atividade</span></div>
          <div className="numero"><strong>{URES_AGENTES.length}</strong><span>Unidades Regionais de Educação atendidas</span></div>
          <div className="numero"><strong>{fmt(totalEscolas)}</strong><span>escolas municipais do campo (Censo Escolar 2024)</span></div>
          <div className="numero"><strong>{fmt(totalMatriculas)}</strong><span>matrículas nessas escolas</span></div>
        </div>
      </section>

      <div className="container">
        <section className="secao" style={{ paddingBottom: 24 }}>
          <div className="duplo">
            <div className="bloco bloco-verde">
              <div className="bloco-icone"><IconeLivro /></div>
              <div>
                <h2>O que é o Centro de Referência</h2>
                <p>
                  O CREDOC-MA é o Centro de Referência de Educação do Campo, das Águas e das Florestas do Maranhão, sediado na UFMA, Campus Bacabal, no âmbito do Novo PRONACAMPO. Acompanha a formação dos Agentes de Governança Territorial e articula universidade, redes de ensino e movimentos sociais em torno das escolas do campo.
                </p>
              </div>
            </div>
            <div className="bloco bloco-palha">
              <div className="bloco-icone"><IconeAlvo /></div>
              <div>
                <h2>Objetivo do site</h2>
                <p>
                  Reunir indicadores, mapas, práticas educativas e produção científica para apoiar o conhecimento dos territórios e o monitoramento da política de Educação do Campo no estado.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="secao" style={{ paddingTop: 24, paddingBottom: 24 }}>
          <div className="secao-header">
            <div>
              <div className="rotulo">Navegue</div>
              <h2 className="secao-titulo">Explore as abas do site</h2>
              <p className="secao-sub">Acesse os principais conteúdos e conheça as possibilidades da iniciativa.</p>
            </div>
          </div>
          <div className="abas-grid">
            {ABAS_CARDS.map(a => (
              <a key={a.href} href={a.href} className="aba-card">
                <div className="aba-icone" style={{ background: a.fundo }}>{a.icone}</div>
                <div>
                  <h3>{a.titulo}</h3>
                  <p>{a.texto}</p>
                </div>
                <span className="aba-seta" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>

        <section className="secao" style={{ paddingTop: 40, paddingBottom: 24 }}>
          <div style={{ display: 'grid', gap: 20 }}>
            <div className="card"><div className="card-body">
              <div className="rotulo">Marcos</div>
              <h2 className="secao-titulo" style={{ fontSize: 22 }}>Linha do tempo da Educação do Campo no estado</h2>
              <p className="secao-sub" style={{ marginBottom: 18 }}>Marcos, políticas e iniciativas relacionadas à educação nos territórios.</p>
              <div className="linha-tempo">
                {MARCOS.map(m => (
                  <div key={m.data} className="marco">
                    <div className="marco-ponto" style={{ borderColor: m.cor }} />
                    <div className="marco-data">{m.data}</div>
                    <div className="marco-texto">{m.texto}</div>
                  </div>
                ))}
              </div>
            </div></div>
            <div className="card"><div className="card-body" style={{ display: 'flex', gap: 28, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ minWidth: 260 }}>
                <div className="rotulo">Gestão</div>
                <h2 className="secao-titulo" style={{ fontSize: 22 }}>Organização do Centro</h2>
                <p className="secao-sub" style={{ marginBottom: 0 }}>Conheça a estrutura e os espaços de participação.</p>
              </div>
              <div className="org" style={{ flex: 1, minWidth: 280 }}>
                <div className="org-caixa" style={{ background: '#044a1e', color: '#fff' }}>Coordenação executiva</div>
                <div className="org-liga" />
                <div className="org-caixa" style={{ background: '#e2f0f9', color: '#00609a' }}>Coordenação ampliada</div>
                <div className="org-liga" />
                <div className="org-caixa" style={{ background: '#f3ecd8', color: '#87451d' }}>Colegiado de base</div>
              </div>
            </div></div>
          </div>
        </section>

        <div style={{ marginTop: 44 }}><Ornamento largura={140} /></div>

        <section className="secao" style={{ paddingTop: 40 }}>
          <div className="secao-header">
            <div>
              <div className="rotulo">Acontece</div>
              <h2 className="secao-titulo">Notícias e editais</h2>
              <p className="secao-sub">Últimas publicações do Centro de Referência e parceiros.</p>
            </div>
            <a href="/noticias" className="ver-mais">Ver todas →</a>
          </div>
          <div className="grade-3">
            {ultimas.map(n => (
              <a key={n.id} href={`/noticias/${n.id}`} className={`card noticia-card ${n.destaque ? 'noticia-destaque' : ''}`}>
                <div className="card-body">
                  <div className="noticia-tipo">
                    <span className="badge" style={{ background: TIPO_COR[n.tipo] + '1a', color: TIPO_COR[n.tipo] }}>
                      {n.tipo.charAt(0).toUpperCase() + n.tipo.slice(1)}
                    </span>
                    {n.entidade && <span className="noticia-entidade" style={{ marginLeft: 6 }}>{n.entidade}</span>}
                  </div>
                  <div className="noticia-titulo">{n.titulo}</div>
                  <div className="noticia-resumo">{n.resumo}</div>
                  <div className="noticia-meta"><span>{formatDate(n.dataPublicacao)}</span></div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section style={{ paddingBottom: 64 }}>
          <div className="fopec-banner">
            <div>
              <div className="rotulo" style={{ color: '#fecd28' }}>Mapa dos agentes</div>
              <h2 style={{ fontSize: 26, marginTop: 4 }}>{TOTAL_AGENTES} agentes em {MUNICIPIOS_COM_AGENTE.length} municípios de referência</h2>
              <p style={{ marginTop: 8, maxWidth: 620 }}>
                Veja no mapa interativo onde atuam os Agentes de Governança Territorial e cruze com os dados das escolas municipais do campo de cada município.
              </p>
              <div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
                <a href="/mapas" className="btn btn-sol">Abrir o mapa →</a>
                <a href="/agentes" className="btn btn-outline">Quadro dos agentes</a>
              </div>
            </div>
            <img src="/marca/credoc-emblema.webp" alt="" style={{ width: 200, background: 'rgba(255,255,255,0.95)', borderRadius: 24, padding: 14 }} className="fopec-emblema-img" />
          </div>
        </section>
      </div>
    </>
  );
}
