import { Target, Lightbulb, Users, TrendingUp } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-black via-[#0066FF]/5 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Quem Somos
            </h2>

            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              A <span className="text-[#00D4FF] font-semibold">Digitalzeiro</span> nasceu da paixão por transformar negócios através do marketing digital.
              Somos especialistas em criar estratégias personalizadas que conectam marcas aos seus públicos de forma autêntica e eficaz.
            </p>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Com anos de experiência no mercado, combinamos criatividade, análise de dados e as melhores práticas
              do marketing digital para entregar resultados que superam expectativas.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-r from-[#7B2CBF] to-[#9D4EDD] rounded-lg">
                  <Target className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Foco em Resultados</h4>
                  <p className="text-sm text-gray-400">ROI mensurável e crescimento sustentável</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-r from-[#0066FF] to-[#0052CC] rounded-lg">
                  <Lightbulb className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Inovação</h4>
                  <p className="text-sm text-gray-400">Sempre à frente das tendências</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-r from-[#00D4FF] to-[#0099CC] rounded-lg">
                  <Users className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Parceria</h4>
                  <p className="text-sm text-gray-400">Seu sucesso é nosso objetivo</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gradient-to-r from-[#C9FF00] to-[#9ACD32] rounded-lg">
                  <TrendingUp className="text-black" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Crescimento</h4>
                  <p className="text-sm text-gray-400">Escalamos junto com você</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#7B2CBF] to-[#00D4FF] rounded-3xl blur-3xl opacity-20"></div>

            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-12">
              <div className="mb-8">
                <img
                  src="/dgz_branco_1.png"
                  alt="Digitalzeiro"
                  className="h-16 mb-6"
                />

                <h3 className="text-2xl font-bold text-white mb-4">
                  Nossa Missão
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  Capacitar negócios de todos os tamanhos a alcançarem seu potencial máximo no ambiente digital,
                  através de estratégias criativas, dados precisos e execução impecável.
                </p>
              </div>

              <div className="border-t border-white/10 pt-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Nossa Visão
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  Ser referência em marketing digital, reconhecida pela excelência em resultados,
                  inovação constante e relacionamento próximo com nossos clientes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
