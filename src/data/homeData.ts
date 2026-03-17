// 首页数据
export const homeData = {
  // Hero区域
  hero: {
    title: '茅山深处，颐养天年',
    subtitle: '国家5A级景区 · 1700亩森林康养社区',
    description: '在负氧离子充盈的茅山腹地，寻一处心安之所',
    ctaPrimary: '了解更多',
    ctaSecondary: '预约参观',
    backgroundImage: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1920&q=80',
  },
  
  // 核心价值
  values: [
    {
      id: 1,
      title: '森林康养',
      description: '91.6%森林覆盖率，负氧离子含量是市区30倍',
      icon: 'Trees',
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80',
    },
    {
      id: 2,
      title: '品质居住',
      description: '花园洋房环境，全屋臻装，拎包入住',
      icon: 'Home',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    },
    {
      id: 3,
      title: '医养安心',
      description: '江南医院16亿投资，三级综合医院标准',
      icon: 'HeartPulse',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
    },
    {
      id: 4,
      title: '慢生活方式',
      description: '卿舸书院2万㎡，琴棋书画社群活动',
      icon: 'BookOpen',
      image: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=800&q=80',
    },
  ],
  
  // 项目概览
  overview: {
    title: '项目概览',
    description: '茅山颐园位于国家5A级茅山旅游风景度假区内，占地1700亩，是南京都市经济圈中集生态环境、文化旅游、人居生活高品位的重点区域。由江苏默元养老服务管理有限公司运营的大型综合性医养社区，一期开放床位600余张。',
    stats: [
      { value: '1700', unit: '亩', label: '项目占地' },
      { value: '600+', unit: '张', label: '开放床位' },
      { value: '91.6', unit: '%', label: '森林覆盖率' },
    ],
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80',
  },
  
  // 模块预览
  previews: [
    {
      id: 'forest',
      title: '森林康养',
      subtitle: 'Forest Wellness',
      description: '负氧离子含量达每立方厘米5000-28000个，是南京市区的30倍。在森林中呼吸，在山居中疗愈。',
      features: ['森林覆盖91.6%', '负氧离子充盈', '生态疗愈环境'],
      link: '/forest-wellness',
      image: 'https://images.unsplash.com/photo-1507041957456-9c397ce39c97?w=1200&q=80',
      reverse: false,
    },
    {
      id: 'living',
      title: '品质居住',
      subtitle: 'Quality Living',
      description: '健宾楼依山傍水，逸心园花园洋房环境。全屋臻装配置，即享拎包入住，适老化设施完善。',
      features: ['健宾楼', '逸心园', '适老设计'],
      link: '/living',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
      reverse: true,
    },
    {
      id: 'medical',
      title: '医养配套',
      subtitle: 'Medical Care',
      description: '江南医院总投资16亿元，以国家三级综合医院和国际JCI标准设计建造。小病不出园，重病绿色通道。',
      features: ['三级医院标准', 'JCI认证', '医保定点'],
      link: '/medical-care',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1200&q=80',
      reverse: false,
    },
    {
      id: 'amenities',
      title: '配套生活',
      subtitle: 'Amenities',
      description: '卿舸书院约2万平方米，涵盖茶坊、泳池馆、书画室、影院等。玉膳房500餐位，营养膳食。',
      features: ['卿舸书院', '玉膳房', '娱乐设施'],
      link: '/amenities',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80',
      reverse: true,
    },
  ],
  
  // 实景图集预览
  gallery: {
    title: '实景图集',
    images: [
      { src: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=600&q=80', alt: '森林景观' },
      { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', alt: '居住空间' },
      { src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80', alt: '园区环境' },
      { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80', alt: '室内空间' },
      { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80', alt: '公共空间' },
      { src: 'https://images.unsplash.com/photo-1544928147-79a2dbc1f389?w=600&q=80', alt: '休闲设施' },
    ],
  },
  
  // 咨询转化
  contact: {
    title: '开启您的茅山康养之旅',
    subtitle: '欢迎预约参观，体验2天1夜的山居康养生活',
    cta: '立即预约',
  },
};
