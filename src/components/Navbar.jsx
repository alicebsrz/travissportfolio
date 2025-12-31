import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiMenu, HiX, HiChevronDown } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'
import logoTraviss from '../assets/logo-traviss.png'

const MotionDiv = motion.div

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false) // Menu Mobile
  const [dropdownOpen, setDropdownOpen] = useState(false) // Dropdown Desktop

  // Links do dropdown atualizados para o formato Query Param
  const processLinks = [
    { name: 'Vernizes', path: '/processos?tipo=vernizes' },
    { name: 'Ouro', path: '/processos?tipo=ouro' },
    { name: 'Prata', path: '/processos?tipo=prata' },
    { name: 'Níquel', path: '/processos?tipo=niquel' },
    { name: 'Cromo', path: '/processos?tipo=cromo' },
    { name: 'Cobre', path: '/processos?tipo=cobre' },
    { name: 'Paládio', path: '/processos?tipo=paladio' },
  ]

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 fixed w-full z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* LOGO REAL */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <img 
              src={logoTraviss} 
              alt="Traviss Galvanotecnologia" 
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* MENU DESKTOP */}
          <div className="hidden md:flex items-center space-x-10">
            
            {/* Link Simples */}
            <Link to="/" className="text-slate-600 hover:text-blue-700 font-medium transition-colors text-[15px]">
              Início
            </Link>

            {/* Dropdown Processos */}
            <div 
              className="relative group h-20 flex items-center"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              {/* Transformado em Link para /processos */}
              <Link 
                to="/processos"
                className="flex items-center gap-1 text-slate-600 group-hover:text-blue-700 font-medium transition-colors text-[15px] focus:outline-none"
              >
                Processos
                <HiChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </Link>

              {/* O Card do Dropdown */}
              <AnimatePresence>
                {dropdownOpen && (
                  <MotionDiv
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full -left-4 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                  >
                    {processLinks.map((link) => (
                      <Link 
                        key={link.name}
                        to={link.path}
                        className="block px-4 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                      >
                        {link.name}
                      </Link>
                    ))}
                    <div className="h-px bg-gray-100 my-1 mx-4"></div>
                    <Link to="/processos" className="block px-4 py-3 text-xs font-bold text-blue-600 hover:bg-blue-50 uppercase tracking-wider">
                      Ver todos →
                    </Link>
                  </MotionDiv>
                )}
              </AnimatePresence>
            </div>

            {/* Link Simples */}
            <Link to="/sobre" className="text-slate-600 hover:text-blue-700 font-medium transition-colors text-[15px]">
              Sobre
            </Link>
            
            {/* BOTÃO CONTATO */}
            <Link 
              to="/contato" 
              className="bg-blue-700 hover:bg-slate-900 text-white font-semibold py-2.5 px-6 rounded-md transition-all duration-300 shadow-lg shadow-blue-700/30 hover:shadow-slate-900/30 text-[15px]"
            >
              Contato
            </Link>
          </div>

          {/* BOTÃO MOBILE */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800 p-2 rounded-md hover:bg-gray-100 transition">
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MENU MOBILE EXPANDIDO */}
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              <Link to="/" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium text-lg">Início</Link>
              
              <div className="space-y-2 pl-4 border-l-2 border-blue-100">
                {/* Link principal para ver todos os processos */}
                <Link 
                  to="/processos" 
                  onClick={() => setIsOpen(false)}
                  className="block text-sm font-bold text-blue-600 uppercase tracking-wider mb-2"
                >
                  Processos (Ver Todos)
                </Link>
                {processLinks.map((link) => (
                  <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="block text-slate-500 py-1">
                    {link.name}
                  </Link>
                ))}
              </div>

              <Link to="/sobre" onClick={() => setIsOpen(false)} className="text-slate-600 font-medium text-lg">Sobre</Link>
              <Link to="/contato" onClick={() => setIsOpen(false)} className="bg-blue-700 text-white text-center py-3 rounded-lg font-bold shadow-md">
                Fale Conosco
              </Link>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </nav>
  )
}