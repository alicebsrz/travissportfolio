import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiBeaker, HiUserGroup, HiBadgeCheck, HiLightBulb, HiArrowRight } from 'react-icons/hi';
import { FaIndustry, FaHandshake } from 'react-icons/fa';

// Placeholder para imagem do laboratório (você substituirá depois por uma foto real)
import labImage from '../assets/hero-1.png'; // Usando uma das fotos que você já tem

export default function About() {
  const MotionDiv = motion.div;
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* 1. HERO SECTION DA PÁGINA SOBRE */}
      <div className="relative bg-slate-900 py-20 overflow-hidden">
        {/* Elementos decorativos de fundo */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-blue-400 font-bold tracking-widest uppercase text-sm"
          >
            Nossa História
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold text-white mt-4 mb-6"
          >
            Inovação em Tratamento de Superfícies <br/>
            <span className="text-blue-500">Desde 2003</span>
          </motion.h1>
          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed font-light">
            Dedicamo-nos ao desenvolvimento e fornecimento de aditivos de alta performance, 
            construindo parcerias sólidas com a indústria brasileira.
          </p>
        </div>
      </div>

      {/* 2. A EMPRESA (Texto base expandido) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Foto com efeito de moldura */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src={labImage} alt="Laboratório Traviss" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-blue-900/10"></div>
            </div>
            {/* Box flutuante decorativo */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border-l-4 border-blue-600 hidden md:block">
              <p className="text-4xl font-bold text-blue-600 mb-1">+20</p>
              <p className="text-slate-600 text-sm font-medium">Anos de Excelência</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-6">
              Compromisso com a Qualidade
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
              <p>
                A <strong>Traviss</strong> é uma empresa que se dedica ao desenvolvimento e fornecimento de aditivos de alta performance para a indústria de tratamento de superfícies. Desde nossa fundação em 2003, temos focado em criar soluções que unem tecnologia química avançada e eficiência produtiva.
              </p>
              <p>
                Nossa carteira de clientes inclui grandes empresas que confiam na qualidade e na inovação dos nossos produtos. Entendemos que cada linha de produção é única, e por isso nosso foco é entregar resultados personalizados.
              </p>
              <p>
                Nosso compromisso é atender as demandas dos nossos clientes com excelência, oferecendo soluções adequadas para cada tipo de aplicação em tratamento de superfícies.
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-6">
              <div className="flex items-center gap-3">
                <FaIndustry className="text-blue-500 w-6 h-6" />
                <span className="font-semibold text-slate-800">Indústria 4.0</span>
              </div>
              <div className="flex items-center gap-3">
                <FaHandshake className="text-blue-500 w-6 h-6" />
                <span className="font-semibold text-slate-800">Parceria Longo Prazo</span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. INFRAESTRUTURA E DIFERENCIAIS (Grid) */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Nossos Diferenciais</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Por que as principais indústrias escolhem os aditivos e soluções da Traviss.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Laboratório */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500"
            >
              <div className="bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <HiBeaker className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Laboratório de Ponta</h3>
              <p className="text-slate-600">
                Contamos com equipamentos modernos para análises precisas, garantindo que cada lote de aditivo atenda aos mais rigorosos padrões de qualidade antes de chegar à sua empresa.
              </p>
            </motion.div>

            {/* Card 2: Equipe Técnica */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500"
            >
              <div className="bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <HiUserGroup className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Assistência Técnica</h3>
              <p className="text-slate-600">
                Temos uma equipe técnica qualificada para prestar assistência, acompanhamento e análises in-loco. Não vendemos apenas produtos, entregamos suporte completo.
              </p>
            </motion.div>

            {/* Card 3: Inovação */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500"
            >
              <div className="bg-blue-50 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <HiLightBulb className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Desenvolvimento</h3>
              <p className="text-slate-600">
                Investimos constantemente em P&D para criar novas formulações que aumentem a eficiência, reduzam custos e minimizem o impacto ambiental dos processos galvânicos.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. CTA FINAL (Banner Azul) */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="text-3xl font-bold mb-2">Conheça nossa linha completa</h2>
            <p className="text-blue-100 text-lg">Descubra as soluções ideais para o seu processo.</p>
          </div>
          <Link 
            to="/processos" 
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-50 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            Ver Processos <HiArrowRight />
          </Link>
        </div>
      </section>

    </div>
  );
}