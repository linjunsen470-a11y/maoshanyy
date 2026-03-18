import { assetPaths } from './assetPaths';

// 森林康养页数据
export const forestData = {
  hero: {
    title: '森林康养',
    subtitle: 'Forest Wellness',
    description: '在茅山晨雾、山林步道与湖畔园林之间，让呼吸和节奏慢下来。',
    image: assetPaths.forestMist,
    highlights: ['91.6%森林覆盖率', '5000-28000个/cm³负氧离子', '四季山居疗愈场景'],
  },
  
  // 山林环境
  environment: {
    title: '山林环境',
    description: '茅山颐园坐落于国家5A级茅山旅游风景度假区内，1700亩园区与山林、湖景、园林相互渗透，形成宜居宜养的自然基底。',
    features: [
      { label: '项目占地', value: '1700', unit: '亩' },
      { label: '森林覆盖', value: '91.6', unit: '%' },
      { label: '负氧离子', value: '5000-28000', unit: '个/cm³' },
    ],
    image: assetPaths.forestLandscape2,
  },
  
  // 空气品质
  airQuality: {
    title: '空气品质',
    subtitle: '江苏绿肺',
    description: '茅山曾是金陵的后山，也称作金陵地肺山，负氧离子尤为丰富，达到每立方厘米5000-28000个，是南京市区的30倍。',
    stats: [
      { label: '负氧离子含量', value: '5000-28000', unit: '个/cm³' },
      { label: 'vs 南京市区', value: '30', unit: '倍' },
      { label: '空气质量', value: '优', unit: '' },
    ],
    image: assetPaths.forestOxygenBar,
  },
  
  // 疗愈价值
  healing: {
    title: '疗愈价值',
    description: '森林康养是一种在森林环境中进行的身心疗愈方式，通过呼吸新鲜空气、接触自然、放松身心，达到促进健康的效果。',
    benefits: [
      {
        title: '身心放松',
        description: '远离城市喧嚣，在森林的宁静中释放压力，让身心得到彻底放松。',
        icon: 'Wind',
      },
      {
        title: '呼吸净化',
        description: '高浓度负氧离子有助于净化呼吸系统，改善肺功能。',
        icon: 'Air',
      },
      {
        title: '自然疗愈',
        description: '森林中的植物精气具有天然疗愈作用，有助于提升免疫力。',
        icon: 'Sprout',
      },
      {
        title: '慢生活',
        description: '在森林中放慢生活节奏，享受当下的宁静与美好。',
        icon: 'Clock',
      },
    ],
  },
  
  // 康养活动
  activities: {
    title: '康养活动',
    description: '园区里的康养节奏并不喧闹，而是在可步行、可停留、可观景的空间里，自然完成舒展与放松。',
    items: [
      {
        title: '林间漫步',
        description: '沿森林步道缓行，在树影与微风里完成日常运动。',
        image: assetPaths.forestWalk1,
      },
      {
        title: '亭台观景',
        description: '在亭台与院落之间停驻，远眺山色、感受空间的静气。',
        image: assetPaths.view1,
      },
      {
        title: '湖畔静心',
        description: '水景园林与山居建筑相映成趣，是慢下来最自然的方式。',
        image: assetPaths.lake4,
      },
      {
        title: '晨光吸氧',
        description: '在阳光穿林的清晨呼吸高浓度负氧离子，开启舒展的一天。',
        image: assetPaths.forestSunlight,
      },
    ],
  },
  
  // 四季之美
  seasons: {
    title: '四季之美',
    description: '茅山的四季各有风情，每个季节都有独特的康养体验。',
    items: [
      {
        season: '春',
        title: '湖畔新绿',
        description: '园林与水面一起苏醒，适合舒缓散步与观景停留。',
        image: assetPaths.lake1,
      },
      {
        season: '夏',
        title: '林荫清凉',
        description: '树影覆盖步道与庭院，形成天然避暑的山居日常。',
        image: assetPaths.forestWalk2,
      },
      {
        season: '秋',
        title: '晴空远眺',
        description: '在高阔天色与山居轮廓之间，感受秋日的通透与宁静。',
        image: assetPaths.forestLandscape1,
      },
      {
        season: '冬',
        title: '冬日静养',
        description: '雪后的院落更显安静，是适合沉淀心绪的季节场景。',
        image: assetPaths.winterLiving,
      },
    ],
  },
};
