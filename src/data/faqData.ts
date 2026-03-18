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
      description: '先看看这里过的是什么样的日子，再判断适不适合自己和家人。',
      questions: [
        {
          id: 'mode-1',
          question: '茅山颐园更像养老院，还是更像一个康养社区？',
          answer: '如果说得直白一点，它更像一处可以长期生活的康养社区，而不只是传统意义上的养老院。住的地方、医院、活动空间和日常配套都在一起，日子会更像平常过日子。',
          relatedLinks: [{ title: '查看园区概览', url: '/about' }],
        },
        {
          id: 'mode-2',
          question: 'AAC 和 CCRC，大致可以怎么理解？',
          answer: '简单来说，AAC 更偏向身体状态还不错时的自在生活，CCRC 则更重视以后照护上的连续性。放在一起看，就是既照顾眼下住得舒不舒服，也为以后多留一份余地。',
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
          answer: '目前能看到的主要包括江南医院、健康管理中心和护理照护安排。也就是说，这里不只是环境安静，平时看诊、健康管理和基础照护也都有依靠。',
          relatedLinks: [{ title: '查看医疗照护', url: '/medical-care' }],
        },
        {
          id: 'medical-2',
          question: '“小病不出园，重病有绿色通道”大概意味着什么？',
          answer: '可以理解成，平时一些常见的小问题在园区里就能先处理；如果遇到更复杂的情况，也会更快衔接后续就医。具体细节，还是建议您来园时再问得更细一点。',
          relatedLinks: [{ title: '预约参观', url: '/contact' }],
        },
      ],
    },
    {
      id: 'life',
      title: '配套与日常生活',
      description: '能不能住得久，常常就看每天的日子会不会太闷。',
      questions: [
        {
          id: 'life-1',
          question: '除了居住和医疗，平时在园区里能做些什么？',
          answer: '平时可以去书院活动、看电影、练字、健身、游泳、喝茶聊天，园区里也有餐厅和水街。换句话说，这里不只是住下来，更像是在好好过日子。',
          relatedLinks: [{ title: '查看生活配套', url: '/amenities' }],
        },
        {
          id: 'life-2',
          question: '森林康养在这里更多是概念还是能真实感受到的环境？',
          answer: '它不是单独拎出来的一个景点，而是步道、园林、院落和山水一起带来的整体感觉。您来走一走、坐一坐，通常很快就能知道自己喜不喜欢这种节奏。',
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
          answer: '您可以通过电话、微信或网站咨询表单预约来园。园区也提供 2 天 1 夜体验安排，具体时间、内容和费用以实际沟通为准。',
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
