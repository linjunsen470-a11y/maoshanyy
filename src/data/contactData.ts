import { assetPaths } from './assetPaths';

// 咨询联系页数据
export const contactData = {
  hero: {
    title: '咨询联系',
    subtitle: 'Contact Us',
    description: '欢迎来园参观，亲自感受山居环境、居住空间与医养配套。',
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
    description: '公司针对南京高知长者，组织2天1夜参观体验游，限前100名参观者。',
    price: '118',
    unit: '元/人',
    note: '夫妻优先',
    features: [
      '园区参观',
      '居住体验',
      '餐饮品尝',
      '设施体验',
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
        answer: '2天1夜参观体验包含园区参观、居住体验、餐饮品尝、设施体验等，让您全面了解茅山颐园。',
      },
      {
        question: '入住需要哪些条件？',
        answer: '入住需提前预约，我们会根据您的情况进行评估，确保能够提供适合的服务。',
      },
      {
        question: '医疗保障如何？',
        answer: '园区内有江南医院提供医疗保障，小病不出园，重病有绿色通道，是医保定点单位。',
      },
    ],
  },
};
