import { assetPaths } from './assetPaths';

// 森林康养页数据
export const forestData = {
  hero: {
    title: '森林康养',
    subtitle: '山林环境与康养体验',
    description: '在这里，森林康养并非抽象概念，而是抬头见山、出门可行、静坐可安的日常生活体验。',
    image: assetPaths.scenicLandscapeAerial4,
    highlights: ['91.6%森林覆盖率', '5000-28000个/cm³负氧离子', '四季山居舒缓环境'],
  },
  
  // 山林环境
  environment: {
    title: '山林环境',
    description: '茅山颐园坐落于茅山旅游度假区，山、水、林木与建筑自然相融，便于日常散步、休憩与观景。',
    features: [
      { label: '园区占地', value: '1700', unit: '亩' },
      { label: '森林覆盖', value: '91.6', unit: '%' },
      { label: '负氧离子', value: '5000-28000', unit: '个/cm³' },
    ],
    image: assetPaths.scenicLandscapeAerial3,
    imageAlt: '茅山颐园康养小镇山林园区实景，展示适合长者休养的自然环境',
  },
  
  // 空气品质
  airQuality: {
    title: '空气品质',
    subtitle: '江苏绿肺',
    description: '不少到访者对园区空气与山林环境印象深刻，整体氛围清新舒缓。',
    stats: [
      { label: '负氧离子含量', value: '5000-28000', unit: '个/cm³' },
      { label: '森林覆盖率', value: '91.6', unit: '%' },
      { label: '所在环境', value: '5A', unit: '景区' },
    ],
    image: assetPaths.gardenPavilionLake,
    imageAlt: '茅山颐园康养小镇湖畔亭台与绿意环境，展示长者散步休憩的清新空气感',
  },
  
  // 自然带来的舒缓感
  healing: {
    title: '自然环境带来的舒缓体验',
    description: '森林康养体现在散步、日照、观景与呼吸等日常细节之中。',
    benefits: [
      {
        title: '身心放松',
        description: '远离城市喧闹后，更容易获得安静放松的身心状态。',
        icon: 'Wind',
      },
      {
        title: '呼吸净化',
        description: '空气质量可通过负氧离子数据与实地体验共同感受。',
        icon: 'Air',
      },
      {
        title: '自然舒缓',
        description: '树影、水面、山风与步道共同构成舒缓的自然环境。',
        icon: 'Sprout',
      },
      {
        title: '慢生活',
        description: '在这样的环境中，日常节奏可以更加舒缓从容。',
        icon: 'Clock',
      },
    ],
  },
  
  // 康养活动
  activities: {
    title: '日常康养活动',
    description: '园区活动以舒缓、适度为主，并结合山水环境展开。',
    items: [
      {
        title: '林间漫步',
        description: '沿森林步道缓行，在树影与微风里完成日常运动。',
        image: assetPaths.forestWalk1,
        alt: '茅山颐园康养小镇林间步道实景，展示适合长者慢走锻炼的山林环境',
      },
      {
        title: '亭台观景',
        description: '在亭台与院落之间停驻，远眺山色、感受空间的静气。',
        image: assetPaths.gardenPavilionLake,
        alt: '茅山颐园康养小镇湖畔亭台景观，展示长者休息看景的安静角落',
      },
      {
        title: '湖畔静心',
        description: '水景园林与山居建筑相映成趣，是放缓节奏、静心休憩的自然场景。',
        image: assetPaths.gardenCourtyardEvening,
        alt: '茅山颐园康养小镇湖畔庭院实景，展示适合长者静心休憩的园林空间',
      },
      {
        title: '晨光吸氧',
        description: '在阳光穿林的清晨呼吸高浓度负氧离子，开启舒展的一天。',
        image: assetPaths.scenicLandscapeAerial4,
        alt: '茅山颐园康养小镇晨光山林景色，展示康养小镇清晨的自然气息',
      },
    ],
  },

  rhythm: {
    title: '舒缓有序的日常节奏',
    description: '舒适的康养生活不在于密集安排，而在于每个时段都能找到适合自己的节奏。',
    items: [
      {
        title: '晨起步行',
        description: '可在林间或湖畔缓步行走，以舒展的状态开启一天。',
        image: assetPaths.canalWalkBridge2,
        alt: '茅山颐园康养小镇晨间步道与水岸小桥，展示长者晨起散步场景',
      },
      {
        title: '午后观景',
        description: '可在亭台、水面或院墙转角短暂停留，让休息与观景融入日常。',
        image: assetPaths.gardenPavilionLake,
        alt: '茅山颐园康养小镇午后亭台观景环境，展示适合长者放松休息的空间',
      },
      {
        title: '傍晚静养',
        description: '傍晚时分，院落与步道营造出安静舒缓的休憩氛围。',
        image: assetPaths.gardenCourtyardEvening,
        alt: '茅山颐园康养小镇傍晚庭院实景，展示适合长者安静散步的暮色环境',
      },
    ],
  },
  
  // 四季之美
  seasons: {
    title: '四季景观',
    description: '春夏秋冬各有景致，使园区生活更具季节变化。',
    items: [
      {
        season: '春',
        title: '湖畔新绿',
        description: '园林与水面一起苏醒，适合舒缓散步与观景停留。',
        image: assetPaths.lake1,
        alt: '茅山颐园康养小镇春日湖畔新绿景色，展示适合长者散步的春季环境',
      },
      {
        season: '夏',
        title: '林荫清凉',
        description: '树影覆盖步道与庭院，形成天然避暑的山居日常。',
        image: assetPaths.forestWalk2,
        alt: '茅山颐园康养小镇夏日林荫步道，展示长者纳凉散步的清凉环境',
      },
      {
        season: '秋',
        title: '晴空远眺',
        description: '在高阔天色与山居轮廓之间，感受秋日的通透与宁静。',
        image: assetPaths.maoshanSceneryAerial,
        alt: '茅山颐园康养小镇秋日山景远眺，展示康养小镇开阔宁静的季节风貌',
      },
      {
        season: '冬',
        title: '冬日静养',
        description: '雪后的院落更显安静，是适合沉淀心绪的季节场景。',
        image: assetPaths.winterLiving,
        alt: '茅山颐园康养小镇冬日院落实景，展示适合长者静养的安静环境',
      },
    ],
  },
};
