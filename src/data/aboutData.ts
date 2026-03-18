import { assetPaths } from './assetPaths';

// 项目介绍页数据
export const aboutData = {
  hero: {
    title: '项目介绍',
    subtitle: 'About Us',
    description: '看清园区区位、运营理念与茅山山居环境',
    image: assetPaths.aerialForestNight,
    highlights: ['长三角康养目的地', '1700亩山居园林', '生态养生 自主享老'],
  },
  
  // 项目概况
  overview: {
    title: '项目概况',
    content: [
      '茅山颐园健康生活小镇择址常州市金坛区，由当地民政部门批准监管的一家医养综合体，位于国家5A级茅山旅游风景度假区内，占地1700亩。',
      '是南京都市经济圈中集生态环境、文化旅游、人居生活高品位的重点区域，是由江苏默元养老服务管理有限公司运营的大型综合性医养社区，一期开放床位600余张。',
      '公司倡导"生态养生，自主享老"的理念，致力让每一位入住颐园的长者实现"快乐、自由、健康、长寿"的梦想。',
    ],
    image: assetPaths.aerialPark,
  },
  
  // 区位交通
  location: {
    title: '区位交通',
    description: '位于常州市金坛区茅山风景区，连接南京、镇江、扬州、常州等城市，适合短途参观与长期康养停留。',
    methods: [
      {
        icon: 'Bus',
        title: '体验班车',
        description: '每月约7班次往返（有偿），乘车地点：公司楼下',
      },
      {
        icon: 'Train',
        title: '高铁',
        description: '南京至金坛，坐公交车252、252A可直接到园区门口公交站',
      },
      {
        icon: 'Subway',
        title: '地铁',
        description: '坐S6到句容地铁站下，车站到园区有偿服务',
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
    subtitle: 'Maoshan Mountain',
    description: '江苏第一文化名山，是著名的道教圣地，有"第一福地、第八洞天"美誉和"江苏绿肺"之称。',
    features: [
      {
        title: '文化底蕴',
        description: '道教圣地，两千余年历史文化积淀',
      },
      {
        title: '自然环境',
        description: '森林覆盖率91.6%，空气清新环境宜人',
      },
      {
        title: '负氧离子',
        description: '每立方厘米5000-28000个，是市区30倍',
      },
    ],
    image: assetPaths.lake1,
  },
  
  // 项目理念
  philosophy: {
    title: '项目理念',
    subtitle: 'Philosophy',
    items: [
      {
        title: '生态养生',
        description: '依托茅山优越的自然生态环境，让长者在森林中呼吸，在山水间养生。',
        icon: 'Leaf',
      },
      {
        title: '自主享老',
        description: '尊重长者的生活方式选择，提供多元化服务，让长者自主决定如何享受晚年生活。',
        icon: 'User',
      },
      {
        title: '快乐自由',
        description: '营造轻松愉悦的社区氛围，让长者在这里找到生活的乐趣与自由。',
        icon: 'Smile',
      },
      {
        title: '健康长寿',
        description: '医养结合的服务体系，为长者的健康保驾护航，助力长寿梦想。',
        icon: 'Heart',
      },
    ],
  },
  
  // 周边资源
  surroundings: {
    title: '周边资源',
    description: '茅山颐园周边景区资源丰富，文化资源、山水资源丰富。',
    places: [
      { name: '东方盐湖城', description: '道教文化主题景区' },
      { name: '乾元观', description: '千年古刹' },
      { name: '元阳观', description: '道教名观' },
      { name: '仙姑村', description: '美丽乡村' },
      { name: '花谷奇缘', description: '花卉主题公园' },
      { name: '金沙湾高尔夫', description: '高尔夫俱乐部' },
      { name: '茅山森林世界', description: '森林主题乐园' },
      { name: '一号农场', description: '有机农场体验' },
    ],
  },
};
