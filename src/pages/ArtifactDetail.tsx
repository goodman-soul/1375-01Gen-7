import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, Calendar, Target, Flame, Palette, Shapes, ArrowLeft } from 'lucide-react';
import { artifacts } from '@/data';

export default function ArtifactDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const artifact = artifacts.find((a) => a.id === id);

  useEffect(() => {
    setCurrentImageIndex(0);
    setImageLoaded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!artifact) {
    return (
      <div className="min-h-screen bg-clay-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-ink-700 mb-4">藏品未找到</h2>
          <Link to="/explore" className="text-clay-600 hover:text-clay-800">
            返回藏品列表
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % artifact.images.length);
    setImageLoaded(false);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + artifact.images.length) % artifact.images.length);
    setImageLoaded(false);
  };

  const infoItems = [
    { icon: Calendar, label: '年代', value: `${artifact.dynasty} · ${artifact.era}` },
    { icon: Target, label: '用途', value: artifact.purpose },
    { icon: MapPin, label: '馆藏位置', value: artifact.location },
    { icon: Flame, label: '窑址', value: artifact.kiln },
    { icon: Palette, label: '釉色', value: artifact.glaze },
    { icon: Shapes, label: '器型', value: artifact.shape },
    { icon: Flame, label: '烧制工艺', value: artifact.process },
  ];

  return (
    <div className="min-h-screen bg-clay-50 pt-24 pb-20">
      {/* Back Button */}
      <div className="container mx-auto px-6 py-6">
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 text-ink-500 hover:text-clay-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm">返回</span>
        </button>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* 图片展示区 */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-clay-100 rounded-sm overflow-hidden group">
              <img
                src={artifact.images[currentImageIndex]}
                alt={artifact.name}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-clay-200 animate-pulse" />
              )}

              {artifact.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-clay-50/80 backdrop-blur-sm flex items-center justify-center text-clay-700 hover:bg-clay-50 transition-all opacity-0 group-hover:opacity-100"
                    aria-label="上一张"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-clay-50/80 backdrop-blur-sm flex items-center justify-center text-clay-700 hover:bg-clay-50 transition-all opacity-0 group-hover:opacity-100"
                    aria-label="下一张"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* 缩略图 */}
            {artifact.images.length > 1 && (
              <div className="flex gap-3">
                {artifact.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentImageIndex(index);
                      setImageLoaded(false);
                    }}
                    className={`w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden border-2 transition-all ${
                      currentImageIndex === index
                        ? 'border-clay-600'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${artifact.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 信息区 */}
          <div className="space-y-8">
            <div>
              <p className="text-ochre-500 text-sm tracking-widest mb-2">{artifact.dynasty}</p>
              <h1 className="font-serif text-3xl md:text-4xl text-ink-800 mb-4">
                {artifact.name}
              </h1>
              <p className="text-ink-600 leading-relaxed">
                {artifact.description}
              </p>
            </div>

            {/* 基础信息 */}
            <div className="bg-white p-6 md:p-8 rounded-sm border border-clay-100">
              <h2 className="font-serif text-lg text-ink-800 mb-6 pb-3 border-b border-clay-100">
                藏品信息
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {infoItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex gap-3">
                      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-clay-50 flex items-center justify-center text-clay-500">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs text-ink-400 mb-1">{item.label}</p>
                        <p className="text-sm text-ink-700">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 工艺详解 */}
            <div className="space-y-6">
              <h2 className="font-serif text-xl text-ink-800 flex items-center gap-3">
                <span className="w-8 h-px bg-ochre-400" />
                工艺详解
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-base text-clay-700 mb-2 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-celadon-500" />
                    釉色工艺
                  </h3>
                  <p className="text-ink-600 leading-relaxed text-sm pl-6">
                    {artifact.craftDetail.glaze}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-base text-clay-700 mb-2 flex items-center gap-2">
                    <Shapes className="w-4 h-4 text-clay-500" />
                    器型特点
                  </h3>
                  <p className="text-ink-600 leading-relaxed text-sm pl-6">
                    {artifact.craftDetail.shape}
                  </p>
                </div>

                <div>
                  <h3 className="font-serif text-base text-clay-700 mb-2 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-ochre-500" />
                    烧制工艺
                  </h3>
                  <p className="text-ink-600 leading-relaxed text-sm pl-6">
                    {artifact.craftDetail.firing}
                  </p>
                </div>
              </div>
            </div>

            {/* 相关推荐 */}
            <div className="pt-6 border-t border-clay-200">
              <div className="flex items-center justify-between">
                <p className="text-sm text-ink-500">
                  想了解更多 {artifact.kiln} 藏品？
                </p>
                <Link
                  to={`/explore?category=kiln`}
                  className="text-sm text-clay-700 hover:text-clay-900 flex items-center gap-1"
                >
                  查看更多
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
