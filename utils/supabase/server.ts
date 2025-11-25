import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

// MUDANÇA 1: Adicionei 'async' na frente da função
export async function createClient() {
  // MUDANÇA 2: Adicionei 'await' aqui. Isso resolve o erro!
  const cookieStore = await cookies()

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // @ts-ignore
        getAll() {
          return cookieStore.getAll()
        },
        // @ts-ignore
        setAll(cookiesToSet) {
          try {
            // @ts-ignore
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Ignorar erros
          }
        },
      },
    }
  )
}