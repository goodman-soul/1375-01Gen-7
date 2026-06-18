import type { Glaze } from '@/types';

export const glazes: Glaze[] = [
  {
    id: 'celadon',
    name: '青瓷釉',
    color: '#7BA098',
    description: '青瓷釉是中国最古老的釉色之一，釉色青中带绿，温润如玉。越窑、龙泉窑等都以青瓷著称，是中国陶瓷史上最重要的釉色品类。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=celadon%20green%20glaze%20ceramic%20texture%20close%20up%20jade%20like%20smooth%20surface%20pottery&image_size=square'
  },
  {
    id: 'white',
    name: '白釉',
    color: '#F5F0E8',
    description: '白釉洁净素雅，如玉似雪。定窑白瓷刻花精美，德化白瓷温润如玉，景德镇白瓷细腻透亮，各有千秋。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20glaze%20porcelain%20texture%20smooth%20ivory%20white%20ceramic%20surface%20close%20up&image_size=square'
  },
  {
    id: 'black',
    name: '黑釉',
    color: '#2A2420',
    description: '黑釉深沉肃穆，具有独特的美感。建窑兔毫盏、吉州窑木叶盏都是黑釉中的名品，在宋代斗茶文化中扮演重要角色。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=black%20glaze%20ceramic%20texture%20dark%20brown%20black%20pottery%20surface%20subtle%20sheen&image_size=square'
  },
  {
    id: 'blue-white',
    name: '青花釉',
    color: '#4A6B8A',
    description: '青花瓷是中国最具代表性的瓷器品种，用钴料在白瓷胎上绘画，罩以透明釉，经高温烧成。蓝白相映，素雅清新。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20and%20white%20porcelain%20pattern%20Chinese%20traditional%20floral%20design%20ceramic&image_size=square'
  },
  {
    id: 'red',
    name: '红釉',
    color: '#B8602C',
    description: '红釉烧制难度极高，有"千窑一宝"之说。郎窑红、祭红、钧红等名品各具特色，红釉瓷器历来被视为珍品。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20glaze%20ceramic%20texture%20deep%20oxblood%20red%20porcelain%20surface%20smooth%20glossy&image_size=square'
  },
  {
    id: 'yellow',
    name: '黄釉',
    color: '#D4A853',
    description: '黄釉是皇家专属釉色，明清两代只有官窑才能烧制。黄釉温润典雅，象征皇权与尊贵，是等级最高的釉色之一。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yellow%20glaze%20imperial%20porcelain%20warm%20golden%20yellow%20ceramic%20texture%20smooth&image_size=square'
  }
];
