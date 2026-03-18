import { assetPaths } from './assetPaths';

// 森林康养页数据
export const forestData = {
  hero: {
    title: '森林康养',
    subtitle: 'Forest Wellness',
    description: '在茅山晨雾、山林步道与湖畔园林之间，让呼吸和节奏慢下来，也让人与自然重新建立更柔和的距离。',
    image: assetPaths.forestMist,
    highlights: ['91.6%森林覆盖率', '5000-28000个/cm³负氧离子', '四季山居疗愈场景'],
  },
  
  // 山林环境
  environment: {
    title: '山林环境',
    description: '茅山颐园坐落于国家5A级茅山旅游风景度假区内，1700亩园区与山林、湖景、园林相互渗透，构成了适合步行、停驻、观景与慢慢生活的自然基底。',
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
    description: '茅山曾是金陵的后山，也称作金陵地肺山。园区所处区域森林资源丰沛、空气通透，许多人来到这里时，最先注意到的往往不是某个单独景点，而是呼吸节奏和步行状态的变化。',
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
    description: '森林康养并不神秘，它更像是一种把步行、停驻、呼吸与自然接触放回日常的方法。好的山水环境不会替人做决定，但会给身心更多慢下来的空间。',
    benefits: [
      {
        title: '身心放松',
        description: '远离城市喧嚣之后，森林的安静会让人更容易把注意力从忙乱里抽离出来。',
        icon: 'Wind',
      },
      {
        title: '呼吸净化',
        description: '空气的清透感不只是一个数字，它会体现在清晨深呼吸、步行和停留时更舒服的身体感受里。',
        icon: 'Air',
      },
      {
        title: '自然疗愈',
        description: '树影、水面、山风与步道共同构成的自然场景，本身就带着安定情绪、舒展身心的力量。',
        icon: 'Sprout',
      },
      {
        title: '慢生活',
        description: '在森林中放慢生活节奏，不急着赶路，也不急着给每一段停留设定结果。',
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
