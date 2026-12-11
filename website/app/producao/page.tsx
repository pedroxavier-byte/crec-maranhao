import { materiaisMock } from '@data/materiais';
import { Cabeca } from '../components/Marca';
import Paisagem from '../components/Paisagem';
import Acervo from './Acervo';

export const metadata = { title: 'Produção científica · CREDOC-MA' };

const comLink = materiaisMock.filter(m => m.url);

export default function ProducaoPage() {
  const pesquisas = comLink.filter(m => m.tipo === 'pesquisa').length;
  const artigos = comLink.filter(m => m.tipo === 'artigo').length;
  return (
    <>
      <Cabeca
        rotulo="Produção científica"
        titulo="Pesquisa a serviço"
        destaque="dos territórios"
        sub="Artigos, pesquisas, livros e documentos sobre Educação do Campo, quilombola, indígena e das águas, com acesso aberto."
        arte={<Paisagem recorte foco="direita" />}
      />
      <section className="numeros">
        <div className="numeros-inner" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="numero"><strong>{comLink.length}</strong><span>títulos com acesso aberto no acervo</span></div>
          <div className="numero"><strong>{artigos}</strong><span>artigos científicos</span></div>
          <div className="numero"><strong>{pesquisas}</strong><span>pesquisas, teses e mapeamentos</span></div>
        </div>
      </section>
      <div className="container">
        <section className="secao" style={{ paddingTop: 40 }}>
          <div className="secao-header">
            <div>
              <div className="rotulo">Acervo</div>
              <h2 className="secao-titulo">Estudos e pesquisas</h2>
              <p className="secao-sub">Filtre por tipo, área temática ou palavra-chave.</p>
            </div>
            <a href="/biblioteca" className="ver-mais">Biblioteca completa →</a>
          </div>
          <Acervo materiais={comLink} />
        </section>

        <section style={{ paddingBottom: 64 }}>
          <div className="grade-2">
            <div className="bloco bloco-verde">
              <div>
                <div className="rotulo">Rede de pesquisa</div>
                <h2>Pesquisadoras e pesquisadores</h2>
                <p>Docentes, estudantes de pós-graduação e integrantes de movimentos sociais que pesquisam a Educação do Campo no Maranhão podem se cadastrar na rede do CREDOC-MA.</p>
                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <a href="/pesquisadores/cadastro" className="btn btn-verde">Cadastrar-se</a>
                  <a href="/pesquisadores" className="btn btn-claro">Saiba mais</a>
                </div>
              </div>
            </div>
            <div className="bloco bloco-palha">
              <div>
                <div className="rotulo" style={{ color: 'var(--marrom-coco)' }}>Envie sua produção</div>
                <h2>Publicou sobre Educação do Campo?</h2>
                <p>Envie a referência e o link de acesso aberto do seu artigo, dissertação, tese ou livro para que ele entre no acervo.</p>
                <a href="mailto:credoc@ufma.br?subject=Produ%C3%A7%C3%A3o%20cient%C3%ADfica%20para%20o%20acervo" className="btn btn-claro" style={{ marginTop: 14 }}>Enviar para credoc@ufma.br</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
