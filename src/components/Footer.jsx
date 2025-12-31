import { Link } from 'react-router-dom';
import { HiLocationMarker, HiPhone, HiMail, HiClock, HiLink } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-300 pt-16 pb-8 font-sans border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* GRID PRINCIPAL */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* COLUNA 1: Sobre a Empresa */}
          <div>
            <Link to="/" className="text-2xl font-bold text-white tracking-tighter mb-6 block">
              TRAVISS
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Desde 2003 desenvolvendo tecnologia em aditivos para galvanoplastia. 
              Soluções químicas de alta performance para garantir qualidade e eficiência na sua indústria.
            </p>
            <div className="flex space-x-4">
              <a href="https://wa.me/5511950204650" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors"><FaWhatsapp size={20} /></a>
            </div>
          </div>

          {/* COLUNA 2: Links Rápidos */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Links Rápidos</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Início</Link></li>
              <li><Link to="/processos" className="hover:text-blue-400 transition-colors">Nossos Processos</Link></li>
              <li><Link to="/sobre" className="hover:text-blue-400 transition-colors">Sobre a Traviss</Link></li>
              <li><Link to="/contato" className="hover:text-blue-400 transition-colors">Fale Conosco</Link></li>
            </ul>
          </div>

          {/* COLUNA 3: Principais Processos (ATUALIZADO) */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Processos</h3>
            <ul className="space-y-3 text-sm">
              {/* Links diretos para as abas corretas usando ?tipo=ID */}
              <li><Link to="/processos?tipo=cobre" className="hover:text-blue-400 transition-colors">Cobre</Link></li>
              <li><Link to="/processos?tipo=cromo" className="hover:text-blue-400 transition-colors">Cromo</Link></li>
              <li><Link to="/processos?tipo=estanho" className="hover:text-blue-400 transition-colors">Estanho</Link></li>
              <li><Link to="/processos?tipo=niquel" className="hover:text-blue-400 transition-colors">Níquel</Link></li>
              <li><Link to="/processos?tipo=ouro" className="hover:text-blue-400 transition-colors">Ouro</Link></li>
              <li><Link to="/processos?tipo=prata" className="hover:text-blue-400 transition-colors">Prata</Link></li>
            </ul>
          </div>

          {/* COLUNA 4: Contato */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <HiLocationMarker className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Av. Comendador Feiz Zarzur, 1003<br />
                  Pirituba – São Paulo – SP<br />
                  CEP: 02942-000
                </span>
              </li>
              <li className="flex items-center">
                <HiPhone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <span>(11) 95020-4650</span>
              </li>
              <li className="flex items-center">
                <HiMail className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <a href="mailto:traviss@traviss.com.br" className="hover:text-white transition-colors">
                  traviss@traviss.com.br
                </a>
              </li>
              <li className="flex items-center">
                <HiLink className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <a 
                  href="https://www.traviss.com.br/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.traviss.com.br
                </a>
              </li>
              <li className="flex items-start">
                <HiClock className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Segunda à Sexta<br />
                  Das 8:00hs às 17:00hs
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* BARRA INFERIOR */}
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-xs text-gray-500">
          <p>© {currentYear} Traviss Galvanotecnologia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}