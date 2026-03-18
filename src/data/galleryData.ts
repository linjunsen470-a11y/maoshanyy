import { assetPaths } from './assetPaths';

// 实景图集页数据
export const galleryData = {
  hero: {
    title: '实景图集',
    subtitle: 'Gallery',
    description: '用镜头记录茅山颐园的每一处美好',
    image: assetPaths.aerialForestNight,
    highlights: ['园区景观', '居住空间', '医养生活'],
  },
  
  // 分类
  categories: [
    { id: 'all', name: '全部' },
    { id: 'landscape', name: '园区景观' },
    { id: 'living', name: '居住空间' },
    { id: 'medical', name: '医养配套' },
    { id: 'amenities', name: '配套生活' },
    { id: 'forest', name: '森林环境' },
  ],
  
  // 图片
  images: [
    // 园区景观
    {
      src: assetPaths.aerialPark,
      alt: '园区全景',
      category: 'landscape',
    },
    {
      src: assetPaths.lake1,
      alt: '园林景观',
      category: 'landscape',
    },
    {
      src: assetPaths.lake2,
      alt: '水景',
      category: 'landscape',
    },
    {
      src: assetPaths.environmentFacility,
      alt: '园区步道',
      category: 'landscape',
    },
    {
      src: assetPaths.courtyard,
      alt: '庭院景观',
      category: 'landscape',
    },
    {
      src: assetPaths.communityStreet,
      alt: '街巷空间',
      category: 'landscape',
    },
    
    // 居住空间
    {
      src: assetPaths.room1,
      alt: '标准间',
      category: 'living',
    },
    {
      src: assetPaths.room2,
      alt: '卧室',
      category: 'living',
    },
    {
      src: assetPaths.room3,
      alt: '套房客厅',
      category: 'living',
    },
    {
      src: assetPaths.room4,
      alt: '阳台景观',
      category: 'living',
    },
    {
      src: assetPaths.yixinGate,
      alt: '逸心园归家入口',
      category: 'living',
    },
    {
      src: assetPaths.yixinyuanExterior,
      alt: '逸心园外立面',
      category: 'living',
    },
    
    // 医养配套
    {
      src: assetPaths.hospitalExterior,
      alt: '江南医院外观',
      category: 'medical',
    },
    {
      src: assetPaths.hall1,
      alt: '医疗设施',
      category: 'medical',
    },
    {
      src: assetPaths.nursingHomeExterior,
      alt: '护理站',
      category: 'medical',
    },
    {
      src: assetPaths.medicalLounge,
      alt: '医疗休息区',
      category: 'medical',
    },
    
    // 配套生活
    {
      src: assetPaths.restaurant,
      alt: '玉膳房餐厅',
      category: 'amenities',
    },
    {
      src: assetPaths.cinema,
      alt: '茅山影院',
      category: 'amenities',
    },
    {
      src: assetPaths.swimmingPool,
      alt: '游泳馆',
      category: 'amenities',
    },
    {
      src: assetPaths.fitnessRoom,
      alt: '健身房',
      category: 'amenities',
    },
    {
      src: assetPaths.hall3,
      alt: '多功能厅',
      category: 'amenities',
    },
    {
      src: assetPaths.communityMarket,
      alt: '社区生活场景',
      category: 'amenities',
    },
    
    // 森林环境
    {
      src: assetPaths.forestMist,
      alt: '森林',
      category: 'forest',
    },
    {
      src: assetPaths.forestTrees,
      alt: '山林',
      category: 'forest',
    },
    {
      src: assetPaths.forestSunlight,
      alt: '森林步道',
      category: 'forest',
    },
    {
      src: assetPaths.forestWalk1,
      alt: '林间小径',
      category: 'forest',
    },
    {
      src: assetPaths.forestOxygenBar,
      alt: '山景',
      category: 'forest',
    },
    {
      src: assetPaths.winterLiving,
      alt: '冬日森林',
      category: 'forest',
    },
  ],
};
