// Relação dos Agentes de Governança Territorial (AGT) do Novo PRONACAMPO no Maranhão.
// Fonte: relação do CRECAF-MA de 30/09/2026, atualizada pelo Ofício nº 31/2026 (SUPMODE/SEDUC-MA, 09/12/2026).

export type AgenteGT = { nome: string; municipio: string; foto?: string };
export type UreAgentes = { ure: string; agentes: AgenteGT[]; municipios: string[] };

export const FONTE_AGENTES = 'Relação dos Agentes de Governança Territorial do CRECAF-MA (30/09/2026), atualizada conforme o Ofício nº 31/2026, SUPMODE/SEDUC-MA, de 09/12/2026. Malha municipal: IBGE.';


export const URES_AGENTES: UreAgentes[] = [
  {
    ure: "Açailândia",
    agentes: [
      { nome: "Alzeneide Rocha Moraes Prates", municipio: "Açailândia", foto: "/agentes/alzeneide-rocha-moraes-prates.jpg" },
      { nome: "Antônio Francisco Vieira Barbosa", municipio: "Buriticupu", foto: "/agentes/antonio-francisco-vieira-barbosa.jpg" },
    ],
    municipios: ["Açailândia", "Bom Jesus das Selvas", "Buriticupu", "Cidelândia", "Itinga do Maranhão", "São Francisco do Brejão", "São Pedro da Água Branca", "Vila Nova dos Martírios"],
  },
  {
    ure: "Bacabal",
    agentes: [
      { nome: "José de Ribamar Souza Vieira", municipio: "São Luís Gonzaga do Maranhão", foto: "/agentes/jose-de-ribamar-souza-vieira.jpg" },
      { nome: "Saara Silva da Silva", municipio: "Vitorino Freire", foto: "/agentes/saara-silva-da-silva.jpg" },
    ],
    municipios: ["Altamira do Maranhão", "Bacabal", "Bom Lugar", "Brejo de Areia", "Conceição do Lago-Açu", "Lago Verde", "Olho d'Água das Cunhãs", "São Luís Gonzaga do Maranhão", "Vitorino Freire"],
  },
  {
    ure: "Balsas",
    agentes: [
      { nome: "Eliane Maria Pereira", municipio: "Balsas", foto: "/agentes/eliane-maria-pereira.jpg" },
      { nome: "Eduarda Silva de Oliveira", municipio: "Balsas" },
    ],
    municipios: ["Alto Parnaíba", "Balsas", "Carolina", "Feira Nova do Maranhão", "Formosa da Serra Negra", "Fortaleza dos Nogueiras", "Loreto", "Nova Colinas", "Riachão", "Sambaíba", "São Félix de Balsas", "São Pedro dos Crentes", "São Raimundo das Mangabeiras", "Tasso Fragoso"],
  },
  {
    ure: "Barra do Corda",
    agentes: [
      { nome: "Gisele da Silva", municipio: "Grajaú", foto: "/agentes/gisele-da-silva.jpg" },
      { nome: "Makson de Sousa Santos", municipio: "Grajaú", foto: "/agentes/makson-de-sousa-santos.jpg" },
    ],
    municipios: ["Arame", "Barra do Corda", "Fernando Falcão", "Grajaú", "Itaipava do Grajaú", "Jenipapo dos Vieiras", "São Raimundo do Doca Bezerra", "São Roberto"],
  },
  {
    ure: "Caxias",
    agentes: [
      { nome: "Francisca Caroline Teixeira da Silva", municipio: "Coelho Neto", foto: "/agentes/francisca-caroline-teixeira-da-silva.jpg" },
      { nome: "Sergio Boaventura Carvalho", municipio: "São João do Soter", foto: "/agentes/sergio-boaventura-carvalho.jpg" },
    ],
    municipios: ["Afonso Cunha", "Aldeias Altas", "Caxias", "Coelho Neto", "Duque Bacelar", "São João do Sóter"],
  },
  {
    ure: "Chapadinha",
    agentes: [
      { nome: "Douglas Leão da Silva", municipio: "São Bernardo", foto: "/agentes/douglas-leao-da-silva.jpg" },
      { nome: "Maria Amanda Coelho da Cruz", municipio: "Buriti", foto: "/agentes/maria-amanda-coelho-da-cruz.jpg" },
      { nome: "Matheus Dias Damasceno", municipio: "São Bernardo", foto: "/agentes/matheus-dias-damasceno.jpg" },
    ],
    municipios: ["Água Doce do Maranhão", "Anapurus", "Araioses", "Brejo", "Buriti", "Chapadinha", "Magalhães de Almeida", "Mata Roma", "Milagres do Maranhão", "Paulino Neves", "Santa Quitéria do Maranhão", "Santana do Maranhão", "São Bernardo", "Tutóia"],
  },
  {
    ure: "Codó",
    agentes: [
      { nome: "Joyciara Alvim Muniz", municipio: "Codó", foto: "/agentes/joyciara-alvim-muniz.jpg" },
      { nome: "Ozemias Cavalcante Lima", municipio: "Alto Alegre do Maranhão", foto: "/agentes/ozemias-cavalcante-lima.jpg" },
    ],
    municipios: ["Alto Alegre do Maranhão", "Codó", "Coroatá", "Peritoró", "São Mateus do Maranhão", "Timbiras"],
  },
  {
    ure: "Imperatriz",
    agentes: [
      { nome: "Gláucia dos Reis Moura Fernandes", municipio: "Imperatriz", foto: "/agentes/glaucia-dos-reis-moura-fernandes.jpg" },
      { nome: "Mikaellen Santos da Silva", municipio: "Imperatriz", foto: "/agentes/mikaellen-santos-da-silva.jpg" },
    ],
    municipios: ["Amarante do Maranhão", "Buritirana", "Campestre do Maranhão", "Davinópolis", "Estreito", "Governador Edison Lobão", "Imperatriz", "João Lisboa", "Lajeado Novo", "Montes Altos", "Porto Franco", "Ribamar Fiquene", "São João do Paraíso", "Senador La Rocque", "Sítio Novo"],
  },
  {
    ure: "Itapecuru-Mirim",
    agentes: [
      { nome: "José Carlos da Silva Fernandes", municipio: "Cantanhede", foto: "/agentes/jose-carlos-da-silva-fernandes.jpg" },
      { nome: "José de Ribamar Nascimento Filho", municipio: "Itapecuru Mirim", foto: "/agentes/jose-de-ribamar-nascimento-filho.jpg" },
    ],
    municipios: ["Anajatuba", "Belágua", "Cantanhede", "Itapecuru Mirim", "Matões do Norte", "Miranda do Norte", "Nina Rodrigues", "Pirapemas", "Presidente Vargas", "São Benedito do Rio Preto", "Urbano Santos", "Vargem Grande"],
  },
  {
    ure: "Lago da Pedra",
    agentes: [
      { nome: "Rafael Lima Nascimento", municipio: "Lago do Junco", foto: "/agentes/rafael-lima-nascimento.jpg" },
      { nome: "Raul de Jesus Santos", municipio: "Paulo Ramos", foto: "/agentes/raul-de-jesus-santos.jpg" },
    ],
    municipios: ["Lago da Pedra", "Lago do Junco", "Lago dos Rodrigues", "Lagoa Grande do Maranhão", "Marajá do Sena", "Paulo Ramos"],
  },
  {
    ure: "Pedreiras",
    agentes: [
      { nome: "Luís Santos Vieira Neto", municipio: "Pedreiras", foto: "/agentes/luis-santos-vieira-neto.jpg" },
    ],
    municipios: ["Bernardo do Mearim", "Esperantinópolis", "Igarapé Grande", "Lima Campos", "Pedreiras", "Poção de Pedras", "Trizidela do Vale"],
  },
  {
    ure: "Pinheiro",
    agentes: [
      { nome: "João Batista Gomes da Silva", municipio: "Bacuri", foto: "/agentes/joao-batista-gomes-da-silva.jpg" },
      { nome: "Josiane Santos da Silva", municipio: "Turiaçu", foto: "/agentes/josiane-santos-da-silva.jpg" },
      { nome: "Mayara Regina Lisboa Fonseca Bentes", municipio: "Bacuri", foto: "/agentes/mayara-regina-lisboa-fonseca-bentes.jpg" },
    ],
    municipios: ["Apicum-Açu", "Bacuri", "Bequimão", "Cedral", "Central do Maranhão", "Cururupu", "Guimarães", "Mirinzal", "Palmeirândia", "Pedro do Rosário", "Peri Mirim", "Pinheiro", "Porto Rico do Maranhão", "Presidente Sarney", "Santa Helena", "Serrano do Maranhão", "Turiaçu", "Turilândia"],
  },
  {
    ure: "Presidente Dutra",
    agentes: [
      { nome: "Dhelbson Relwlety das Chagas Pereira", municipio: "Capinzal do Norte", foto: "/agentes/dhelbson-relwlety-das-chagas-pereira.jpg" },
      { nome: "Dalisson Henrique Alves da Silva", municipio: "Capinzal do Norte" },
    ],
    municipios: ["Capinzal do Norte", "Dom Pedro", "Fortuna", "Gonçalves Dias", "Governador Archer", "Governador Eugênio Barros", "Governador Luiz Rocha", "Graça Aranha", "Joselândia", "Presidente Dutra", "Santa Filomena do Maranhão", "Santo Antônio dos Lopes", "São Domingos do Maranhão", "São José dos Basílios", "Senador Alexandre Costa", "Tuntum"],
  },
  {
    ure: "Rosário",
    agentes: [
      { nome: "Ivanildo Carvalho Rodrigues", municipio: "Morros", foto: "/agentes/ivanildo-carvalho-rodrigues.jpg" },
      { nome: "Luzilene dos Santos Sousa", municipio: "Morros", foto: "/agentes/luzilene-dos-santos-sousa.jpg" },
      { nome: "Maria do Socorro Viana Pereira", municipio: "Santa Rita", foto: "/agentes/maria-do-socorro-viana-pereira.jpg" },
    ],
    municipios: ["Axixá", "Bacabeira", "Barreirinhas", "Cachoeira Grande", "Humberto de Campos", "Icatu", "Morros", "Presidente Juscelino", "Primeira Cruz", "Rosário", "Santa Rita", "Santo Amaro do Maranhão"],
  },
  {
    ure: "Santa Inês",
    agentes: [
      { nome: "Francisca Raquel Ramos dos Santos", municipio: "Monção", foto: "/agentes/francisca-raquel-ramos-dos-santos.jpg" },
      { nome: "Leide Daiana Teixeira Barros", municipio: "Igarapé do Meio", foto: "/agentes/leide-daiana-teixeira-barros.jpg" },
      { nome: "Leonardo Lisboa Sousa", municipio: "Igarapé do Meio", foto: "/agentes/leonardo-lisboa-sousa.jpg" },
    ],
    municipios: ["Alto Alegre do Pindaré", "Bela Vista do Maranhão", "Bom Jardim", "Igarapé do Meio", "Monção", "Pindaré-Mirim", "Pio XII", "Santa Inês", "Santa Luzia", "Satubinha", "São João do Carú", "Tufilândia"],
  },
  {
    ure: "São João dos Patos",
    agentes: [
      { nome: "Kerollaynne da Silva Sá", municipio: "Mirador", foto: "/agentes/kerollaynne-da-silva-sa.jpg" },
      { nome: "Everton Alves da Costa Aquino", municipio: "Sucupira do Norte" },
    ],
    municipios: ["Barão de Grajaú", "Benedito Leite", "Buriti Bravo", "Colinas", "Jatobá", "Lagoa do Mato", "Mirador", "Nova Iorque", "Paraibano", "Passagem Franca", "Pastos Bons", "São Domingos do Azeitão", "São João dos Patos", "Sucupira do Norte", "Sucupira do Riachão"],
  },
  {
    ure: "São Luís",
    agentes: [
      { nome: "Cristiane Mendes do Nascimento", municipio: "São Luís", foto: "/agentes/cristiane-mendes-do-nascimento.jpg" },
      { nome: "Cristiane Rego Pinheiro", municipio: "São Luís", foto: "/agentes/cristiane-rego-pinheiro.jpg" },
      { nome: "Soraia França Weba dos Santos", municipio: "São José de Ribamar", foto: "/agentes/soraia-franca-weba-dos-santos.jpg" },
    ],
    municipios: ["Alcântara", "Paço do Lumiar", "Raposa", "São José de Ribamar", "São Luís"],
  },
  {
    ure: "Timon",
    agentes: [
      { nome: "Jeane Ferreira Aires", municipio: "Timon", foto: "/agentes/jeane-ferreira-aires.jpg" },
      { nome: "Lindete Martins Santos", municipio: "Timon", foto: "/agentes/lindete-martins-santos.jpg" },
    ],
    municipios: ["Matões", "Parnarama", "São Francisco do Maranhão", "Timon"],
  },
  {
    ure: "Viana",
    agentes: [
      { nome: "José Maria Mendonça", municipio: "Viana", foto: "/agentes/jose-maria-mendonca.jpg" },
      { nome: "Raimundo Nonato dos Santos Moraes", municipio: "Cajari", foto: "/agentes/raimundo-nonato-dos-santos-moraes.jpg" },
    ],
    municipios: ["Arari", "Bacurituba", "Cajapió", "Cajari", "Matinha", "Olinda Nova do Maranhão", "Penalva", "São Bento", "São João Batista", "São Vicente Ferrer", "Viana", "Vitória do Mearim"],
  },
  {
    ure: "Zé Doca",
    agentes: [
      { nome: "Francisco de Assis da Costa Ericeira", municipio: "Presidente Médici", foto: "/agentes/francisco-de-assis-da-costa-ericeira.jpg" },
      { nome: "Maria Elizabete da Silva e Silva", municipio: "Maranhãozinho", foto: "/agentes/maria-elizabete-da-silva-e-silva.jpg" },
      { nome: "Maria Francisca dos Anjos Silva", municipio: "Centro Novo do Maranhão", foto: "/agentes/maria-francisca-dos-anjos-silva.jpg" },
    ],
    municipios: ["Amapá do Maranhão", "Araguanã", "Boa Vista do Gurupi", "Cândido Mendes", "Carutapera", "Centro do Guilherme", "Centro Novo do Maranhão", "Godofredo Viana", "Governador Newton Bello", "Governador Nunes Freire", "Junco do Maranhão", "Luís Domingues", "Maracaçumé", "Maranhãozinho", "Nova Olinda do Maranhão", "Presidente Médici", "Santa Luzia do Paruá", "Zé Doca"],
  },
];

export const TOTAL_AGENTES = URES_AGENTES.reduce((s, u) => s + u.agentes.length, 0);
export const MUNICIPIOS_COM_AGENTE = Array.from(new Set(URES_AGENTES.flatMap(u => u.agentes.map(a => a.municipio))));
