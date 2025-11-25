'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createAppointment(prevState: any, formData: FormData) {
  const supabase = await createClient()

  const serviceId = formData.get('serviceId') as string
  const tenantId = formData.get('tenantId') as string
  const date = formData.get('date') as string
  const time = formData.get('time') as string
  const name = formData.get('customerName') as string
  const phone = formData.get('customerPhone') as string

  // Validar se tudo foi preenchido
  if (!date || !time || !name || !phone) {
    return { error: 'Preencha todos os campos!' }
  }

  // 1. Montar a data completa de INÍCIO
  // Formato: "2023-10-25T14:00:00"
  const fullDateTime = `${date}T${time}:00`

  // 2. CALCULAR A DATA DE TÉRMINO (Correção do Erro)
  // Criamos um objeto Data e adicionamos 30 minutos (ou poderia pegar a duração do serviço)
  const startDate = new Date(fullDateTime)
  // 30 minutos * 60 segundos * 1000 milissegundos
  const endDate = new Date(startDate.getTime() + 30 * 60000)

  // Salvar no Banco
  const { error } = await supabase
    .from('appointments')
    .insert({
      tenant_id: tenantId,
      service_id: serviceId,
      start_time: fullDateTime,
      end_time: endDate.toISOString(), // <--- AQUI ESTÁ A CORREÇÃO! Enviamos o fim.
      customer_name: name,
      customer_phone: phone,
      status: 'confirmed'
    })

  if (error) {
    console.error('Erro Supabase:', error)
    return { error: 'Erro ao agendar. Tente novamente.' }
  }

  revalidatePath('/book/[slug]')

  return { success: true }
}