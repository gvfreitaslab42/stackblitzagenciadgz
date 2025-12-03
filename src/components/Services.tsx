import { Megaphone, Search, Share2, BarChart3, Palette, Video } from 'lucide-react';

const services = [
  {
    icon: Megaphone,
    title: 'Gestão de Mídias Sociais',
    description: 'Crie presença marcante nas redes sociais com conteúdo estratégico e engajamento autêntico.',
    color: 'from-[#7B2CBF] to-[#9D4EDD]'
  },
  {
    icon: Search,
    title: 'SEO & Performance',
    description: 'Otimização completa para motores de busca, aumentando visibilidade e tráfego orgânico.',
    color: 'from-[#0066FF] to-[#0052CC]'
  },
  {
    icon: Share2,
    title: 'Marketing de Conteúdo',
    description: 'Estratégias de conteúdo que convertem, educam e fortalecem sua marca no mercado.',
    color: 'from-[#00D4FF] to-[#0099CC]'
  },
  {
    icon: BarChart3,
    title: 'Análise de Dados',
    description: 'Métricas e insights precisos para decisões baseadas em dados e resultados mensuráveis.',
    color: 'from-[#C9FF00] to-[#9ACD32]'
  },
  {
    icon: Palette,
    title: 'Design & Identidade',
    description: 'Criação de identidade visual impactante que comunica a essência da sua marca.',
    color: 'from-[#FF006E] to-[#CC0055]'
  },
  {
    icon: Video,
    title: 'Produção de Vídeo',
    description: 'Vídeos profissionais e envolventes para capturar atenção e gerar conversões.',
    color: 'from-[#8338EC] to-[#6B28C8]'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#7B2CBF]/5 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Soluções completas em marketing digital para impulsionar seu negócio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`inline-flex p-3 bg-gradient-to-r ${service.color} rounded-xl mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={24} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
