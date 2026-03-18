import { assetPaths } from './assetPaths';

// 品质居住页数据
export const livingData = {
  hero: {
    title: '品质居住',
    subtitle: 'Quality Living',
    description: '从景观庭院到室内陈设，把山居的安静感落实到真正可住的空间里。',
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
    title: '房间类型',
    description: '以真实客房空间展示不同起居方式，满足短住体验与长期康养两类需求。',
    types: [
      {
        name: '标准间',
        price: '516',
        unit: '元/套/天',
        description: '舒适标准间，适合单人或双人入住',
        features: ['独立卫生间', '空调', '液晶电视', '紧急呼叫按钮'],
        image: assetPaths.room1,
      },
      {
        name: '套房',
        price: '716',
        unit: '元/套/天',
        description: '宽敞套房，独立客厅与卧室',
        features: ['独立客厅', '卧室', '卫生间', '小厨房'],
        image: assetPaths.room4,
      },
      {
        name: '家庭套房',
        price: '1280',
        unit: '元/套/天',
        description: '大家庭套房，适合家人同住',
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
    description: '在茅山颐园，享受安静舒适的居住体验，适合长期停留和康养生活。',
    highlights: [
      {
        title: '安静舒适',
        description: '远离城市喧嚣，享受山间的宁静与安详',
        icon: 'VolumeX',
      },
      {
        title: '空气清新',
        description: '高浓度负氧离子，呼吸每一口都是健康',
        icon: 'Wind',
      },
      {
        title: '景色宜人',
        description: '推窗见山，四季风景如画',
        icon: 'Mountain',
      },
      {
        title: '服务贴心',
        description: '专业团队24小时贴心服务',
        icon: 'Heart',
      },
    ],
  },
};
