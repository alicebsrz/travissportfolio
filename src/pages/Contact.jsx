import React, { useEffect } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { HiLocationMarker, HiPhone, HiMail, HiClock, HiLink } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const MotionDiv = motion.div;

export default function Contact() {
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_ID);

  useEffect(() => {
    if (state.succeeded) {
      const timer = setTimeout(() => window.location.reload(), 5000);
      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  return (
    <div className="bg-gray-50 min-h-screen pt-20 pb-12">
      
      {/* Cabeçalho */}
      <div className="bg-slate-900 text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MotionDiv 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold mb-4"
          >
            Fale com a Traviss
          </MotionDiv>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Nossa equipe técnica está pronta para atender sua demanda. 
            Entre em contato para cotações, suporte ou dúvidas técnicas.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* COLUNA 1: Informações de Contato */}
          <MotionDiv 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Cartão de WhatsApp (Destaque) */}
            <div className="bg-green-50 border border-green-200 p-6 rounded-xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-green-500 text-white p-3 rounded-full">
                <FaWhatsapp size={24} />
              </div>
              <div>
                <h3 className="font-bold text-green-900">Atendimento via WhatsApp</h3>
                <p className="text-green-700 text-sm mb-2">Resposta rápida em horário comercial</p>
                <a 
                  href="https://wa.me/5511950204650" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-green-600 font-bold hover:underline"
                >
                  Iniciar conversa agora →
                </a>
              </div>
            </div>

            {/* Lista de Contatos */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Informações Diretas</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <HiLocationMarker className="w-6 h-6 text-blue-600 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">Endereço</h4>
                    <p className="text-slate-600">
                      Av. Comendador Feiz Zarzur, 1003<br/>
                      Pirituba – São Paulo – SP<br/>
                      CEP: 02942-000
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <HiPhone className="w-6 h-6 text-blue-600 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">Telefone</h4>
                    <p className="text-slate-600">(11) 95020-4650</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <HiMail className="w-6 h-6 text-blue-600 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">E-mail Comercial</h4>
                    <p className="text-slate-600">traviss@traviss.com.br</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <HiLink className="w-6 h-6 text-blue-600 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">Site Oficial</h4>
                    <a 
                      href="https://www.traviss.com.br/" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      www.traviss.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <HiClock className="w-6 h-6 text-blue-600 mt-1 mr-4 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-800">Horário de Funcionamento</h4>
                    <p className="text-slate-600">
                      Segunda à Sexta<br/>
                      Das 8:00hs às 17:00hs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionDiv>

          {/* COLUNA 2: Formulário Formspree */}
          <MotionDiv 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 lg:p-10 rounded-xl shadow-2xl border-t-4 border-blue-600"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Envie uma mensagem</h3>
            
            {state.succeeded ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-lg text-center my-8"
              >
                <h4 className="text-xl font-bold mb-2">Mensagem Enviada! 🚀</h4>
                <p>Obrigado pelo contato. Responderemos em breve.</p>
                <button 
                  onClick={() => window.location.reload()} 
                  className="mt-4 text-sm font-bold underline"
                >
                  Enviar nova mensagem
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
                    <input 
                      id="name"
                      type="text" 
                      name="name" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Seu nome"
                    />
                    <ValidationError prefix="Nome" field="name" errors={state.errors} />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1">Empresa</label>
                    <input 
                      id="company"
                      type="text" 
                      name="company" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="Nome da empresa"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
                    <input 
                      id="email"
                      type="email" 
                      name="email" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="seu@email.com"
                    />
                    <ValidationError prefix="Email" field="email" errors={state.errors} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Telefone / WhatsApp</label>
                    <input 
                      id="phone"
                      type="tel" 
                      name="phone" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Mensagem</label>
                  <textarea 
                    id="message"
                    name="message" 
                    rows="4"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    placeholder="Descreva sua necessidade..."
                  ></textarea>
                  <ValidationError prefix="Mensagem" field="message" errors={state.errors} />
                </div>

                <button 
                  type="submit" 
                  disabled={state.submitting}
                  className="w-full py-4 rounded-lg font-bold text-white text-lg bg-blue-600 hover:bg-blue-700 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {state.submitting ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
            )}
          </MotionDiv>

        </div>
      </div>
    </div>
  );
}