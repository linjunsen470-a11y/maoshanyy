import { assetPaths } from './assetPaths';

// 项目介绍页数据
export const aboutData = {
  hero: {
    title: '园区概览',
    subtitle: '园区整体介绍',
    description: '如果您希望了解园区是否适合自己或家人长期居住，可从环境、居住体验、配套与日常服务等方面综合评估。',
    image: assetPaths.townshipPanorama,
    highlights: ['空间开阔', '1700亩山居园林', '住养、就医、活动一体化'],
  },
  
  // 项目概况
  overview: {
    title: '园区概况',
    content: [
      '茅山颐园位于江苏省常州市金坛区茅山旅游度假区，占地约1500至1693亩，园区可用空间约44万平方米，整体空间开阔，低密布局更适合长期居住。',
      '这里把居住、医疗、活动与日常生活放在同一处园区里，提升长者日常生活便利度，也便于家属到访了解实际情况。',
      '低密院落、山林水景和苏式建筑放在一起，整体氛围安静舒缓，适合长期居住与休养。',
      '“生态养生，自主享老”落实于居住、照护、活动与日常服务之中，帮助长者安心生活，也让家属更放心。',
    ],
    image: assetPaths.mainEntranceAerial,
    imageAlt: '茅山颐园康养小镇主入口与整体园区鸟瞰，展示山居养老社区的大致风貌',
  },

  facts: {
    title: '园区核心信息',
    description: '多数家庭会重点关注园区空间、配套完整度以及长期居住的便利性。',
    items: [
      { value: '44万㎡', label: '可用空间', detail: '居住、医院、书院和日常配套均布局于园区之中。' },
      { value: '0.34', label: '容积率', detail: '低密布局让院落感和步行时的舒展感更明显。' },
      { value: '45%', label: '绿化率', detail: '园区绿意充足，日常步行与户外停留更为舒适。' },
      { value: '91.6%', label: '森林覆盖率', detail: '靠着茅山的山林环境，空气与景观条件更具休养氛围。' },
    ],
  },
  
  // 区位交通
  location: {
    title: '区位交通',
    description: '如果您和家人在南京、常州、镇江一带，来园参观较为便利，也适合安排周末到访。',
    methods: [
      {
        icon: 'Bus',
        title: '来园班车',
        description: '每月约7班次往返（有偿），乘车地点：公司楼下',
      },
      {
        icon: 'Train',
        title: '高铁',
        description: '可乘高铁至南沿江高铁茅山站或金坛站',
        detail: '金坛方向可换乘公交 252、252A 或短途接驳前往园区',
      },
      {
        icon: 'Subway',
        title: '地铁',
        description: '可乘坐 S6 至句容地铁站，车站至园区可提供有偿接驳服务',
      },
      {
        icon: 'Car',
        title: '自驾',
        description: '可自驾前往园区，导航搜索"茅山颐园"',
      },
    ],
  },
  
  // 茅山背景
  maoshan: {
    title: '茅山·第一福地',
    subtitle: '山水茅山',
    description: '茅山是江苏有名的文化名山。这里不仅具有文化知名度，也具备山林、水系与静养氛围。',
    features: [
      {
        title: '文化底蕴',
        description: '这里兼具自然山水与深厚地方文化。',
      },
      {
        title: '自然环境',
        description: '森林资源丰富，空气清新，整体环境有助于放松身心。',
      },
      {
        title: '负氧离子',
        description: '清新空气可在到访体验中直观感受。',
      },
    ],
    image: assetPaths.maoshanSceneryAerial,
    imageAlt: '茅山颐园康养小镇所在的茅山山景远眺，展示适合长者静养的自然环境',
  },
  
  // 项目理念
  philosophy: {
    title: '园区生活理念',
    subtitle: '生活理念',
    items: [
      {
        title: '生态养生',
        description: '让长者平时就能多接触山水和绿意，将养身理念融入日常生活。',
        icon: 'Leaf',
      },
      {
        title: '自主享老',
        description: '尊重每位长者自己的生活习惯，避免单一化的生活安排。',
        icon: 'User',
      },
      {
        title: '快乐自由',
        description: '让您在这里既能安静过日子，也能参与交流互动与日常活动。',
        icon: 'Smile',
      },
      {
        title: '健康长寿',
        description: '有医疗和照护在身边，提升居住安全感，也让家属更放心。',
        icon: 'Heart',
      },
    ],
  },

  systems: {
    title: '住养、就医与休闲集中布局',
    description: '简而言之，就是将居住、养身、就医、休闲与日常生活安排于同一园区之中，使长期居住更为省心。',
    items: [
      {
        title: '医',
        description: '医院与健康管理服务位于园区内，就诊与咨询更为便利。',
      },
      {
        title: '养',
        description: '从自主生活到进一步照护需求，可逐步衔接。',
      },
      {
        title: '道',
        description: '山水环境与文化资源相伴，营造安静而有内涵的生活氛围。',
      },
      {
        title: '乐',
        description: '书院与社群活动为日常生活提供更多参与空间。',
      },
      {
        title: '居',
        description: '院落、洋房与低密环境相结合，营造更具归属感的居住体验。',
      },
    ],
  },
  
  // 周边资源
  surroundings: {
    title: '周边资源',
    description: '家属到访时，也可顺路了解周边山水与人文资源。',
    places: [
      { name: '东方盐湖城', description: '27.8平方公里大道文化景区' },
      { name: '乾元观', description: '千年古刹' },
      { name: '元阳观', description: '道教名观' },
      { name: '仙姑村', description: '美丽乡村' },
      { name: '花谷奇缘', description: '花卉主题公园' },
      { name: '金沙湾高尔夫', description: '高尔夫俱乐部' },
      { name: '茅山森林世界', description: '森林主题乐园' },
      { name: '一号农场', description: '有机农场体验' },
    ],
  },

  honors: {
    title: '荣誉与参考信息',
    description: '以下信息可帮助您和家人进一步了解园区背景。',
    items: [
      '全国健康医养示范基地',
      '健康百岁俱乐部合作项目',
      '常州地区示范型医养机构',
      '2025 旅游项目公开案例入选',
    ],
  },
};
