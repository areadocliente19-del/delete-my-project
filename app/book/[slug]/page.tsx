import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import { ServiceList } from './service-list'

// ATENÇÃO: A linha abaixo é OBRIGATÓRIA. Tem que ter "export default".
export default async function BookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  // 1. Buscar a barbearia
  const { data: tenant } = await supabase
    .from('tenants')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!tenant) return notFound()

  // 2. Buscar os serviços
  const { data: services } = await supabase
    .from('services')
    .select('*')
    .eq('tenant_id', tenant.id)
    .order('price', { ascending: true })

  const brandColor = tenant.brand_color || '#000000'

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      <header style={{ backgroundColor: brandColor }} className="text-white py-12 px-4 shadow-lg">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mx-auto w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
             <span className="text-3xl">✂️</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{tenant.name}</h1>
          <p className="mt-2 text-white/80">Agende seu horário online</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 -mt-8">
        {/* Aqui chamamos o componente Cliente que tem os botões */}
        <ServiceList services={services} tenantId={tenant.id} brandColor={brandColor} />
      </main>
      
      <footer className="text-center py-8 text-gray-400 text-sm">Feito com ❤️ pela Plataforma SaaS</footer>
    </div>
  )
}