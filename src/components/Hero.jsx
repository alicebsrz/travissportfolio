import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'

import img1 from '../assets/hero-1.png'
import img2 from '../assets/hero-2.png'
import img3 from '../assets/hero-3.png'

const heroImages = [img1, img2, img3]

export default function Hero() {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      
      {/* 1. CARROSSEL DE FUNDO (SLIDESHOW) */}
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          speed={2000}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop
          allowTouchMove={false}
          className="h-full w-full"
        >
          {heroImages.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="relative w-full h-full">
                <img 
                  src={img} 
                  alt={`Traviss Indústria ${index + 1}`} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/70"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* 2. CONTEÚDO FIXO (Por cima do slider) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <span className="bg-blue-900/40 border border-blue-400/30 text-blue-200 px-3 py-1.5 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4 inline-block backdrop-blur-md rounded-sm">
            Especialistas em Galvanoplastia Industrial
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Soluções completas em <br/>
            <span className="text-blue-500">Tratamento de Superfícies</span>
          </h1>
          
          <p className="text-base md:text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl font-light">
            Desde 2003 desenvolvendo aditivos químicos de alta performance, garantindo qualidade, durabilidade e acabamento técnico superior para a indústria.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contato" className="group bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-md transition duration-300 text-center flex items-center justify-center shadow-lg shadow-blue-900/20">
              Fale com um especialista
              <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a href="#processos" className="border border-gray-400 text-gray-100 hover:bg-white hover:text-slate-900 font-semibold py-3 px-8 rounded-md transition duration-300 text-center backdrop-blur-sm">
              Conheça nossos processos
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}