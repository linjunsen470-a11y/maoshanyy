import { assetPaths } from './assetPaths';

// 项目介绍页数据
export const aboutData = {
  hero: {
    title: '园区概览',
    subtitle: '园区整体介绍',
    description: '如果您希望认真了解这里是否适合自己或家人长住，不妨先从环境、居住感受、配套与日常生活等方面逐步了解。',
    image: assetPaths.townshipPanorama,
    highlights: ['地方宽敞', '1700亩山居园林', '住养、看诊、活动都在身边'],
  },
  
  // 项目概况
  overview: {
    title: '园区概况',
    content: [
      '茅山颐园位于江苏省常州市金坛区茅山旅游度假区，占地约1500至1693亩，园区可用空间约44万平方米，地方很开阔，住起来不会觉得拥挤。',
      '这里把居住、医疗、活动与日常生活放在同一处园区里，长者住着方便，家属来看望时也更容易把情况看清楚。',
      '低密院落、山林水景和苏式建筑放在一起，第一眼会觉得安静，住久了更能感受到那份从容。',
      '“生态养生，自主享老”在这里不是一句空话，而是尽量让长者住得舒服、过得自在、家属也更放心。',
    ],
    image: assetPaths.mainEntranceAerial,
    imageAlt: '茅山颐园康养小镇主入口与整体园区鸟瞰，展示山居养老社区的大致风貌',
  },

  facts: {
    title: '先看几件实在的事',
    description: '很多家庭最后会关心的，还是地方够不够宽敞、配套全不全、以后住下来的日子顺不顺手。',
    items: [
      { value: '44万㎡', label: '可用空间', detail: '居住、医院、书院和日常配套都在这片地方里。' },
      { value: '0.34', label: '容积率', detail: '低密布局让院落感和步行时的舒展感更明显。' },
      { value: '45%', label: '绿化率', detail: '抬眼能见绿，平时在园区里走走也会舒服很多。' },
      { value: '91.6%', label: '森林覆盖率', detail: '靠着茅山的山林环境，空气和景致都更让人放松。' },
    ],
  },
  
  // 区位交通
  location: {
    title: '区位交通',
    description: '如果您和家人在南京、常州、镇江一带，来园参观整体还算方便，周末安排一趟也不会太折腾。',
    methods: [
      {
        icon: 'Bus',
        title: '来园班车',
        description: '每月约7班次往返（有偿），乘车地点：公司楼下',
      },
      {
        icon: 'Train',
        title: '高铁',
        description: '距离南沿江高铁茅山站约1公里',
        detail: '也可经金坛方向换乘公交或短途接驳到园区',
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
    subtitle: '山水茅山',
    description: '茅山是江苏有名的文化名山。对很多人来说，这里吸引人的不只是名气，更是山林、水气和那种让心慢慢静下来的感觉。',
    features: [
      {
        title: '文化底蕴',
        description: '这里不只是山好水好，也有很深的地方文化。',
      },
      {
        title: '自然环境',
        description: '森林多、空气清，人在这里会更容易放松下来。',
      },
      {
        title: '负氧离子',
        description: '空气里的清新感，来了之后通常很快就能感觉到。',
      },
    ],
    image: assetPaths.maoshanSceneryAerial,
    imageAlt: '茅山颐园康养小镇所在的茅山山景远眺，展示适合长者静养的自然环境',
  },
  
  // 项目理念
  philosophy: {
    title: '这里想过怎样的日子',
    subtitle: '生活想法',
    items: [
      {
        title: '生态养生',
        description: '让长者平时就能多接触山水和绿意，把养身放进每天的日子里。',
        icon: 'Leaf',
      },
      {
        title: '自主享老',
        description: '尊重每位长者自己的生活习惯，不把日子过成千篇一律。',
        icon: 'User',
      },
      {
        title: '快乐自由',
        description: '让您在这里既能安静过日子，也能找到愿意一起说话、活动的人。',
        icon: 'Smile',
      },
      {
        title: '健康长寿',
        description: '有医疗和照护在身边，心里会更踏实，家属也更放心。',
        icon: 'Heart',
      },
    ],
  },

  systems: {
    title: '住、养、看诊、休闲，都不远',
    description: '简而言之，就是将居住、养身、就医、休闲与日常生活安排于同一园区之中，使长期居住更为省心。',
    items: [
      {
        title: '医',
        description: '有医院和健康管理在身边，看诊、问诊会更方便。',
      },
      {
        title: '养',
        description: '从住得自在到需要更多照护，都能慢慢接得上。',
      },
      {
        title: '道',
        description: '山水和文化都在身边，日子会更安静，也更有气息。',
      },
      {
        title: '乐',
        description: '书院和社群活动能让您平时有地方去、有事情做。',
      },
      {
        title: '居',
        description: '院落、洋房和低密环境放在一起，住着更有家的感觉。',
      },
    ],
  },
  
  // 周边资源
  surroundings: {
    title: '周边也能走走看看',
    description: '家属来探望时，周边也有不少地方可以顺路逛逛，整个区域的山水和人文气息会更明显。',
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
    title: '一些可以参考的信息',
    description: '这些内容不一定是决定性的，但能帮助您和家人多了解这里一些。',
    items: [
      '全国健康医养示范基地',
      '健康百岁俱乐部合作项目',
      '常州地区示范型医养机构',
      '2025 旅游项目公开案例入选',
    ],
  },
};
