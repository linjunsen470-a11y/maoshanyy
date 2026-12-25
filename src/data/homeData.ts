import { assetPaths } from './assetPaths';

// 首页数据
export const homeData = {
  // Hero区域
  hero: {
    title: '茅山深处的山居康养生活',
    subtitle: '国家5A级茅山风景区 · 康养生活社区',
    description:
      '约1700亩山居园林，将居住院落、园区医院、书院与日常配套有序布局于同一园区内，让长者住得安心，也让家属更放心。',
    ctaPrimary: '预约参观',
    ctaSecondary: '园区概览',
    backgroundImage: assetPaths.mainEntranceAerial,
    stats: [
      { value: '1700亩', label: '山居园林占地' },
      { value: '44万㎡', label: '园区空间规模' },
      { value: '91.6%', label: '森林覆盖率' },
    ],
  },

  // 四项核心维度（直接对应四个专题页）
  values: [
    {
      id: 1,
      title: '森林康养',
      description: '山林步道、湖畔园林与四季景色相伴，日常散步与静养更舒缓。',
      href: '/forest-wellness',
      image: assetPaths.scenicLandscapeAerial4,
      imageAlt: '茅山颐园山林景观航拍',
    },
    {
      id: 2,
      title: '居住环境',
      description: '苏式院落结合适老化起居细节，兼顾安静居住与邻里陪伴。',
      href: '/living',
      image: assetPaths.residentialVillaExterior,
      imageAlt: '茅山颐园苏式院落住宅外景',
    },
    {
      id: 3,
      title: '医疗照护',
      description: '园内配有江南医院、健康管理与护理支持，日常看诊更安心。',
      href: '/medical-care',
      image: assetPaths.hospitalAerial,
      imageAlt: '茅山颐园江南医院鸟瞰',
    },
    {
      id: 4,
      title: '生活配套',
      description: '卿舸书院、玉膳房与商业水街均在园内，日常生活充实便利。',
      href: '/amenities',
      image: assetPaths.waterStreetDay,
      imageAlt: '茅山颐园商业水街实景',
    },
  ],

  // 项目概览与核心指标
  overview: {
    subtitle: '园区概览',
    title: '环境之外，更重要的是长住安心',
    description:
      '茅山颐园位于国家5A级茅山旅游度假区内，居住、就医、用餐、活动与日常散步均可在同一园区内完成。低密院落格局配合连续照护与日常服务，让长者住得舒心，也让家属探望更从容。',
    image: assetPaths.courtyardAerial2,
    imageAlt: '茅山颐园整体院落与低密山居鸟瞰',
    metrics: [
      {
        value: '0.34',
        label: '低密容积率',
        detail: '开阔院落与步道格局，日常出行安静舒展。',
      },
      {
        value: '800张',
        label: '医院床位配置',
        detail: '园内江南医院支撑日常诊疗与健康随访。',
      },
      {
        value: '182项',
        label: '照料与健康服务',
        detail: '覆盖生活照料、健康管理、膳食与康复支持。',
      },
      {
        value: '2.2万㎡',
        label: '文娱活动空间',
        detail: '卿舸书院承载书画、观影、运动与社交日常。',
      },
    ],
  },

  // 重点专题精选（精选最具决策价值的2项：医疗与日常配套）
  previews: [
    {
      id: 'medical',
      title: '江南医院就在园内，日常看诊更省心',
      subtitle: '医疗照护',
      description:
        '居住的安心不仅来自自然环境，更来自触手可及的医疗与护理支持。园内设有江南医院、健康管理中心及桑榆堂护理安排，日常问诊、慢病随访与转诊衔接更为顺畅。',
      features: ['园内二级综合医院体系', '医保定点单位', '日常健康档案与慢病随访', '急重症绿色通道衔接'],
      link: '/medical-care',
      image: assetPaths.hospitalEntrance,
      imageAlt: '茅山颐园江南医院入口实景',
      reverse: false,
    },
    {
      id: 'amenities',
      title: '书院、餐厅与水街，让日常更有烟火气',
      subtitle: '生活配套',
      description:
        '2.2万平方米卿舸书院、玉膳房餐厅与商业水街均分布在园区步行范围内，无论是品茶书画、游泳观影，还是家人周末来访聚餐，都能自然融入每一天。',
      features: ['卿舸书院文娱与健身空间', '玉膳房营养膳食与家庭聚餐', '恒温泳池与社区影院', '商业水街日常便民配套'],
      link: '/amenities',
      image: assetPaths.calligraphyRoom3,
      imageAlt: '茅山颐园卿舸书院活动空间实景',
      reverse: true,
    },
  ],

  // 实景图集预览（与页面其他区域无重复图片）
  gallery: {
    title: '园区实景',
    subtitle: '真实画面',
    description: '透过园区实拍，直观感受这里的园林步道、居住空间与日常氛围。',
    images: [
      { src: assetPaths.gardenPavilionLake, alt: '湖畔亭台与园林水景' },
      { src: assetPaths.courtyardSuStyle, alt: '苏式院落庭院细节' },
      { src: assetPaths.room3, alt: '套房客厅与起居空间' },
      { src: assetPaths.hospitalGardenPond, alt: '医院庭院水景环境' },
      { src: assetPaths.calligraphyRoom4, alt: '书院书画活动室' },
      { src: assetPaths.swimmingPool, alt: '室内游泳健身空间' },
    ],
  },

  // 咨询转化
  contact: {
    subtitle: '实地感受',
    title: '欢迎预约来园参观',
    description: '图文只能提供概览，欢迎预约实地参观或体验 2 天 1 夜短住，亲身感受园区的环境与日常服务。',
  },
};
