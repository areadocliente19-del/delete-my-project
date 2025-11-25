import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex flex-col items-center justify-center text-white p-4">
      <div className="max-w-2xl text-center space-y-8">
        
        <div className="inline-block p-4 rounded-full bg-white/10 backdrop-blur-lg mb-4 animate-bounce">
          <span className="text-4xl">🚀</span>
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          SaaS Barbearia
        </h1>
        
        <p className="text-xl text-gray-300 max-w-lg mx-auto">
          O sistema de agendamento mais simples e rápido para o seu negócio.
          Controle sua agenda e receba pagamentos online.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link 
            href="/login" 
            className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-xl hover:bg-gray-100 transition-transform hover:scale-105 shadow-xl"
          >
            Acessar Sistema
          </Link>
          
          <Link 
            href="/book/barbearia-teste" 
            className="px-8 py-4 bg-transparent border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
          >
            Ver Exemplo Público
          </Link>
        </div>

      </div>
      
      <footer className="absolute bottom-8 text-gray-500 text-sm">
        Criado com Next.js + Supabase
      </footer>
    </div>
  )
}