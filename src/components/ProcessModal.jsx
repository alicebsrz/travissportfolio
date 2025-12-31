import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiArrowRight } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const MotionDiv = motion.div;

export default function ProcessModal({ isOpen, onClose, process }) {
  if (!isOpen || !process) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        
        {/* Fundo Escuro (Backdrop) */}
        <MotionDiv 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        ></MotionDiv>

        {/* O Modal */}
        <MotionDiv 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden z-10"
        >
          {/* Botão Fechar */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/30 text-white rounded-full transition-colors z-20 backdrop-blur-md"
          >
            <HiX className="w-5 h-5" />
          </button>

          {/* Imagem de Topo */}
          <div className="h-48 relative">
            <img 
              src={process.image} 
              alt={process.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-4 left-6">
               <span className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-1 block">
                 {process.category === 'metal' ? 'Processo Industrial' : 'Solução Química'}
               </span>
               <h3 className="text-3xl font-bold text-white">{process.title}</h3>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="p-8">
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {process.shortDescription}
            </p>

            <div className="flex flex-col gap-3">
              {/* BOTÃO PRINCIPAL: Leva para a página de Processos */}
              <Link 
                to={`/processos?tipo=${process.id}`}
                onClick={onClose}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-600/30 group"
              >
                Ver detalhes e produtos
                <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              {/* Botão Secundário (Fechar) */}
              <button 
                onClick={onClose}
                className="w-full py-3 text-slate-400 hover:text-slate-600 font-medium text-sm transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>

        </MotionDiv>
      </div>
    </AnimatePresence>
  );
}