// Elementos gráficos da identidade CRECAF: ornamento de chevrons e faixa tricolor.

export function Chevrons({ largura = 150 }: { largura?: number }) {
  // Ordem da logo: vermelho, verde, laranja, losango azul, laranja, verde, vermelho
  const altura = largura * 0.2;
  return (
    <svg width={largura} height={altura} viewBox="0 0 150 30" aria-hidden="true">
      <g fill="none" strokeWidth="5" strokeLinejoin="miter">
        <path d="M14 4 L4 15 L14 26" stroke="#d02318" />
        <path d="M28 4 L18 15 L28 26" stroke="#1d974e" />
        <path d="M42 4 L32 15 L42 26" stroke="#fdab01" />
        <path d="M108 4 L118 15 L108 26" stroke="#fdab01" />
        <path d="M122 4 L132 15 L122 26" stroke="#1d974e" />
        <path d="M136 4 L146 15 L136 26" stroke="#d02318" />
      </g>
      <path d="M75 1 L91 15 L75 29 L59 15 Z" fill="#0079be" />
      <path d="M75 8 L83 15 L75 22 L67 15 Z" fill="#fecd28" />
      <path d="M75 12 L78 15 L75 18 L72 15 Z" fill="#fff" />
    </svg>
  );
}

export function Ornamento({ largura = 150 }: { largura?: number }) {
  return (
    <div className="ornamento">
      <Chevrons largura={largura} />
    </div>
  );
}

export function FaixaTricolor() {
  return (
    <div className="faixa-tricolor" aria-hidden="true">
      <span /><span /><span /><span />
    </div>
  );
}

export function Cabeca({ rotulo, titulo, destaque, sub, arte }: { rotulo: string; titulo: string; destaque?: string; sub: string; arte?: React.ReactNode }) {
  return (
    <section className="cabeca">
      <div className="cabeca-inner">
        <div>
          <div className="cabeca-rotulo">{rotulo}</div>
          <h1>{titulo}{destaque && <> <em>{destaque}</em></>}</h1>
          <p className="sub">{sub}</p>
        </div>
        {arte && <div className="cabeca-arte">{arte}</div>}
      </div>
      <FaixaTricolor />
    </section>
  );
}

// Marca do CRECAF: emblema da logo com o nome composto na fonte da marca
export function MarcaCrecaf({ tamanho = 'm' }: { tamanho?: 'p' | 'm' | 'g' }) {
  return (
    <div className={`marca-crecaf t-${tamanho}`}>
      <img src="/marca/crecaf-emblema-g.webp" alt="" />
      <div className="mc-sigla">CRECAF</div>
      <div className="mc-nome">Centro de Referência de Educação do Campo,<br />das Águas e das Florestas do Maranhão</div>
      <div className="mc-sub">(CRECAF-MA)</div>
      <div className="mc-orn"><span /><Chevrons largura={tamanho === 'p' ? 70 : tamanho === 'g' ? 130 : 100} /><span /></div>
    </div>
  );
}

// Painel claro com a marca, usado no topo da página inicial e das abas
export function ArteLogo({ grande = false }: { grande?: boolean }) {
  return (
    <div className={`arte-logo ${grande ? 'grande' : ''}`} role="img" aria-label="Marca do CRECAF, Centro de Referência de Educação do Campo, das Águas e das Florestas do Maranhão">
      <MarcaCrecaf tamanho={grande ? 'g' : 'm'} />
    </div>
  );
}
