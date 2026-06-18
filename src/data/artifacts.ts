import type { Artifact } from '@/types';

export const artifacts: Artifact[] = [
  {
    id: 'yue-yao-bowl-001',
    name: '越窑青瓷刻花碗',
    era: '北宋',
    dynasty: '北宋',
    purpose: '饮食器',
    location: '地方博物馆 陶瓷馆 第二展厅',
    kiln: '越窑',
    glaze: '青瓷釉',
    shape: '碗',
    process: '刻花装饰',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yue%20kiln%20celadon%20carved%20bowl%20Song%20dynasty%20Chinese%20ceramic%20elegant%20green%20glaze%20museum&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yue%20celadon%20bowl%20detail%20carved%20floral%20pattern%20green%20glaze%20close%20up%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Yue%20kiln%20porcelain%20side%20view%20elegant%20shape%20ancient%20Chinese%20ceramic%20artifact&image_size=square_hd'
    ],
    description: '此碗为越窑青瓷的代表作品，釉色青中带黄，温润如玉。碗身刻有缠枝莲纹，线条流畅自然，是北宋越窑刻花工艺的精品。碗型规整，胎质细腻，反映了越窑高超的制瓷水平。',
    craftDetail: {
      glaze: '釉色为典型的越窑青黄色，釉层匀净，光泽温润。采用浸釉法施釉，釉面光滑细腻，具有玉石般的质感。',
      shape: '碗为撇口深腹式，口沿外撇，腹部弧收，圈足规整。器型端庄秀丽，比例协调，体现了宋代瓷器典雅的审美。',
      firing: '烧制温度约1280度，采用龙窑烧制。在还原焰气氛中烧成，使釉色呈现出独特的青黄色调，是越窑青瓷的标志性特征。'
    }
  },
  {
    id: 'ru-yao-vase-001',
    name: '汝窑天青釉弦纹瓶',
    era: '北宋',
    dynasty: '北宋',
    purpose: '陈设器',
    location: '地方博物馆 陶瓷馆 珍品厅',
    kiln: '汝窑',
    glaze: '青瓷釉',
    shape: '瓶',
    process: '素面无纹',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ru%20ware%20sky%20blue%20glaze%20vase%20string%20pattern%20Song%20dynasty%20Chinese%20imperial%20porcelain&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ru%20celadon%20glaze%20texture%20detail%20sky%20blue%20crackle%20pattern%20close%20up%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ru%20ware%20vase%20side%20view%20elegant%20minimalist%20shape%20ancient%20Chinese%20ceramic%20museum&image_size=square_hd'
    ],
    description: '此瓶为汝窑珍品，釉色呈天青色，如雨过天晴。器身饰有三道弦纹，简约典雅。汝窑瓷器以其独特的天青色釉和开片纹闻名于世，传世稀少，弥足珍贵。',
    craftDetail: {
      glaze: '天青色釉是汝窑最具代表性的釉色，釉面莹润如玉，开片细密自然。釉料中含有玛瑙，使釉面呈现出独特的光泽和质感。',
      shape: '瓶为盘口长颈式，器型简约端庄，线条流畅。三道弦纹分布于颈腹部，既是装饰，又起到了加固器型的作用。',
      firing: '烧制温度约1300度，采用馒头窑烧制。严格控制窑内气氛，在还原焰中缓慢烧成，以保证天青色釉的纯正。'
    }
  },
  {
    id: 'ding-yao-plate-001',
    name: '定窑白釉印花云龙纹盘',
    era: '金代',
    dynasty: '金代',
    purpose: '陈设器/日用器',
    location: '地方博物馆 陶瓷馆 第三展厅',
    kiln: '定窑',
    glaze: '白釉',
    shape: '盘',
    process: '印花装饰',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ding%20ware%20white%20porcelain%20impressed%20dragon%20pattern%20plate%20Jin%20dynasty%20Chinese%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=white%20glaze%20ceramic%20texture%20detail%20ivory%20white%20impressed%20pattern%20close%20up&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ding%20ware%20plate%20side%20view%20floral%20rim%20white%20porcelain%20ancient%20Chinese%20ceramic&image_size=square_hd'
    ],
    description: '此盘为定窑白瓷的精品，釉色白中泛黄，温润似玉。盘心印云龙纹，线条清晰流畅，是定窑印花工艺的代表作品。口沿为芒口，包有铜扣，是定窑的典型特征。',
    craftDetail: {
      glaze: '白釉呈象牙白色，釉面光洁莹润。采用覆烧工艺烧制，口沿无釉形成芒口，使用时需包镶金属口沿。',
      shape: '盘为敞口浅腹式，口沿呈花瓣形，腹壁斜收，圈足规整。器型轻薄秀丽，体现了定窑白瓷轻巧的特点。',
      firing: '采用覆烧工艺，将器物倒扣在支圈上叠烧，提高了窑炉利用率。烧制温度约1300度，氧化焰烧成，釉色白中泛黄。'
    }
  },
  {
    id: 'jun-yao-jar-001',
    name: '钧窑玫瑰紫釉罐',
    era: '元代',
    dynasty: '元代',
    purpose: '储盛器/陈设器',
    location: '地方博物馆 陶瓷馆 第四展厅',
    kiln: '钧窑',
    glaze: '红釉',
    shape: '罐',
    process: '窑变釉',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jun%20ware%20rose%20purple%20glaze%20jar%20Yuan%20dynasty%20Chinese%20flamb%C3%A9%20glaze%20ceramic%20artistic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jun%20glaze%20detail%20purple%20red%20blue%20kiln%20transmutation%20texture%20close%20up%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jun%20ware%20jar%20side%20view%20bulbous%20shape%20ancient%20Chinese%20ceramic%20museum%20lighting&image_size=square_hd'
    ],
    description: '此罐为钧窑瓷器的代表，釉色以玫瑰紫为主，间有天蓝色窑变，绚丽多彩。器型敦实厚重，具有元代瓷器雄健的风格。钧窑窑变釉"入窑一色，出窑万彩"，每一件都是孤品。',
    craftDetail: {
      glaze: '玫瑰紫釉是钧窑最名贵的釉色之一。釉料中含有铜、铁等金属元素，在高温下自然流动交融，形成绚丽的窑变效果。',
      shape: '罐为直口丰肩式，器型硕大，胎体厚重。肩部丰满，腹部圆鼓，圈足外撇，整体造型雄浑大气，具有鲜明的时代特征。',
      firing: '采用两次烧成工艺，先素烧胎体，再施釉烧制。烧制温度约1280度，窑变效果完全依赖窑内气氛和温度的微妙变化。'
    }
  },
  {
    id: 'guan-yao-vase-002',
    name: '官窑粉青釉贯耳瓶',
    era: '南宋',
    dynasty: '南宋',
    purpose: '陈设器',
    location: '地方博物馆 陶瓷馆 珍品厅',
    kiln: '官窑',
    glaze: '青瓷釉',
    shape: '瓶',
    process: '开片纹',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guan%20ware%20pink%20green%20glaze%20arrow%20vase%20Southern%20Song%20dynasty%20official%20kiln%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guan%20ware%20crackle%20glaze%20detail%20pink%20green%20ice%20crack%20pattern%20close%20up%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Guan%20ware%20vase%20side%20view%20tubular%20handles%20elegant%20shape%20imperial%20porcelain&image_size=square_hd'
    ],
    description: '此瓶为南宋官窑的典型器物，釉色粉青，温润如玉。器身布满自然开片，金丝铁线，妙趣天成。贯耳瓶造型仿青铜器，端庄典雅，是宋代官窑的经典器型。',
    craftDetail: {
      glaze: '粉青釉是南宋官窑的代表釉色，釉层肥厚莹润，有堆脂之感。开片自然天成，是胎釉膨胀系数不同所致，成为官窑独特的装饰。',
      shape: '瓶为直口长颈式，颈部两侧饰贯耳，器型仿汉代投壶式样。造型端庄古朴，比例匀称，体现了宋代宫廷的审美情趣。',
      firing: '采用多次施釉、多次素烧的工艺，釉层肥厚。最终烧成温度约1250度，在弱还原焰中烧成，釉色呈现柔和的粉青色。'
    }
  },
  {
    id: 'ge-yao-jar-002',
    name: '哥窑米黄釉鱼耳炉',
    era: '宋代',
    dynasty: '宋代',
    purpose: '焚香器/陈设器',
    location: '地方博物馆 陶瓷馆 珍品厅',
    kiln: '哥窑',
    glaze: '青瓷釉',
    shape: '炉',
    process: '开片纹',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ge%20ware%20beige%20glaze%20fish%20ear%20furnace%20Song%20dynasty%20crackle%20pattern%20Chinese%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ge%20ware%20golden%20thread%20iron%20line%20crackle%20detail%20beige%20glaze%20close%20up%20ceramic&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ge%20ware%20incense%20burner%20side%20view%20fish%20shaped%20handles%20ancient%20Chinese%20ceramic&image_size=square_hd'
    ],
    description: '此炉为哥窑名品，釉色米黄，温润似玉。通体开片，金丝铁线交错，紫口铁足，是哥窑的典型特征。鱼耳造型生动，与器身和谐统一，是宋代陶瓷艺术的精品。',
    craftDetail: {
      glaze: '米黄釉是哥窑的代表釉色之一，釉面莹润光泽。开片有大小之分，大开片呈黑褐色如铁线，小开片呈黄褐色如金丝，俗称"金丝铁线"。',
      shape: '炉为敞口束颈式，两侧饰鱼形耳，腹部圆鼓，圈足外撇。器型仿古代青铜器造型，古朴典雅，是宋代文人雅士的焚香之器。',
      firing: '采用支钉支烧工艺，器底留有支钉痕迹。烧制过程中利用胎釉膨胀系数差异形成开片，出窑后裂纹自然形成。'
    }
  },
  {
    id: 'blue-white-vase-003',
    name: '青花缠枝莲纹梅瓶',
    era: '明代',
    dynasty: '明代',
    purpose: '陈设器/酒器',
    location: '地方博物馆 陶瓷馆 第五展厅',
    kiln: '景德镇窑',
    glaze: '青花釉',
    shape: '瓶',
    process: '彩绘装饰',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20and%20white%20meiping%20vase%20Ming%20dynasty%20interlacing%20lotus%20pattern%20Chinese%20porcelain&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=blue%20white%20porcelain%20pattern%20detail%20lotus%20scroll%20design%20cobalt%20blue%20close%20up&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20blue%20white%20vase%20side%20view%20elegant%20plum%20vase%20shape%20Ming%20porcelain&image_size=square_hd'
    ],
    description: '此瓶为明代青花瓷的佳作，通体绘缠枝莲纹，青花发色纯正浓艳。梅瓶造型优美，小口丰肩，是中国陶瓷史上最经典的器型之一。',
    craftDetail: {
      glaze: '透明釉下用钴料绘画，经高温一次烧成。青花发色浓艳，蓝白相映，具有水墨画般的艺术效果。使用进口"苏麻离青"料，色泽浓艳。',
      shape: '梅瓶因口小仅容梅枝而得名，小口短颈，丰肩敛腹，圈足。器型修长秀美，线条流畅自然，是历代瓷器中的经典造型。',
      firing: '在1300度左右的高温下一次烧成。青花料在高温下与釉料融合，呈现出鲜艳的蓝色，是中国最具代表性的瓷器品种。'
    }
  },
  {
    id: 'jian-yao-cup-004',
    name: '建窑兔毫盏',
    era: '宋代',
    dynasty: '宋代',
    purpose: '饮茶器',
    location: '地方博物馆 陶瓷馆 第三展厅',
    kiln: '建窑',
    glaze: '黑釉',
    shape: '盏',
    process: '窑变结晶釉',
    images: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jian%20ware%20hare%27s%20fur%20tea%20bowl%20Song%20dynasty%20black%20glaze%20Chinese%20ceramic%20tenmoku&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jian%20glaze%20detail%20hare%20fur%20pattern%20black%20brown%20crystalline%20glaze%20close%20up&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jian%20tea%20bowl%20side%20view%20conical%20shape%20black%20ceramic%20Song%20dynasty%20tea%20culture&image_size=square_hd'
    ],
    description: '此盏为宋代建窑的代表作品，是宋代斗茶文化的重要器物。釉面呈现出细密的兔毫状结晶纹，在黑釉上闪着银光，与茶汤交相辉映，极具美感。',
    craftDetail: {
      glaze: '黑釉中含铁量很高，在高温下釉层流动，铁元素富集形成兔毫状结晶纹。毫纹有金、银、黄等多种，以银毫最为名贵。',
      shape: '盏为撇口深腹式，口大足小，形如斗笠。器型厚重，胎体乌黑，是宋代斗茶的最佳器具，深受文人雅士喜爱。',
      firing: '在1300度以上的高温下烧成，釉料中的铁元素在高温下流动结晶，形成独特的兔毫纹理。每一件的毫纹都独一无二。'
    }
  }
];
