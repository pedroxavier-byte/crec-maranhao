import Painel from './Painel';
import { Cabeca } from '../components/Marca';
import Paisagem from '../components/Paisagem';

export const metadata = { title: 'Indicadores educacionais · CREDOC-MA' };

const ESTRUTURA = [
  { nome: 'Dados gerais', cor: '#1d974e' },
  { nome: 'Matrículas', cor: '#87451d' },
  { nome: 'Docentes', cor: '#0079be' },
  { nome: 'Turmas', cor: '#d97a06' },
  { nome: 'Gestores', cor: '#b08a00' },
  { nome: 'Relação com a comunidade', cor: '#d02318' },
];

export default function IndicadoresPage() {
  return (
    <>
      <Cabeca
        rotulo="Indicadores educacionais"
        titulo="Conhecer os territórios."
        destaque="Fortalecer a educação."
        sub="Diagnóstico da Educação do Campo organizado por território e município, em seis dimensões temáticas. Os números já disponíveis vêm do Censo Escolar; os demais serão integrados a partir do trabalho dos agentes territoriais."
        arte={<Paisagem recorte />}
      />

      <div className="container" style={{ paddingTop: 30, paddingBottom: 64 }}>
        <section aria-label="Estrutura de informações" style={{ marginBottom: 30 }}>
          <div style={{ textAlign: 'center' }}>
            <span style={{ display: 'inline-block', background: 'var(--verde-mata)', color: '#fff', fontFamily: 'var(--fonte-marca)', fontWeight: 900, padding: '10px 22px', borderRadius: 12, fontSize: 15, letterSpacing: '0.04em' }}>
              TERRITÓRIOS / MUNICÍPIOS
            </span>
          </div>
          <div style={{ height: 18, width: 3, background: 'var(--texto-suave)', margin: '0 auto' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10, borderTop: '3px solid var(--texto-suave)', paddingTop: 14 }} className="estrutura-dim">
            {ESTRUTURA.map(e => (
              <div key={e.nome} style={{ background: e.cor, color: '#fff', borderRadius: 12, padding: '14px 8px', textAlign: 'center', fontWeight: 900, fontSize: 13.5, textTransform: 'uppercase', letterSpacing: '0.03em', lineHeight: 1.2, display: 'grid', placeItems: 'center', minHeight: 58 }}>
                {e.nome}
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--texto-suave)', marginTop: 12 }}>
            Cada dimensão reúne indicadores que organizam o formulário e a sistematização dos dados.
          </p>
        </section>

        <Painel />

        <section className="secao" style={{ paddingBottom: 0 }}>
          <div className="grade-2">
            <a href="/escolas/municipais" className="card">
              <div className="card-body">
                <div className="rotulo">Base de dados</div>
                <h3 style={{ fontSize: 20, color: 'var(--verde-mata)', margin: '4px 0 6px' }}>Escolas municipais do campo</h3>
                <p style={{ fontSize: 14.5, color: 'var(--texto-suave)' }}>Lista completa das escolas da rede municipal em área rural, com busca por nome, município e localização diferenciada.</p>
                <span className="material-link">Consultar escolas →</span>
              </div>
            </a>
            <a href="/censo-escolar" className="card">
              <div className="card-body">
                <div className="rotulo">INEP / MEC</div>
                <h3 style={{ fontSize: 20, color: 'var(--verde-mata)', margin: '4px 0 6px' }}>Painéis estatísticos do Censo Escolar</h3>
                <p style={{ fontSize: 14.5, color: 'var(--texto-suave)' }}>Painel oficial com dados e indicadores educacionais, para aprofundar a leitura dos territórios.</p>
                <span className="material-link">Abrir painel →</span>
              </div>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
