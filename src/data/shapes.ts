import type { Shape } from '@/types';

export const shapes: Shape[] = [
  {
    id: 'bowl',
    name: '碗',
    category: '日用器',
    description: '碗是最常见的器型之一，口大底小，用于饮食。陶瓷碗形制多样，有撇口、敛口、直口之分，大小高矮各异。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20bowl%20elegant%20shape%20traditional%20pottery%20side%20view%20dark%20background&image_size=square'
  },
  {
    id: 'plate',
    name: '盘',
    category: '日用器',
    description: '盘是浅腹宽口的器型，用于盛放食物或陈设。瓷盘器型规整，釉色匀净，常以彩绘、刻划等技法装饰。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20plate%20dish%20elegant%20round%20shape%20traditional%20porcelain%20top%20view&image_size=square'
  },
  {
    id: 'vase',
    name: '瓶',
    category: '陈设器',
    description: '瓶是陶瓷中的重要器型，多用于陈设或插花。瓷瓶造型丰富，有梅瓶、玉壶春瓶、橄榄瓶、蒜头瓶等多种形制。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20vase%20elegant%20meiping%20shape%20traditional%20porcelain%20dark%20background&image_size=square'
  },
  {
    id: 'jar',
    name: '罐',
    category: '储盛器',
    description: '罐是用于储物的器型，腹大口小，有盖或无盖。瓷罐器型敦实，釉色丰富，是古代日常生活中的重要器具。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20jar%20pot%20traditional%20rounded%20shape%20earthenware%20dark%20background&image_size=square'
  },
  {
    id: 'cup',
    name: '杯',
    category: '日用器',
    description: '杯是小型饮具，用于饮酒或饮茶。瓷杯造型精巧，有压手杯、鸡缸杯、高足杯等多种样式，是历代名窑的常见器型。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20teacup%20small%20elegant%20cup%20traditional%20porcelain%20dark%20background&image_size=square'
  },
  {
    id: 'teapot',
    name: '壶',
    category: '日用器',
    description: '壶是带流有执的器型，多用于注水或注酒。瓷壶造型多样，有执壶、提梁壶、僧帽壶等，兼具实用与艺术价值。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20ceramic%20teapot%20elegant%20traditional%20shape%20porcelain%20dark%20background&image_size=square'
  }
];
