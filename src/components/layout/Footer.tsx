import { Flame, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-clay-100 pt-16 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-clay-600 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Flame className="w-7 h-7 text-ochre-500" />
              <div>
                <h3 className="font-serif text-lg font-semibold tracking-wider text-clay-50">
                  窑火传薪
                </h3>
                <p className="text-xs text-clay-400 tracking-widest">
                  KILN FIRE HERITAGE
                </p>
              </div>
            </div>
            <p className="text-sm text-clay-300 leading-relaxed">
              传承千年窑火，讲述陶瓷故事。
              <br />
              让古老的工艺在当代延续新生。
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-medium text-clay-100 mb-4 tracking-wider">
              快速导航
            </h4>
            <ul className="space-y-3 text-sm text-clay-300">
              <li>
                <Link to="/" className="hover:text-ochre-400 transition-colors duration-300">
                  首页
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-ochre-400 transition-colors duration-300">
                  探索藏品
                </Link>
              </li>
              <li>
                <Link to="/workshop" className="hover:text-ochre-400 transition-colors duration-300">
                  工坊体验
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-medium text-clay-100 mb-4 tracking-wider">
              联系我们
            </h4>
            <ul className="space-y-3 text-sm text-clay-300">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-clay-500" />
                <span>XX省XX市陶瓷文化街 88 号</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-clay-500" />
                <span>0XX-XXXXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-clay-500" />
                <span>info@kilnfire.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-clay-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-clay-500 tracking-wide">
            © 2024 窑火传薪陶瓷文化站 版权所有
          </p>
          <p className="text-xs text-clay-500 tracking-wide">
            传承千年匠心 · 延续窑火不灭
          </p>
        </div>
      </div>
    </footer>
  );
}
