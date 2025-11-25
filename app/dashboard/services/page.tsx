'use client'

import { useRef, useEffect, useState } from 'react'
// Mantendo a correção para versões novas do Next.js
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { createService } from './actions'

// --- COMPONENTE DO MODAL DE UPGRADE ---
function UpgradeModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100 relative">
        
        {/* Botão Fechar (X) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

        {/* Cabeçalho com Gradiente */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
          <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-3 backdrop-blur-md">
            {/* Ícone de Coroa */}
            <svg className="w-8 h-8 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
          </div>
          <h3 className="text-2xl font-bold text-white">Seja PRO</h3>
          <p className="text-indigo-100 text-sm mt-1">Desbloqueie todo o potencial</p>
        </div>

        {/* Corpo do Modal */}
        <div className="p-6 space-y-6">
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Você atingiu o limite de <span className="font-bold text-gray-900">2 serviços gratuitos</span>.
            </p>
            <div className="text-4xl font-extrabold text-gray-900">
              R$ 67,90<span className="text-lg text-gray-500 font-normal">/mês</span>
            </div>
          </div>

          {/* Lista de Benefícios */}
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Serviços Ilimitados
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Agenda Completa
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Suporte Prioritário
            </li>
          </ul>

          {/* Botão de Ação */}
          <button 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            onClick={() => alert("Aqui você colocará o link do Stripe/Asaas!")}
          >
            Fazer Upgrade Agora
          </button>
          
          <p className="text-xs text-center text-gray-400">
            Cancele quando quiser. Sem fidelidade.
          </p>
        </div>
      </div>
    </div>
  )
}

// --- BOTÃO DE SUBMIT ---
function SubmitButton() {
  const { pending } = useFormStatus()
  
  return (
    <button
      type="submit"
      disabled={pending}
      className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
        ${pending ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900'}
        transition-colors duration-200`}
    >
      {pending ? 'Salvando...' : 'Salvar Serviço'}
    </button>
  )
}

const initialState = {
  message: '',
  error: '',
  success: false
}

// --- PÁGINA PRINCIPAL ---
export default function ServicesPage() {
  // @ts-ignore
  const [state, formAction] = useActionState(createService, initialState)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    const response = state as any

    if (response?.error === 'LIMIT_REACHED') {
      // 1. O PULO DO GATO: Se der erro de limite, abre o Modal!
      setShowUpgradeModal(true)
    } else if (response?.success) {
      formRef.current?.reset()
    }
  }, [state])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900 relative">
      
      {/* O MODAL FICA AQUI (Escondido até ser chamado) */}
      <UpgradeModal 
        isOpen={showUpgradeModal} 
        onClose={() => setShowUpgradeModal(false)} 
      />

      <div className="max-w-md w-full mx-auto space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Meus Serviços
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Adicione seus serviços. <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-bold">GRÁTIS: 2 max</span>
          </p>
        </div>

        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {/* @ts-ignore */}
          <form ref={formRef} action={formAction} className="space-y-6">
            
            {/* Nome Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Nome</label>
              <div className="mt-1">
                <input name="name" type="text" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            {/* Descrição Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Descrição</label>
              <div className="mt-1">
                <textarea name="description" rows={2} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Preço Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Preço</label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">R$</span>
                  </div>
                  <input type="number" name="price" min="0" step="0.01" required className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2" placeholder="0.00" />
                </div>
              </div>

               {/* Duração Input */}
               <div>
                <label className="block text-sm font-medium text-gray-700">Duração (min)</label>
                <div className="mt-1">
                  <input type="number" name="duration" defaultValue="30" step="5" className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-3 sm:text-sm border-gray-300 rounded-md py-2" />
                </div>
              </div>
            </div>

            {/* Mensagem de Sucesso (Discreta) */}
            {/* @ts-ignore */}
            {state?.success && (
                <div className="text-green-600 text-sm text-center font-medium animate-pulse">
                    ✅ Serviço salvo!
                </div>
            )}

            <div><SubmitButton /></div>
          </form>
        </div>
      </div>
    </div>
  )
}