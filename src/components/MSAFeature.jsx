import { motion } from 'framer-motion';
const MotionDiv = motion.div;
import { HiBeaker, HiCheckCircle } from 'react-icons/hi';

export default function MSAFeature() {
  return (
    <section className="bg-gray-50 pb-16 px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto">
        <MotionDiv 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-900 to-blue-900 rounded-2xl shadow-2xl overflow-hidden relative"
        >
          {/* Elementos Decorativos de Fundo (Círculos) */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-blue-400/10 rounded-full blur-3xl"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center relative z-10">
            
            {/* COLUNA 1: Título e Ícone Principal */}
            <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex items-center gap-6">
              <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
                <HiBeaker className="w-10 h-10 text-blue-300" />
              </div>
              <div>
                <span className="text-blue-300 font-bold text-xs tracking-wider uppercase mb-1 block">
                  Diferencial Técnico
                </span>
                <h2 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
                  Especialistas em <br/>
                  <span className="text-blue-400">Ácido Orgânico MSA</span>
                </h2>
              </div>
            </div>

            {/* COLUNA 2: A Especificação Técnica (O destaque do 70%) */}
            <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/10">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-5xl font-extrabold text-white">70%</span>
                <span className="text-xl font-medium text-blue-200">min</span>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed">
                Concentração garantida. Aditivo de alta pureza que assegura estabilidade superior nos processos de estanhagem e decapagem.
              </p>
            </div>

            {/* COLUNA 3: Vantagens (Lista) */}
            <div className="p-8 lg:p-12 bg-black/10 h-full flex flex-col justify-center">
              <ul className="space-y-4">
                <li className="flex items-center text-white">
                  <HiCheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-sm font-medium">Alta condutividade elétrica</span>
                </li>
                <li className="flex items-center text-white">
                  <HiCheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-sm font-medium">Biodegradável e Sustentável</span>
                </li>
                <li className="flex items-center text-white">
                  <HiCheckCircle className="w-6 h-6 text-green-400 mr-3 flex-shrink-0" />
                  <span className="text-sm font-medium">Maior velocidade de deposição</span>
                </li>
              </ul>
            </div>

          </div>
        </MotionDiv>
      </div>
    </section>
  );
}