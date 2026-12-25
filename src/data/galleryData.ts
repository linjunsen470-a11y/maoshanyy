import { assetPaths } from './assetPaths';

// 实景图集页数据
export const galleryData = {
  hero: {
    title: '实景展示',
    subtitle: '园区实景照片',
    description: '如果您希望更直观地了解园区环境与居住氛围，可以先从这些实景照片开始。',
    image: assetPaths.lake3,
    highlights: ['园区景观', '院墅居住', '医养生活', '书院水街'],
  },
  
  // 分类
  categories: [
    { id: 'all', name: '全部' },
    { id: 'landscape', name: '园区景观' },
    { id: 'architecture', name: '建筑院落' },
    { id: 'living', name: '居住空间' },
    { id: 'medical', name: '医疗照护' },
    { id: 'amenities', name: '生活配套' },
  ],
  
  // 图片
  images: [
    // 园区景观
    {
      src: assetPaths.parkAerial,
      alt: '园区中轴与院落群鸟瞰',
      category: 'landscape',
    },
    {
      src: assetPaths.lake2,
      alt: '湖畔园林与沿岸建筑',
      category: 'landscape',
    },
    {
      src: assetPaths.lake1,
      alt: '临水亭台与山林',
      category: 'landscape',
    },
    {
      src: assetPaths.forestLandscape2,
      alt: '园林水岸步道',
      category: 'landscape',
    },
    {
      src: assetPaths.gardenWalk,
      alt: '园林步道与廊亭',
      category: 'landscape',
    },
    {
      src: assetPaths.view1,
      alt: '园区与茅山远景',
      category: 'landscape',
    },

    // 建筑院落
    {
      src: assetPaths.forestWalk2,
      alt: '中式庭院入口',
      category: 'architecture',
    },
    {
      src: assetPaths.yixinyuanExterior,
      alt: '苏式院墅外立面',
      category: 'architecture',
    },
    {
      src: assetPaths.courtyard,
      alt: '庭院绿植与休息区',
      category: 'architecture',
    },
    {
      src: assetPaths.eveningGate,
      alt: '暮色中的园区建筑',
      category: 'architecture',
    },

    // 居住空间
    {
      src: assetPaths.room1,
      alt: '标准间实景',
      category: 'living',
    },
    {
      src: assetPaths.room2,
      alt: '卧室实景',
      category: 'living',
    },
    {
      src: assetPaths.room3,
      alt: '套房客厅',
      category: 'living',
    },
    {
      src: assetPaths.room4,
      alt: '大床房实景',
      category: 'living',
    },
    
    // 医养配套
    {
      src: assetPaths.hospitalAerial,
      alt: '江南医院鸟瞰',
      category: 'medical',
    },
    {
      src: assetPaths.hospitalEntrance,
      alt: '江南医院入口',
      category: 'medical',
    },
    {
      src: assetPaths.hospitalGardenPond,
      alt: '医院庭院景观',
      category: 'medical',
    },
    {
      src: assetPaths.nursingHomeExterior,
      alt: '护理院外景',
      category: 'medical',
    },
    
    // 配套生活
    {
      src: assetPaths.waterStreetDay,
      alt: '商业水街实景',
      category: 'amenities',
    },
    {
      src: assetPaths.fitnessRoom,
      alt: '健身房与运动器材',
      category: 'amenities',
    },
    {
      src: assetPaths.swimmingPool,
      alt: '游泳馆实景',
      category: 'amenities',
    },
    {
      src: assetPaths.banquetHall,
      alt: '宴会厅与舞台',
      category: 'amenities',
    },
    {
      src: assetPaths.cinema,
      alt: '影院配套',
      category: 'amenities',
    },
    {
      src: assetPaths.restaurant,
      alt: '玉膳房餐厅',
      category: 'amenities',
    },
  ],
};
