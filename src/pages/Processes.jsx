import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { processos } from '../data/processos';
import { HiCheckCircle, HiDocumentDownload, HiBeaker, HiArrowRight, HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Processes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeId = searchParams.get('tipo') || processos[0].id;
  const activeProcess = processos.find(p => p.id === activeId) || processos[0];

  // Referência para controlar o scroll da barra de navegação
  const scrollContainerRef = useRef(null);

  const handleTabChange = (id) => {
    setSearchParams({ tipo: id });
  };

  // Função de scroll lateral ao clicar nas setas
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 200;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      
      {/* 1. HERO TÉCNICO */}
      <div className="bg-white border-b border-gray-200 py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-blue-100"
          >
            <HiBeaker className="w-4 h-4" />
            Portfólio Técnico
          </Motion.div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Processos de Tratamento
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            Soluções químicas e eletroquímicas desenvolvidas para garantir proteção, 
            acabamento estético e desempenho industrial superior.
          </p>
        </div>
      </div>

      {/* 2. BARRA DE NAVEGAÇÃO (Com Setas no Mobile) */}
      <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto relative group">
          {/* Seta Esquerda (somente mobile) */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 p-2 rounded-full shadow-lg border border-gray-100 text-slate-600 hover:text-blue-600 md:hidden active:scale-90 transition-all"
            aria-label="Rolar para esquerda"
          >
            <HiChevronLeft size={24} />
          </button>

          {/* Seta Direita (somente mobile) */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 p-2 rounded-full shadow-lg border border-gray-100 text-slate-600 hover:text-blue-600 md:hidden active:scale-90 transition-all"
            aria-label="Rolar para direita"
          >
            <HiChevronRight size={24} />
          </button>

          {/* Container Scrollável */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto py-4 px-12 gap-3 no-scrollbar items-center snap-x md:flex-wrap md:justify-center md:overflow-visible md:px-4 scroll-smooth"
          >
            {processos.map((proc) => {
              const isActive = activeId === proc.id;
              const isHighlight = proc.isHighlight; 

              return (
                <button
                  key={proc.id}
                  onClick={() => handleTabChange(proc.id)}
                  className={`
                    flex-none snap-center 
                    whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border
                    ${isActive 
                      ? isHighlight 
                        ? 'bg-blue-900 text-white border-blue-900 shadow-md transform scale-105'
                        : 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105'
                      : isHighlight
                        ? 'bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-400' 
                        : 'bg-white text-slate-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                    }
                  `}
                >
                  {proc.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. CONTEÚDO DO PROCESSO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[600px]">
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeProcess.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* GRID PRINCIPAL */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
              
              {/* COLUNA 1: Imagem */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 relative group aspect-[4/3] lg:aspect-square">
                  <img 
                    src={activeProcess.image} 
                    alt={activeProcess.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-xs font-bold opacity-90 uppercase tracking-widest mb-1 text-blue-300">
                      {activeProcess.category === 'metal' ? 'Metal Eletrolítico' : 
                       activeProcess.category === 'quimico' ? 'Processo Químico' : 
                       activeProcess.category === 'metal-precioso' ? 'Metal Nobre' : 'Especialidade'}
                    </p>
                    <h2 className="text-4xl font-extrabold tracking-tight">{activeProcess.title}</h2>
                  </div>
                </div>

                <a 
                  href="/contato" 
                  className="flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 shadow-lg group"
                >
                  <HiDocumentDownload className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                  Solicitar Ficha Técnica
                </a>
              </div>

              {/* COLUNA 2: Descrição */}
              <div className="lg:col-span-5 space-y-8 py-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                    <span className="w-10 h-1.5 bg-blue-600 rounded-full"></span>
                    Descrição do Processo
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg text-justify">
                    {activeProcess.technicalDescription}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Aplicações Comuns</h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProcess.applications.map((app, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-md text-sm font-medium border border-slate-200 hover:border-blue-300 hover:text-blue-700 transition-colors cursor-default">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                {activeProcess.isHighlight && (
                  <div className="bg-gradient-to-r from-blue-50 to-white border border-blue-100 p-5 rounded-xl shadow-sm">
                    <p className="text-blue-800 font-bold text-sm flex items-center gap-2">
                      <HiBeaker className="w-5 h-5" />
                      Produto Exclusivo Traviss - Concentração Garantida
                    </p>
                  </div>
                )}
              </div>

              {/* COLUNA 3: Vantagens (DESIGN MELHORADO) */}
              <div className="lg:col-span-3">
                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 h-full">
                  <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <HiCheckCircle className="w-4 h-4" />
                    Principais Vantagens
                  </h3>
                  <ul className="space-y-4">
                    {activeProcess.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0"></div>
                        <span className="text-slate-700 text-sm font-medium leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 4. SEÇÃO: CATÁLOGO DE PRODUTOS ESPECÍFICOS (CORRIGIDA) */}
            {activeProcess.products && activeProcess.products.length > 0 && (
              <div className="border-t border-gray-200 pt-16">
                <div className="mb-10 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-slate-900">
                    Linha de Produtos <span className="text-blue-600">{activeProcess.title}</span>
                  </h3>
                  <p className="text-slate-500 mt-2">Soluções químicas específicas desenvolvidas pela Traviss.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeProcess.products.map((prod, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border-l-[6px] border-l-blue-600 group"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
                        <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {prod.name}
                        </h4>
                        {prod.type && (
                          <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-blue-100 whitespace-nowrap">
                            {prod.type}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-slate-600 text-sm leading-relaxed mb-5">
                        {prod.description}
                      </p>
                      
                      {/* LÓGICA DE EXIBIÇÃO: Só mostra se tiver composição válida */}
                      {prod.composition && prod.composition !== '-' && (
                        <div className="text-xs text-slate-500 bg-gray-50 p-3 rounded-lg border border-gray-100 flex gap-2">
                          <span className="font-bold text-slate-700 flex-shrink-0">Composição Base:</span> 
                          <span className="font-mono">{prod.composition}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </Motion.div>
        </AnimatePresence>
      </div>

      {/* 4. CTA CONTEXTUAL DO RODAPÉ */}
      <div className="bg-slate-900 py-12 mt-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl text-white font-bold mb-6">
            Tem dúvidas sobre a aplicação de <span className="text-blue-400">{activeProcess.title}</span>?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a 
               href="https://wa.me/5511950204650"
               target="_blank"
               rel="noreferrer" 
               className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-8 py-3 rounded-lg font-bold transition-all"
             >
               <FaWhatsapp className="w-5 h-5" />
               Falar com Técnico
             </a>
             <a 
               href="/contato"
               className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition-all"
             >
               Enviar E-mail <HiArrowRight />
             </a>
          </div>
        </div>
      </div>

    </div>
  );
}