import type { WorkshopRoute, BookingInfo, SafetyRule } from '@/types';

export const workshopRoutes: WorkshopRoute[] = [
  {
    id: 'basic-experience',
    name: '基础陶艺体验',
    duration: '约2小时',
    description: '适合初学者的入门体验，在陶艺师傅指导下，亲手制作一件属于自己的陶器。从揉泥到拉坯，感受泥土的温度与灵性。',
    steps: [
      { order: 1, title: '陶艺知识讲解', description: '了解陶瓷历史与基本工艺', duration: '20分钟' },
      { order: 2, title: '揉泥练泥', description: '学习揉泥技法，感受泥性', duration: '15分钟' },
      { order: 3, title: '拉坯成型', description: '在师傅指导下进行拉坯创作', duration: '45分钟' },
      { order: 4, title: '修型装饰', description: '修整器型，进行简单装饰', duration: '20分钟' },
      { order: 5, title: '施釉烧制', description: '选择釉色，由工坊代烧', duration: '代烧服务' }
    ]
  },
  {
    id: 'full-day-workshop',
    name: '全天深度工坊',
    duration: '约6小时',
    description: '深度体验陶瓷制作全流程，从制坯到装饰，全面了解陶瓷工艺的魅力。完成两件作品，体验多种装饰技法。',
    steps: [
      { order: 1, title: '窑址参观', description: '参观古窑址，了解陶瓷历史', duration: '1小时' },
      { order: 2, title: '泥料制备', description: '认识泥料，学习揉泥技法', duration: '45分钟' },
      { order: 3, title: '拉坯成型', description: '拉坯制作两件作品', duration: '1.5小时' },
      { order: 4, title: '午间休息', description: '品味瓷茶文化', duration: '1小时' },
      { order: 5, title: '装饰技法', description: '学习刻花、印花等装饰', duration: '1小时' },
      { order: 6, title: '施釉体验', description: '亲手施釉，选择釉色', duration: '45分钟' }
    ]
  },
  {
    id: 'master-class',
    name: '大师传承课',
    duration: '三天',
    description: '由非遗传承人亲授，系统学习传统制瓷技艺。深入了解陶瓷文化内涵，获得独特的创作体验。',
    steps: [
      { order: 1, title: '文化溯源', description: '陶瓷文化讲座与窑址考察', duration: '第一天上午' },
      { order: 2, title: '泥与火的艺术', description: '泥料特性与成型技法训练', duration: '第一天下午' },
      { order: 3, title: '装饰之道', description: '传统装饰技法研习', duration: '第二天全天' },
      { order: 4, title: '釉色奥秘', description: '釉料配制与施釉技法', duration: '第三天上午' },
      { order: 5, title: '窑火相传', description: '装窑烧制与出窑品鉴', duration: '第三天下午' }
    ]
  }
];

export const bookingInfo: BookingInfo = {
  methods: [
    '电话预约：0XX-XXXXXXX',
    '微信公众号预约：窑火传薪',
    '现场预约：工坊接待处',
    '团体预约请提前一周联系'
  ],
  price: '基础体验 198元/人，全天工坊 498元/人，大师课 2980元/人',
  capacity: '单次体验最多接待12人，团体接待请提前预约',
  notice: [
    '请提前1-3天预约，确认时间',
    '体验费用包含泥料、工具使用和一件作品的烧制',
    '作品烧制需7-10天，可到店自取或邮寄（邮费到付）',
    '儿童参与需有成人陪同',
    '如有特殊需求请提前说明'
  ]
};

export const safetyRules: SafetyRule[] = [
  {
    category: '入场须知',
    items: [
      '请遵守工坊秩序，听从工作人员指引',
      '请勿随意触摸展示品和工具设备',
      '建议穿着舒适耐脏的衣物',
      '长发请束起，避免卷入设备',
      '贵重物品请自行妥善保管'
    ]
  },
  {
    category: '操作安全',
    items: [
      '使用工具前请仔细听取安全讲解',
      '拉坯机运转时请勿将手靠近转盘边缘',
      '修坯时注意刀具使用安全',
      '请勿在工坊内奔跑嬉戏',
      '如有身体不适请立即告知工作人员'
    ]
  },
  {
    category: '窑区安全',
    items: [
      '窑炉区域高温，请勿靠近',
      '未经许可不得触碰窑炉设备',
      '开窑时请佩戴防护用具',
      '听从工作人员指挥，保持安全距离',
      '出窑器物需冷却后再触碰'
    ]
  },
  {
    category: '应急事项',
    items: [
      '如遇紧急情况，请保持冷静，听从指挥疏散',
      '工坊配备灭火器和急救箱',
      '如有意外伤害，请立即告知工作人员',
      '紧急联系电话：XXX-XXXXXXX'
    ]
  }
];
