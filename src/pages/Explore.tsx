import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Landmark, Palette, Shapes, Flame, Grid3X3, Filter, X } from 'lucide-react';
import { artifacts, kilns, glazes, shapes, processes } from '@/data';
import ArtifactCard from '@/components/artifact/ArtifactCard';
import { useFilterStore } from '@/stores/filterStore';
import type { FilterCategory } from '@/types';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { kiln: kilnFilter, glaze: glazeFilter, shape: shapeFilter, process: processFilter, setKiln, setGlaze, setShape, setProcess, resetFilters } = useFilterStore();

  const categoryParam = searchParams.get('category') as FilterCategory | null;

  const categoryInfo = useMemo(() => {
    const cats: Record<string, { title: string; subtitle: string; icon: typeof Landmark; color: string }> = {
      kiln: { title: '窑址', subtitle: 'Kiln Sites', icon: Landmark, color: 'text-ochre-500' },
      glaze: { title: '釉色', subtitle: 'Glaze Colors', icon: Palette, color: 'text-celadon-500' },
      shape: { title: '器型', subtitle: 'Vessel Shapes', icon: Shapes, color: 'text-clay-600' },
      process: { title: '烧制', subtitle: 'Firing Process', icon: Flame, color: 'text-ochre-600' },
      all: { title: '全部藏品', subtitle: 'All Artifacts', icon: Grid3X3, color: 'text-clay-700' },
    };
    return cats[categoryParam || 'all'] || cats.all;
  }, [categoryParam]);

  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((artifact) => {
      if (categoryParam === 'kiln' && !kilnFilter) return true;
      if (categoryParam === 'glaze' && !glazeFilter) return true;
      if (categoryParam === 'shape' && !shapeFilter) return true;
      if (categoryParam === 'process' && !processFilter) return true;

      if (kilnFilter && artifact.kiln !== kilnFilter) return false;
      if (glazeFilter && artifact.glaze !== glazeFilter) return false;
      if (shapeFilter && artifact.shape !== shapeFilter) return false;
      if (processFilter && artifact.process !== processFilter) return false;

      return true;
    });
  }, [categoryParam, kilnFilter, glazeFilter, shapeFilter, processFilter]);

  const handleFilterClick = (type: 'kiln' | 'glaze' | 'shape' | 'process', value: string) => {
    const currentValue = { kiln: kilnFilter, glaze: glazeFilter, shape: shapeFilter, process: processFilter }[type];
    const newValue = currentValue === value ? null : value;

    if (type === 'kiln') setKiln(newValue);
    if (type === 'glaze') setGlaze(newValue);
    if (type === 'shape') setShape(newValue);
    if (type === 'process') setProcess(newValue);
  };

  const hasActiveFilters = kilnFilter || glazeFilter || shapeFilter || processFilter;

  const getFilterList = (type: 'kiln' | 'glaze' | 'shape' | 'process') => {
    switch (type) {
      case 'kiln': return kilns.map(k => ({ value: k.name, label: k.name }));
      case 'glaze': return glazes.map(g => ({ value: g.name, label: g.name }));
      case 'shape': return shapes.map(s => ({ value: s.name, label: s.name }));
      case 'process': return processes.map(p => ({ value: p.name, label: p.name }));
    }
  };

  const Icon = categoryInfo.icon;

  return (
    <div className="min-h-screen bg-clay-50 pt-28 pb-20">
      {/* Page Header */}
      <div className="relative py-16 md:py-20 bg-gradient-to-b from-clay-100/50 to-clay-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-4">
              <Icon className={`w-10 h-10 ${categoryInfo.color}`} strokeWidth={1.5} />
              <div>
                <span className="text-ochre-500 text-sm tracking-widest">
                  {categoryInfo.subtitle}
                </span>
                <h1 className="font-serif text-3xl md:text-4xl text-ink-800">
                  {categoryInfo.title}
                </h1>
              </div>
            </div>
            <p className="text-ink-500 leading-relaxed">
              {categoryParam === 'kiln' && '探索各大名窑的历史渊源与工艺特色，了解窑火千年的传承脉络。'}
              {categoryParam === 'glaze' && '从青瓷到白瓷，从青花到彩釉，领略陶瓷釉色的万千变化。'}
              {categoryParam === 'shape' && '碗盘瓶罐，形态各异，每一种器型都承载着独特的文化内涵。'}
              {categoryParam === 'process' && '从一抔黄土到精美瓷器，探寻七十二道工序的奥秘。'}
              {!categoryParam && '从窑址、釉色、器型、工艺四个维度，系统探索陶瓷文化的博大精深。'}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        {/* Filters */}
        <div className="py-8 border-b border-clay-200">
          <div className="flex items-center gap-3 mb-6">
            <Filter className="w-5 h-5 text-clay-600" />
            <span className="font-medium text-ink-700">筛选</span>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="ml-auto text-sm text-clay-500 hover:text-ochre-600 transition-colors flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                清除筛选
              </button>
            )}
          </div>

          <div className="space-y-4">
            {/* 窑址筛选 */}
            {(!categoryParam || categoryParam === 'all') && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-ink-500 w-16 flex-shrink-0">窑址</span>
                <div className="flex flex-wrap gap-2">
                  {getFilterList('kiln').map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleFilterClick('kiln', item.value)}
                      className={`px-4 py-2 text-sm rounded-sm transition-all duration-300 ${
                        kilnFilter === item.value
                          ? 'bg-clay-700 text-clay-50'
                          : 'bg-white text-ink-600 border border-clay-200 hover:border-clay-400 hover:text-clay-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 釉色筛选 */}
            {(!categoryParam || categoryParam === 'all' || categoryParam === 'glaze') && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-ink-500 w-16 flex-shrink-0">釉色</span>
                <div className="flex flex-wrap gap-2">
                  {getFilterList('glaze').map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleFilterClick('glaze', item.value)}
                      className={`px-4 py-2 text-sm rounded-sm transition-all duration-300 ${
                        glazeFilter === item.value
                          ? 'bg-clay-700 text-clay-50'
                          : 'bg-white text-ink-600 border border-clay-200 hover:border-clay-400 hover:text-clay-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 器型筛选 */}
            {(!categoryParam || categoryParam === 'all' || categoryParam === 'shape') && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-ink-500 w-16 flex-shrink-0">器型</span>
                <div className="flex flex-wrap gap-2">
                  {getFilterList('shape').map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleFilterClick('shape', item.value)}
                      className={`px-4 py-2 text-sm rounded-sm transition-all duration-300 ${
                        shapeFilter === item.value
                          ? 'bg-clay-700 text-clay-50'
                          : 'bg-white text-ink-600 border border-clay-200 hover:border-clay-400 hover:text-clay-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 工序筛选 */}
            {(!categoryParam || categoryParam === 'all' || categoryParam === 'process') && (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm text-ink-500 w-16 flex-shrink-0">工艺</span>
                <div className="flex flex-wrap gap-2">
                  {getFilterList('process').map((item) => (
                    <button
                      key={item.value}
                      onClick={() => handleFilterClick('process', item.value)}
                      className={`px-4 py-2 text-sm rounded-sm transition-all duration-300 ${
                        processFilter === item.value
                          ? 'bg-clay-700 text-clay-50'
                          : 'bg-white text-ink-600 border border-clay-200 hover:border-clay-400 hover:text-clay-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="py-6 flex items-center justify-between">
          <p className="text-sm text-ink-500">
            共 <span className="text-clay-700 font-medium">{filteredArtifacts.length}</span> 件藏品
          </p>
        </div>

        {/* Artifacts Grid */}
        {filteredArtifacts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredArtifacts.map((artifact, index) => (
              <div key={artifact.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
                <ArtifactCard artifact={artifact} index={index} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-clay-100 flex items-center justify-center">
              <Filter className="w-8 h-8 text-clay-400" />
            </div>
            <h3 className="font-serif text-xl text-ink-700 mb-2">暂无符合条件的藏品</h3>
            <p className="text-ink-500 mb-6">请尝试调整筛选条件</p>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-6 py-2 bg-clay-700 text-clay-50 text-sm hover:bg-clay-600 transition-colors"
            >
              清除筛选
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
