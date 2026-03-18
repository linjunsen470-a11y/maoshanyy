import { assetPaths } from './assetPaths';

// 配套生活页数据
export const amenitiesData = {
  hero: {
    title: '配套生活',
    subtitle: 'Amenities',
    description: '把餐饮、文娱、运动与社交真正做进每天的生活半径里。',
    image: assetPaths.hall3,
    highlights: ['约2万㎡卿舸书院', '500餐位玉膳房', '影院泳池健身配套'],
  },
  
  // 卿舸书院
  qinggeAcademy: {
    title: '卿舸书院',
    subtitle: 'Qingge Academy',
    description: '卿舸书院以"乐学为序"为主题，承载学习交流、文娱活动、日常社交等多种生活场景。',
    features: [
      '约2万㎡空间',
      '乐学为序主题',
      '丰富多彩活动',
      '满足社交精神需求',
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
      assetPaths.hall3,
      assetPaths.cinema,
      assetPaths.swimmingPool,
    ],
  },
  
  // 玉膳房
  yushanRestaurant: {
    title: '玉膳房',
    subtitle: 'Yushan Restaurant',
    description: '玉膳房位于颐园小镇卿舸书院，餐厅约有500餐位，其中4个包厢和3个宴会厅，可满足住户的日常餐饮、聚餐及宴会的各种需求。',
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
      assetPaths.restaurant,
      assetPaths.restaurantExterior,
    ],
  },
  
  // 娱乐设施
  entertainment: {
    title: '娱乐设施',
    description: '丰富的娱乐设施，让生活更加精彩',
    facilities: [
      {
        name: '电影院',
        description: '定期放映经典影片，享受视听盛宴',
        icon: 'Film',
        image: assetPaths.cinema,
      },
      {
        name: '游泳馆',
        description: '恒温泳池，四季可游',
        icon: 'Waves',
        image: assetPaths.swimmingPool,
      },
      {
        name: '健身房',
        description: '专业健身器材，科学锻炼',
        icon: 'Dumbbell',
        image: assetPaths.fitnessRoom,
      },
      {
        name: '多功能厅',
        description: '承接讲座、演出与社群活动，拓展日常生活内容。',
        icon: 'Users',
        image: assetPaths.hall3,
      },
    ],
  },
  
  // 社群活动
  community: {
    title: '社群活动',
    description: '丰富多彩的社群活动，让生活充满活力',
    activities: [
      {
        title: '琴棋书画',
        description: '传统艺术学习交流',
        icon: 'Music',
      },
      {
        title: '手工制作',
        description: '创意手工，动手乐趣',
        icon: 'Scissors',
      },
      {
        title: '舞蹈健身',
        description: '舞蹈课程，活力无限',
        icon: 'PersonStanding',
      },
      {
        title: '养生课程',
        description: '养生文化，健康知识',
        icon: 'Heart',
      },
      {
        title: '社交聚会',
        description: '邻里聚会，增进友谊',
        icon: 'Users',
      },
      {
        title: '户外游览',
        description: '周边游览，亲近自然',
        icon: 'Mountain',
      },
    ],
  },
  
  // 日常生活
  dailyLife: {
    title: '日常生活',
    description: '在茅山颐园，每一天都是美好的生活方式',
    scenes: [
      {
        time: '清晨',
        title: '晨间时光',
        description: '从山居景观与林间微光开始，让一天有更舒展的起点。',
        image: assetPaths.view1,
      },
      {
        time: '午后',
        title: '午后闲适',
        description: '在社区街巷里散步、交流、喝茶，感受生活感而非机构感。',
        image: assetPaths.communityStreet,
      },
      {
        time: '下午',
        title: '午后漫步',
        description: '沿湖景园林慢行，天光与水面一起把节奏放得更缓、更松弛。',
        image: assetPaths.lake2,
      },
      {
        time: '夜晚',
        title: '夜晚静谧',
        description: '在影院观影、活动厅交流或室内休闲，让夜晚同样充实而安静。',
        image: assetPaths.hall2,
      },
    ],
  },
};
