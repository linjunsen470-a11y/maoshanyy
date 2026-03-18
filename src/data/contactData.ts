import { assetPaths } from './assetPaths';

// 咨询联系页数据
export const contactData = {
  hero: {
    title: '预约参观',
    subtitle: '电话与微信均可联系',
    description: '欢迎您来园参观，亲自看看环境、房间和配套，再慢慢判断这里适不适合自己或家人。',
    image: assetPaths.lake3,
    highlights: ['电话预约', '微信联系', '2天1夜体验游'],
  },
  
  // 联系方式
  contact: {
    title: '来园方式',
    planner: {
      title: '接待联系人',
      name: '林先生',
      phone: '136-6238-5371',
      phoneRaw: '13662385371',
      wechat: '扫码添加微信',
    },
    address: {
      title: '园区地址',
      full: '江苏省常州市金坛区茅山风景区',
      note: '导航搜索"茅山颐园"',
      mapImage: assetPaths.locationMap,
      mapAlt: '茅山颐园康养小镇来园路线示意图，方便长者家属预约参观',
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
        description: '可先到金坛，再换乘公交前往园区',
        detail: '公交 252、252A 可到园区门口附近',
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
    title: '预约参观',
    subtitle: '2天1夜参观体验游',
    description: '园区提供到访参观和短住体验，方便您把环境、住感和配套都看得更仔细一些。',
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
    description: '把这次来园当作一次认真看看未来生活的机会，会比只看介绍更有帮助。',
    items: [
      {
        title: '先看看自己住着会不会舒服',
        description: '建议您在园区里多走一走，看看步道、庭院、水景和建筑之间的距离，感受一下自己是否喜欢这样的节奏。',
      },
      {
        title: '了解房间与起居细节',
        description: '比起只看图片，更建议您实际看看采光、动线、收纳和公共区域的衔接，这些往往最影响住下来的舒适度。',
      },
      {
        title: '把问题都问清楚',
        description: '关于配套、服务、参观流程和入住安排，都可以在到访时慢慢问清楚，不着急下决定。',
      },
    ],
  },
  
  // 表单
  form: {
    title: '留下联系方式',
    description: '您留下电话后，我们会尽快和您联系',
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
    submit: '提交信息',
    note: '提交后我们会尽快和您联系',
  },
  
  // 常见问题
  faq: {
    title: '常见问题',
    items: [
      {
        question: '如何预约参观？',
        answer: '您可以通过电话、微信或填写表单预约参观，我们会尽快和您确认时间与到访安排。',
      },
      {
        question: '参观体验包含哪些内容？',
        answer: '一般会围绕园区参观、房间了解、餐饮体验和配套感受来安排，具体内容以预约沟通为准。',
      },
      {
        question: '入住需要哪些条件？',
        answer: '入住需要提前预约。更建议您先结合自己的生活需求、家人的意见和实地感受，再和园区沟通后续安排。',
      },
      {
        question: '医疗保障如何？',
        answer: '园区内有江南医院，平时看诊会方便很多；如果遇到更需要重视的情况，也有绿色通道可以衔接，医院同时是医保定点单位。',
      },
    ],
  },
};
