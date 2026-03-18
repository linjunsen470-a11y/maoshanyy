import { assetPaths } from './assetPaths';

// 实景图集页数据
export const galleryData = {
  hero: {
    title: '实景展示',
    subtitle: '园区实景照片',
    description: '如果您希望更直观地了解园区环境与居住氛围，可以先从这些实景照片开始。',
    image: assetPaths.mainEntranceAerial,
    highlights: ['园区景观', '院墅居住', '医养生活', '书院水街'],
  },

  collections: [
    {
      title: '园区中轴与苏式院落',
      description: '从主入口到院落群，能看到这里整体安静、开阔的山居气质。',
      image: assetPaths.courtyardAerial4,
      alt: '茅山颐园康养小镇院落与中轴实景，展示老年人之家式温和安静的园区布局',
    },
    {
      title: '医院与医养支持场景',
      description: '看看医院相关实景，家属通常会更容易放心一些。',
      image: assetPaths.hospitalAerial,
      alt: '茅山颐园康养小镇江南医院实景，展示医养结合养老社区的配套环境',
    },
    {
      title: '书院与商业水街日常',
      description: '这些地方会让住在这里更像过日子，而不只是单纯入住。',
      image: assetPaths.waterStreetDay,
      alt: '茅山颐园康养小镇书院与水街实景，展示长者和家属可共享的日常生活配套',
    },
  ],
  
  // 分类
  categories: [
    { id: 'all', name: '全部' },
    { id: 'landscape', name: '园区景观' },
    { id: 'architecture', name: '建筑院落' },
    { id: 'living', name: '居住空间' },
    { id: 'medical', name: '医疗照护' },
    { id: 'amenities', name: '生活配套' },
  ],
  
  // 图片
  images: [
    // 园区景观
    {
      src: assetPaths.mainEntranceAerial,
      alt: '茅山颐园康养小镇主入口鸟瞰，展示养老社区整体入口风貌',
      category: 'landscape',
    },
    {
      src: assetPaths.courtyardAerial4,
      alt: '茅山颐园康养小镇中轴与院落群实景，展示山居养老社区整体布局',
      category: 'landscape',
    },
    {
      src: assetPaths.gardenPavilionLake,
      alt: '茅山颐园康养小镇湖畔亭台景观，展示长者休憩看景的园林空间',
      category: 'landscape',
    },
    {
      src: assetPaths.canalWalkBridge3,
      alt: '茅山颐园康养小镇水岸步道与小桥，展示适合长者散步的路线',
      category: 'landscape',
    },
    {
      src: assetPaths.gardenCourtyardEvening,
      alt: '茅山颐园康养小镇傍晚庭院水景，展示老年人之家式安静晚间氛围',
      category: 'landscape',
    },
    {
      src: assetPaths.maoshanSceneryAerial,
      alt: '茅山颐园康养小镇周边茅山山林远景，展示康养小镇自然环境',
      category: 'landscape',
    },

    // 建筑院落
    {
      src: assetPaths.grandGateEntrance,
      alt: '茅山颐园康养小镇归家大门与院落入口，展示温和安定的居住氛围',
      category: 'architecture',
    },
    {
      src: assetPaths.residentialVillaExterior,
      alt: '茅山颐园康养小镇苏式院墅外立面，展示适合长者居住的花园洋房',
      category: 'architecture',
    },
    {
      src: assetPaths.courtyardSuStyle,
      alt: '茅山颐园康养小镇苏式庭院细节，展示安静雅致的养老社区院落',
      category: 'architecture',
    },
    {
      src: assetPaths.courtyardAerial2,
      alt: '茅山颐园康养小镇院落屋顶与园区布局，展示低密山居环境',
      category: 'architecture',
    },

    // 居住空间
    {
      src: assetPaths.room1,
      alt: '茅山颐园康养小镇标准间实景，展示适合长者安心入住的房间',
      category: 'living',
    },
    {
      src: assetPaths.room2,
      alt: '茅山颐园康养小镇卧室实景，展示老年人之家式整洁舒适起居空间',
      category: 'living',
    },
    {
      src: assetPaths.room3,
      alt: '茅山颐园康养小镇套房客厅，展示适合家属陪伴来访的共享起居空间',
      category: 'living',
    },
    {
      src: assetPaths.room4,
      alt: '茅山颐园康养小镇大床房实景，展示宽敞明亮的长者居住空间',
      category: 'living',
    },
    {
      src: assetPaths.grandGateEntrance,
      alt: '茅山颐园康养小镇逸心园归家入口，展示院落生活的温和气息',
      category: 'living',
    },
    {
      src: assetPaths.residentialVillaExterior,
      alt: '茅山颐园康养小镇逸心园住宅外立面，展示适合长者长期居住的环境',
      category: 'living',
    },
    
    // 医养配套
    {
      src: assetPaths.hospitalAerial,
      alt: '茅山颐园康养小镇江南医院鸟瞰，展示医养结合医院配套',
      category: 'medical',
    },
    {
      src: assetPaths.hospitalEntrance,
      alt: '茅山颐园康养小镇江南医院入口，展示长者就诊更方便的环境',
      category: 'medical',
    },
    {
      src: assetPaths.hospitalGardenPond,
      alt: '茅山颐园康养小镇医院庭院景观，展示整洁舒缓的医疗环境',
      category: 'medical',
    },
    {
      src: assetPaths.medicalLounge,
      alt: '茅山颐园康养小镇医疗休息区，展示长者候诊与休息空间',
      category: 'medical',
    },
    
    // 配套生活
    {
      src: assetPaths.waterStreetDay,
      alt: '茅山颐园康养小镇商业水街实景，展示长者日常生活配套',
      category: 'amenities',
    },
    {
      src: assetPaths.calligraphyRoom4,
      alt: '茅山颐园康养小镇书画活动空间，展示长者兴趣活动日常',
      category: 'amenities',
    },
    {
      src: assetPaths.swimmingPool,
      alt: '茅山颐园康养小镇游泳馆实景，展示长者运动配套空间',
      category: 'amenities',
    },
    {
      src: assetPaths.calligraphyRoom1,
      alt: '茅山颐园康养小镇书院活动室，展示老年人之家式公共活动空间',
      category: 'amenities',
    },
    {
      src: assetPaths.cinema,
      alt: '茅山颐园康养小镇影院配套，展示长者观影休闲空间',
      category: 'amenities',
    },
    {
      src: assetPaths.restaurant,
      alt: '茅山颐园康养小镇玉膳房餐厅，展示长者和家属日常用餐环境',
      category: 'amenities',
    },
  ],
};
