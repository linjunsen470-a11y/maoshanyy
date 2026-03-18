import { assetPaths } from './assetPaths';

// 首页数据
export const homeData = {
  // Hero区域
  hero: {
    title: '茅山深处，安享山居生活',
    subtitle: '茅山风景区内的康养生活社区',
    description: '茅山颐园位于茅山腹地，约1700亩山居园林将居所、医院、书院与日常服务有序布局于同一园区之中，让长者住得安心，也让家属更易放心。',
    ctaPrimary: '了解园区',
    ctaSecondary: '预约参观',
    backgroundImage: assetPaths.mainEntranceAerial,
    panelImage: assetPaths.gardenPavilionLake,
    panelImageAlt: '茅山颐园康养小镇湖畔亭台实景，适合长者散步休憩的山居环境',
    highlights: ['生态环境宜人', '居住舒适从容', '医疗照护便利'],
    stats: [
      { value: '1700亩', label: '山居园区' },
      { value: '44万㎡', label: '宽敞园区空间' },
      { value: '91.6%', label: '森林覆盖率' },
    ],
  },
  
  // 核心价值
  values: [
    {
      id: 1,
      title: '生态环境',
      description: '山林步道、湖畔园林与四季景色相伴其间，日常散步与休憩都更为舒适。',
      icon: 'Trees',
      image: assetPaths.scenicLandscapeAerial4,
      imageAlt: '茅山颐园康养小镇山林景观航拍，展示适合长者休养的自然环境',
    },
    {
      id: 2,
      title: '居住环境',
      description: '苏式院落结合适老化起居细节，兼顾居住舒适度与邻里之间的陪伴感。',
      icon: 'Home',
      image: assetPaths.residentialVillaExterior,
      imageAlt: '茅山颐园康养小镇院落住宅外景，展示适合长者居住的花园洋房',
    },
    {
      id: 3,
      title: '医疗照护',
      description: '园区内配有医院、健康管理与护理照护安排，居住期间更具安心感。',
      icon: 'HeartPulse',
      image: assetPaths.hospitalAerial,
      imageAlt: '茅山颐园康养小镇江南医院鸟瞰，展示医养结合的配套环境',
    },
    {
      id: 4,
      title: '生活配套',
      description: '书院、水街与文娱空间均位于园区之中，日常生活更充实，也更为便利。',
      icon: 'BookOpen',
      image: assetPaths.waterStreetDay,
      imageAlt: '茅山颐园康养小镇商业水街实景，展示长者与家属都能使用的日常配套',
    },
  ],
  
  // 项目概览
  overview: {
    title: '园区概况',
    description: '茅山颐园位于国家5A级茅山旅游度假区内，居住、看诊、活动、用餐与日常散步均可在同一园区内完成。对许多家庭而言，这样的布局更为省心，也更适合长期居住。',
    stats: [
      { value: '1700', unit: '亩', label: '园区占地' },
      { value: '44', unit: '万㎡', label: '可用空间' },
      { value: '0.34', unit: '', label: '低密容积率' },
    ],
    image: assetPaths.courtyardAerial2,
  },

  projectStrength: {
    title: '环境之外，更重要的是居住安心',
    subtitle: '安心基础',
    description: '许多家庭初次了解养老社区时，往往会先关注环境，最终仍会回到几项更实际的判断：居住是否舒适、就医是否便利、日常是否充实，以及后续照护能否顺利衔接。',
    metrics: [
      {
        value: '182项',
        label: '照料与健康服务',
        detail: '涵盖生活照料、健康管理、康复训练、膳食营养与日常关怀，为长期居住提供更稳妥的支持。',
      },
      {
        value: '800张',
        label: '医院床位配置',
        detail: '江南医院具备较为完善的床位与诊疗安排，日常看诊与检查更为便利。',
      },
      {
        value: '2.2万㎡',
        label: '文娱活动空间',
        detail: '卿舸书院可承载学习、运动、社交与兴趣活动，丰富日常生活内容。',
      },
      {
        value: '2025',
        label: '案例入选记录',
        detail: '园区曾入选公开案例，可为您和家人的了解与判断提供更多参考。',
      },
    ],
    gallery: [
      {
        src: assetPaths.mainEntranceAerial,
        alt: '茅山颐园康养小镇主入口鸟瞰，展示山居园区整体风貌',
        objectPosition: 'right center',
      },
      { src: assetPaths.hospitalAerial, alt: '茅山颐园康养小镇江南医院鸟瞰，展示医养结合配套环境' },
      { src: assetPaths.waterStreetDay, alt: '茅山颐园康养小镇商业水街实景，展示长者日常休闲与生活配套' },
    ],
  },

  // 山居氛围
  atmosphere: {
    title: '山居生活氛围',
    subtitle: '山居日常',
    description: '这里所呈现的，不只是适合参观的环境，更是一种可以长期居住、从容适应的山居生活方式。',
    paragraphs: [
      '清晨的树影、薄雾与步道，使园区呈现出安静而舒缓的节奏。院墙、湖面与建筑之间的关系恰到好处，人在其中也会自然放松下来。',
      '真正舒适的居住环境，往往并非依赖某一项格外醒目的设施，而是开窗、散步、用餐与休息等日常细节都能顺畅自然地展开。',
      '关于空气、景观与实际居住感受，我们仍建议您实地到访体验。文字可以提供概况，现场感受会更加准确。',
    ],
    notes: [
      {
        title: '景观融入日常',
        description: '从院落到临湖空间，景观并非短暂停留的点缀，而是日常生活中的长期陪伴。',
      },
      {
        title: '舒适来自细节',
        description: '树影、风声、开阔步道与可停留的户外空间，共同构成更宜人的日常环境。',
      },
      {
        title: '安心感的来源',
        description: '不仅在于环境观感，更在于居住轻松、起居便利，以及家属到访时的踏实感受。',
      },
    ],
  },

  serviceMatrix: {
    title: '医疗、居住、活动与日常生活相互衔接',
    subtitle: '住下来常会关心的几件事',
    description: '园区将医疗、照护、养身、活动与日常生活集中于同一空间内，使长期居住所需的各项安排更加顺畅。',
    items: [
      {
        title: '医',
        heading: '医院与健康管理',
        description: '医院和健康管理都在园区里，平时检查、看诊会更方便。',
      },
      {
        title: '养',
        heading: '持续照护支持',
        description: '从住得自在到需要更多照护，前后能更平顺地接上。',
      },
      {
        title: '境',
        heading: '山居环境相伴',
        description: '茅山的山水和人文气息，会让日子更安静，也更容易慢下来。',
      },
      {
        title: '乐',
        heading: '文娱活动充实',
        description: '书画、观影、健身和社交活动都能参加，平时不会觉得单调。',
      },
      {
        title: '居',
        heading: '居住安排完善',
        description: '院落、洋房和适老化细节放在一起，住着会更顺手，也更有归家的感觉。',
      },
    ],
  },
  
  // 模块预览
  previews: [
    {
      id: 'forest',
      title: '森林康养',
      subtitle: '山林环境',
      description: '山林步道与湖畔园林相伴其间，能够更直观地展现这里安静、舒缓的居住氛围。',
      features: ['森林覆盖91.6%', '空气清透', '四季景色都在身边'],
      link: '/forest-wellness',
      image: assetPaths.scenicLandscapeAerial3,
      imageAlt: '茅山颐园康养小镇山林与湖景实景，展示适合长者疗养的自然环境',
      reverse: false,
    },
    {
      id: 'living',
      title: '居住环境',
      subtitle: '舒适居住',
      description: '健宾楼和逸心园各有不同住感，但共同点都是安静、顺手，也更照顾长者日常起居。',
      features: ['健宾楼', '逸心园', '适老设计'],
      link: '/living',
      image: assetPaths.residentialVillaExterior,
      imageAlt: '茅山颐园康养小镇住宅外景，展示适合老年人之家式安心居住的院落环境',
      reverse: true,
    },
    {
      id: 'medical',
      title: '医疗照护',
      subtitle: '医疗支持',
      description: '住在这里，安心不只来自环境，也来自身边就有医院、健康管理和护理照护。',
      features: ['综合医院体系', '健康管理', '医保定点'],
      link: '/medical-care',
      image: assetPaths.hospitalEntrance,
      imageAlt: '茅山颐园康养小镇江南医院入口实景，展示医养结合与长者照护配套',
      reverse: false,
    },
    {
      id: 'amenities',
      title: '生活配套',
      subtitle: '日常配套',
      description: '书院、餐厅和休闲空间都在园区里，平时想活动、吃饭、和朋友坐坐都方便。',
      features: ['卿舸书院', '玉膳房', '活动休闲空间'],
      link: '/amenities',
      image: assetPaths.calligraphyRoom3,
      imageAlt: '茅山颐园康养小镇书院活动空间，展示长者日常文娱与社交场景',
      reverse: true,
    },
  ],
  
  // 实景图集预览
  gallery: {
    title: '实景展示',
    images: [
      { src: assetPaths.mainEntranceAerial, alt: '茅山颐园康养小镇园区中轴鸟瞰，展示整体山居布局' },
      { src: assetPaths.gardenPavilionLake, alt: '茅山颐园康养小镇湖畔亭台景观，展示适合长者散步休憩的环境' },
      { src: assetPaths.residentialVillaExterior, alt: '茅山颐园康养小镇苏式院墅外观，展示老年人之家式温和居住氛围' },
      { src: assetPaths.hospitalAerial, alt: '茅山颐园康养小镇江南医院鸟瞰，展示医养结合配套' },
      { src: assetPaths.calligraphyRoom4, alt: '茅山颐园康养小镇书画活动空间，展示长者文娱日常' },
      { src: assetPaths.waterStreetDay, alt: '茅山颐园康养小镇商业水街实景，展示家属来访时可体验的生活配套' },
    ],
  },
  
  // 咨询转化
  contact: {
    title: '欢迎预约参观',
    subtitle: '通过实地参观或短住体验，您会更直观地了解这里的环境、居住感受与日常节奏。',
    cta: '预约参观',
  },
};
