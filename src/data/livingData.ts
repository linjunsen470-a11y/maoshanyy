import { assetPaths } from './assetPaths';

// 品质居住页数据
export const livingData = {
  hero: {
    title: '居住环境',
    subtitle: '房型与起居空间',
    description: '从院落到房间，整体强调安静、舒适与适老化细节，让长者住得安心，也让家属更加放心。',
    image: assetPaths.residentialVillaExterior,
    highlights: ['花园洋房环境', '房间整洁宜居', '起居细节便利'],
  },
  
  // 健宾楼
  jianbin: {
    title: '健宾楼',
    subtitle: '依山而居',
    description: '健宾楼依山傍水，房间与日常服务距离适中，起居便利，并可经常欣赏山景。',
    features: [
      '依山傍水',
      '森林氧吧',
      '静谧桃园',
      '天然湿地',
    ],
    amenities: [
      { name: '餐厅', icon: 'UtensilsCrossed' },
      { name: '养生堂', icon: 'Sparkles' },
      { name: '足道馆', icon: 'Footprints' },
      { name: '水疗盐蒸', icon: 'Droplets' },
      { name: '咖啡吧', icon: 'Coffee' },
      { name: '乒乓球', icon: 'CircleDot' },
      { name: '台球', icon: 'Circle' },
      { name: '健身房', icon: 'Dumbbell' },
      { name: '棋牌室', icon: 'LayoutGrid' },
    ],
    images: [
      { src: assetPaths.environmentFacility, alt: '茅山颐园康养小镇健宾楼公共环境，展示适合长者起居的室内空间' },
      { src: assetPaths.room1, alt: '茅山颐园康养小镇健宾楼标准间，展示老年人之家式整洁舒适客房' },
      { src: assetPaths.room2, alt: '茅山颐园康养小镇健宾楼卧室实景，展示适合长者休息的安静居住空间' },
    ],
  },
  
  // 逸心园
  yixinyuan: {
    title: '逸心园',
    subtitle: '院落生活',
    description: '逸心园更像安静的院落生活，既有自己的空间，也不会离邻里和服务太远。',
    features: [
      '花园洋房',
      '房间整洁宜居',
      '居住省心',
      '适老设计',
    ],
    images: [
      { src: assetPaths.grandGateEntrance, alt: '茅山颐园康养小镇逸心园归家入口，展示安静整洁的院落居住氛围' },
      { src: assetPaths.courtyardSuStyle, alt: '茅山颐园康养小镇苏式庭院细节，展示适合长者慢生活的院落环境' },
      { src: assetPaths.residentialVillaExterior, alt: '茅山颐园康养小镇逸心园住宅外景，展示花园洋房式养老居所' },
    ],
  },
  
  // 房间类型
  roomTypes: {
    title: '居住样式',
    description: '不同房型在空间尺度、采光和起居动线上各有特点，建议结合自己或家人的日常需求进行评估。',
    types: [
      {
        name: '标准间',
        description: '空间清爽利落，适合偏好简洁、省心与便利起居的长者。',
        features: ['独立卫生间', '空调', '液晶电视', '紧急呼叫按钮'],
        image: assetPaths.room1,
        alt: '茅山颐园康养小镇标准间实景，展示适合长者安心入住的房间布局',
      },
      {
        name: '大床房',
        description: '房间以大床起居为主，并预留休息和会客空间，整体更为宽松。',
        features: ['大床', '会客区', '独立卫生间', '电视'],
        image: assetPaths.room4,
        alt: '茅山颐园康养小镇大床房实景，展示适合长者安心入住的宽敞房间',
      },
      {
        name: '套房',
        description: '套房空间更完整，日常居住更为从容，家人来访时也有更宽敞的交流空间。',
        features: ['多卧室', '大客厅', '独立厨房', '观景阳台'],
        image: assetPaths.room3,
        alt: '茅山颐园康养小镇套房客厅实景，展示适合家属陪伴来访的宽敞起居空间',
      },
    ],
  },
  
  // 适老设施
  facilities: {
    title: '房间适老化细节',
    description: '每个房间都配有更适合长者日常起居的设施，提升起居便利性与居住安全感。',
    items: [
      { name: '独立卫生间', description: '无障碍设计，安全扶手' },
      { name: '空调', description: '恒温舒适' },
      { name: '液晶电视', description: '娱乐休闲' },
      { name: '电话', description: '便捷通讯' },
      { name: '紧急呼叫按钮', description: '24小时安全保障' },
      { name: '床头柜', description: '贴心收纳' },
      { name: '衣柜', description: '充足储物空间' },
      { name: '桌椅', description: '舒适起居' },
      { name: '冰箱', description: '食品保鲜' },
      { name: '无线WIFI', description: '网络覆盖' },
    ],
  },
  
  // 居住体验
  experience: {
    title: '居住体验',
    description: '在这里，居住舒适度更多来自房间、光线、动线与服务对日常生活的适配。',
    highlights: [
      {
        title: '安静舒适',
        description: '远离城市喧闹之后，首先感受到的是环境更加安静，身心节奏也更容易放缓。',
        icon: 'VolumeX',
      },
      {
        title: '空气清新',
        description: '山林环境带来的清透感，会在清晨开窗、步行回房与院中停留时变得更具体。',
        icon: 'Wind',
      },
      {
        title: '景色宜人',
        description: '推窗、转角、步行途中都能遇见山景与园景，让居住更像与环境相处，而非只在室内停留。',
        icon: 'Mountain',
      },
      {
        title: '有人照应',
        description: '服务强调适度回应与必要支持，让居住体验保持从容与体面。',
        icon: 'Heart',
      },
    ],
  },

  impressions: {
    title: '居住初印象',
    description: '山居生活的吸引力不仅来自景观，也来自空间带来的舒缓节奏与稳定感。',
    items: [
      {
        title: '归家路径更柔和',
        description: '从公共区域走回房间，不必穿过喧闹动线，院落与步道本身就带着一种缓冲情绪的作用。',
      },
      {
        title: '房间尺度更容易安顿日常',
        description: '无论短暂停留还是长期居住，舒适空间往往来自采光、收纳、起居转换等细节。',
      },
      {
        title: '舒适来自便利细节',
        description: '园区更重视步行便利性、休息安静度与日常起居顺畅度。',
      },
    ],
  },
};
