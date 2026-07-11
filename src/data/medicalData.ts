import { assetPaths } from './assetPaths';

// 医养配套页数据
export const medicalData = {
  hero: {
    title: '医疗照护',
    subtitle: '医疗支持与照护安排',
    description: '对许多家庭而言，居住之后的就医便利性与照护衔接能力，往往是判断是否安心的重要因素。',
    image: assetPaths.hospitalAerial,
    highlights: ['约13-16亿元投资', '综合医院体系', '小病不出园'],
  },
  
  // 江南医院
  jiangnanHospital: {
    title: '江南医院',
    subtitle: '就在园区里',
    description: '江南医院就在园区里，平时看诊、检查和日常健康管理都会更方便一些。',
    features: [
      { label: '总投资', value: '13-16', unit: '亿元' },
      { label: '床位安排', value: '800', unit: '张' },
      { label: '规划标准', value: '三级综合', unit: '' },
    ],
    services: [
      '日常医疗保障',
      '小病不出园',
      '突发疾病及时处理',
      '重病就医绿色通道',
    ],
    images: [
      { src: assetPaths.hospitalAerial, alt: '茅山颐园康养小镇江南医院鸟瞰，展示医养结合医院环境' },
      { src: assetPaths.hospitalEntrance, alt: '茅山颐园康养小镇江南医院入口实景，展示长者就诊更方便的配套' },
      { src: assetPaths.hospitalGardenPond, alt: '茅山颐园康养小镇江南医院庭院景观，展示温和整洁的医疗环境' },
    ],
  },
  
  // 健康管理
  healthManagement: {
    title: '健康管理',
    description: '除了看诊，园区也很看重平时的健康管理，希望很多事能早一点发现、早一点照应。',
    principle: '遵循"预防为主，治疗为辅"原则',
    services: [
      {
        title: '健康档案',
        description: '免费建立个人健康档案，全面记录健康状况',
        icon: 'FileText',
      },
      {
        title: '定期查房',
        description: '护士医生定期查房服务，及时关注健康变化',
        icon: 'Stethoscope',
      },
      {
        title: '健康评估',
        description: '定期健康评估，制定个性化健康管理方案',
        icon: 'ClipboardCheck',
      },
      {
        title: '预防保健',
        description: '预防为主，提供全面的保健指导',
        icon: 'Shield',
      },
    ],
  },
  
  // 桑榆堂护理院
  sangyutang: {
    title: '桑榆堂护理院',
    subtitle: '照护支持',
    description: '桑榆堂护理院与江南医院紧密相连，既方便日常护理，也让家属心里更踏实。',
    features: [
      '医保定点单位',
      '专业护理团队',
      '持证上岗',
      '亲情服务',
    ],
    services: [
      {
        title: '专业护理',
        description: '护理人员持证上岗，专业、正规',
        icon: 'UserCheck',
      },
      {
        title: '亲情服务',
        description: '以亲情为理念，责任到人的服务模式',
        icon: 'Heart',
      },
      {
        title: '生活照料',
        description: '全面的日常生活照料服务',
        icon: 'HandHelping',
      },
      {
        title: '康复护理',
        description: '专业的康复护理服务',
        icon: 'Activity',
      },
    ],
    image: assetPaths.nursingHomeExterior,
    imageAlt: '茅山颐园康养小镇桑榆堂护理院外景，展示长者照护与康复环境',
  },
  
  // 医疗保障
  medicalSecurity: {
    title: '长期居住的安心感',
    description: '园区希望通过医疗与照护支持提升长者居住安全感，并减轻家属顾虑。',
    items: [
      {
        title: '小病不出园',
        description: '园区内设医疗机构，日常小病无需外出就医',
        icon: 'Home',
      },
      {
        title: '及时处理',
        description: '突发疾病及时处理，第一时间获得医疗救治',
        icon: 'Clock',
      },
      {
        title: '绿色通道',
        description: '重病就医绿色通道，快速转诊至合作医院',
        icon: 'ArrowRight',
      },
      {
        title: '医保定点',
        description: '医保定点单位，享受医保报销政策',
        icon: 'CreditCard',
      },
    ],
  },
  
  // 安心承诺
  promise: {
    title: '我们想做到的事',
    description: '我们更看重的，不只是平时服务到位，也是在需要的时候有人及时回应。',
    promises: [
      '24小时医疗保障',
      '专业医护团队',
      '个性化健康管理',
      '紧急救援响应',
      '医保定点服务',
      '持续健康监测',
    ],
  },
};
