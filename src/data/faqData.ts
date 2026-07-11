import { assetPaths } from './assetPaths';

export interface FAQLink {
  title: string;
  url: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  relatedLinks?: FAQLink[];
}

export interface FAQCategory {
  id: string;
  title: string;
  description: string;
  questions: FAQItem[];
}

export const faqData = {
  hero: {
    title: '常见问题',
    subtitle: '入住与参观答疑',
    description: '把家属最常问的入住、医疗、日常生活和参观问题放在一起，方便您先看看，也方便和家人商量。',
    image: assetPaths.gardenCourtyardEvening,
    highlights: ['入住模式', '医疗照护', '生活配套', '预约参观'],
  },
  intro: {
    title: '先把关键问题问清楚，再决定是否来园',
    description: '对很多家庭来说，最要紧的不只是环境漂不漂亮，而是住得习不习惯、照护能不能接上、家人来探望方不方便。这里先把常问的问题放在一起。',
  },
  categories: [
    {
      id: 'mode',
      title: '入住与模式',
      description: '可先了解园区生活方式，再判断是否适合自己和家人。',
      questions: [
        {
          id: 'mode-1',
          question: '茅山颐园更像养老院，还是更像一个康养社区？',
          answer: '茅山颐园更接近可长期生活的康养社区，不只是传统意义上的养老院。居住空间、医院、活动空间和日常配套集中布局，生活方式更接近日常社区。',
          relatedLinks: [{ title: '查看园区概览', url: '/about' }],
        },
        {
          id: 'mode-2',
          question: 'AAC 和 CCRC，大致可以怎么理解？',
          answer: 'AAC 更偏向身体状态较好阶段的自主生活，CCRC 更重视后续照护连续性。两者结合可兼顾当前居住体验与未来照护衔接。',
          relatedLinks: [{ title: '查看居住环境', url: '/living' }],
        },
      ],
    },
    {
      id: 'medical',
      title: '医疗与照护',
      description: '很多家庭最挂心的，其实还是住下以后，看病和照护方不方便。',
      questions: [
        {
          id: 'medical-1',
          question: '园区内的医疗支持主要由哪些部分构成？',
          answer: '主要包括江南医院、健康管理中心和护理照护安排。园区不仅环境安静，也能为日常看诊、健康管理和基础照护提供支持。',
          relatedLinks: [{ title: '查看医疗照护', url: '/medical-care' }],
        },
        {
          id: 'medical-2',
          question: '“小病不出园，重病有绿色通道”大概意味着什么？',
          answer: '日常常见健康问题可在园区内先行处理；如遇更复杂情况，可进一步衔接后续就医资源。具体流程建议来园时详细咨询。',
          relatedLinks: [{ title: '预约参观', url: '/contact' }],
        },
      ],
    },
    {
      id: 'life',
      title: '配套与日常生活',
      description: '长期居住体验与日常配套、活动安排和生活便利度密切相关。',
      questions: [
        {
          id: 'life-1',
          question: '除了居住和医疗，平时在园区里能做些什么？',
          answer: '平时可参与书院活动、观影、书画、健身、游泳、茶叙交流等，园区内也配有餐厅和水街，满足日常生活与社交需求。',
          relatedLinks: [{ title: '查看生活配套', url: '/amenities' }],
        },
        {
          id: 'life-2',
          question: '森林康养在这里更多是概念还是能真实感受到的环境？',
          answer: '森林康养并非单一景点，而是由步道、园林、院落和山水共同构成的整体环境。建议实地参观，以判断是否符合个人生活节奏。',
          relatedLinks: [{ title: '查看森林康养', url: '/forest-wellness' }],
        },
      ],
    },
    {
      id: 'visit',
      title: '参观与交通',
      description: '很多事看照片说不清，亲自来一趟会更踏实。',
      questions: [
        {
          id: 'visit-1',
          question: '如何预约参观或体验？',
          answer: '您可以通过电话、微信或网站咨询表单预约来园。园区提供 2 天 1 夜体验安排，具体时间、内容和费用以实际沟通为准。',
          relatedLinks: [{ title: '预约参观', url: '/contact' }],
        },
        {
          id: 'visit-2',
          question: '从南京或周边城市过去方便吗？',
          answer: '整体来说还算方便，自驾、高铁和地铁换乘都可以考虑。具体方不方便，还得看您从哪座城市出发，以及家人以后探望的频率。',
          relatedLinks: [{ title: '查看园区概览', url: '/about' }],
        },
      ],
    },
  ] as FAQCategory[],
};
