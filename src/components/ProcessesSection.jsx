import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { processos } from '../data/processos';
import ProcessModal from './ProcessModal';
import { HiArrowRight } from 'react-icons/hi';

// Importando estilos do Swiper obrigatórios
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function ProcessesSection() {
  const [selectedProcess, setSelectedProcess] = useState(null);

  return (
    <section id="processos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm">Nossas Soluções</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-traviss-900 mt-2">
            Processos de Alta Performance
          </h2>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Tecnologia de ponta em tratamentos químicos para garantir a melhor qualidade em seus produtos.
          </p>
        </div>

        {/* Carrossel Swiper */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12 px-4"
        >
          {processos.map((process) => (
            <SwiperSlide key={process.id} className="pb-10">
              <div 
                className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer h-full border border-gray-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                onClick={() => setSelectedProcess(process)}
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={process.image} 
                    alt={process.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                    {process.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2">
                    {process.shortDescription}
                  </p>
                  
                  <div className="mt-4 flex items-center text-blue-600 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    Saiba mais <HiArrowRight className="ml-1" />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Renderiza o Modal se houver um processo selecionado */}
      <ProcessModal 
        isOpen={!!selectedProcess} 
        process={selectedProcess} 
        onClose={() => setSelectedProcess(null)} 
      />
    </section>
  );
}