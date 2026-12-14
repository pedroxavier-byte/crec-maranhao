// Organograma da Estrutura do Centro no Maranhão, a partir do desenho da
// Coordenação Federativa do Novo PRONACAMPO (MEC), com os dados do estado.

function Icone({ d }: { d: string }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const PESSOAS = 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20v-1a5 5 0 0 1 10 0v1M17 11a2.5 2.5 0 1 0 0-5M21 20v-1a4 4 0 0 0-3-3.9';
const PESSOA = 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21v-1a8 8 0 0 1 16 0v1';
const CAPELO = 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6';
const AGUA = 'M8 3s-4 5-4 8a4 4 0 0 0 8 0c0-3-4-8-4-8zM16 9s-3 3.5-3 5.5a3 3 0 0 0 6 0C19 12.5 16 9 16 9z';

export default function Estrutura({ agentes, ures, municipios}: { agentes: number; ures: number; municipios: number }) {
  return (
    <div className="estr" role="group" aria-label="Organograma da estrutura do CRECAF-MA">
      {/* Nível estadual */}
      <div className="estr-linha">
        <div className="estr-rotulo">Estrutura no Maranhão</div>
        <div className="estr-centro">
          <div className="estr-topo">
            <span className="estr-ic"><Icone d={AGUA} /></span>
            <div>
              <strong>Centro de Referência em Educação do Campo, das Águas e das Florestas</strong>
              <span>CRECAF-MA · UFMA, Campus Bacabal</span>
            </div>
          </div>
          <div className="estr-desce" />
          <div className="estr-tres">
            <div className="estr-caixa"><span className="estr-ic"><Icone d={PESSOAS} /></span><div><strong>Agente de Governança Estadual</strong></div></div>
            <div className="estr-caixa"><span className="estr-ic"><Icone d={PESSOA} /></span><div><strong>Coordenação de gestão pedagógica</strong></div></div>
            <div className="estr-caixa"><span className="estr-ic"><Icone d={CAPELO} /></span><div><strong>Agentes de formação</strong></div></div>
          </div>
          <div className="estr-desce" />
          <div className="estr-caixa estr-larga"><span className="estr-ic"><Icone d={PESSOAS} /></span><div><strong>Representantes da Undime, do Consed, da Andifes e do Conif no Maranhão</strong></div></div>
          <div className="estr-desce" />
          <div className="estr-conselho">
            <strong>Conselho orgânico</strong>
            <div className="estr-membros">
              <a href="/fopec">FOPEC-MA</a>
              <a href="/conec">Comitê Executivo Estadual</a>
              <span>UFMA</span>
              <span>IFMA</span>
              <span>UEMA</span>
            </div>
          </div>
        </div>
        <a href="/conec" className="estr-lado">Comitê Executivo Estadual de Educação do Campo</a>
      </div>

      <div className="estr-ponte"><span /></div>

      {/* Nível regional */}
      <div className="estr-linha">
        <div className="estr-rotulo">Estruturas regionais<small>{ures} Unidades Regionais de Educação</small></div>
        <div className="estr-regional">
          <svg className="estr-mapa" viewBox="0 0 60 70" aria-hidden="true"><path d="M20 4l10 3 6-2 4 6 8 2 3 8-4 6 5 7-3 7 2 8-6 4-3 8-8 2-5 5-4-6-6 2-2-8-7-4 3-8-4-7 5-6-1-8 6-4z" fill="none" stroke="#044a1e" strokeWidth="2" strokeLinejoin="round" /></svg>
          <a href="/agentes#quadro" className="estr-agt">
            <span className="estr-ic"><Icone d={PESSOAS} /></span>
            <div><strong>{agentes} Agentes de Governança Territorial</strong><span>em {municipios} municípios de referência das {ures} UREs</span></div>
          </a>
        </div>
        <div className="estr-lado estr-lado-claro">Comitês municipais de educação do campo</div>
      </div>

      <div className="estr-base">
        <span><strong>{agentes}</strong> agentes territoriais</span>
        <span><strong>{ures}</strong> Unidades Regionais de Educação</span>
        <span><strong>217</strong> municípios atendidos</span>
      </div>
      <p className="estr-fonte">Adaptado do desenho da Coordenação Federativa do Novo PRONACAMPO (MEC), com os dados do Maranhão.</p>
    </div>
  );
}
