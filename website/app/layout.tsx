import type { Metadata } from 'next';
import './globals.css';
import Cabecalho from './components/Cabecalho';
import { ABAS } from './components/abas';
import { Chevrons, FaixaTricolor, MarcaCrecaf } from './components/Marca';

export const metadata: Metadata = {
  title: 'CRECAF-MA · Centro de Referência em Educação do Campo, das Águas e das Florestas do Maranhão',
  description: 'Indicadores, mapas, práticas educativas e produção científica sobre a Educação do Campo, das Águas e das Florestas no Maranhão. Agentes de Governança Territorial do Novo PRONACAMPO.',
  keywords: 'educação do campo, maranhão, quilombola, indígena, CRECAF, Novo PRONACAMPO, agentes de governança territorial, UFMA',
  openGraph: {
    title: 'CRECAF-MA',
    description: 'Centro de Referência em Educação do Campo, das Águas e das Florestas do Maranhão',
    images: ['/marca/crecaf-emblema.png'],
  },
  icons: { icon: '/marca/crecaf-emblema.webp' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Cabecalho />
        <main id="conteudo">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}

function Rodape() {
  return (
    <>
      <section className="parceiros" aria-label="Realização e parceiros">
        <div className="parceiros-inner">
          <MarcaCrecaf tamanho="p" />
          <span className="sep" />
          <img src="/marca/ufma.png" alt="Universidade Federal do Maranhão" />
          <span className="sep" />
          <img src="/marca/pronacampo.png" alt="Novo PRONACAMPO, Política Nacional de Educação do Campo, das Águas e das Florestas" />
          <span className="sep" />
          <img src="/marca/mec-gov.png" alt="Ministério da Educação, Governo do Brasil" />
        </div>
      </section>
      <FaixaTricolor />
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-marca">
              <img src="/marca/crecaf-emblema.webp" alt="" />
              <div>
                <strong>CRECAF-MA</strong>
                <span style={{ fontSize: 13 }}>Centro de Referência em Educação do Campo, das Águas e das Florestas do Maranhão</span>
              </div>
            </div>
            <p className="footer-texto">
              Universidade Federal do Maranhão, Campus Bacabal.<br />
              Política Nacional de Educação do Campo, das Águas e das Florestas (Novo PRONACAMPO).
            </p>
            <p className="footer-texto" style={{ marginTop: 12 }}>
              <a href="mailto:credoc@ufma.br" style={{ color: '#fecd28', fontWeight: 800 }}>credoc@ufma.br</a>
            </p>
            <div style={{ marginTop: 16 }}><Chevrons largura={130} /></div>
          </div>
          <div>
            <div className="footer-titulo">Navegação</div>
            <div className="footer-links">
              {ABAS.map(a => <a key={a.href} href={a.href}>{a.label}</a>)}
            </div>
          </div>
          <div>
            <div className="footer-titulo">Acervo e serviços</div>
            <div className="footer-links">
              <a href="/noticias">Notícias e editais</a>
              <a href="/escolas/campo">Escolas do campo</a>
              <a href="/censo-escolar">Painel do Censo Escolar</a>
              <a href="/biblioteca">Biblioteca digital</a>
              <a href="/legislacao">Legislação</a>
              <a href="/agentes/login">Portal do Agente</a>
              <a href="/pesquisadores/cadastro">Cadastro de pesquisadores</a>
            </div>
          </div>
          <div>
            <div className="footer-titulo">Articulação</div>
            <div className="footer-links">
              <a href="/fopec">Fopec-MA</a>
              <a href="/conec">Comitê Executivo Estadual</a>
              <a href="/pronacampo">Novo PRONACAMPO</a>
              <a href="https://www.educacao.ma.gov.br" target="_blank" rel="noopener noreferrer">SEDUC-MA</a>
              <a href="https://portais.ufma.br" target="_blank" rel="noopener noreferrer">UFMA</a>
              <a href="https://portal.ifma.edu.br" target="_blank" rel="noopener noreferrer">IFMA</a>
              <a href="https://www.uema.br" target="_blank" rel="noopener noreferrer">UEMA</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CRECAF-MA · Bacabal, Maranhão</p>
          <p>Educação do Campo, das Águas e das Florestas</p>
        </div>
      </footer>
    </>
  );
}
