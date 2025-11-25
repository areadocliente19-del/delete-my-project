'use client'

import { useState } from 'react'
// ATUALIZAÇÃO: Garantindo compatibilidade com versões novas do Next.js
import { useActionState } from 'react'
import { createAppointment } from './actions'

const TIME_SLOTS = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

export function BookingModal({ service, tenantId, brandColor, onClose }: any) {
  const [step, setStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  
  // @ts-ignore
  const [state, formAction] = useActionState(createAppointment, null)

  // Sucesso
  // @ts-ignore
  if (state?.success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl p-8 text-center max-w-sm w-full animate-in zoom-in">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900">Agendamento Confirmado!</h3>
          <p className="text-gray-500 mt-2">Obrigado pela preferência.</p>
          <button onClick={onClose} className="mt-6 w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-black transition-colors">Fechar</button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md h-[85vh] sm:h-auto sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Cabeçalho */}
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-gray-900 truncate pr-4">{service.name}</h3>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded-full transition-colors">✕</button>
        </div>

        {/* Formulário */}
        <form action={formAction} className="flex-1 overflow-y-auto p-6">
          
          {/* --- CORREÇÃO: INPUTS ESCONDIDOS FICAM SEMPRE AQUI --- */}
          {/* Eles garantem que os dados sejam enviados mesmo se o passo mudar */}
          <input type="hidden" name="serviceId" value={service.id} />
          <input type="hidden" name="tenantId" value={tenantId} />
          <input type="hidden" name="date" value={selectedDate} />
          <input type="hidden" name="time" value={selectedTime} />
          {/* ----------------------------------------------------- */}

          {step === 1 ? (
            // PASSO 1
            <div className="space-y-6 animate-in slide-in-from-right">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Escolha o Dia</label>
                <input 
                  type="date" 
                  required
                  className="w-full p-3 border border-gray-300 rounded-xl text-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  onChange={(e) => setSelectedDate(e.target.value)}
                  value={selectedDate}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Escolha o Horário</label>
                <div className="grid grid-cols-3 gap-3">
                  {TIME_SLOTS.map(time => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      style={{ 
                        backgroundColor: selectedTime === time ? brandColor : 'white',
                        color: selectedTime === time ? 'white' : '#374151',
                        borderColor: selectedTime === time ? brandColor : '#e5e7eb'
                      }}
                      className="py-2 rounded-lg border text-sm font-medium transition-all hover:border-gray-400"
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={!selectedDate || !selectedTime}
                onClick={() => setStep(2)}
                style={{ backgroundColor: brandColor }}
                className="w-full py-3 text-white rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-indigo-200 transition-transform active:scale-95"
              >
                Continuar
              </button>
            </div>
          ) : (
            // PASSO 2
            <div className="space-y-4 animate-in slide-in-from-right">
               <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 text-sm text-gray-600">
                  <p>📅 <strong>Data:</strong> {selectedDate} às {selectedTime}</p>
                  <p className="mt-1">✂️ <strong>Serviço:</strong> {service.name}</p>
                  <p className="mt-1">💰 <strong>Valor:</strong> R$ {service.price}</p>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700">Seu Nome Completo</label>
                 <input name="customerName" required placeholder="Ex: João da Silva" className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700">WhatsApp</label>
                 <input name="customerPhone" required placeholder="(00) 00000-0000" className="w-full mt-1 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
               </div>

               <div className="flex gap-3 mt-8">
                 <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors">Voltar</button>
                 <button type="submit" style={{ backgroundColor: brandColor }} className="flex-[2] py-3 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-transform active:scale-95">
                   Confirmar
                 </button>
               </div>
               
               {/* @ts-ignore */}
               {state?.error && (
                 <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center border border-red-100">
                   ⚠️ {state.error}
                 </div>
               )}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}