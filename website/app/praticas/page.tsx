import { materiaisMock } from '@data/materiais';
import { Cabeca, Ornamento } from '../components/Marca';
import Paisagem from '../components/Paisagem';

export const metadata = { title: 'Práticas educativas · CREDOC-MA' };

const EIXOS = [
  { titulo: 'Pedagogia da Alternância', cor: '#1d974e', texto: 'Organização do tempo formativo entre Tempo Escola e Tempo Comunidade, articulando estudo, trabalho e vida no território.', area: 'pedagogia_alternancia' },
  { titulo: 'Inventário da Realidade', cor: '#87451d', texto: 'Pesquisa coletiva sobre a comunidade, suas formas de trabalho, cultura e organização, como ponto de partida do planejamento escolar.' },
  { titulo: 'Educação Escolar Quilombola', cor: '#d02318', texto: 'Currículo e práticas que partem da memória, da ancestralidade e do território das comunidades quilombolas.', area: 'cultura_camponesa' },
  { titulo: 'Educação Escolar Indígena', cor: '#d97a06', texto: 'Escola específica, diferenciada, intercultural e bilíngue, construída com os povos indígenas do Maranhão.' },
  { titulo: 'Agroecologia na escola', cor: '#0b6b30', texto: 'Hortas, quintais produtivos, sementes crioulas e manejo do babaçual como conteúdo e prática pedagógica.', area: 'agroecologia' },
  { titulo: 'Escola da Terra', cor: '#0079be', texto: 'Formação continuada de professoras e professores de escolas do campo, quilombolas e de classes multisseriadas.' },
  { titulo: 'Classes multisseriadas', cor: '#b08a00', texto: 'Planejamento e organização do trabalho pedagógico em turmas que reúnem diferentes anos e idades.' },
  { titulo: 'EJA do campo', cor: '#4d5b52', texto: 'Educação de jovens, adultos e idosos ligada ao trabalho, à cultura e à luta pela terra e pelo território.', area: 'educacao_popular' },
];

const leituras = materiaisMock.filter(m => ['pedagogia_alternancia', 'agroecologia', 'cultura_camponesa', 'educacao_popular'].includes(m.areaTematica) && m.url).slice(0, 6);

export default function PraticasPage() {
  return (
    <>
      <Cabeca
        rotulo="Práticas educativas"
        titulo="Experiências que nascem"
        destaque="do território"
        sub="Metodologias e experiências de escolas do campo, das águas e das florestas do Maranhão, para inspirar o planejamento e a formação de educadoras e educadores."
        arte={<Paisagem recorte foco="esquerda" />}
      />
      <div className="container">
        <section className="secao" style={{ paddingTop: 44 }}>
          <div className="secao-header">
            <div>
              <div className="rotulo">Eixos</div>
              <h2 className="secao-titulo">Eixos de práticas</h2>
              <p className="secao-sub">As experiências serão organizadas nestes eixos, à medida que forem enviadas e sistematizadas.</p>
            </div>
          </div>
          <div className="grade-4">
            {EIXOS.map(e => (
              <div key={e.titulo} className="card" style={{ borderTop: `5px solid ${e.cor}` }}>
                <div className="card-body">
                  <h3 style={{ fontFamily: 'var(--fonte-texto)', fontSize: 17, fontWeight: 900, color: 'var(--verde-mata)', marginBottom: 6 }}>{e.titulo}</h3>
                  <p style={{ fontSize: 14, color: 'var(--texto-suave)', lineHeight: 1.5 }}>{e.texto}</p>
                  <div style={{ marginTop: 12 }}><span className="selo-integrar">Experiências a cadastrar</span></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ paddingBottom: 20 }}>
          <div className="fopec-banner" style={{ gridTemplateColumns: '1fr' }}>
            <div>
              <div className="rotulo" style={{ color: '#fecd28' }}>Participe</div>
              <h2 style={{ fontSize: 24, marginTop: 4 }}>Sua escola tem uma experiência para compartilhar?</h2>
              <p style={{ marginTop: 8, maxWidth: 720 }}>
                Envie um relato curto, com fotos e, se houver, planos de aula ou materiais produzidos. Agentes territoriais, professoras, professores e gestores podem enviar.
              </p>
              <a href="mailto:credoc@ufma.br?subject=Pr%C3%A1tica%20educativa%20para%20o%20site%20do%20CREDOC" className="btn btn-sol" style={{ marginTop: 18 }}>Enviar para credoc@ufma.br</a>
            </div>
          </div>
        </section>

        <section className="secao">
          <div style={{ marginBottom: 26 }}><Ornamento largura={140} /></div>
          <div className="secao-header">
            <div>
              <div className="rotulo">Para aprofundar</div>
              <h2 className="secao-titulo">Leituras de apoio</h2>
              <p className="secao-sub">Textos da biblioteca digital ligados aos eixos de práticas.</p>
            </div>
            <a href="/biblioteca" className="ver-mais">Ver biblioteca →</a>
          </div>
          <div className="grade-3">
            {leituras.map(m => (
              <div key={m.id} className="card">
                <div className="card-body">
                  <span className="badge badge-verde material-tipo">{m.tipo.replace('_', ' ')}</span>
                  <div className="material-titulo">{m.titulo}</div>
                  <div className="material-autor">{m.autor} · {m.ano}</div>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="material-link">Acessar →</a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
