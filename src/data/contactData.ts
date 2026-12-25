import { assetPaths } from './assetPaths';

// 咨询联系页数据
export const contactData = {
  hero: {
    title: '预约参观',
    subtitle: '电话与微信均可联系',
    description: '欢迎预约来园参观，实地了解园区环境、居住房间、生活配套与服务安排。',
    image: assetPaths.lake3,
    highlights: ['电话预约', '微信联系', '2天1夜体验游'],
  },

  // 联系方式
  contact: {
    title: '来园方式',
    planner: {
      title: '接待联系人',
      name: '谭小姐',
      phone: '184-5260-2316',
      phoneRaw: '18452602316',
      wechat: '扫码添加微信',
    },
    address: {
      title: '园区地址',
      full: '江苏省常州市金坛区茅山风景区',
      note: '导航搜索"茅山颐园"',
      mapImage: assetPaths.locationMap,
      mapAlt: '茅山颐园来园路线示意图',
    },
  },

  // 交通指南
  transportation: {
    title: '交通指南',
    methods: [
      {
        icon: 'Bus',
        title: '来园班车',
        description: '每月约7班次往返（有偿）',
        detail: '乘车地点：公司楼下',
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
        description: '乘坐 S6 至句容地铁站下',
        detail: '车站至园区可提供有偿接驳服务',
      },
      {
        icon: 'Car',
        title: '自驾',
        description: '可自驾前往园区',
        detail: '导航搜索"茅山颐园"',
      },
    ],
  },

  // 参观体验
  visit: {
    title: '2天1夜参观体验游',
    description: '园区提供到访参观与短住体验，便于您系统了解居住环境、生活配套及服务内容。',
    price: '118',
    unit: '元/人',
    note: '具体安排与费用请以预约沟通为准',
    features: ['园区参观', '居住体验', '餐饮品尝', '设施体验'],
  },

  visitGuide: {
    title: '来园参观前建议关注',
    description: '实地参观有助于更全面地评估环境、居住体验与服务是否符合长期生活需求。',
    items: [
      {
        title: '关注居住舒适度',
        description: '建议实地查看园区步道、庭院、水景及建筑布局，评估日常活动是否便利舒适。',
      },
      {
        title: '了解房间与起居细节',
        description: '建议重点了解房间采光、动线、收纳空间以及公共区域衔接情况。',
      },
      {
        title: '提前沟通重点问题',
        description: '到访时可就配套服务、参观流程、费用说明及入住安排进行详细沟通。',
      },
    ],
  },
};
