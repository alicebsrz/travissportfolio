import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'

const MotionDiv = motion.div

export default function CTASection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-traviss-900 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* EFEITO DE PONTILHADO (DOT PATTERN) */}
          {/* Isso cria as bolinhas brancas transparentes no fundo azul */}
          <div className="absolute inset-0 opacity-10" 
               style={{ 
                 backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', 
                 backgroundSize: '30px 30px' 
               }}>
          </div>

          {/* Conteúdo Centralizado */}
          <div className="relative z-10 py-16 px-6 md:px-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
              Pronto para otimizar seus processos?
            </h2>
            
            <p className="text-blue-100 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light">
              Entre em contato com nossa equipe técnica e descubra como nossos aditivos 
              podem melhorar a qualidade e eficiência da sua produção.
            </p>

            <MotionDiv
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/contato" 
                className="inline-flex items-center gap-2 bg-white text-traviss-900 font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-300"
              >
                Entre em contato
                <HiArrowRight className="w-5 h-5" />
              </Link>
            </MotionDiv>
          </div>

        </MotionDiv>

      </div>
    </section>
  );
}