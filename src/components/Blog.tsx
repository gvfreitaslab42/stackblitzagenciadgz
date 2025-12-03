import { Calendar, Clock, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    title: 'O Futuro do Marketing Digital em 2024',
    excerpt: 'Descubra as principais tendências que vão dominar o mercado digital nos próximos meses e como se preparar.',
    date: '15 Nov 2024',
    readTime: '5 min',
    category: 'Tendências',
    gradient: 'from-[#7B2CBF] to-[#9D4EDD]'
  },
  {
    title: 'SEO em 2024: Guia Completo para Iniciantes',
    excerpt: 'Aprenda estratégias essenciais de SEO para posicionar seu site no topo dos resultados do Google.',
    date: '12 Nov 2024',
    readTime: '8 min',
    category: 'SEO',
    gradient: 'from-[#0066FF] to-[#0052CC]'
  },
  {
    title: 'Como Criar Conteúdo que Converte',
    excerpt: 'Estratégias práticas para produzir conteúdo que engaja sua audiência e gera resultados reais.',
    date: '08 Nov 2024',
    readTime: '6 min',
    category: 'Conteúdo',
    gradient: 'from-[#00D4FF] to-[#0099CC]'
  },
  {
    title: 'Instagram para Negócios: Dicas Avançadas',
    excerpt: 'Maximize seu alcance e engajamento no Instagram com técnicas profissionais de marketing.',
    date: '05 Nov 2024',
    readTime: '7 min',
    category: 'Social Media',
    gradient: 'from-[#C9FF00] to-[#9ACD32]'
  },
  {
    title: 'Métricas que Realmente Importam',
    excerpt: 'Entenda quais KPIs você deve acompanhar para medir o sucesso das suas campanhas digitais.',
    date: '01 Nov 2024',
    readTime: '5 min',
    category: 'Analytics',
    gradient: 'from-[#FF006E] to-[#CC0055]'
  },
  {
    title: 'Automação de Marketing: Por Onde Começar',
    excerpt: 'Aprenda a automatizar processos e escalar suas estratégias de marketing digital com eficiência.',
    date: '28 Out 2024',
    readTime: '9 min',
    category: 'Automação',
    gradient: 'from-[#8338EC] to-[#6B28C8]'
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 bg-gradient-to-b from-black via-[#00D4FF]/5 to-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Blog
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Insights, dicas e tendências do mercado digital
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-r ${post.gradient} relative`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00D4FF] transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <button className="flex items-center gap-2 text-[#00D4FF] font-semibold group-hover:gap-3 transition-all">
                  Ler mais
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-full text-white font-semibold hover:bg-white/10 transition-all">
            Ver Todos os Artigos
          </button>
        </div>
      </div>
    </section>
  );
}
