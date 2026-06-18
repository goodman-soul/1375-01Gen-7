import { Link } from 'react-router-dom';
import { ChevronRight, Landmark, Palette, Shapes, Flame, Sparkles } from 'lucide-react';
import { artifacts } from '@/data/artifacts';
import { kilns, glazes, shapes, processes } from '@/data';
import ArtifactCard from '@/components/artifact/ArtifactCard';

export default function Home() {
  const featuredArtifacts = artifacts.slice(0, 4);
  const categories = [
    {
      id: 'kiln',
      title: '窑址',
      subtitle: 'Kiln Sites',
      description: '探寻千年窑火的发源地',
      icon: Landmark,
      color: 'from-ochre-600/20 to-clay-700/10',
      textColor: 'text-ochre-500',
      data: kilns,
    },
    {
      id: 'glaze',
      title: '釉色',
      subtitle: 'Glaze Colors',
      description: '五彩斑斓的釉彩世界',
      icon: Palette,
      color: 'from-celadon-500/20 to-clay-700/10',
      textColor: 'text-celadon-500',
      data: glazes,
    },
    {
      id: 'shape',
      title: '器型',
      subtitle: 'Vessel Shapes',
      description: '千姿百态的器物造型',
      icon: Shapes,
      color: 'from-clay-500/20 to-clay-700/10',
      textColor: 'text-clay-600',
      data: shapes,
    },
    {
      id: 'process',
      title: '烧制',
      subtitle: 'Firing Process',
      description: '泥火交融的工艺之美',
      icon: Flame,
      color: 'from-ochre-500/20 to-clay-800/20',
      textColor: 'text-ochre-600',
      data: processes,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-clay-900/60 via-clay-800/40 to-clay-50" />
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20Chinese%20ceramic%20kiln%20glowing%20embers%20fire%20pottery%20workshop%20atmospheric%20warm%20lighting&image_size=landscape_16_9"
            alt="窑火"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <div className="animate-fade-in-up mb-6">
            <Sparkles className="w-8 h-8 text-ochre-400 mx-auto mb-6" />
          </div>
          
          <h1 className="animate-fade-in-up delay-200 font-serif text-5xl md:text-7xl font-medium mb-6 tracking-wider">
            窑火传薪
          </h1>
          
          <p className="animate-fade-in-up delay-500 text-lg md:text-xl text-clay-200 mb-4 tracking-widest">
            KILN FIRE HERITAGE
          </p>
          
          <p className="animate-fade-in-up delay-700 text-base md:text-lg text-clay-300 max-w-2xl mx-auto leading-relaxed">
            千年窑火生生不息，一抔黄土幻化万千。
            <br className="hidden md:block" />
            探寻陶瓷文化的源远流长，感受泥与火的艺术交融。
          </p>

          <div className="animate-fade-in-up delay-1000 mt-12 flex justify-center">
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2 px-8 py-3 bg-clay-50/10 backdrop-blur-sm border border-clay-200/30 text-clay-100 hover:bg-clay-50/20 transition-all duration-500 tracking-wider text-sm"
            >
              开始探索
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-clay-200">
          <div className="w-6 h-10 border-2 border-clay-200/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-clay-200/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* 引言部分 */}
      <section className="py-24 md:py-32 bg-clay-50 paper-texture">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <span className="inline-block text-ochre-500 text-sm tracking-widest mb-6">
                — 序 —
              </span>
            </div>
            <h2 className="animate-fade-in-up delay-200 font-serif text-3xl md:text-4xl text-ink-800 mb-8 leading-relaxed">
              土与火的艺术
              <br />
              千年传承的匠心
            </h2>
            <div className="animate-fade-in-up delay-300 h-px w-20 bg-ochre-400 mx-auto mb-8" />
            <p className="animate-fade-in-up delay-500 text-ink-600 leading-loose text-lg">
              中国陶瓷，源远流长。从原始陶器到精美瓷器，
              从民间日用器到宫廷珍品，每一件器物都承载着时代的记忆。
              窑火千年不灭，匠心代代相传，
              让我们一同走进这个土与火交织的奇妙世界。
            </p>
          </div>
        </div>
      </section>

      {/* 四维导航 */}
      <section className="py-24 bg-gradient-to-b from-clay-50 to-clay-100/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-ochre-500 text-sm tracking-widest">
              EXPLORE DIMENSIONS
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-800 mt-3">
              四维探索
            </h2>
            <p className="text-ink-500 mt-4">从不同维度，领略陶瓷之美</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.id}
                  to={`/explore?category=${category.id}`}
                  className="group relative overflow-hidden bg-white rounded-sm shadow-sm hover:shadow-lg transition-all duration-500"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                  
                  <div className="relative p-8 md:p-10 flex gap-6 md:gap-8">
                    <div className={`${category.textColor} transition-transform duration-500 group-hover:scale-110`}>
                      <Icon className="w-12 h-12 md:w-14 md:h-14" strokeWidth={1.5} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-baseline gap-3 mb-3">
                        <h3 className="font-serif text-2xl md:text-3xl text-ink-800 group-hover:text-clay-700 transition-colors duration-300">
                          {category.title}
                        </h3>
                        <span className="text-xs text-ink-400 tracking-widest">
                          {category.subtitle}
                        </span>
                      </div>
                      
                      <p className="text-ink-500 mb-6">
                        {category.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {category.data.slice(0, 4).map((item) => (
                          <span
                            key={item.id}
                            className="text-xs px-3 py-1 bg-clay-50 text-ink-600 rounded-full group-hover:bg-white/80 transition-colors duration-300"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                      
                      <div className="mt-6 flex items-center gap-2 text-sm text-clay-600 group-hover:text-clay-800 transition-colors duration-300">
                        <span>了解更多</span>
                        <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 精选藏品 */}
      <section className="py-24 bg-clay-50 paper-texture">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-ochre-500 text-sm tracking-widest">
                FEATURED ARTIFACTS
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-ink-800 mt-3">
                精选藏品
              </h2>
              <p className="text-ink-500 mt-3">穿越时光的陶瓷珍品</p>
            </div>
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2 text-clay-700 hover:text-ink-800 transition-colors duration-300 text-sm tracking-wider"
            >
              查看全部藏品
              <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredArtifacts.map((artifact, index) => (
              <div
                key={artifact.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ArtifactCard artifact={artifact} index={index} variant="featured" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 工坊体验 CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ceramic%20workshop%20pottery%20wheel%20craftsman%20hands%20warm%20atmospheric%20lighting%20traditional%20craft&image_size=landscape_16_9"
            alt="工坊体验"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-900/70" />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center text-white">
            <span className="text-ochre-400 text-sm tracking-widest">
              WORKSHOP EXPERIENCE
            </span>
            <h2 className="font-serif text-3xl md:text-4xl mt-4 mb-6">
              亲手触摸泥与火
            </h2>
            <p className="text-clay-200 leading-relaxed mb-10">
              走进千年古窑，体验传统制瓷工艺。
              从揉泥到拉坯，从施釉到烧制，
              在匠人的指导下，创造一件属于自己的陶瓷作品。
            </p>
            <Link
              to="/workshop"
              className="group inline-flex items-center gap-3 px-10 py-4 bg-ochre-500 hover:bg-ochre-400 text-white transition-all duration-500 tracking-wider"
            >
              了解工坊体验
              <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
