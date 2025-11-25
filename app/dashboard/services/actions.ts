'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createService(prevState: any, formData: FormData) {
  // CORREÇÃO AQUI: Adicionei o 'await' porque a conexão agora é assíncrona
  const supabase = await createClient()

  // 2. Verificar Usuário Logado
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Você precisa estar logado.' }
  }

  // 3. BUSCAR O TENANT (A EMPRESA) DO USUÁRIO
  const { data: tenant } = await supabase
    .from('tenants')
    .select('id, plan_type')
    .eq('owner_id', user.id)
    .single()

  // DICA: Se der este erro abaixo, é porque você criou o usuário no Auth
  // mas esqueceu de criar a linha dele na tabela 'tenants' no banco.
  if (!tenant) {
    return { error: 'Empresa não encontrada. (Dica: Crie o tenant no banco)' }
  }

  // 4. A LÓGICA DO DINHEIRO (SaaS)
  // @ts-ignore
  if (tenant.plan_type === 'FREE') {
    const { count } = await supabase
      .from('services')
      .select('*', { count: 'exact', head: true })
      .eq('tenant_id', tenant.id)

    const MAX_FREE_SERVICES = 2

    if (count !== null && count >= MAX_FREE_SERVICES) {
      // TRAVA DE SEGURANÇA
      return { error: 'LIMIT_REACHED' }
    }
  }

  // 5. Inserir os dados
  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const duration = parseInt(formData.get('duration') as string || '30')

  if (!name || isNaN(price)) {
    return { error: 'Preencha o nome e o preço corretamente.' }
  }

  const { error: insertError } = await supabase
    .from('services')
    .insert({
      tenant_id: tenant.id,
      name,
      description,
      price,
      duration_minutes: duration
    })

  if (insertError) {
    console.error('Erro ao salvar:', insertError)
    return { error: 'Erro ao criar serviço no banco.' }
  }

  revalidatePath('/dashboard/services')

  return { success: true }
}