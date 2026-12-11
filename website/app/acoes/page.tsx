import { noticiasMock } from '@data/noticias';
import { Cabeca } from '../components/Marca';
import Paisagem from '../components/Paisagem';
import { IconeMegafone, IconePessoas, IconeFolha, IconeDoc, IconeLivro, IconeMapa } from '../components/Icones';

export const metadata = { title: 'Ações no estado · CREDOC-MA' };

const FRENTES = [
  { href: '/noticias', titulo: 'Notícias e editais', texto: 'Editais, resultados, eventos e comunicados do Centro de Referência.', icone: <IconeMegafone />, fundo: '#fbe4e2' },
  { href: '/pronacampo', titulo: 'Novo PRONACAMPO', texto: 'A Política Nacional de Educação do Campo, das Águas e das Florestas no Maranhão.', icone: <IconeFolha />, fundo: '#e4ece5' },
  { href: '/conec', titulo: 'Comitê Executivo Estadual', texto: 'Instância estadual de gestão e acompanhamento da política de Educação do Campo.', icone: <IconePessoas />, fundo: '#e2f0f9' },
  { href: '/fopec', titulo: 'Fopec-MA', texto: 'Fórum Popular de Educação do Campo do Maranhão, articulação dos movimentos sociais.', icone: <IconeMapa />, fundo: '#fff3cf' },
  { href: '/legislacao', titulo: 'Legislação', texto: 'Leis, decretos, resoluções e portarias da Educação do Campo.', icone: <IconeDoc />, fundo: '#f3ecd8' },
  { href: '/agentes', titulo: 'Agentes territoriais', texto: 'Formação e acompanhamento dos Agentes de Governança Territorial.', icone: <IconeLivro />, fundo: '#e4ece5' },
];

const TIPO_COR: Record<string, string> = { noticia: '#87451d', evento: '#044a1e', edital: '#d02318', comunicado: '#0079be' };
const recentes = [...noticiasMock].sort((a, b) => b.dataPublicacao.localeCompare(a.dataPublicacao)).slice(0, 6);
const data = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

export default function AcoesPage() {
  return (
    <>
      <Cabeca
        rotulo="Ações no estado"
        titulo="Iniciativas e"
        destaque="articulações"
        sub="Acompanhe o que o Centro de Referência, a SEDUC-MA, o Comitê Executivo Estadual e os movimentos sociais vêm fazendo pela Educação do Campo no Maranhão."
        arte={<Paisagem recorte />}
      />
      <div className="container">
        <section className="secao" style={{ paddingTop: 44, paddingBottom: 30 }}>
          <div className="abas-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            {FRENTES.map(f => (
              <a key={f.href + f.titulo} href={f.href} className="aba-card">
                <div className="aba-icone" style={{ background: f.fundo }}>{f.icone}</div>
                <div><h3>{f.titulo}</h3><p>{f.texto}</p></div>
                <span className="aba-seta" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>
        <section className="secao" style={{ paddingTop: 30 }}>
          <div className="secao-header">
            <div>
              <div className="rotulo">Acontece</div>
              <h2 className="secao-titulo">Publicações recentes</h2>
            </div>
            <a href="/noticias" className="ver-mais">Todas as notícias →</a>
          </div>
          <div className="grade-3">
            {recentes.map(n => (
              <a key={n.id} href={`/noticias/${n.id}`} className={`card noticia-card ${n.destaque ? 'noticia-destaque' : ''}`}>
                <div className="card-body">
                  <div className="noticia-tipo">
                    <span className="badge" style={{ background: TIPO_COR[n.tipo] + '1a', color: TIPO_COR[n.tipo] }}>{n.tipo.charAt(0).toUpperCase() + n.tipo.slice(1)}</span>
                  </div>
                  <div className="noticia-titulo">{n.titulo}</div>
                  <div className="noticia-resumo">{n.resumo}</div>
                  <div className="noticia-meta"><span>{data(n.dataPublicacao)}</span></div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
