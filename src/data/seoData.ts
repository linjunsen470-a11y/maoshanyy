export const defaultSEO = {
  siteUrl: 'https://www.maoshanyiyuan.com',
  siteName: '茅山颐园',
  defaultImage: '/images/project/aerial_view_main_entrance.jpg',
};

export const pageSEO = {
  home: {
    title: '茅山颐园 - 茅山里的山居养老生活',
    description: '茅山颐园位于江苏常州金坛茅山旅游度假区，约1700亩山居园林，让长者住得安心，也让家属来看望和了解都更方便。',
    keywords: '茅山颐园,森林康养,康养社区,医养结合,茅山养老,金坛养老,江苏养老社区',
    ogImage: '/images/project/aerial_view_main_entrance.jpg',
  },
  about: {
    title: '园区概览 - 茅山颐园的环境与日常',
    description: '了解茅山颐园的位置、居住环境、生活配套与周边资源，更从容地判断这里是否适合长住。',
    keywords: '茅山颐园介绍,康养小镇,养老社区,金坛养老,茅山养老',
    ogImage: '/images/project/aerial_view_township_panorama.jpg',
  },
  forestWellness: {
    title: '森林康养 - 茅山山林环境与四季景色',
    description: '山林步道、湖畔园林和低密院落都在身边，让茅山颐园的日子慢一点、安静一点，也更适合休养。',
    keywords: '森林康养,茅山森林,山居环境,负氧离子,康养环境',
    ogImage: '/images/project/scenic_landscape_aerial_crop4.jpg',
  },
  living: {
    title: '居住环境 - 房型、院落与起居细节',
    description: '了解茅山颐园的健宾楼、逸心园与不同房型，感受这里的居住氛围与适老化细节。',
    keywords: '养老居住,适老化住宅,花园洋房,苏式院落,康养居住',
    ogImage: '/images/project/residential_villa_exterior.jpg',
  },
  medicalCare: {
    title: '医疗照护 - 园区医院与照护安排',
    description: '从江南医院到护理照护安排，了解茅山颐园如何让长者入住后就医更便利、生活更安心。',
    keywords: '医养结合,江南医院,健康管理,护理照护,养老医疗配套',
    ogImage: '/images/project/jiangnan_hospital_aerial.jpg',
  },
  amenities: {
    title: '生活配套 - 日常起居与休闲空间',
    description: '书院、餐厅、水街和活动空间都在园区里，让日常生活更有内容，也更有人气。',
    keywords: '养老社区配套,卿舸书院,商业水街,养老文娱,养老餐饮',
    ogImage: '/images/project/commercial_water_street_day.jpg',
  },
  gallery: {
    title: '实景展示 - 茅山颐园园区与房间实拍',
    description: '通过实景照片了解茅山颐园的园区、院落、房间、医院与活动空间，更容易形成直观印象。',
    keywords: '茅山颐园图片,康养社区实景,园区实拍,医养社区照片',
    ogImage: '/images/project/courtyard_aerial_view_crop4.jpg',
  },
  faq: {
    title: '常见问题 - 入住、参观与照护答疑',
    description: '把入住、医疗、配套和参观中最常问的问题先放在一起，方便您和家人提前看看。',
    keywords: '养老社区常见问题,康养社区问答,医养结合问答,养老社区咨询',
    ogImage: '/images/project/garden_courtyard_evening.jpg',
  },
  contact: {
    title: '预约参观 - 前往茅山颐园实地了解',
    description: '您可以通过电话、微信或在线表单预约参观，实地了解茅山颐园的环境、房间与日常生活。',
    keywords: '茅山颐园预约,康养社区参观,养老社区咨询,金坛养老咨询',
    ogImage: '/images/project/garden_pavilion_lake.jpg',
  },
} as const;

export const structuredDataTemplates = {
  website: {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: defaultSEO.siteName,
    url: defaultSEO.siteUrl,
  },
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: '茅山颐园',
    alternateName: '江苏默元养老服务管理有限公司',
    url: defaultSEO.siteUrl,
    logo: `${defaultSEO.siteUrl}/images/brand-logo.png`,
    description: '位于茅山旅游度假区的山居养老生活社区',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+86-136-6238-5371',
      contactType: '来园咨询',
      availableLanguage: ['zh-CN'],
    },
  },
  localBusiness: {
    '@context': 'https://schema.org',
    '@type': 'RetirementCommunity',
    name: '茅山颐园康养社区',
    description: '位于茅山旅游度假区，提供居住、看诊支持和日常活动空间的山居养老生活社区。',
    url: defaultSEO.siteUrl,
    telephone: '+86-136-6238-5371',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '茅山风景区',
      addressLocality: '金坛区',
      addressRegion: '江苏省常州市',
      addressCountry: 'CN',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: '森林康养', value: true },
      { '@type': 'LocationFeatureSpecification', name: '医养配套', value: true },
      { '@type': 'LocationFeatureSpecification', name: '品质居住', value: true },
      { '@type': 'LocationFeatureSpecification', name: '配套生活', value: true },
    ],
  },
  breadcrumb: (items: Array<{ name: string; url: string }>) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${defaultSEO.siteUrl}${item.url}`,
    })),
  }),
  faqPage: (questions: Array<{ question: string; answer: string }>) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }),
};

export function buildStructuredData(options?: {
  breadcrumbItems?: Array<{ name: string; url: string }>;
  extra?: object[];
}) {
  const items: object[] = [
    structuredDataTemplates.website,
    structuredDataTemplates.organization,
    structuredDataTemplates.localBusiness,
  ];

  if (options?.breadcrumbItems?.length) {
    items.push(structuredDataTemplates.breadcrumb(options.breadcrumbItems));
  }

  if (options?.extra?.length) {
    items.push(...options.extra);
  }

  return items;
}
