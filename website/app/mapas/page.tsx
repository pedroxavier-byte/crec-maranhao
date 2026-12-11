import MapaMaranhao from '../components/MapaMaranhao';
import { Cabeca } from '../components/Marca';
import Paisagem from '../components/Paisagem';

export const metadata = { title: 'Mapas interativos · CREDOC-MA' };

export default function MapasPage() {
  return (
    <>
      <Cabeca
        rotulo="Mapas interativos"
        titulo="Explore escolas, territórios e"
        destaque="agentes no mapa"
        sub="Veja onde atuam os Agentes de Governança Territorial e como se distribuem as escolas municipais do campo, quilombolas, de assentamento e indígenas em cada município do Maranhão."
        arte={<Paisagem recorte foco="direita" />}
      />
      <div className="container" style={{ paddingTop: 28, paddingBottom: 64 }}>
        <MapaMaranhao />

        <section className="secao" style={{ paddingBottom: 0 }}>
          <div className="grade-2" style={{ gridTemplateColumns: '1fr 1.2fr', alignItems: 'center' }}>
            <a href="/mapas/mapa-agentes-governanca-territorial-ma-2026.pdf" target="_blank" className="card" style={{ maxHeight: 420 }}>
              <img src="/mapas/mapa-agentes-previa.webp" alt="Prévia do mapa e da lista dos Agentes de Governança Territorial do Maranhão" style={{ width: '100%', objectFit: 'cover', objectPosition: 'top', height: 420 }} />
            </a>
            <div>
              <div className="rotulo">Para imprimir e compartilhar</div>
              <h2 className="secao-titulo">Mapa e lista dos agentes em PDF</h2>
              <p className="secao-sub">
                A mesma informação do mapa em uma peça única, com a relação dos agentes por Unidade Regional de Educação. Boa para levar a reuniões, imprimir ou enviar por WhatsApp.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a className="btn btn-verde" href="/mapas/mapa-agentes-governanca-territorial-ma-2026.pdf" target="_blank">Baixar o PDF</a>
                <a className="btn btn-claro" href="/agentes">Ver o quadro dos agentes</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
