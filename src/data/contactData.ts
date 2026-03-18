import { assetPaths } from './assetPaths';

// 咨询联系页数据
export const contactData = {
  hero: {
    title: '咨询联系',
    subtitle: 'Contact Us',
    description: '欢迎来园参观，亲自感受山居环境、居住空间与配套氛围，再决定这是不是你想要的生活节奏。',
    image: assetPaths.lake3,
    highlights: ['电话咨询', '微信预约', '2天1夜体验游'],
  },
  
  // 联系方式
  contact: {
    title: '联系方式',
    planner: {
      title: '康养规划师',
      name: '林先生',
      phone: '136-6238-5371',
      phoneRaw: '13662385371',
      wechat: '扫码添加微信咨询',
    },
    address: {
      title: '项目地址',
      full: '江苏省常州市金坛区茅山风景区',
      note: '导航搜索"茅山颐园"',
      mapImage: assetPaths.locationMap,
    },
  },
  
  // 交通指南
  transportation: {
    title: '交通指南',
    methods: [
      {
        icon: 'Bus',
        title: '体验班车',
        description: '每月约7班次往返（有偿）',
        detail: '乘车地点：公司楼下',
      },
      {
        icon: 'Train',
        title: '高铁',
        description: '南京至金坛',
        detail: '坐公交车252、252A可直接到园区门口公交站',
      },
      {
        icon: 'Subway',
        title: '地铁',
        description: '坐S6到句容地铁站下',
        detail: '车站到园区有偿服务',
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
    title: '参观体验',
    subtitle: '2天1夜参观体验游',
    description: '园区提供到访参观与体验安排，方便你更完整地了解环境、空间与配套内容。',
    price: '118',
    unit: '元/人',
    note: '具体安排与费用请以预约沟通为准',
    features: [
      '园区参观',
      '居住体验',
      '餐饮品尝',
      '设施体验',
    ],
  },

  visitGuide: {
    title: '来园之前，可以先了解这些',
    description: '我们更鼓励把这次到访当作一次真实体验，而不是只看宣传材料。你可以把关注点放在环境、动线、生活节奏与自己的实际感受上。',
    items: [
      {
        title: '先看环境是否适合自己',
        description: '建议在园区里多走一走，看一看步道、庭院、水景与建筑之间的关系，感受自己是否喜欢这种山居尺度。',
      },
      {
        title: '再看空间是否住得舒服',
        description: '比起只看图片，更建议实际观察采光、动线、收纳和公共区域衔接，这些往往决定了长期停留时的真实感受。',
      },
      {
        title: '把问题都问清楚',
        description: '关于配套、服务、参观流程与入住安排，欢迎在到访或咨询时详细沟通，合适与否应建立在充分了解之后。',
      },
    ],
  },
  
  // 表单
  form: {
    title: '填写咨询信息',
    description: '留下您的联系方式，我们会尽快与您联系',
    fields: [
      {
        name: 'name',
        label: '姓名',
        type: 'text',
        placeholder: '请输入您的姓名',
        required: true,
      },
      {
        name: 'phone',
        label: '电话',
        type: 'tel',
        placeholder: '请输入您的联系电话',
        required: true,
      },
      {
        name: 'content',
        label: '咨询内容',
        type: 'textarea',
        placeholder: '请输入您想咨询的内容（选填）',
        required: false,
      },
    ],
    submit: '提交咨询',
    note: '提交后我们会尽快与您联系',
  },
  
  // 常见问题
  faq: {
    title: '常见问题',
    items: [
      {
        question: '如何预约参观？',
        answer: '您可以通过电话、微信或填写咨询表单预约参观，我们会安排专人为您服务。',
      },
      {
        question: '参观体验包含哪些内容？',
        answer: '参观体验通常会围绕园区参观、空间了解、餐饮与配套感受等内容展开，具体安排请以预约沟通为准。',
      },
      {
        question: '入住需要哪些条件？',
        answer: '入住需提前预约，建议先结合自身生活需求、家人意见与实际到访感受，再与园区沟通后续安排。',
      },
      {
        question: '医疗保障如何？',
        answer: '园区内有江南医院提供医疗保障，小病不出园，重病有绿色通道，是医保定点单位。',
      },
    ],
  },
};
