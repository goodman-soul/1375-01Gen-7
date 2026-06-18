import type { Process } from '@/types';

export const processes: Process[] = [
  {
    id: 'pulling',
    name: '拉坯',
    steps: ['揉泥', '定中心', '开孔', '拔高', '整形', '修型'],
    description: '拉坯是陶瓷成型的最古老技法，在转动的辘轳上，用手将泥料拉制成各种器型。拉坯需要高超的技艺和丰富的经验，是制瓷工艺的基础。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=potter%20hands%20throwing%20clay%20pottery%20wheel%20craftsman%20traditional%20ceramic%20making&image_size=square'
  },
  {
    id: 'decoration',
    name: '装饰',
    steps: ['素烧', '施釉', '彩绘', '刻花', '印花', '剔花'],
    description: '装饰是陶瓷艺术的重要组成部分，通过刻、划、印、绘等多种技法，在器表施以各种纹饰图案，赋予陶瓷独特的艺术美感。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ceramic%20decoration%20painting%20porcelain%20craftsman%20hand%20painting%20traditional%20Chinese%20design&image_size=square'
  },
  {
    id: 'glazing',
    name: '施釉',
    steps: ['配釉', '浸釉', '喷釉', '刷釉', '荡釉', '吹釉'],
    description: '施釉是在素坯表面覆盖一层釉料的工艺，直接影响瓷器的外观和质感。施釉方法多样，需根据器型和釉料特性选择合适的技法。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ceramic%20glazing%20process%20dipping%20pottery%20in%20glaze%20traditional%20craft%20workshop&image_size=square'
  },
  {
    id: 'firing',
    name: '烧制',
    steps: ['装窑', '升温', '保温', '还原', '冷却', '出窑'],
    description: '烧制是陶瓷制作的最后一道关键工序，将施釉后的坯体放入窑中，经高温烧制，使釉料熔融，形成光洁莹润的釉面。烧制温度可达1300度以上。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kiln%20firing%20ceramic%20pottery%20kiln%20glowing%20embers%20traditional%20firing%20process&image_size=square'
  }
];
