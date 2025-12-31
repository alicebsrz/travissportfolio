import { motion } from 'framer-motion'
import { HiClipboardList, HiBeaker, HiCog, HiChartBar } from 'react-icons/hi'

const MotionSpan = motion.span
const MotionH2 = motion.h2
const MotionP = motion.p
const MotionDiv = motion.div

const steps = [
  {
    id: '01',
    title: 'Análise Técnica',
    icon: <HiClipboardList className="w-8 h-8" />,
    description: 'Nossa equipe qualificada realiza um diagnóstico profundo das suas necessidades, utilizando nosso laboratório com equipamentos de ponta para identificar a solução ideal.',
  },
  {
    id: '02',
    title: 'Formulação Personalizada',
    icon: <HiBeaker className="w-8 h-8" />,
    description: 'Desde 2003 desenvolvendo aditivos de alta performance. Criamos formulações químicas específicas para garantir a máxima eficiência no seu processo de tratamento.',
  },
  {
    id: '03',
    title: 'Implementação',
    icon: <HiCog className="w-8 h-8" />,
    description: 'Acompanhamos a implementação in-loco. Oferecemos suporte técnico especializado e treinamento para garantir que os aditivos funcionem perfeitamente na sua linha.',
  },
  {
    id: '04',
    title: 'Monitoramento Contínuo',
    icon: <HiChartBar className="w-8 h-8" />,
    description: 'Nosso compromisso não acaba na venda. Realizamos análises periódicas e acompanhamento contínuo para manter a estabilidade e qualidade do seu acabamento.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // Um card aparece depois do outro
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function HowWeWork() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Elemento decorativo de fundo ajustado para o novo tom */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-20">
          <MotionSpan
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 font-bold tracking-wider uppercase text-sm"
          >
            Metodologia Traviss
          </MotionSpan>
          
          <MotionH2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-6"
          >
            Como Atuamos
          </MotionH2>
          
          <MotionP
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed"
          >
            Um processo estruturado, validado por grandes empresas, garantindo excelência do laboratório até a linha de produção.
          </MotionP>
        </div>

        {/* Grid dos Passos */}
        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} // Anima quando entra na tela
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step) => (
            <MotionDiv 
              key={step.id} 
              variants={itemVariants}
              className="relative group p-8 rounded-2xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-t-4 border-blue-100 hover:border-blue-600 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgb(37,99,235,0.1)]"
            >
              {/* Número Gigante no Fundo (Ajustado para ser mais sutil no fundo branco) */}
              <div className="absolute -right-4 -top-6 text-9xl font-bold text-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none pointer-events-none">
                {step.id}
              </div>

              {/* Ícone com Círculo (Aumentei um pouco o padding interno 'p-4') */}
              <div className="w-16 h-16 p-4 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform duration-300 relative z-10 group-hover:rotate-3">
                {step.icon}
              </div>

              {/* Conteúdo */}
              <div className="relative z-10">
                <div className="flex items-baseline gap-3 mb-4">
                  {/* Número do passo com cor de destaque */}
                  <span className="text-2xl font-extrabold text-blue-200 group-hover:text-blue-600 transition-colors">
                    {step.id}.
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>
                
                {/* Separador sutil */}
                <div className="h-0.5 w-10 bg-gray-100 group-hover:bg-blue-600/30 transition-all duration-500 mb-4"></div>

                <p className="text-gray-500 text-sm leading-relaxed font-medium">
                  {step.description}
                </p>
              </div>
            </MotionDiv>
          ))}
        </MotionDiv>

      </div>
    </section>
  );
}