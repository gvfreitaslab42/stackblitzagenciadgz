import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#7B2CBF] via-[#0066FF] to-[#00D4FF] opacity-20"></div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#C9FF00] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#00D4FF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#7B2CBF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-8 hover:bg-white/10 transition-all">
          <Sparkles className="text-[#C9FF00]" size={16} />
          <span className="text-sm text-gray-300">Transformando ideias em realidade digital</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Sua Agência de
          <br />
          <span className="bg-gradient-to-r from-[#7B2CBF] via-[#0066FF] to-[#00D4FF] bg-clip-text text-transparent">
            Marketing Digital
          </span>
        </h1>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Estratégias inovadoras e criativas para fazer sua marca se destacar no ambiente digital.
          Resultados reais, crescimento sustentável.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#0066FF] rounded-full text-white font-semibold hover:shadow-2xl hover:shadow-cyan-500/40 transition-all flex items-center gap-2"
          >
            Começar Agora
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>

          <button
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold hover:bg-white/10 transition-all"
          >
            Ver Serviços
          </button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">+150</div>
            <div className="text-gray-400 text-sm">Projetos Entregues</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">98%</div>
            <div className="text-gray-400 text-sm">Satisfação</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">+5 Anos</div>
            <div className="text-gray-400 text-sm">Experiência</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">24/7</div>
            <div className="text-gray-400 text-sm">Suporte</div>
          </div>
        </div>
      </div>
    </section>
  );
}
