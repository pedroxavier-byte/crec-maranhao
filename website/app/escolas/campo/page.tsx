import { Suspense } from 'react';
import Lista from './Lista';
import { Cabeca, ArteLogo } from '../../components/Marca';
import { somar, MUNICIPIOS, ANO_CENSO, fmt } from '../../../lib/territorio';

export const metadata = { title: 'Escolas do campo do Maranhão · CRECAF-MA' };

const t = somar(MUNICIPIOS.map(m => m.chave));

export default function EscolasCampoPage() {
  return (
    <>
      <Cabeca
        rotulo="Indicadores educacionais"
        titulo="Escolas do campo,"
        destaque="escola por escola"
        sub={`${fmt(t.ativa)} escolas do campo em atividade e ${fmt(t.paralisada)} paralisadas nos 217 municípios do Maranhão, de todas as redes, segundo o Censo Escolar ${ANO_CENSO}. Clique em uma escola para ver etapas, água, energia, internet e alimentação.`}
        arte={<ArteLogo />}
      />
      <div className="container" style={{ paddingTop: 26, paddingBottom: 64 }}>
        <Suspense fallback={null}>
          <Lista />
        </Suspense>
        <div className="info-box" style={{ marginTop: 34 }}>
          <p>
            <strong>Fonte:</strong> microdados do Censo Escolar da Educação Básica {ANO_CENSO} (INEP/MEC). Entram as escolas em atividade ou paralisadas
            com localização rural ou com localização diferenciada (área de assentamento, terra indígena, comunidade quilombola ou povos e comunidades
            tradicionais), de todas as redes. A URE de cada escola é a do órgão regional informado ao Censo.
          </p>
        </div>
      </div>
    </>
  );
}
