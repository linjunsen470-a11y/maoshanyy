import { assetPaths } from './assetPaths';

// 配套生活页数据
export const amenitiesData = {
  hero: {
    title: '生活配套',
    subtitle: '日常起居与休闲空间',
    description: '用餐、活动、休闲与会友空间均分布于园区之中，使日常生活更加便利，也更具生活氛围。',
    image: assetPaths.waterStreetDay,
    highlights: ['约2万㎡卿舸书院', '500餐位玉膳房', '影院泳池健身配套'],
  },
  
  // 卿舸书院
  qinggeAcademy: {
    title: '卿舸书院',
    subtitle: '活动空间',
    description: '卿舸书院更像园区内的公共活动空间，阅读、书画、运动与交流等日常活动均可在此展开。',
    features: [
      '约2万㎡空间',
      '能坐能聊也能活动',
      '平时不容易闷',
      '适合结伴相处',
    ],
    facilities: [
      { name: '茶坊', icon: 'Coffee' },
      { name: '泳池馆', icon: 'Waves' },
      { name: '书画室', icon: 'Paintbrush' },
      { name: '棋牌室', icon: 'LayoutGrid' },
      { name: '影院', icon: 'Film' },
      { name: '台球室', icon: 'Circle' },
      { name: '羽毛球室', icon: 'Feather' },
      { name: '乒乓球室', icon: 'CircleDot' },
      { name: '手工室', icon: 'Scissors' },
      { name: '练歌房', icon: 'Mic' },
      { name: '舞蹈室', icon: 'Music' },
      { name: '宗教室', icon: 'BookOpen' },
    ],
    images: [
      { src: assetPaths.calligraphyRoom4, alt: '茅山颐园康养小镇书画活动空间，展示长者日常文娱场景' },
      { src: assetPaths.calligraphyRoom3, alt: '茅山颐园康养小镇书院活动室实景，展示老年人之家式温和公共空间' },
      { src: assetPaths.swimmingPool, alt: '茅山颐园康养小镇泳池馆实景，展示长者日常运动配套' },
    ],
  },
  
  // 玉膳房
  yushanRestaurant: {
    title: '玉膳房',
    subtitle: '日常餐饮',
    description: '玉膳房负责园区里的日常用餐，也方便家属来探望时一起吃顿饭、坐一坐。',
    features: [
      '约500餐位',
      '4个包厢',
      '3个宴会厅',
      '营养膳食',
    ],
    mealPlans: [
      {
        name: 'A套餐',
        description: '营养均衡，清淡养生',
        features: ['三餐两点', '时令蔬菜', '优质蛋白'],
      },
      {
        name: 'B套餐',
        description: '丰富多样，口味可调',
        features: ['三餐两点', '荤素搭配', '地方特色'],
      },
      {
        name: 'C套餐',
        description: '定制服务，特殊需求',
        features: ['个性化定制', '特殊饮食', '营养咨询'],
      },
    ],
    images: [
      { src: assetPaths.restaurant, alt: '茅山颐园康养小镇玉膳房餐厅内景，展示长者日常用餐环境' },
      { src: assetPaths.restaurantExterior, alt: '茅山颐园康养小镇玉膳房外景，展示家属来访时可使用的餐饮配套' },
    ],
  },
  
  // 娱乐设施
  entertainment: {
    title: '娱乐设施',
    description: '把运动、观影和兴趣活动放进平时的日子里，住下来会更有滋味。',
    facilities: [
      {
        name: '电影院',
        description: '平时可以看看电影，晚上也多一点轻松消遣。',
        icon: 'Film',
        image: assetPaths.cinema,
        alt: '茅山颐园康养小镇影院配套，展示长者日常观影空间',
      },
      {
        name: '游泳馆',
        description: '恒温泳池四季可用，想活动身体时会更方便。',
        icon: 'Waves',
        image: assetPaths.swimmingPool,
        alt: '茅山颐园康养小镇游泳馆实景，展示长者日常运动配套',
      },
      {
        name: '健身房',
        description: '器材齐全，平时活动活动筋骨也更顺手。',
        icon: 'Dumbbell',
        image: assetPaths.fitnessRoom,
        alt: '茅山颐园康养小镇健身房实景，展示适合长者活动筋骨的运动空间',
      },
      {
        name: '书画室',
        description: '喜欢写字、画画的人，平时也有个安静地方可以坐下来。',
        icon: 'Paintbrush',
        image: assetPaths.calligraphyRoom1,
        alt: '茅山颐园康养小镇书画室实景，展示长者写字绘画的文娱空间',
      },
    ],
  },
  
  // 社群活动
  community: {
    title: '平时也不容易闷',
    description: '有日常交流，也有共同兴趣，更容易认识邻里，日子也会热闹一些。',
    activities: [
      {
        title: '琴棋书画',
        description: '喜欢传统兴趣的长者，平时可以一起交流。',
        icon: 'Music',
      },
      {
        title: '手工制作',
        description: '喜欢动手做点东西时，也有人一起。',
        icon: 'Scissors',
      },
      {
        title: '舞蹈健身',
        description: '想活动身体时，有更轻松的方式可以参与。',
        icon: 'PersonStanding',
      },
      {
        title: '养生课程',
        description: '平时听一听、学一学，对日常照顾身体也有帮助。',
        icon: 'Heart',
      },
      {
        title: '社交聚会',
        description: '邻里之间常常见面，熟起来也更快。',
        icon: 'Users',
      },
      {
        title: '户外游览',
        description: '天气合适时，也能到周边走走，换换心情。',
        icon: 'Mountain',
      },
    ],
  },
  
  // 日常生活
  dailyLife: {
    title: '在这里，一天怎么过',
    description: '在茅山颐园，一天的节奏可以慢一点，也更像在认真过日子。',
    scenes: [
      {
        time: '清晨',
        title: '晨间时光',
        description: '从山居景观与林间微光开始，让一天有更舒展的起点。',
        image: assetPaths.view1,
        alt: '茅山颐园康养小镇清晨山居景色，展示长者一天开始时的安静环境',
      },
      {
        time: '午后',
        title: '午后闲适',
        description: '在社区街巷里散步、交流、喝茶，感受生活感而非机构感。',
        image: assetPaths.waterStreetDay,
        alt: '茅山颐园康养小镇午后水街实景，展示长者与家属都可感受的生活氛围',
      },
      {
        time: '下午',
        title: '午后漫步',
        description: '沿湖景园林慢行，天光与水面一起把节奏放得更缓、更松弛。',
        image: assetPaths.canalWalkBridge1,
        alt: '茅山颐园康养小镇湖畔步道小桥实景，展示长者午后散步路线',
      },
      {
        time: '夜晚',
        title: '夜晚静谧',
        description: '在影院观影、活动厅交流或室内休闲，让夜晚同样充实而安静。',
        image: assetPaths.gardenCourtyardEvening,
        alt: '茅山颐园康养小镇夜晚庭院实景，展示长者晚间休闲的安静氛围',
      },
    ],
  },
};
