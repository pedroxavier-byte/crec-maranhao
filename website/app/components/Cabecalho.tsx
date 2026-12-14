'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { FaixaTricolor } from './Marca';
import { ABAS } from './abas';


// Páginas antigas que passam a morar dentro de uma das abas
const PERTENCE: Record<string, string> = {
  '/censo-escolar': '/indicadores',
  '/escolas': '/indicadores',
  '/biblioteca': '/producao',
  '/pesquisadores': '/producao',
  '/noticias': '/acoes',
  '/fopec': '/acoes',
  '/conec': '/acoes',
  '/pronacampo': '/acoes',
};

function abaAtiva(caminho: string) {
  if (caminho === '/') return '/';
  const raiz = '/' + caminho.split('/')[1];
  return PERTENCE[raiz] || raiz;
}

function lerPref(chave: string) {
  try { return localStorage.getItem(chave); } catch { return null; }
}
function gravarPref(chave: string, valor: string) {
  try { localStorage.setItem(chave, valor); } catch { /* sem armazenamento */ }
}

export default function Cabecalho() {
  const caminho = usePathname() || '/';
  const ativa = abaAtiva(caminho);
  const [aberto, setAberto] = useState(false);
  const [fonte, setFonte] = useState(0);
  const [contraste, setContraste] = useState(false);

  useEffect(() => {
    setFonte(Number(lerPref('crecaf-fonte') || 0));
    setContraste(lerPref('crecaf-contraste') === '1');
  }, []);
  useEffect(() => {
    const h = document.documentElement;
    h.classList.remove('fonte-1', 'fonte-2');
    if (fonte > 0) h.classList.add(`fonte-${fonte}`);
    h.classList.toggle('contraste', contraste);
  }, [fonte, contraste]);
  useEffect(() => { setAberto(false); }, [caminho]);

  const mudarFonte = (d: number) => {
    const n = Math.max(0, Math.min(2, fonte + d));
    setFonte(n); gravarPref('crecaf-fonte', String(n));
  };
  const alternarContraste = () => {
    const n = !contraste; setContraste(n); gravarPref('crecaf-contraste', n ? '1' : '0');
  };

  return (
    <>
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>
      <div className="topo">
        <div className="topo-inner">
          <span className="topo-inst">UFMA · Campus Bacabal · Novo PRONACAMPO</span>
          <div className="topo-acoes" role="group" aria-label="Acessibilidade">
            <span className="rotulo-acess">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fecd28" aria-hidden="true"><circle cx="12" cy="4" r="2.4" /><path d="M4 7.5l8 1.6 8-1.6.5 2-6 1.6V14l2 7h-2.2L12.6 15h-1.2l-1.7 6H7.5l2-7v-2.9l-6-1.6z" /></svg>
              Acessibilidade
            </span>
            <button onClick={() => mudarFonte(1)} aria-label="Aumentar letra">A+</button>
            <button onClick={() => mudarFonte(-1)} aria-label="Diminuir letra">A−</button>
            <button onClick={alternarContraste} aria-pressed={contraste}>Contraste</button>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="header-inner">
          <a href="/" className="marca" aria-label="CRECAF-MA, página inicial">
            <img className="marca-pronacampo" src="/marca/pronacampo.png" alt="Novo PRONACAMPO" width={156} height={54} />
            <span className="marca-div" aria-hidden="true" />
            <div>
              <div className="marca-nome">Centro de Referência em Educação do Campo, das Águas e das Florestas</div>
              <div className="marca-sigla">CRECAF-MA <span>Maranhão</span></div>
            </div>
          </a>
          <div className="header-dir">
            <form className="busca-topo" action="/busca" role="search">
              <input name="q" type="search" placeholder="Buscar no site..." aria-label="Buscar no site" />
              <button type="submit" aria-label="Buscar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.5-4.5" /></svg>
              </button>
            </form>
          </div>
          <button className="hamburger" aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}><span></span><span></span><span></span></button>
        </div>
        <div className="nav-linha">
          <nav className="header-nav" aria-label="Principal">
            {ABAS.map((l, i) => (
              <span key={l.href} className="nav-item">
                {i > 0 && <span className="nav-seta" aria-hidden="true">➜</span>}
                <a href={l.href} style={{ background: l.cor }} className={ativa === l.href ? 'ativo' : ''} aria-current={ativa === l.href ? 'page' : undefined}>{l.label}</a>
              </span>
            ))}
          </nav>
        </div>
        <div className={`mobile-menu ${aberto ? 'aberto' : ''}`}>
          <form className="busca-topo" action="/busca" role="search" style={{ display: 'flex', width: '100%', margin: '6px 0 8px' }}>
            <input name="q" type="search" placeholder="Buscar no site..." aria-label="Buscar no site" />
            <button type="submit" aria-label="Buscar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.5-4.5" /></svg>
            </button>
          </form>
          {ABAS.map(l => (
            <a key={l.href} href={l.href} className={ativa === l.href ? 'ativo' : ''}>{l.label}</a>
          ))}
        </div>
        <FaixaTricolor />
      </header>
    </>
  );
}
