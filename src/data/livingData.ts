import { assetPaths } from './assetPaths';

// 品质居住页数据
export const livingData = {
  hero: {
    title: '品质居住',
    subtitle: 'Quality Living',
    description: '从景观庭院到室内陈设，把山居的安静感落实到真正可居、可停留、可慢慢适应的生活空间里。',
    image: assetPaths.room3,
    highlights: ['花园洋房环境', '全屋臻装配置', '适老化起居细节'],
  },
  
  // 健宾楼
  jianbin: {
    title: '健宾楼',
    subtitle: 'Jianbin Building',
    description: '依山傍水的健宾楼，将山林景观、适老客房与日常服务动线整合在同一套居住体验中。',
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
      assetPaths.environmentFacility,
      assetPaths.room1,
      assetPaths.room2,
    ],
  },
  
  // 逸心园
  yixinyuan: {
    title: '逸心园',
    subtitle: 'Yixin Garden',
    description: '逸心园以花园洋房与院落式归家体验为特色，在独立性与社区归属感之间找到平衡。',
    features: [
      '花园洋房',
      '全屋臻装',
      '拎包入住',
      '适老设计',
    ],
    images: [
      assetPaths.yixinGate,
      assetPaths.courtyard,
      assetPaths.yixinyuanExterior,
    ],
  },
  
  // 房间类型
  roomTypes: {
    title: '居住样式',
    description: '以真实客房空间展示不同起居方式，帮助你理解山居生活的尺度、采光、动线与日常停留感受。',
    types: [
      {
        name: '标准间',
        description: '尺度简洁明快，适合重视居住效率与日常舒适度的停留方式。',
        features: ['独立卫生间', '空调', '液晶电视', '紧急呼叫按钮'],
        image: assetPaths.room1,
      },
      {
        name: '套房',
        description: '起居与休息空间适度分开，更适合希望拥有完整日常节奏的人群。',
        features: ['独立客厅', '卧室', '卫生间', '小厨房'],
        image: assetPaths.room4,
      },
      {
        name: '家庭套房',
        description: '更强调陪伴与共享，适合家人一起到访时理解园区的居住氛围。',
        features: ['多卧室', '大客厅', '独立厨房', '观景阳台'],
        image: assetPaths.room3,
      },
    ],
  },
  
  // 适老设施
  facilities: {
    title: '适老设施',
    description: '每个房间按品质标准打造，配备完善的适老化设施',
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
    description: '在茅山颐园，居住不是被安排得满满当当，而是让空间、光线、动线与节奏慢慢配合人的日常。',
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
        title: '服务贴心',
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
        description: '我们不把居住体验理解成华丽的展示，而更重视步行是否舒服、休息是否安静、日常是否顺手。',
      },
    ],
  },
};
