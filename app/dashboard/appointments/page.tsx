import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

// Função para formatar data bonita (Ex: 25/10 às 14:00)
function formatDate(dateString: string) {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

export default async function AppointmentsPage() {
  const supabase = await createClient()

  // 1. Verificar usuário logado
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return redirect('/login')

  // 2. Buscar o Tenant do usuário
  const { data: tenant } = await supabase
    .from('tenants')
    .select('id')
    .eq('owner_id', user.id)
    .single()

  if (!tenant) return <div>Erro: Empresa não encontrada.</div>

  // 3. Buscar agendamentos (Juntando com a tabela de serviços para pegar o nome)
  // O Supabase faz esse "Join" automático se as chaves estrangeiras estiverem certas
  const { data: appointments, error } = await supabase
    .from('appointments')
    .select(`
      *,
      services ( name, price )
    `)
    .eq('tenant_id', tenant.id)
    .order('start_time', { ascending: false }) // Mais recentes primeiro

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Minha Agenda</h1>
          <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm text-gray-500">
            Total: <strong>{appointments?.length || 0}</strong> agendamentos
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul role="list" className="divide-y divide-gray-200">
            {appointments && appointments.length > 0 ? (
              appointments.map((appointment: any) => (
                <li key={appointment.id}>
                  <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <p className="text-sm font-medium text-indigo-600 truncate">
                          {appointment.customer_name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {appointment.customer_phone}
                        </p>
                      </div>
                      <div className="ml-2 flex-shrink-0 flex flex-col items-end">
                        <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {formatDate(appointment.start_time)}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {appointment.services?.name} - R$ {appointment.services?.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="text-center py-12">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">Sem agendamentos</h3>
                <p className="mt-1 text-sm text-gray-500">Compartilhe seu link para começar a receber clientes.</p>
              </div>
            )}
          </ul>
        </div>

      </div>
    </div>
  )
}