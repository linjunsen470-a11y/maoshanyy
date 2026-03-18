import { assetPaths } from './assetPaths';

// 首页数据
export const homeData = {
  // Hero区域
  hero: {
    title: '茅山深处，颐养天年',
    subtitle: '国家5A级茅山风景区森林康养社区',
    description: '1700亩山居园林、91.6%森林覆盖率与医养配套体系，在茅山腹地铺开一段更安稳、更从容、也更贴近自然节奏的康养生活。',
    ctaPrimary: '了解更多',
    ctaSecondary: '预约参观',
    backgroundImage: assetPaths.aerialPark,
    panelImage: assetPaths.room3,
    highlights: ['森林康养', '品质居住', '医养安心'],
    stats: [
      { value: '1700亩', label: '山居园区' },
      { value: '600+', label: '一期开放床位' },
      { value: '91.6%', label: '森林覆盖率' },
    ],
  },
  
  // 核心价值
  values: [
    {
      id: 1,
      title: '森林康养',
      description: '91.6%森林覆盖率，负氧离子含量是市区30倍',
      icon: 'Trees',
      image: assetPaths.forestWalk1,
    },
    {
      id: 2,
      title: '品质居住',
      description: '花园洋房环境，全屋臻装，拎包入住',
      icon: 'Home',
      image: assetPaths.room2,
    },
    {
      id: 3,
      title: '医养安心',
      description: '江南医院16亿投资，三级综合医院标准',
      icon: 'HeartPulse',
      image: assetPaths.hall1,
    },
    {
      id: 4,
      title: '慢生活方式',
      description: '卿舸书院2万㎡，琴棋书画社群活动',
      icon: 'BookOpen',
      image: assetPaths.lake1,
    },
  ],
  
  // 项目概览
  overview: {
    title: '项目概览',
    description: '茅山颐园位于国家5A级茅山旅游风景度假区内，占地1700亩，是南京都市经济圈中兼具生态环境、文化旅游与山居生活氛围的重要区域。由江苏默元养老服务管理有限公司运营，一期开放床位600余张，园区希望把自然山水、日常起居与康养配套安放在同一处空间里。',
    stats: [
      { value: '1700', unit: '亩', label: '项目占地' },
      { value: '600+', unit: '张', label: '开放床位' },
      { value: '91.6', unit: '%', label: '森林覆盖率' },
    ],
    image: assetPaths.aerialForestNight,
  },

  // 山居氛围
  atmosphere: {
    title: '山水之间的日常',
    subtitle: 'Living In Maoshan',
    description: '这里想呈现的，不只是一个可参观的园区，而是一种能慢慢住进去、慢慢适应、也慢慢喜欢上的山居节奏。',
    paragraphs: [
      '清晨先到的是薄雾与树影，然后才是一天真正展开的声音。步道、院墙、湖面与建筑被山势轻轻串联起来，人在其中走动时，会更容易把节奏放慢，把视线放远。',
      '所谓好的康养环境，往往不是单靠某一项设施定义，而是从推窗、散步、用餐、休息到人与人之间的相处，都能感到一种不过度打扰的从容。茅山颐园希望把这种分寸感留在空间里。',
      '关于空气、景色、生活氛围与居住感受，我们更愿意邀请你来园亲自体验。页面里的这些文字，只是把山居日常的轮廓先温柔地说给你听。',
    ],
    notes: [
      {
        title: '看山不必匆忙',
        description: '从园林院落到临湖空间，景观不是匆匆路过的背景，而是日常步行里反复相遇的风景。',
      },
      {
        title: '好空气落在细节里',
        description: '树影、风声、开阔步道与可停留的户外空间，共同构成了更适合慢下来呼吸的环境体验。',
      },
      {
        title: '我们理解的“好评”',
        description: '不靠夸张承诺，而来自住着不累、看着舒服、人与空间之间能自然相处的那份安稳感。',
      },
    ],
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
      image: assetPaths.forestMist,
      reverse: false,
    },
    {
      id: 'living',
      title: '品质居住',
      subtitle: 'Quality Living',
      description: '健宾楼依山傍水，逸心园花园洋房环境。全屋臻装配置，即享拎包入住，适老化设施完善。',
      features: ['健宾楼', '逸心园', '适老设计'],
      link: '/living',
      image: assetPaths.room1,
      reverse: true,
    },
    {
      id: 'medical',
      title: '医养配套',
      subtitle: 'Medical Care',
      description: '江南医院总投资16亿元，以国家三级综合医院和国际JCI标准设计建造。小病不出园，重病绿色通道。',
      features: ['三级医院标准', 'JCI认证', '医保定点'],
      link: '/medical-care',
      image: assetPaths.hospitalExterior,
      reverse: false,
    },
    {
      id: 'amenities',
      title: '配套生活',
      subtitle: 'Amenities',
      description: '卿舸书院约2万平方米，涵盖茶坊、泳池馆、书画室、影院等。玉膳房500餐位，营养膳食。',
      features: ['卿舸书院', '玉膳房', '娱乐设施'],
      link: '/amenities',
      image: assetPaths.hall3,
      reverse: true,
    },
  ],
  
  // 实景图集预览
  gallery: {
    title: '实景图集',
    images: [
      { src: assetPaths.aerialPark, alt: '园区鸟瞰' },
      { src: assetPaths.room3, alt: '客房套间' },
      { src: assetPaths.lake2, alt: '湖景园林' },
      { src: assetPaths.hall1, alt: '医养大厅' },
      { src: assetPaths.restaurant, alt: '玉膳房餐厅' },
      { src: assetPaths.cinema, alt: '影院配套' },
    ],
  },
  
  // 咨询转化
  contact: {
    title: '开启您的茅山康养之旅',
    subtitle: '欢迎预约参观，体验2天1夜的山居康养生活与真实园区配套',
    cta: '立即预约',
  },
};
