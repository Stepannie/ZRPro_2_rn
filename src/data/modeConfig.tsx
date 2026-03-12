import { Utils } from 'tuya-panel-kit';
import Dp from '@/dp';
import Strings from '@/i18n';
import Data from './index';
import { RecipeTimeModalType } from './enum';
import { humitityValueMap, hurricaneValueMap, microValueMap } from './mapDefine';

const { toFixed, partition } = Utils.CoreUtils;
const { maxToMin, fillMaxMin } = Data;
// 下面是依托答辩，我的建议是重写,这个代码已经改不动了,我建议你他妈立即重写！！！！！！！！
/**
 * 模式大类别配置
 */
const modeDataAll = ['steam', 'bake', 'air', 'stew', 'additional'];
/**
 * 每个大类下的模式配置
 */
const modeData: any = {
  steam: ['2', '3', '4'], //纯蒸、高温蒸
  bake: ['5', '6', '7', '8', '9', '10', '11'], //上下焙烤、3D热风、顶部热风、下烤、加湿烤、飓风烤
  // microwave: ['13', '14', '15', '16', '17', '19'], // 微波

  air: ['21'], //空气炸
  stew: ['22', '23', '24', '25'], //  养生炖
  additional: ['26', '28', '29', '30', '31', '32', '33', '34', '35'], //烘干、发酵、解冻、保温、除垢
};
/**
 * 模式参数配置
 */
const modeScope: any = {
  // 无模式
  [`modeConfig${Dp.dpNoMode}`]: {
    tempMin: [0],
    tempMax: [0],
    tempStep: [0],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
  // 快速蒸
  modeConfig1: {
    tempMin: [100],
    tempMax: [100],
    tempStep: [0],
    timeMin: 60,
    timeMax: 1800,
    timeStep: 10,
  },
  //鲜嫩蒸
  modeConfig2: {
    tempMin: [50],
    tempMax: [90],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  //健康蒸
  modeConfig3: {
    tempMin: [91],
    tempMax: [100],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 高温蒸
  modeConfig4: {
    tempMin: [101],
    tempMax: [150],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 上下烤
  modeConfig5: {
    tempMin: [40],
    tempMax: [220],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 独立烘焙
  modeConfig6: {
    tempMin: [100, 100],
    tempMax: [200, 180],
    tempStep: [1, 1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 3D热风
  modeConfig7: {
    tempMin: [40],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  //上强烤
  modeConfig8: {
    tempMin: [50],
    tempMax: [230],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 立体烧烤
  modeConfig9: {
    tempMin: [50],
    tempMax: [220],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 风扇烤
  modeConfig10: {
    tempMin: [50],
    tempMax: [230],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  //底部热风
  modeConfig11: {
    tempMin: [40],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  //下烤
  modeConfig12: {
    tempMin: [40],
    tempMax: [180],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 微波
  modeConfig13: {
    tempMin: [100],
    tempMax: [1100],
    tempStep: [100],
    timeMin: 10,
    timeMax: 3600,
    timeStep: 10,
  },
  // 微蒸
  modeConfig14: {
    tempMin: [100],
    tempMax: [100],
    tempStep: [1],
    timeMin: 60,
    timeMax: 1800,
    timeStep: 1,
  },
  // 微烤
  modeConfig15: {
    tempMin: [100],
    tempMax: [230],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  //微炸
  modeConfig16: {
    tempMin: [120],
    tempMax: [230],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 微炖
  modeConfig17: {
    tempMin: [100],
    tempMax: [150],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 微焗
  modeConfig19: {
    tempMin: [40],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 空气炸
  modeConfig21: {
    tempMin: [120],
    tempMax: [230],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 养生炖
  modeConfig22: {
    tempMin: [100],
    tempMax: [150],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 盐焗
  modeConfig23: {
    tempMin: [40],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 汤焗
  modeConfig24: {
    tempMin: [40],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 汽焗
  modeConfig25: {
    tempMin: [120],
    tempMax: [250],
    tempStep: [1],
    timeMin: 60,
    timeMax: 10800,
    timeStep: 1,
  },
  // 一键面包
  modeConfig26: {
    tempMin: [0],
    tempMax: [0],
    tempStep: [0],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
  // 解冻
  modeConfig27: {
    tempMin: [100],
    tempMax: [2000],
    tempStep: [100],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
  // 发酵
  modeConfig28: {
    tempMin: [30],
    tempMax: [45],
    tempStep: [1],
    timeMin: 60,
    timeMax: 86400,
    timeStep: 1,
  },
  // 干果
  modeConfig29: {
    tempMin: [50],
    tempMax: [90],
    tempStep: [1],
    timeMin: 60,
    timeMax: 86400,
    timeStep: 1,
  },
  // 保温
  modeConfig30: {
    tempMin: [60],
    tempMax: [80],
    tempStep: [1],
    timeMin: 60,
    timeMax: 86400,
    timeStep: 1,
  },
  // 新机除味
  modeConfig31: {
    tempMin: [0],
    tempMax: [0],
    tempStep: [0],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
  // 烘干
  modeConfig32: {
    tempMin: [0],
    tempMax: [0],
    tempStep: [0],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
  // 杀菌
  modeConfig33: {
    tempMin: [100],
    tempMax: [100],
    tempStep: [1],
    timeMin: 1800,
    timeMax: 1800,
    timeStep: 1,
  },
  //清洁
  modeConfig34: {
    tempMin: [100],
    tempMax: [100],
    tempStep: [1],
    timeMin: 1200,
    timeMax: 1200,
    timeStep: 1,
  },
  // 除垢
  modeConfig35: {
    tempMin: [0],
    tempMax: [0],
    tempStep: [0],
    timeMin: 0,
    timeMax: 0,
    timeStep: 0,
  },
};
/**
 模式默认数据配置
 * 
 */
const defaultCustomParam = {
  // 没有模式
  [`paramMode${Dp.dpNoMode}`]: {
    timeDefault: 0,
    tempDefault1: 0,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
    // speedDefault: 0, // 有就用
  },
  paramMode0: {
    timeDefault: 1,
    tempDefault1: 1,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode1: {
    timeDefault: 300,
    tempDefault1: 100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode2: {
    timeDefault: 1200,
    tempDefault1: 85,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode3: {
    timeDefault: 1200,
    tempDefault1: 100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode4: {
    timeDefault: 1200,
    tempDefault1: 110,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode5: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode6: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 180,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode7: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode8: {
    timeDefault: 1200,
    tempDefault1: 220,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode9: {
    timeDefault: 1200,
    tempDefault1: 160,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode10: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode11: {
    timeDefault: 1200,
    tempDefault1: 220,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  //
  paramMode12: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode13: {
    timeDefault: 30,
    tempDefault1: 1100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  // 微蒸
  paramMode14: {
    timeDefault: 300,
    tempDefault1: 100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode15: {
    timeDefault: 1200,
    tempDefault1: 200,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode16: {
    timeDefault: 1200,
    tempDefault1: 190,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode17: {
    timeDefault: 2400,
    tempDefault1: 110,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode19: {
    timeDefault: 1200,
    tempDefault1: 220,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode21: {
    timeDefault: 1200,
    tempDefault1: 190,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode22: {
    timeDefault: 2400,
    tempDefault1: 110,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode23: {
    timeDefault: 1200,
    tempDefault1: 200,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode24: {
    timeDefault: 900,
    tempDefault1: 220,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode25: {
    timeDefault: 1200,
    tempDefault1: 180,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode26: {
    timeDefault: 3600,
    tempDefault1: 35,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode27: {
    timeDefault: 0,
    tempDefault1: 500,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode28: {
    timeDefault: 1200,
    tempDefault1: 30,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode29: {
    timeDefault: 7200,
    tempDefault1: 70,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode30: {
    timeDefault: 1200,
    tempDefault1: 60,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode31: {
    timeDefault: 0,
    tempDefault1: 0,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode32: {
    timeDefault: 0,
    tempDefault1: 0,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode33: {
    timeDefault: 1800,
    tempDefault1: 100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode34: {
    timeDefault: 1200,
    tempDefault1: 100,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
  paramMode35: {
    timeDefault: 0,
    tempDefault1: 0,
    tempDefault2: 0,
    humidity: 'none', // 湿度辅助
    microAssisted: 'none', // 微波辅助
  },
};

// 微波数据
const microwaveData = [
  { label: '100', value: '100' },
  { label: '200', value: '200' },
  { label: '300', value: '300' },
  { label: '400', value: '400' },
  { label: '500', value: '500' },
  { label: '600', value: '600' },
  { label: '700', value: '700' },
  { label: '800', value: '800' },
  { label: '900', value: '900' },
  { label: '1000', value: '1000' },
  { label: '1100', value: '1100' },
];

/**
 * 自定义每个大类下的模式参数配置
 */
const customModeData: any = {
  steam: ['2', '3', '4'], //纯蒸、高温蒸
  bake: ['5', '6', '7', '8', '9', '10', '11'], //上下焙烤、3D热风、顶部热风、下烤、加湿烤、飓风烤
  // microwave: ['13', '14', '15', '16', '17', '19'], // 微波

  air: ['21'], //空气炸
  stew: ['22', '23', '24', '25'],
  additional: ['28', '29', '30'],
};
// 二段烹饪的参数 两端模式的烹饪时间
const twoStepParam: any = {
  twoStepParam26: 60,
};
// 菜谱的烹饪时间
const recipCookTime: any = {
  1: 15,
  2: 15,
  3: 10,
  4: 18,
  5: 15,
  6: 90,
  7: 40,
  8: 40,
  9: 30,
  10: 90,
  11: 15,
  12: 20,
  13: 100,
  14: 120,
  15: 20,
  16: 25,
  17: 30,
  18: 45,
  19: 18,
  20: 30,
  21: 60,
  22: 35,
  23: 20,
  24: 35,
  25: 12,
  26: 20,
  27: 45,
  28: 42,
  29: 18,
  30: 35,
};

// 能直接添加进入自定义模式的区分
const customOnceModeData: any[] = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '13',
  '14',
  '15',
  '16',
  '17',
  '19',
  '21',
  '22',
  '23',
  '24',
  '25',
  '27',
  '28',
  '29',
  '30',
];

// 菜谱的步骤显示 多步的
const modeRecipData: any = {
  '1': [
    {
      mode: '7',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '2': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1800,
    },
  ],
  '3': [
    {
      mode: '13',
      temp1: 500,
      temp2: '',
      time: 240,
    },
  ],
  '4': [
    {
      mode: '21',
      temp1: 220,
      temp2: '',
      time: 600,
    },
  ],
  '5': [
    {
      mode: '7',
      temp1: 180,
      temp2: '',
      time: 600,
    },
  ],
  '6': [
    {
      mode: '4',
      temp1: 120,
      temp2: '',
      time: 900,
    },
  ],
  '7': [
    {
      mode: '13',
      temp1: 900,
      temp2: '',
      time: 180,
    },
    {
      mode: '13',
      temp1: 900,
      temp2: '',
      time: 300,
    },
  ],
  '8': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '9': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 720,
    },
  ],
  '10': [
    {
      mode: '13',
      temp1: 700,
      temp2: '',
      time: 1200,
    },
  ],
  '11': [
    {
      mode: '23',
      temp1: 220,
      temp2: '',
      time: 600,
    },
  ],
  '12': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '13': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '14': [
    {
      mode: '5',
      temp1: 180,
      temp2: '',
      time: 300,
    },
    {
      mode: '5',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '15': [
    {
      mode: '9',
      temp1: 180,
      temp2: '',
      time: 1080,
    },
  ],
  '16': [
    {
      mode: '5',
      temp1: 200,
      temp2: '',
      time: 720,
    },
    {
      mode: '5',
      temp1: 150,
      temp2: '',
      time: 1500,
    },
  ],
  '17': [
    {
      mode: '7',
      temp1: 150,
      temp2: '',
      time: 2100,
    },
  ],
  '18': [
    {
      mode: '5',
      temp1: 130,
      temp2: '',
      time: 3000,
    },
  ],
  '19': [
    {
      mode: '5',
      temp1: 200,
      temp2: '',
      time: 1380,
    },
    {
      mode: '9',
      temp1: 200,
      temp2: '',
      time: 180,
    },
  ],
  '20': [
    {
      mode: '11',
      temp1: 200,
      temp2: '',
      time: 900,
    },
  ],
  '21': [
    {
      mode: '5',
      temp1: 170,
      temp2: '',
      time: 1800,
    },
  ],
  '22': [
    {
      mode: '5',
      temp1: 155,
      temp2: '',
      time: 900,
    },
  ],
  '23': [
    {
      mode: '5',
      temp1: 170,
      temp2: '',
      time: 1500,
    },
  ],
  '24': [
    {
      mode: '7',
      temp1: 160,
      temp2: '',
      time: 2100,
      humidity: 'low',
    },
  ],
  '25': [
    {
      mode: '5',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '26': [
    {
      mode: '5',
      temp1: 160,
      temp2: '',
      time: 1500,
    },
  ],
  '27': [
    {
      mode: '5',
      temp1: 140,
      temp2: '',
      time: 2700,
    },
  ],
  '28': [
    {
      mode: '5',
      temp1: 210,
      temp2: '',
      time: 1500,
    },
  ],
  '29': [
    {
      mode: '5',
      temp1: 160,
      temp2: '',
      time: 1200,
    },
  ],
  '30': [
    {
      mode: '9',
      temp1: 220,
      temp2: '',
      time: 2700,
    },
  ],
  '31': [
    {
      mode: '5',
      temp1: 170,
      temp2: '',
      time: 2400,
    },
  ],
  '32': [
    {
      mode: '5',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '33': [
    {
      mode: '7',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '34': [
    {
      mode: '9',
      temp1: 140,
      temp2: '',
      time: 1500,
    },
  ],
  '35': [
    {
      mode: '4',
      temp1: 110,
      temp2: '',
      time: 3600,
    },
    {
      mode: '7',
      temp1: 200,
      temp2: '',
      time: 2400,
    },
  ],
  '36': [
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 600,
    },
    {
      mode: '13',
      temp1: 500,
      temp2: '',
      time: 1200,
    },
  ],
  '37': [
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 180,
    },
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 180,
    },
  ],
  '38': [
    {
      mode: '22',
      temp1: 130,
      temp2: '',
      time: 3600,
    },
  ],
  '39': [
    {
      mode: '22',
      temp1: 120,
      temp2: '',
      time: 1200,
    },
  ],
  '40': [
    {
      mode: '3',
      temp1: 95,
      temp2: '',
      time: 7200,
    },
  ],
  '41': [
    {
      mode: '21',
      temp1: 150,
      temp2: '',
      time: 1800,
    },
    {
      mode: '21',
      temp1: 120,
      temp2: '',
      time: 1800,
    },
  ],
  '42': [
    {
      mode: '7',
      temp1: 200,
      temp2: '',
      time: 1800,
      humidity: 'low',
    },
  ],
  '43': [
    {
      mode: '2',
      temp1: 60,
      temp2: '',
      time: 3600,
    },
  ],
  '44': [
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 600,
    },
    {
      mode: '13',
      temp1: 300,
      temp2: '',
      time: 1200,
    },
  ],
  '45': [
    {
      mode: '7',
      temp1: 195,
      temp2: '',
      time: 1080,
      humidity: 'low',
    },
  ],
  '46': [
    {
      mode: '2',
      temp1: 65,
      temp2: 0,
      time: 3600,
    },
  ],
  '47': [
    {
      mode: '21',
      temp1: 200,
      temp2: '',
      time: 900,
    },
  ],
  '48': [
    {
      mode: '9',
      temp1: 140,
      temp2: '',
      time: 3600,
    },
  ],
  '49': [
    {
      mode: '7',
      temp1: 190,
      temp2: '',
      time: 1800,
    },
  ],
  '50': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 5400,
    },
  ],
  '51': [
    {
      mode: '9',
      temp1: 120,
      temp2: '',
      time: 12600,
    },
  ],
  '52': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 5400,
    },
  ],
  '53': [
    {
      mode: '22',
      temp1: 140,
      temp2: '',
      time: 3000,
    },
  ],
  '54': [
    {
      mode: '9',
      temp1: 180,
      temp2: '',
      time: 120,
    },
  ],
  '55': [
    {
      mode: '9',
      temp1: 200,
      temp2: '',
      time: 3600,
    },
    {
      mode: '9',
      temp1: 200,
      temp2: '',
      time: 1800,
    },
  ],
  '56': [
    {
      mode: '9',
      temp1: 180,
      temp2: '',
      time: 1800,
    },
    {
      mode: '9',
      temp1: 200,
      temp2: '',
      time: 900,
    },
  ],
  '57': [
    {
      mode: '9',
      temp1: 220,
      temp2: '',
      time: 900,
    },
  ],
  '58': [
    {
      mode: '24',
      temp1: 220,
      temp2: '',
      time: 900,
    },
  ],
  '59': [
    {
      mode: '23',
      temp1: 200,
      temp2: '',
      time: 3600,
    },
  ],
  '60': [
    {
      mode: '9',
      temp1: 190,
      temp2: '',
      time: 1800,
    },
  ],
  '61': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '62': [
    {
      mode: '4',
      temp1: 130,
      temp2: '',
      time: 1200,
    },
  ],
  '63': [
    {
      mode: '21',
      temp1: 220,
      temp2: '',
      time: 360,
    },
  ],
  '64': [
    {
      mode: '8',
      temp1: 220,
      temp2: '',
      time: 720,
    },
  ],
  '65': [
    {
      mode: '3',
      temp1: 60,
      temp2: '',
      time: 2400,
    },
  ],
  '66': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1200,
    },
  ],
  '67': [
    {
      mode: '10',
      temp1: 220,
      temp2: '',
      time: 900,
    },
  ],
  '68': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 480,
    },
  ],
  '69': [
    {
      mode: '10',
      temp1: 200,
      temp2: '',
      time: 480,
    },
  ],
  '70': [
    {
      mode: '23',
      temp1: 220,
      temp2: '',
      time: 480,
    },
  ],
  '71': [
    {
      mode: '25',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '72': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '73': [
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 210,
    },
    {
      mode: '13',
      temp1: 300,
      temp2: '',
      time: 180,
    },
  ],
  '74': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1800,
    },
  ],
  '75': [
    {
      mode: '4',
      temp1: 120,
      temp2: '',
      time: 1800,
    },
    {
      mode: '4',
      temp1: 120,
      temp2: '',
      time: 900,
    },
  ],
  '76': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 2100,
    },
  ],
  '77': [
    {
      mode: '4',
      temp1: 110,
      temp2: '',
      time: 2400,
    },
  ],
  '78': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 2400,
    },
  ],
  '79': [
    {
      mode: '4',
      temp1: 110,
      temp2: '',
      time: 2400,
    },
  ],
  '80': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '81': [
    {
      mode: '13',
      temp1: 900,
      temp2: '',
      time: 60,
    },
    {
      mode: '13',
      temp1: 300,
      temp2: '',
      time: 240,
    },
  ],
  '82': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '83': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 7200,
    },
  ],
  '84': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 420,
    },
  ],
  '85': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 420,
    },
  ],
  '86': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '87': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1080,
    },
  ],
  '88': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1080,
    },
  ],
  '89': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 2400,
    },
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1080,
    },
  ],
  '90': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1080,
    },
  ],
  '91': [
    {
      mode: '28',
      temp1: 35,
      temp2: '',
      time: 2400,
    },
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 2400,
    },
  ],
  '92': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 3600,
    },
  ],
  '93': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 1500,
    },
  ],
  '94': [
    {
      mode: '29',
      temp1: 70,
      temp2: '',
      time: 10800,
    },
  ],
  '95': [
    {
      mode: '13',
      temp1: 900,
      temp2: '',
      time: 450,
    },
  ],
  '96': [
    {
      mode: '7',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '97': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 600,
    },
  ],
  '98': [
    {
      mode: '7',
      temp1: 200,
      temp2: '',
      time: 1500,
    },
    {
      mode: '7',
      temp1: 200,
      temp2: '',
      time: 600,
    },
  ],
  '99': [
    {
      mode: '21',
      temp1: 200,
      temp2: '',
      time: 1320,
    },
  ],
  '100': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '101': [
    {
      mode: '13',
      temp1: 1100,
      temp2: '',
      time: 600,
    },
    {
      mode: '13',
      temp1: 300,
      temp2: '',
      time: 1800,
    },
  ],
  '102': [
    {
      mode: '4',
      temp1: 120,
      temp2: '',
      time: 900,
    },
  ],
  '103': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '104': [
    {
      mode: '7',
      temp1: 180,
      temp2: '',
      time: 900,
    },
  ],
  '105': [
    {
      mode: '10',
      temp1: 200,
      temp2: '',
      time: 1500,
    },
  ],
  '106': [
    {
      mode: '21',
      temp1: 200,
      temp2: '',
      time: 900,
    },
  ],
  '107': [
    {
      mode: '9',
      temp1: 200,
      temp2: '',
      time: 1800,
    },
  ],
  '108': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '109': [
    {
      mode: '9',
      temp1: 70,
      temp2: '',
      time: 7200,
    },
  ],
  '110': [
    {
      mode: '13',
      temp1: 700,
      temp2: '',
      time: 120,
    },
    {
      mode: '13',
      temp1: 700,
      temp2: '',
      time: 150,
    },
  ],
  '111': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '112': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 2700,
    },
  ],
  '113': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 2400,
    },
  ],
  '114': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 2400,
    },
  ],
  '115': [
    {
      mode: '22',
      temp1: 110,
      temp2: '',
      time: 5400,
    },
  ],
  '116': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
  '117': [
    {
      mode: '4',
      temp1: 120,
      temp2: '',
      time: 1800,
    },
  ],
  '118': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 3600,
    },
  ],
  '119': [
    {
      mode: '22',
      temp1: 120,
      temp2: '',
      time: 3600,
    },
  ],
  '120': [
    {
      mode: '3',
      temp1: 100,
      temp2: '',
      time: 900,
    },
  ],
};

const modeMoreStepData: any = {
  [Dp.dpOneBread]: [
    {
      mode: Dp.dpFermentation,
      time: 40,
      temp1: 35,
      temp2: '',
    },
    {
      mode: Dp.dpBakeTopBottom,
      time: 20,
      temp1: 170,
      temp2: '',
    },
  ],
  '26': [
    {
      mode: '28',
      time: 40,
      temp1: 35,
      temp2: '',
    },
    {
      mode: '5',
      time: 20,
      temp1: 170,
      temp2: '',
    },
  ],
  '31': [
    {
      mode: '3',
      time: 20,
      temp1: 100,
      temp2: '',
    },
    {
      mode: '9',
      time: 20,
      temp1: 180,
      temp2: '',
    },
  ],
};

// 无预约的模式
const noReserveMode = [Dp.dpNoMode, '31', '32', '33', '34', '35'];

// 需要上下温度的
const needTwoTemp: any[] = ['6'];

// 温度时间固定不可调的
const fixedTempTimeData: any[] = [];

// 不需要设置温度和时间范围的
const notTempTimeData = [
  Dp.dpNoMode,
  Dp.dpRecipMode,
  Dp.dpRecipCloudMode,
  Dp.dpDiyMode,
  Dp.dpDiyDevice,
  Dp.dpOneBread,
  '31',
  '32',
  '35',
];

// 没有任何参数的模式
const notParamMode = [Dp.dpOneBread, '31', '32', '35'];

// 需要功率的
const needPower = ['13'];

// 需要重量的
const needWeight = ['27'];

// 不需要设置温度
const notTempData = [
  Dp.dpNoMode,
  Dp.dpRecipMode,
  Dp.dpRecipCloudMode,
  Dp.dpDiyMode,
  Dp.dpDiyDevice,
  '13',
  '27',
  '31',
  '32',
  '35',
];

// 不需要设置时间
const notTimeData = [
  Dp.dpNoMode,
  Dp.dpRecipMode,
  Dp.dpRecipCloudMode,
  Dp.dpDiyMode,
  Dp.dpDiyDevice,
  '27',
  '31',
  '32',
  '35',
];

// 需要设置秒
const needSecData = ['13'];

// 两段烹饪 '12','17'
const twoStep: any[] = [Dp.dpOneBread, '31'];

// 需要湿度的
const needHumidity: any[] = [
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '15',
  '16',
  '19',
  '21',
  '23',
  '24',
];
// 需要叠加【飓风烤】
const needHurricaneMode: any[] = ['7', '9', '10', '11', '21'];
const hurricaneOnMode: any[] = [];

// 有预热的模式
const needPreHeatMode = [
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '21',
  '22',
  '23',
  '24',
  '25',
];

// 预热默认开的模式
const preHeatOnMode: any[] = ['5', '6', '7', '8', '9', '10', '11', '12', '21', '23', '24', '25'];
// 有微波辅助开关的模式
const needMicroSwitch: any[] = [];
// 微波辅助默认开的模式
const mircoSwitchOnMode: any[] = [];

// 需要微波辅助的模式
const needMicro: any[] = ['5', '6', '7', '8', '9', '10', '11', '12', '22'];

const getShowData = (mode: string) => {
  const showTemp = notTempData.indexOf(mode) === -1;
  const showTime = notTimeData.indexOf(mode) === -1;
  const showPower = needPower.indexOf(mode) !== -1;
  const showTwoTemp = needTwoTemp.indexOf(mode) !== -1;
  const showSec = needSecData.includes(mode);
  const showWeight = needWeight.indexOf(mode) !== -1;
  const showHumidity = needHumidity.indexOf(mode) !== -1;
  const showPreheat = needPreHeatMode.indexOf(mode) !== -1;
  const showHurricane = needHurricaneMode.indexOf(mode) !== -1;
  const showMicro = needMicro.indexOf(mode) !== -1;
  const showMicroSwitch = needMicroSwitch.indexOf(mode) !== -1;
  return {
    showTemp,
    showTime,
    showPower,
    showTwoTemp,
    showSec,
    showWeight,
    showHumidity,
    showPreheat,
    showHurricane,
    showMicro,
    showMicroSwitch,
  };
};

const getTempData = (mode: string) => {
  const { tempMin, tempMax, tempStep } =
    modeScope[`modeConfig${mode === undefined ? Dp.dpNoMode : mode}`];
  const tempPickData: any = tempMin.map((item: number, index: number) => {
    return maxToMin(item, tempMax[index], tempStep[index]);
  });
  return { tempPickData };
};

// const getTimeData = (nowHour: string | number, mode: string, needSec?: boolean, nowMin?: string | number) => {
//   const { timeMin, timeMax } = modeScope[`modeConfig${mode === undefined ? Dp.dpNoMode : mode}`];
//   const rangeMaxHour = Math.floor(timeMax / 3600); // 最大的小时 // 最小的小时那就是 0
//   const rangeMinHour = Math.floor(timeMin / 3600);
//   const maxMin = Math.floor(timeMax / 60) % 60;
//   let rangeMinMax = 59;
//   let rangeMinMin = Math.floor(timeMin / 60) % 60;
//   let rangeSecMax = 59;
//   let rangeSecMin = 0;
//   if (rangeMaxHour === Number(nowHour)) {
//     rangeMinMax = maxMin;
//     if (needSec && maxMin <= Number(nowMin)) {
//       rangeSecMax = timeMax % 60;
//     }
//   }
//   if (Number(nowHour) !== 0) {
//     rangeMinMin = 0;
//     if (needSec && Number(nowMin) !== 0) {
//       rangeSecMin = 0
//     }
//   }
//   if (timeMin === timeMax) {
//     rangeMinMin = Math.floor(timeMin / 60) % 60;
//   }
//   if (needSec && Number(nowHour) === 0 && Number(nowMin) === 0) {
//     rangeSecMin = timeMin % 60;
//   }
//   const mins = fillMaxMin(rangeMinMin, rangeMinMax, 1);
//   const data = [
//     fillMaxMin(rangeMinHour, rangeMaxHour, 1),
//     mins.length > 0 ? mins : [{ label: '00', value: '00' }],
//   ];
//   if (needSec) data.push(fillMaxMin(rangeSecMin, rangeSecMax, 1));
//   return {
//     data,
//     maxValue: Math.floor(timeMax / 60),
//     minValue: Math.floor(timeMin / 60),
//   };
// };

interface TimeRange {
  timeMin: number;
  timeMax: number;
}

interface TimeData {
  data: Array<Array<{ label: string; value: string }>>;
  maxValue: number;
  minValue: number;
}

interface ModeScope {
  [key: string]: TimeRange;
}

const getTimeData = (
  nowHour: string | number,
  mode: string,
  needSec: boolean = false,
  nowMin: string | number = '0',
  step: number = 1
): TimeData => {
  // 获取模式配置
  const modeKey = `modeConfig${mode === undefined ? Dp.dpNoMode : mode}`;
  const { timeMin, timeMax } = modeScope[modeKey];

  // 转换为数字类型
  const currentHour = Math.floor(Number(nowHour));
  const currentMin = Math.floor(Number(nowMin));

  // 计算小时范围
  const rangeMaxHour = Math.floor(timeMax / 3600);
  const rangeMinHour = Math.floor(timeMin / 3600);

  // 计算分钟范围
  let rangeMinMin = Math.floor(timeMin / 60) % 60;
  let rangeMinMax = 59;

  // 计算秒范围
  let rangeSecMin = 0;
  let rangeSecMax = 59;

  // 处理最大分钟限制
  const maxMin = Math.floor(timeMax / 60) % 60;

  if (rangeMaxHour === currentHour) {
    rangeMinMax = maxMin;

    // 如果需要秒且当前分钟等于最大分钟
    if (needSec && currentMin >= maxMin) {
      rangeSecMax = timeMax % 60;
    }
  }

  // 处理非0小时的分钟最小值
  if (currentHour !== 0) {
    rangeMinMin = 0;

    // 如果需要秒且当前分钟不为0
    if (needSec && currentMin !== 0) {
      rangeSecMin = 0;
    }
  }

  // 处理时间范围相同的情况
  if (timeMin === timeMax) {
    rangeMinMin = Math.floor(timeMin / 60) % 60;
  }

  // 处理0小时0分钟的秒最小值
  if (needSec && currentHour === 0 && currentMin === 0) {
    rangeSecMin = timeMin % 60;
  }

  // 生成时间数据
  const hours = generateTimeRange(rangeMinHour, rangeMaxHour, 1);
  const minutes = generateTimeRange(rangeMinMin, rangeMinMax, 1);
  const seconds = needSec ? generateTimeRange(rangeSecMin, rangeSecMax, step) : [];

  return {
    data: [
      hours,
      minutes.length > 0 ? minutes : [{ label: '00', value: '00' }],
      ...(needSec ? [seconds] : []),
    ],
    maxValue: Math.floor(timeMax / 60),
    minValue: Math.floor(timeMin / 60),
  };
};

// 辅助函数：生成时间范围数组
const generateTimeRange = (
  min: number,
  max: number,
  step: number = 1
): Array<{ label: string; value: string }> => {
  const range = [];

  for (let i = min; i <= max; i += step) {
    const value = i.toString().padStart(2, '0');
    range.push({ label: value, value });
  }

  return range;
};
const pad = (n: number) => n.toString().padStart(2, '0');

const generateRecipeTimeRange = (start: number, end: number, step = 1) => {
  const arr: { label: string; value: number }[] = [];
  for (let i = start; i <= end; i += step) {
    arr.push({ label: pad(i), value: i });
  }
  return arr;
};

const getRecipeTimeData = (
  baseSeconds: number,
  currentMin: number,
  currentSec: number,
  recipeTimeType: RecipeTimeModalType,
  offset: number = 30,
  step: number = 1
) => {
  let minMinute, maxMinute, minSecond, maxSecond;
  let minutes: { label: string; value: number }[] = [];
  let seconds: { label: string; value: number }[] = [];
  const needSec = recipeTimeType === RecipeTimeModalType.Mirco;

  if (needSec) {
    minSecond = Math.max(baseSeconds - offset);
    maxSecond = baseSeconds + offset;

    minMinute = Math.floor(minSecond / 60);
    maxMinute = Math.floor(maxSecond / 60);

    for (let s = 0; s < 60; s++) {
      const totalSec = currentMin * 60 + s;
      if (totalSec >= minSecond && totalSec <= maxSecond) {
        seconds.push({ label: pad(s), value: s });
      }
    }
    if (seconds.length > 0) {
      const secValues = seconds.map((sec) => sec.value);
      if (!secValues.includes(currentSec)) {
        currentSec = seconds[0].value;
      }
    }
  } else {
    const baseMin = Math.floor(baseSeconds / 60);
    minMinute = Math.max(1, baseMin - 5);
    maxMinute = baseMin + 5;

    minSecond = minMinute * 60;
    maxSecond = maxMinute * 60 + 59;
  }

  // 生成时间数据
  minutes = generateRecipeTimeRange(minMinute, maxMinute, step);

  return {
    data: [minutes, ...(needSec ? [seconds] : [])],
    currentMin,
    currentSec,
    minMinute,
    maxMinute,
    minSecond,
    maxSecond,
  };
};

// 模式   pick
const getPickData = (mode: string) => {
  // const pickData = [];
  if (mode !== 'nomode') {
    return modeData[mode].map((item: any) => {
      return { label: Strings.getLang(`dsc_all_mode_${item}`, 'name'), value: item };
    });
  }
  return [];
};

const getCustomMode = (mode: string) => {
  let changNum = 0;
  const keyData = Object.keys(customModeData);
  for (let index = 0; index < keyData.length; index++) {
    changNum += 1;
    if (customModeData[keyData[index]].indexOf(mode) !== -1) {
      return keyData[index];
    }
  }
  if (changNum === keyData.length) {
    return 'steam';
  }
};

// 自定义文字的显示
const customText = (code: string, val: any, mode: string) => {
  const isIndependent: boolean = mode === Dp.dpIndependent; // 判断是否是独立烘培 独立烘培才需要显示上下管温度 其他全做温度显示
  // const noParamMode =
  switch (code) {
    case 'mode':
      return Strings.getLang(`dsc_all_mode_${val}`, 'name');
    case 'temp':
      if (notParamMode.includes(mode)) {
        return '--';
      }
      // eslint-disable-next-line no-case-declarations
      const twoText = `${Strings.getLang('dsc_temp_up', 'Up')}${val[0]}${Strings.getLang(
        'dsc_temp_unit'
      )}\n${Strings.getLang('dsc_temp_down', 'Down')}${val[1]}${Strings.getLang('dsc_temp_unit')}`;
      // console.log('%c [  ]-558', 'font-size:13px; background:pink; color:#bf2c9f;', val[0]) needTwoTemp.indexOf(mode) !== -1
      const oneText = `${val[0]}${Strings.getLang('dsc_temp_unit')}`;
      if (!isIndependent) return oneText;
      return val.length >= 2 ? twoText : oneText;
    case 'time':
      if (notParamMode.includes(mode)) {
        return '--';
      }
      const showSec = [Dp.dpMicrowave, Dp.dpThaw].includes(mode);
      return minToHour(val, showSec);
    case 'speed':
      return `${val}${Strings.getLang('dsc_speed_unit', 'name')}`;
    case 'humidity':
      return Strings.getLang(`dsc_humidity_${val}`, 'name');
    case 'hurricane':
      return Strings.getLang(`dsc_hurricane_${val}`, 'name');
    case 'power':
      return `${val}${Strings.getLang('dsc_power_unit', 'W')}`;
    case 'cooktemp':
      return `${val}${Strings.getLang('dsc_temp_unit')}`;
    case 'micro':
      return Strings.getLang(`dsc_microwave_${val}`);
    case 'weight':
      return `${val}${Strings.getLang('dsc_weight_unit', 'g')}`;
    default:
      return val;
  }
};

const minToHour = (min: number, showSec?: boolean) => {
  const hh = Math.floor(min / 60 / 60);
  const mm = Math.floor((min / 60) % 60);
  const ss = Math.floor((min % 60) % 60);
  const newH = hh === 0 ? '' : `${hh}${Strings.getLang('dsc_hours', 'hour')}`;
  const newM = mm === 0 ? '' : `${mm}${Strings.getLang('dsc_mins', 'min')}`;
  const newS = ss === 0 ? '' : `${ss}${Strings.getLang('dsc_second', 'Second')}`;
  if (hh === 0 && mm === 0 && ss === 0) {
    return `${ss}${Strings.getLang('dsc_second', 'Min')}`;
  }
  return `${newH}${newM}${showSec ? newS : ''}`;
};
const formatTimeToHHMM = (time: number, isSeconds: boolean) => {
  const totalMinutes = isSeconds ? time : Math.floor(time / 60);
  const hours = toFixed(Math.floor(totalMinutes / 60).toString(16), 2);
  const minutes = toFixed((totalMinutes % 60).toString(16), 2);
  return { hous: hours, mins: minutes };
};
const padStart = (str: string, length: number, char = '0') => {
  return str.padStart(length, char);
};
const formatTimeToHHMMSS = (time: number, isSeconds: boolean) => {
  const totalSeconds = isSeconds ? time : time * 60;
  const hours = padStart(Math.floor(totalSeconds / 3600).toString(16), 2);
  const minutes = padStart(Math.floor((totalSeconds % 3600) / 60).toString(16), 2);
  const seconds = padStart((totalSeconds % 60).toString(16), 2);
  return { hh: hours, mm: minutes, ss: seconds };
};
// /**对diy数据进行封装的方法 */
// const putRecip = (item: any) => {
//   const { recip, id, step } = item;
//   const stepNumsTotal = toFixed(recip.length.toString(16), 2);
//   const nowStep = toFixed(Number(step || '00').toString(16), 2);
//   const recipData = recip.map((items: any, index: number) => {
//     const { mode, temp1, temp2, time } = items;
//     const modeValue = toFixed(Number(mode).toString(16), 2);
//     const mainTemp = toFixed(temp1.toString(16), 4);
//     const subTemp = toFixed(temp2.toString(16), 4);
//     const { hh, mm, ss } = formatTimeToHHMMSS(time, true);
//     const mircoAssist = items.micro ? humitityValueMap[item.micro] : '00';
//     const steamAssist = items.humidity ? microValueMap[item.humidity] : '00';
//     const fanAssist = items.hurricane ? hurricaneValueMap[item.hurricane] : '00';
//     const reservedOne = '00'; // 预留位
//     const reservedTwo = '00'; // 预留位
//     const isPause = items.isPause ? '01' : '00'; // 是否暂停

//     return modeValue + mainTemp + subTemp + hh + mm + ss + mircoAssist + steamAssist + fanAssist + reservedOne + reservedTwo + isPause;
//   });
//   return stepNumsTotal + nowStep + recipData.join('');
// };
// 定义输入数据类型接口，替代any，明确结构
interface RecipeItem {
  recip: Array<{
    mode: string | number;
    temp1: number;
    temp2: number;
    time: number;
    micro?: string; // 可选属性
    humidity?: string; // 可选属性
    hurricane?: string; // 可选属性
    isPause?: boolean; // 可选属性
  }>;
  id?: string | number; // 可选ID
  step?: string | number; // 可选当前步骤
}

// 工具函数：将数值转换为指定长度的十六进制字符串（补0）
const toHexFixed = (value: number, length: number): string => {
  const hex = value.toString(16).padStart(length, '0').toUpperCase();
  // 确保结果不超过指定长度（截断超出部分，避免异常）
  return hex.slice(-length);
};

/**
 * 格式化食谱数据为十六进制字符串
 * @param item 包含食谱步骤的原始数据
 * @returns 格式化后的十六进制字符串
 */
const putRecip = (item: RecipeItem): string => {
  // 解构并处理默认值，避免undefined
  const { recip = [], step = '00' } = item;

  // 计算总步骤数（转为2位十六进制）
  const totalStepsHex = toHexFixed(recip.length, 2);

  // 处理当前步骤（转为数字后再转2位十六进制）
  const currentStepNum = Number(step) || 0;
  const currentStepHex = toHexFixed(currentStepNum, 2);

  // 格式化每个食谱步骤为十六进制片段
  const recipeHexSegments = recip.map((stepItem) => {
    // 解构步骤数据并处理默认值
    const {
      mode = 0,
      temp1 = 0,
      temp2 = 0,
      time = 0,
      micro,
      humidity,
      hurricane,
      isPause = false,
    } = stepItem;

    // 转换模式（2位十六进制）
    const modeHex = toHexFixed(Number(mode), 2);

    // 转换主/副温度（4位十六进制）
    const mainTempHex = toHexFixed(temp1, 4);
    const subTempHex = toHexFixed(temp2, 4);

    // 转换时间为时分秒（假设formatTimeToHHMMSS返回{hh, mm, ss}均为数字）
    const { hh = 0, mm = 0, ss = 0 } = formatTimeToHHMMSS(time, true);

    // 处理辅助参数（使用可选链避免报错，默认'00'）
    const microAssistHex = micro ? microValueMap[micro] : '00'; // 注意：humitity可能是humidity的拼写错误
    const steamAssistHex = humidity ? humitityValueMap[humidity] : '00';
    const fanAssistHex = hurricane ? hurricaneValueMap[hurricane] : '00';

    // 预留位和暂停标记
    const reservedOne = '00';
    const reservedTwo = '00';
    const pauseHex = isPause ? '01' : '00';

    // 拼接当前步骤的十六进制字符串
    return [
      modeHex,
      mainTempHex,
      subTempHex,
      hh,
      mm,
      ss,
      microAssistHex,
      steamAssistHex,
      fanAssistHex,
      reservedOne,
      reservedTwo,
      pauseHex,
    ].join('');
  });
  // 拼接总步骤数、当前步骤和所有步骤的十六进制字符串
  return [totalStepsHex, currentStepHex, ...recipeHexSegments].join('');
};

// 定义返回值类型，增强类型提示
interface StepResult {
  nowStep: number;
}

/**
 * 获取当前步骤ID（基于16进制字符串解析）
 * @param val 输入的16进制字符串（至少4位长度才有效）
 * @returns 包含当前步骤ID的对象
 */
const getNowStepID = (val: string): StepResult => {
  // 提前处理无效输入（空字符串或长度不足4位）
  if (!val || val.length < 4) {
    return { nowStep: 0 };
  }

  // 提取字符串第2-4位（索引2到4，左闭右开）作为步骤相关的16进制子串
  const stepHexStr = val.substring(2, 4);
  // 解析16进制为数字，若解析失败（非有效16进制）则返回0
  const nowStep = parseInt(stepHexStr, 16) || 0;

  return { nowStep };
};

const getModeCookStep = (props: any) => {
  const {
    cookTime,
    cookTemperature,
    downTemp,
    upTemp,
    allMode,
    recipeMode,
    humidity,
    microOutputPower,
    microAssisted,
  } = props;
  const showOnceData = [Dp.dpDrying, Dp.dpDescaling, '24', '25', '26'];
  /**TODO:获取菜谱模式，包含本地菜谱和云菜谱 */
  const isRecipMode = allMode === Dp.dpRecipMode || allMode === Dp.dpRecipCloudMode;
  const recipJudge = allMode !== isRecipMode;
  const humidityJudge = needHumidity.indexOf(allMode) !== -1;
  const microJudge = needMicro.includes(allMode);
  const powerJudge = needPower.indexOf(allMode) !== -1;
  const weightJudge = needWeight.includes(allMode);
  // 普通模式多步骤
  const moreStepJudge = modeMoreStepData[allMode] !== undefined;

  // 菜谱模式多步骤
  const recipMoreStepJudge = modeRecipData[recipeMode] !== undefined;

  const cookStepData: any[] = [];

  /**
   * modeText: Strings.getLang(`dsc_all_mode_11`, 'name'),
      time: 20,
      temp1: 170,
      temp2: 0,
   */
  if (moreStepJudge) {
    // eslint-disable-next-line array-callback-return
    modeMoreStepData[allMode].map((item: any) => {
      const { mode, time, temp1, temp2 } = item;

      const modeParam: any[] = [{ listCode: 'time', value: time }];
      if (typeof temp2 !== 'string') {
        // 双温度
        // cookStepData.push({ modeText, modeParam });
        modeParam.unshift({
          listCode: 'temp',
          value: [temp1, temp2],
        });
      } else {
        // 单温度
        modeParam.unshift({
          listCode: 'temp',
          value: [temp1],
        });
      }

      if (humidityJudge) {
        modeParam.push({
          listCode: 'humidity',
          value: humidity,
        });
      }

      cookStepData.push({ mode, modeParam });
    });
  } else {
    // const onceData = [
    //   {
    //     listCode: 'temp',
    //     value: cookTemperature,
    //   },
    //   {
    //     listCode: 'time',
    //     value: cookTime,
    //   },
    // ];
    const modeParam = [
      powerJudge
        ? { listCode: 'power', value: microOutputPower }
        : weightJudge
        ? {
            listCode: 'weight',
            value: toFixed(cookTime - 20),
          }
        : {
            listCode: 'temp',
            value: needTwoTemp.indexOf(allMode) !== -1 ? [upTemp, downTemp] : [cookTemperature],
          },
      {
        listCode: 'time',
        value: cookTime,
      },
    ];
    if (recipJudge || !recipMoreStepJudge) {
      // 非菜谱模式 或 是菜谱模式但是只有单步骤

      // const modeParam = showOnceData.indexOf(allMode) !== -1 ? onceData : otherModeData;
      if (humidityJudge) {
        modeParam.push({
          listCode: 'humidity',
          value: humidity,
        });
      }
      if (microAssisted && microJudge) {
        modeParam.push({
          listCode: 'micro',
          value: microAssisted,
        });
      }
      cookStepData.push({
        mode: allMode,
        modeParam,
      });
    } else {
      // eslint-disable-next-line array-callback-return
      modeRecipData[recipeMode].map((item: any) => {
        const { mode, time, temp1, temp2 } = item;
        const modeParam: any[] = [{ listCode: 'time', value: time }];
        if (typeof temp2 !== 'string') {
          // 双温度
          modeParam.unshift({
            listCode: 'temp',
            value: [temp1, temp2],
          });
        } else {
          // 单温度
          modeParam.unshift({
            listCode: 'temp',
            value: [temp1],
          });
        }
        cookStepData.push({ mode, modeParam });
      });
    }
  }
  return cookStepData;
};

// 解冻重量对应时间
const weightRelevanceTime = (val: string) => {
  if (val) {
    switch (val) {
      case '100':
        return { relTimeM: '2', relTimeS: '00' };
      case '200':
        return { relTimeM: '3', relTimeS: '40' };
      case '300':
        return { relTimeM: '5', relTimeS: '20' };
      case '400':
        return { relTimeM: '7', relTimeS: '00' };
      case '500':
        return { relTimeM: '8', relTimeS: '40' };
      case '600':
        return { relTimeM: '10', relTimeS: '20' };
      case '700':
        return { relTimeM: '12', relTimeS: '00' };
      case '800':
        return { relTimeM: '13', relTimeS: '40' };
      case '900':
        return { relTimeM: '15', relTimeS: '20' };
      case '1000':
        return { relTimeM: '17', relTimeS: '00' };
      case '1000':
        return { relTimeM: '17', relTimeS: '00' };
      case '1100':
        return { relTimeM: '18', relTimeS: '40' };
      case '1200':
        return { relTimeM: '20', relTimeS: '20' };
      case '1300':
        return { relTimeM: '22', relTimeS: '00' };
      case '1400':
        return { relTimeM: '23', relTimeS: '40' };
      case '1500':
        return { relTimeM: '25', relTimeS: '20' };
      case '1600':
        return { relTimeM: '27', relTimeS: '00' };
      case '1700':
        return { relTimeM: '28', relTimeS: '40' };
      case '1800':
        return { relTimeM: '30', relTimeS: '20' };
      case '1900':
        return { relTimeM: '32', relTimeS: '00' };
      case '2000':
        return { relTimeM: '33', relTimeS: '40' };
    }
  } else {
    return { relTimeM: '00', relTimeS: '00' };
  }
};
/**可修改的模式 */
const showModifyMode = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  Dp.dpRecipMode,
  Dp.dpRecipCloudMode,
  Dp.dpDiyMode,
  Dp.dpDiyDevice,
  '19',
  '21',
  '22',
  '23',
  '24',
  '25',
  '27',
  '28',
  '29',
  '30',
];

export default {
  modeDataAll,
  modeData,
  needTwoTemp,
  needWeight,
  fixedTempTimeData,
  notTempTimeData,
  microwaveData,
  customModeData,
  modeScope,
  defaultCustomParam,
  twoStepParam,
  customOnceModeData,
  twoStep,
  modeRecipData,
  noReserveMode,
  recipCookTime,
  needHumidity,
  needHurricaneMode,
  hurricaneOnMode,
  needPower,
  notTempData,
  notTimeData,
  needSecData,
  needPreHeatMode,
  preHeatOnMode,
  mircoSwitchOnMode,
  needMicroSwitch,
  needMicro,
  getShowData,
  getCustomMode,
  getPickData,
  getTempData,
  getTimeData,
  customText,
  minToHour,
  putRecip,
  getNowStepID,
  getModeCookStep,
  weightRelevanceTime,
  showModifyMode,
  getRecipeTimeData,
};
