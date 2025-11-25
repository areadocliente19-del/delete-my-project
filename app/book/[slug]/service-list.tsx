'use client'

import { useState } from 'react'
import { BookingModal } from './booking-modal'

export function ServiceList({ services, tenantId, brandColor }: any) {
  const [selectedService, setSelectedService] = useState<any>(null)

  return (
    <>
      <div className="grid gap-4">
        {services.map((service: any) => (
          <div key={service.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
              {service.description && <p className="text-sm text-gray-500 mt-1">{service.description}</p>}
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                <span>⏱ {service.duration_minutes || 30} min</span>
              </div>
            </div>
            <div className="text-right pl-4">
              <div className="text-lg font-bold text-gray-900 mb-2">R$ {service.price}</div>
              <button
                onClick={() => setSelectedService(service)}
                style={{ backgroundColor: brandColor }}
                className="text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Agendar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Renderiza o Modal se tiver um serviço selecionado */}
      {selectedService && (
        <BookingModal 
          service={selectedService} 
          tenantId={tenantId}
          brandColor={brandColor}
          onClose={() => setSelectedService(null)} 
        />
      )}
    </>
  )
}