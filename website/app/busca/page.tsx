import { Suspense } from 'react';
import Resultados from './Resultados';

export const metadata = { title: 'Buscar no site · CRECAF-MA' };

export default function BuscaPage() {
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 64, maxWidth: 900 }}>
      <div className="rotulo">Busca</div>
      <h1 className="secao-titulo" style={{ fontSize: 32, marginBottom: 18 }}>Buscar no site</h1>
      <Suspense fallback={null}>
        <Resultados />
      </Suspense>
    </div>
  );
}
