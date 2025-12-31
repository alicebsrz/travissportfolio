// src/data/processos.js

// Nota: As imagens abaixo são placeholders. 
// Lembre-se de colocar as imagens reais na pasta assets e importá-las se desejar.

import imgEstanho from '../assets/estanho.png'
import imgOuro from '../assets/ouro.png'
import imgNiquel from '../assets/niquel.png'
import imgCromo from '../assets/cromo.png'
import imgCobre from '../assets/cobre.png'
import imgDesplacante from '../assets/desplacante.png'
import imgAcido from '../assets/acido.png'
import imgOuroBranco from '../assets/ouro-branco.png'
import imgPrata from '../assets/prata.png'
import imgPaladio from '../assets/paládio.png'
import imgOxidantes from '../assets/oxidante.png'
import imgVernizes from '../assets/verniz.png'
import imgDesengraxantes from '../assets/desengraxantes.png'

export const processos = [
    {
      id: 'cobre',
      title: 'Cobre',
      category: 'metal',
      shortDescription: 'Agilidade na produção e altas camadas para diversos acabamentos.',
      technicalDescription: 'Nossa linha de cobre abrange processos ácidos e alcalinos, desenvolvidos para oferecer desde camadas base de alta aderência até acabamentos decorativos brilhantes ou acetinados (Matte). Compatível com banhos rotativos e gancheiras.',
      features: [
        'Opções Fosco, Acetinado e Brilhante',
        'Alta aderência e nivelamento',
        'Processos Ultra Rápidos',
        'Ideal para Eletroformação'
      ],
      applications: ['Bijuterias', 'Acessórios de Moda', 'Cilindros de Rotogravura', 'Hastes de Aterramento'],
      image: imgCobre,
      products: [
        {
          name: 'Cobre TS 280 Matte Rápido',
          type: 'Fosco Acetinado',
          description: 'Agilidade na produção - altas camadas de cobre ácido e acabamento acetinado.',
          composition: 'Aditivo TS280, Ácido Metanosulfônico MSA 70%, Metanosulfonato de Cobre.'
        },
        {
          name: 'Cobre TS 280 Matte Rotativo',
          type: 'Tambor Rotativo',
          description: 'Altas camadas de cobre ácido em banhos rotativos e acabamento acetinado.',
          composition: 'Aditivo TS280 rotativo, MSA 70%, Metanosulfonato de Cobre.'
        },
        {
          name: 'Cobre Ácido TS 285',
          type: 'Brilhante',
          description: 'Depósitos nivelados e aspecto brilhante. Ideal para o segmento de bijuteria e acessórios de moda.',
          composition: 'Aditivo TS285 A, TS285 B, TS285 C'
        },
        {
          name: 'Cobre Alcalino TS 250',
          type: 'Ultra Rápido',
          description: 'Depósitos com alta aderência e aspecto brilhante.',
          composition: 'Abrilhantador TS 250'
        },
        {
          name: 'Cobre TS 286 Rápido',
          type: 'Ultra Rápido',
          description: 'Agilidade na produção, altas camadas de cobre ácido e acabamento brilhante.',
          composition: 'Aditivo TS285 A, TS285 B, MSA 70%, Metanosulfonato de Cobre.'
        },
        {
          name: 'Cobre Ácido TS 282',
          type: 'Eletroformação',
          description: 'Altos depósitos e aspecto brilhante. Ideal para depósitos em cilindros de rotogravuras e hastes de aterramento.',
          composition: 'Aditivo TS282, Ácido Metanossulfônico MSA'
        }
      ]
    },
    {
      id: 'cromo',
      title: 'Cromo',
      category: 'metal',
      shortDescription: 'Acabamentos decorativos e duros de alta resistência.',
      technicalDescription: 'Processos de cromação para aplicações decorativas (sobre metal ou plástico ABS) e cromo duro industrial, garantindo resistência ao desgaste e acabamento estético superior.',
      features: [
        'Alta dureza superficial',
        'Acabamento decorativo impecável',
        'Compatível com plásticos (ABS)',
        'Resistência à corrosão'
      ],
      applications: ['Metais Sanitários', 'Automotivo', 'Peças Plásticas', 'Ferramentas'],
      image: imgCromo,
      products: [
        {
          name: 'Cromo Decorativo TSCR 850',
          type: 'Metal',
          description: 'Processo clássico para acabamento decorativo sobre metais.',
          composition: 'Catalisador TSCR 850, Starter TSCR 851'
        },
        {
          name: 'Cromo Decorativo TSCR 850 ABS',
          type: 'Plástico ABS',
          description: 'Desenvolvido especificamente para cromação sobre plásticos ABS.',
          composition: 'Catalisador TSCR 850, Starter TSCR 851'
        },
        {
          name: 'Cromo Duro TSCR 853',
          type: 'Industrial',
          description: 'Cromo duro para aplicações que exigem resistência extrema.',
          composition: 'Catalisador TSCR 850, Starter TSCR 851'
        }
      ]
    },
    {
      id: 'estanho',
      title: 'Estanho',
      category: 'metal',
      shortDescription: 'Soldabilidade e proteção com acabamentos fosco ou brilhante.',
      technicalDescription: 'Processos de estanhagem puros para tambor rotativo, processos contínuos e gancheiras. Oferecemos também neutralizadores e anti-espumantes para controle do banho.',
      features: [
        'Excelente soldabilidade',
        'Opções Brilhante e Matte (Fosco)',
        'Processos contínuos e rotativos',
        'Tecnologia MSA'
      ],
      applications: ['Eletrônica', 'Terminais', 'Conectores', 'Gancheiras'],
      image: imgEstanho,
      products: [
        {
          name: 'Estanho Puro TSN 075',
          type: 'Brilhante',
          description: 'Para Tambor Rotativo e Gancheiras. Acabamento brilhante.',
          composition: 'Abrilhantador TSN 075, Starter TSN 700'
        },
        {
          name: 'Estanho Puro TSN 750 Rápido',
          type: 'Brilhante',
          description: 'Para Tambor Rotativo, Processos Contínuos e Gancheiras.',
          composition: 'Abrilhantador TSN 750, Starter TSN 750, MSA 70%, Metanosulfonato de Estanho.'
        },
        {
          name: 'Estanho Puro TSN 070 Matte',
          type: 'Fosco Acetinado',
          description: 'Para Tambor Rotativo e Gancheiras. Acabamento acetinado.',
          composition: 'Aditivo TSN 070'
        },
        {
          name: 'Estanho Puro TSN 710 Matte Rápido',
          type: 'Fosco Acetinado',
          description: 'Para Tambor Rotativo, Processos Contínuos e Gancheiras. Acabamento acetinado.',
          composition: 'Aditivo TSN 710 (antigo 700), MSA 70%, Metanosulfonato de Estanho.'
        },
        {
          name: 'TS 31 Cianeto Free',
          type: 'Neutralizador',
          description: 'Neutralizador de ácidos e restos orgânicos pós-estanhagem. Efeito clareador e alergênico.',
          composition: 'Nivelador TS 247, Abrilhantador TS 247'
        },
        {
          name: 'TSP 115',
          type: 'Anti-Espumante',
          description: 'Inibe a formação de espuma no tratamento de água e em banhos de alta agitação.',
          composition: '-'
        }
      ]
    },
    {
      id: 'niquel',
      title: 'Níquel',
      category: 'metal',
      shortDescription: 'Agilidade no nivelamento e acabamentos brilhantes ou acetinados.',
      technicalDescription: 'Linha completa de niquelação para tambor rotativo e gancheiras. Inclui processos ultra rápidos, acabamentos grafite e purificadores para descontaminação de banhos.',
      features: [
        'Alto poder de nivelamento',
        'Acabamento Grafite disponível',
        'Processos Ultra Rápidos',
        'Soluções de purificação'
      ],
      applications: ['Automotivo', 'Metais Sanitários', 'Fechaduras', 'Proteção contra oxidação'],
      image: imgNiquel,
      products: [
        {
          name: 'Infinnity TS XX',
          type: 'Rotativo/Gancheiras',
          description: 'Agilidade no nivelamento do depósito e acabamento brilhante.',
          composition: 'Carrier TS XX, Abrilhantador TS XX, Auto Nivelador TS XX, Molhador TS 900 M'
        },
        {
          name: 'Infinnity TS V',
          type: 'Tambor Rotativo',
          description: 'Agilidade no nivelamento do depósito e acabamento brilhante.',
          composition: 'Carrier TS V, Abrilhantador TS V, Molhador TS 900 M'
        },
        {
          name: 'Infinnity TS XII Matte',
          type: 'Fosco Acetinado',
          description: 'Agilidade no nivelamento do depósito e acabamento acetinado.',
          composition: 'Aditivo TS XII, Molhador TS 900 M'
        },
        {
          name: 'Níquel Grafite TS 920 Alcalino',
          type: 'Grafite',
          description: 'Para Tambor Rotativo, Carretel e Gancheiras. Proteção contra oxidação.',
          composition: 'Aditivo único TS920'
        },
        {
          name: 'Níquel TS 960',
          type: 'Ultra Rápido',
          description: 'Altas camadas de níquel e acabamento semi-brilhante. Agilidade na produção.',
          composition: 'Carrier/Abrilhantador/Nivelador TS XX, Molhador TS 900, MSA 70%, Metanosulfonato de Níquel'
        },
        {
          name: 'Purificador TS XX',
          type: 'Manutenção',
          description: 'Para descontaminação de banhos com metais não ferrosos (Zamak, Cobre, Estanho). Solução rápida e eficaz.',
          composition: '-'
        }
      ]
    },
    {
      id: 'ouro',
      title: 'Ouro',
      category: 'metal-precioso',
      shortDescription: 'Nobreza, condutividade e ampla variedade de tonalidades.',
      technicalDescription: 'Processos de dourção técnica e decorativa. Desde banhos Cadmium Free ecológicos até soluções concentradas com ampla gama de cores (vermelho, rosa, verde, palha, amarelo gema).',
      features: [
        'Cadmium Free / Ecológico',
        'Variação de cores (Rosé, Verde, Amarelo)',
        'Alta condutividade',
        'Processos biodegradáveis'
      ],
      applications: ['Joalheria', 'Bijuterias Exportação', 'Placas PCI', 'Folheados'],
      image: imgOuro,
      products: [
        {
          name: 'Ouro TGF751 / TGF752',
          type: 'Cadmium Free',
          description: 'Ecológico. Altas camadas, boa ductibilidade e resistência. Ideal para exportação (Zona Euro/EUA). Sem chumbo.',
          composition: 'Ouro TGF751 (Geral), TGF752 (Eletroformação)'
        },
        {
          name: 'Ouro TG 430 Cianídrico (Pré-Ouro)',
          type: 'Pré-Ouro',
          description: 'Tonalidade amarelo gema. 1g/l - 24kt.',
          composition: '-'
        },
        {
          name: 'Ouro TG 430 Cianídrico (Cor Final)',
          type: 'Cor Final',
          description: 'Tonalidades do vermelho ao verde (modificadas por aditivos).',
          composition: 'Aditivos: VC (Verde Claro/Palha), VL (Verde Limão), VM (Vermelho/Rosé), CP (Claro/Palha)'
        },
        {
          name: 'Ouro TG 440 / 470',
          type: 'Concentrado',
          description: 'TG 440 (Levemente Ácido) e TG 470 (Concentrado Biodegradável). Grande variação de cores.',
          composition: '1g/l - 24kt'
        },
        {
          name: 'Ouro TG 935 / 945',
          type: 'Ultra Condutivo',
          description: 'Processos técnicos para placas PCI. Atende normas de dureza e condutibilidade.',
          composition: 'Levemente Ácido / Liga de Níquel'
        },
        {
          name: 'Aditivo TS 69',
          type: 'Tratamento',
          description: 'Trata e precipita contaminantes tri, tetra e bivalentes (Sn, Pb, Fe) em banhos de ouro.',
          composition: 'Aditivo TS69 A, B e C'
        },
        {
          name: 'Clareador TS37',
          type: 'Clareador',
          description: 'Limpeza e clareamento de peças folheadas oxidadas.',
          composition: '-'
        }
      ]
    },
    {
      id: 'rodio',
      title: 'Ouro Branco e Ródio',
      category: 'metal-precioso',
      shortDescription: 'Acabamentos nobres em Ródio e Ouro Branco/Negro.',
      technicalDescription: 'Soluções para acabamentos sofisticados em Ródio, ideais para joalheria de alto padrão. Inclui processos econômicos e ultra rápidos, além de ativadores.',
      features: [
        'Alto rendimento',
        'Processos Econômicos',
        'Acabamento Nobre',
        'Ativadores específicos'
      ],
      applications: ['Joalheria de Luxo', 'Acabamento Final'],
      image: imgOuroBranco,
      products: [
        {
          name: 'Ródio TSR 500',
          type: 'Econômico',
          description: 'Processo de Ródio 2g.',
          composition: 'Aditivo TSR 500'
        },
        {
          name: 'Ródio TSR 510 Econômico II',
          type: 'Ultra Rápido',
          description: 'Alta produção, ótima rentabilidade. 1g rende aprox. 4kg de peças.',
          composition: 'Clareador TSR 510'
        },
        {
          name: 'Ativador TS 51 Concentrado',
          type: 'Ativador',
          description: 'Ativa e limpa peças antes do banho de ródio. Repõe solução ácida.',
          composition: '-'
        }
      ]
    },
    {
      id: 'paladio',
      title: 'Paládio',
      category: 'metal-precioso',
      shortDescription: 'Alternativa técnica ao ouro com alta penetração.',
      technicalDescription: 'Ótimo poder de penetração, boa cobertura em temperatura mais baixa e alta tolerância a contaminantes. Fácil controle do banho.',
      features: [
        'Alta tolerância a contaminantes',
        'Economia de energia (temp. baixa)',
        'Fácil controle',
        'Boa cobertura'
      ],
      applications: ['Conectores', 'Substituto de Ouro', 'Barreira de Difusão'],
      image: imgPaladio,
      products: [
        {
          name: 'Paládio TSP 150',
          type: 'Geral',
          description: 'Processo completo de Paládio.',
          composition: 'Abrilhantador TSP 150, Solução base TSP 150'
        }
      ]
    },
    {
      id: 'prata',
      title: 'Prata',
      category: 'metal-precioso',
      shortDescription: 'Condutividade elétrica máxima e acabamentos brilhantes.',
      technicalDescription: 'Linha completa para prata técnica, decorativa e ultra brilhante. Inclui processos para aumentar a condutividade em peças de cobre e clareadores para manutenção.',
      features: [
        'Máxima condutividade',
        'Opções Decorativas e Técnicas',
        'Acabamento Ultra Brilhante',
        'Clareadores disponíveis'
      ],
      applications: ['Contatos Elétricos', 'Decoração', 'Talheres', 'Bijuterias'],
      image: imgPrata,
      products: [
        {
          name: 'Prata TS 300',
          type: 'Técnica',
          description: 'Processo técnico de prata.',
          composition: 'Abrilhantador TS 300, Carrier TS 300, Tralux'
        },
        {
          name: 'Prata TS 320',
          type: 'Decorativa',
          description: 'Processo decorativo de prata.',
          composition: 'Abrilhantador TS 320, Carrier TS 320, Tralux'
        },
        {
          name: 'Prata TS 330',
          type: 'Ultra Brilhante',
          description: 'Ótima cobertura, nivelamento e acabamento ultra brilhante.',
          composition: 'Aditivo A, Aditivo B'
        },
        {
          name: 'Prata TS 350',
          type: 'Ultra Condutiva',
          description: 'Para banhar peças de cobre com camada fina, aumentando condutividade e resistência.',
          composition: 'Concentrado TS 350'
        },
        {
          name: 'TS 35 Prata',
          type: 'Clareador',
          description: 'Para limpeza e clareamento de peças oxidadas (escurecidas).',
          composition: '-'
        }
      ]
    },
    {
      id: 'desengraxante',
      title: 'Desengraxantes',
      category: 'pre-tratamento',
      shortDescription: 'Limpeza profunda e preparação de superfícies para aderência perfeita.',
      technicalDescription: 'Linha completa de pré-tratamento para remoção de óleos, graxas e sujidades. Inclui desengraxantes químicos (soak), eletrolíticos e ultrassônicos, essenciais para garantir a aderência e qualidade das camadas posteriores em metais ferrosos e não-ferrosos.',
      features: [
        'Remoção total de óleos e pastas',
        'Opções para Zamak e não-ferrosos',
        'Processos Eletrolíticos e Químicos',
        'Tecnologia biodegradável disponível'
      ],
      applications: ['Pré-tratamento Geral', 'Limpeza de Zamak', 'Processos Contínuos', 'Peças com Pasta de Polimento'],
      image: imgDesengraxantes,
      products: [
        {
          name: 'Desengraxante TSD 10',
          type: 'Químico Alcalino',
          description: 'Desengraxante químico alcalino desenvolvido especialmente para Zamak e metais não ferrosos. Remove sujidades sem atacar o metal base.',
          composition: 'Sais alcalinos balanceados'
        },
        {
          name: 'Desengraxante TSD 35',
          type: 'Eletrolítico',
          description: 'Desengraxante eletrolítico de alta eficiência para ferro e aço. Garante a limpeza final e ativação da superfície antes do banho.',
          composition: 'Sais eletrolíticos, Tensoativos'
        },
        {
          name: 'Desengraxante TSD 30',
          type: 'Contínuo',
          description: 'Formulação específica para linhas de processos contínuos (fios, fitas), com alta velocidade de ação e baixa formação de espuma.',
          composition: 'Blend especial para alta turbulência'
        },
        {
          name: 'Emulsão TSD 70',
          type: 'Ultrassom',
          description: 'Poderoso emulsionante para limpeza em tanques de ultrassom. Ideal para remover pastas de polimento de latão e ligas complexas.',
          composition: 'Emulsionantes concentrados'
        },
        {
          name: 'Disperser TS',
          type: 'Aditivo',
          description: 'Aditivo reforçador para limpeza ultrassônica. Aumenta o poder de penetração e remoção de resíduos sólidos.',
          composition: 'Disperser 3, Disperser 6'
        },
        {
          name: 'Sal TS 19',
          type: 'Ativador',
          description: 'Sal ácido para ativação de superfícies (Alumínio, Níquel, Cobre) garantindo a aderência em processos posteriores.',
          composition: 'Sais ácidos ativadores'
        }
      ]
    },
    {
      id: 'desplacante',
      title: 'Desplacantes',
      category: 'quimico',
      shortDescription: 'Remoção seletiva e recuperação de metais.',
      technicalDescription: 'Soluções para remover camadas metálicas (Níquel, Prata, Estanho) de forma eficiente, permitindo a recuperação das peças ou do metal depositado.',
      features: [
        'Opções Biodegradáveis',
        'Recuperação de Prata',
        'Soluções prontas para uso',
        'Remoção sem ataque excessivo'
      ],
      applications: ['Recuperação de Peças', 'Retrabalho', 'Limpeza de Gancheiras'],
      image: imgDesplacante,
      products: [
        {
          name: 'Desplacante TS 11 Biodegradável',
          type: 'Universal',
          description: 'Tecnologia desenvolvida para desplacar níquel, prata, estanho e estanho/chumbo.',
          composition: 'Eletrolítico Biodegradável'
        },
        {
          name: 'Desplacante TS 55',
          type: 'Prata (Latão)',
          description: 'Para recuperar e desplacar a prata depositada em peças de latão. Solução pronta.',
          composition: 'Eletrolítico'
        },
        {
          name: 'Desplacante TS 54',
          type: 'Prata (Sal)',
          description: 'Para recuperar e desplacar a prata depositada em peças.',
          composition: 'Eletrolítico Sal'
        },
        {
          name: 'Desplacante TS 60',
          type: 'Estanho',
          description: 'Para recuperar e desplacar peças de estanho ou estanho/chumbo quimicamente.',
          composition: 'Químico'
        }
      ]
    },
    {
      id: 'oxidante',
      title: 'Oxidantes',
      category: 'quimico',
      shortDescription: 'Acabamentos envelhecidos (Ouro/Prata Velha) e oxidação negra.',
      technicalDescription: 'Produtos para oxidação controlada de metais, gerando acabamentos estéticos clássicos ou proteção anticorrosiva negra em aços.',
      features: [
        'Efeito Ouro Velho / Prata Velha',
        'Oxidação Negra protetiva',
        'Fácil aplicação',
        'Acabamento uniforme'
      ],
      applications: ['Fivelas', 'Botões', 'Troféus', 'Peças em Aço'],
      image: imgOxidantes,
      products: [
        {
          name: 'Oxidante TS 50',
          type: 'Latão',
          description: 'Para oxidar latão e cobre. Resultado: Aparência de Ouro Velho.',
          composition: '-'
        },
        {
          name: 'Oxidante TS 61',
          type: 'Prata',
          description: 'Para oxidar prata e ligas. Resultado: Aparência de Prata Velha.',
          composition: '-'
        },
        {
          name: 'Oxidação Toxb 60',
          type: 'Negra',
          description: 'Enegrecimento superficial de aço inox, carbono e ferro fundido. Aumenta resistência à corrosão.',
          composition: '-'
        }
      ]
    },
    {
      id: 'vernizes',
      title: 'Vernizes',
      category: 'protecao',
      shortDescription: 'Proteção final contra oxidação e amarelamento.',
      technicalDescription: 'Vernizes e protetivos transparentes recomendados para evitar a oxidação natural de peças estocadas ou em exposição.',
      features: [
        'Alta proteção química (Anti Turnish)',
        'Opções transparentes ou coloridas',
        'Evita amarelamento',
        'Ideal para estoque'
      ],
      applications: ['Bijuterias', 'Metais Sanitários', 'Estocagem', 'Vitrines'],
      image: imgVernizes,
      products: [
        {
          name: 'Anti Turnish',
          type: 'Alta Proteção',
          description: 'Resiste a gases e produtos químicos após secagem completa.',
          composition: '-'
        },
        {
          name: 'Protetivo TS34',
          type: 'Geral',
          description: 'Alta proteção para metais.',
          composition: 'Concentrado TS34'
        },
        {
          name: 'Protetivo TCU',
          type: 'Cobre',
          description: 'Proteção contra oxidação de peças cobreadas em estoque curto.',
          composition: 'Concentrado TCU'
        },
        {
          name: 'Protetivo TS32',
          type: 'Transparente Branco',
          description: 'Evita oxidação/amarelamento em balcões ou estoque.',
          composition: 'Concentrado TS32'
        },
        {
          name: 'Protetivo TS30',
          type: 'Transparente Amarelado',
          description: 'Específico para Ouro. Evita oxidação/amarelamento.',
          composition: 'Concentrado TS32'
        }
      ]
    },
    {
      id: 'msa',
      title: 'Ácido MSA',
      category: 'destaque',
      isHighlight: true, 
      shortDescription: 'Tecnologia limpa e versátil de alta pureza.',
      technicalDescription: 'O Ácido Metanossulfônico (MSA) é um composto orgânico de alta acidez, sem cor ou odor, de alta pureza. Versátil, é usado em eletroquímica, catálise, inibição e estabilização.',
      features: [
        'Concentração 70% min',
        'Alta pureza e qualidade',
        'Biodegradável e Ecológico',
        'Versátil para diversas áreas'
      ],
      applications: ['Eletroquímica', 'Catálise', 'Estabilização', 'Derivados Metanossulfonatos'],
      image: imgAcido,
      products: [
        {
          name: 'Metanossulfonato de Estanho',
          type: 'Derivado',
          description: '300g/l',
          composition: '-'
        },
        {
          name: 'Metanossulfonato de Cobre',
          type: 'Derivado',
          description: '36%',
          composition: '-'
        },
        {
          name: 'Outros Derivados',
          type: 'Linha MSA',
          description: 'Metanossulfonatos de: Chumbo, Prata, Bismuto, Índio, Sódio, Potássio.',
          composition: '-'
        }
      ]
    }
  ];