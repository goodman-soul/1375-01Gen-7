import { Clock, Users, Shield, Phone, Mail, Calendar, AlertTriangle, CheckCircle, MapPin } from 'lucide-react';
import { workshopRoutes, bookingInfo, safetyRules } from '@/data';

export default function Workshop() {
  return (
    <div className="min-h-screen bg-clay-50">
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20Chinese%20ceramic%20workshop%20pottery%20wheels%20craftsmen%20warm%20lighting%20artisan%20atmosphere&image_size=landscape_16_9"
            alt="工坊体验"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/50 to-clay-50" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <span className="inline-block text-ochre-400 text-sm tracking-widest mb-4">
            WORKSHOP EXPERIENCE
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-medium mb-6">
            工坊体验
          </h1>
          <p className="text-clay-200 max-w-2xl mx-auto leading-relaxed">
            走进千年古窑，亲手触摸泥土的温度。
            在匠人的指导下，感受传统制瓷工艺的魅力，
            创造一件属于自己的陶瓷作品。
          </p>
        </div>
      </section>

      {/* 体验路线 */}
      <section className="py-20 bg-clay-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-ochre-500 text-sm tracking-widest">
              EXPERIENCE ROUTES
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-800 mt-3">
              体验路线
            </h2>
            <p className="text-ink-500 mt-4">选择适合您的体验方式</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshopRoutes.map((route, routeIndex) => (
              <div
                key={route.id}
                className="bg-white rounded-sm shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden group"
                style={{ animationDelay: `${routeIndex * 0.15}s` }}
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-ochre-500 tracking-wider">
                      路线 {routeIndex + 1}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-ink-500">
                      <Clock className="w-4 h-4" />
                      {route.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl text-ink-800 mb-3 group-hover:text-clay-700 transition-colors">
                    {route.name}
                  </h3>
                  <p className="text-ink-500 text-sm mb-6 leading-relaxed">
                    {route.description}
                  </p>

                  <div className="border-t border-clay-100 pt-6">
                    <ul className="space-y-4">
                      {route.steps.map((step) => (
                        <li key={step.order} className="flex gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-clay-50 text-clay-600 flex items-center justify-center text-sm font-medium">
                            {step.order}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="text-sm font-medium text-ink-700">
                                {step.title}
                              </h4>
                              <span className="text-xs text-ink-400 flex-shrink-0">
                                {step.duration}
                              </span>
                            </div>
                            <p className="text-xs text-ink-500 leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 预约须知 */}
      <section className="py-20 bg-gradient-to-b from-clay-50 to-clay-100/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-ochre-500 text-sm tracking-widest">
                BOOKING INFORMATION
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-ink-800 mt-3">
                预约须知
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* 预约方式 */}
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-celadon-50 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-celadon-500" />
                  </div>
                  <h3 className="font-serif text-xl text-ink-800">预约方式</h3>
                </div>
                <ul className="space-y-4">
                  {bookingInfo.methods.map((method, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-celadon-500 flex-shrink-0 mt-0.5" />
                      <span className="text-ink-600 text-sm">{method}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 费用说明 */}
              <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-ochre-50 flex items-center justify-center">
                    <Users className="w-6 h-6 text-ochre-500" />
                  </div>
                  <h3 className="font-serif text-xl text-ink-800">费用与人数</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-ink-400 mb-1">体验费用</p>
                    <p className="text-ink-700 text-sm">{bookingInfo.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-ink-400 mb-1">接待人数</p>
                    <p className="text-ink-700 text-sm">{bookingInfo.capacity}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 注意事项 */}
            <div className="mt-8 bg-clay-50 p-6 md:p-8 rounded-sm border border-clay-200">
              <h3 className="font-serif text-lg text-ink-800 mb-4">温馨提示</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {bookingInfo.notice.map((notice, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-ink-600">
                    <span className="text-ochre-500">·</span>
                    {notice}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 安全规范 */}
      <section className="py-20 bg-clay-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-ochre-500 text-sm tracking-widest">
              SAFETY GUIDELINES
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-800 mt-3">
              安全规范
            </h2>
            <p className="text-ink-500 mt-4">安全第一，快乐体验</p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {safetyRules.map((rule, index) => (
              <div
                key={rule.category}
                className="bg-white p-6 md:p-8 rounded-sm shadow-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-clay-100">
                  {index === 0 && <MapPin className="w-5 h-5 text-clay-500" />}
                  {index === 1 && <Shield className="w-5 h-5 text-celadon-500" />}
                  {index === 2 && <AlertTriangle className="w-5 h-5 text-ochre-500" />}
                  {index === 3 && <Phone className="w-5 h-5 text-ochre-600" />}
                  <h3 className="font-serif text-lg text-ink-800">{rule.category}</h3>
                </div>
                <ul className="space-y-3">
                  {rule.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-clay-400 mt-2" />
                      <span className="text-sm text-ink-600 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 联系预约 CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kiln%20fire%20glowing%20embers%20ceramic%20firing%20process%20warm%20atmospheric%20dark%20background&image_size=landscape_16_9"
            alt="窑火"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-900/80" />
        </div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="font-serif text-3xl md:text-4xl mb-6">
              开启您的陶瓷之旅
            </h2>
            <p className="text-clay-200 leading-relaxed mb-10">
              如需了解更多详情或预约体验，欢迎与我们联系。
              <br />
              让我们一同感受泥与火的艺术魅力。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:0XX-XXXXXXX"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-ochre-500 hover:bg-ochre-400 text-white transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                电话预约
              </a>
              <a
                href="mailto:info@kilnfire.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 border border-clay-300/50 text-clay-100 hover:bg-clay-50/10 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                邮件咨询
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
