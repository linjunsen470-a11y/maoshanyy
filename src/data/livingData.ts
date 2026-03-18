import { assetPaths } from './assetPaths';

// 品质居住页数据
export const livingData = {
  hero: {
    title: '居住环境',
    subtitle: '房型与起居空间',
    description: '从院落到房间，整体强调安静、舒适与适老化细节，让长者住得安心，也让家属更加放心。',
    image: assetPaths.residentialVillaExterior,
    highlights: ['花园洋房环境', '房间整洁好住', '起居细节更顺手'],
  },
  
  // 健宾楼
  jianbin: {
    title: '健宾楼',
    subtitle: '依山而居',
    description: '健宾楼依山傍水，房间和日常服务离得不远，住着省力，也能常常看见山景。',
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
      '房间整洁好住',
      '住起来省心',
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
    description: '不同房型住起来的感觉不太一样，您可以先看看空间大小、采光和起居动线，再想象自己或家人住进来后的日常。',
    types: [
      {
        name: '标准间',
        description: '空间清爽利落，适合喜欢简单、省心、住着顺手的长者。',
        features: ['独立卫生间', '空调', '液晶电视', '紧急呼叫按钮'],
        image: assetPaths.room1,
        alt: '茅山颐园康养小镇标准间实景，展示适合长者安心入住的房间布局',
      },
      {
        name: '大床房',
        description: '房间以大床起居为主，也留出了休息和会客的小空间，住起来会更宽松一些。',
        features: ['大床', '会客区', '独立卫生间', '电视'],
        image: assetPaths.room4,
        alt: '茅山颐园康养小镇大床房实景，展示适合长者安心入住的宽敞房间',
      },
      {
        name: '套房',
        description: '套房空间更完整，平时住着更从容，家人来访时也有更宽敞的地方可以一起坐坐说话。',
        features: ['多卧室', '大客厅', '独立厨房', '观景阳台'],
        image: assetPaths.room3,
        alt: '茅山颐园康养小镇套房客厅实景，展示适合家属陪伴来访的宽敞起居空间',
      },
    ],
  },
  
  // 适老设施
  facilities: {
    title: '房间里的方便细节',
    description: '每个房间都配有更适合长者日常起居的设施，住起来更方便，也更安心。',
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
    title: '住起来是什么感觉',
    description: '在这里，住得舒服往往不是因为多热闹，而是房间、光线、动线和服务都顺着日常来。',
    highlights: [
      {
        title: '安静舒适',
        description: '远离城市喧闹之后，首先感受到的是声音变得更轻，人的注意力也更容易慢下来。',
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
        description: '比起过度打扰，我们更看重恰到好处的回应，让居住感受保持松弛与体面。',
        icon: 'Heart',
      },
    ],
  },

  impressions: {
    title: '住在这里，会先感受到什么',
    description: '许多人向往山居，不只是因为环境好看，更因为人在这样的空间里更容易把生活过得慢一点、稳一点。',
    items: [
      {
        title: '归家路径更柔和',
        description: '从公共区域走回房间，不必穿过喧闹动线，院落与步道本身就带着一种缓冲情绪的作用。',
      },
      {
        title: '房间尺度更容易安顿日常',
        description: '无论短暂停留还是长期居住，真正舒服的空间，往往来自采光、收纳、起居转换这些不张扬的细节。',
      },
      {
        title: '好感来自住着不累',
        description: '我们不把“住得好”理解成看起来多气派，而更重视步行是否舒服、休息是否安静、日常是否顺手。',
      },
    ],
  },
};
