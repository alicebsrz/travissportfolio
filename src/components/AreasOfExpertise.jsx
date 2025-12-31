import { motion as Motion } from 'framer-motion';
import { HiSparkles, HiBeaker, HiStar, HiShieldCheck, HiChip } from 'react-icons/hi';

const areas = [
  {
    id: 1,
    title: 'Decorativo',
    icon: <HiSparkles className="w-8 h-8" />,
    description: 'Processos focados em estética impecável, brilho intenso e acabamentos visuais refinados para peças de alto valor agregado.',
  },
  {
    id: 2,
    title: 'Metais Preciosos',
    icon: <HiStar className="w-8 h-8" />,
    description: 'Banhos de Ouro, Prata, Ródio e ligas nobres. Garantia de pureza, condutividade e sofisticação para joalheria e eletrônica.',
  },
  {
    id: 3,
    title: 'Técnico',
    icon: <HiChip className="w-8 h-8" />,
    description: 'Soluções funcionais que priorizam dureza, soldabilidade e resistência ao desgaste para componentes industriais críticos.',
  },
  {
    id: 4,
    title: 'Pré-Tratamento',
    icon: <HiShieldCheck className="w-8 h-8" />,
    description: 'A base de tudo. Desengraxantes e ativadores que preparam a superfície para garantir a aderência perfeita das camadas posteriores.',
  },
  {
    id: 5,
    title: 'Desenvolvimento',
    icon: <HiBeaker className="w-8 h-8" />,
    description: 'Laboratório dedicado à criação de novas formulações e soluções customizadas para as demandas específicas da sua linha.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AreasOfExpertise() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Decorativo Sutil */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <Motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-400 font-bold tracking-wider uppercase text-sm"
          >
            Segmentos de Mercado
          </Motion.span>
          <Motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-4"
          >
            Áreas de Atuação
          </Motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Da estética refinada à performance industrial extrema. Oferecemos soluções completas para cada necessidade.
          </p>
        </div>

        {/* Grid Flexbox Centralizado */}
        <Motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          // AQUI ESTÁ A MÁGICA: Flex com wrap e center em vez de Grid
          className="flex flex-wrap justify-center gap-6"
        >
          {areas.map((area) => (
            <Motion.div 
              key={area.id} 
              variants={itemVariants}
              // Larguras calculadas:
              // Mobile: w-full (100%)
              // Tablet (md): w-[48%] (quase metade, cabem 2)
              // Desktop (lg): w-[30%] (quase um terço, cabem 3)
              className="w-full md:w-[48%] lg:w-[30%] flex flex-col group bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-blue-900/20 h-full"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-900/50 rounded-lg text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-transform duration-300 border border-blue-500/20 shrink-0">
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {area.title}
                </h3>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors flex-grow">
                {area.description}
              </p>
            </Motion.div>
          ))}
        </Motion.div>

      </div>
    </section>
  );
}