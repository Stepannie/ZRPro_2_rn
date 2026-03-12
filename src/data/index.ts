import Dp from '@/dp';
import Strings from '@/i18n';
import moment from 'moment';

import { Utils } from 'tuya-panel-kit';
import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from './enum';
import { humitityTextMap, hurricaneTextMap, microTextMap } from './mapDefine';
// eslint-disable-next-line import/no-cycle
// import modeConfig from './modeConfig';

// const { needTwoTemp } = modeConfig;
const { toFixed, partition } = Utils.CoreUtils;
const string2Today = (str: string): string => {
  if (str === '1111111') {
    return Strings.getLang('dsc_every_day', 'name');
  }
  if (str === '0000000' || str.length === 0) {
    return Strings.getLang('dsc_once', 'name');
  }
  const workDay = str.substring(1, str.length - 1);
  if (workDay === '11111') {
    return Strings.getLang('dsc_work_day', 'name');
  }
  const weekDay = str.substring(0, 1) + str.substring(str.length - 1, str.length);
  if (weekDay === '11' && str.substring(1, str.length - 1) === '00000') {
    return Strings.getLang('dsc_week_day', 'name');
  }
  const day = [];
  day[0] = `${Strings.getLang('dsc_week_7', 'name')} `;
  day[1] = `${Strings.getLang('dsc_week_1', 'name')} `;
  day[2] = `${Strings.getLang('dsc_week_2', 'name')} `;
  day[3] = `${Strings.getLang('dsc_week_3', 'name')} `;
  day[4] = `${Strings.getLang('dsc_week_4', 'name')} `;
  day[5] = `${Strings.getLang('dsc_week_5', 'name')} `;
  day[6] = `${Strings.getLang('dsc_week_6', 'name')} `;
  let dayStr = '';
  for (let i = 0; i <= str.length; i += 1) {
    if (str.substring(i - 1, i) === '1') {
      dayStr += day[i - 1];
    }
  }
  return dayStr;
};

// 定时解析
const getTimeData = (val: string) => {
  if (val.length === 10) {
    const timeData = partition(val, 2);
    const timeSwitch = parseInt(timeData[0], 16);
    const timeH = toFixed(parseInt(timeData[1], 16), 2);
    const timeM = toFixed(parseInt(timeData[2], 16), 2);
    const runTime = parseInt(timeData[3], 16);
    const week = toFixed(parseInt(timeData[4], 16).toString(2), 7);
    return {
      timeSwitch,
      timeH,
      timeM,
      runTime,
      week,
    };
  }
  return {
    timeSwitch: 0,
    timeH: '13',
    timeM: '00',
    runTime: 15,
    week: '0000000',
  };
};
const putTimeData = (state: any) => {
  const { timeSwitch, timeH, timeM, runTime, week } = state;

  const swithcs = toFixed(timeSwitch.toString(16), 2);
  const hh = toFixed(Number(timeH).toString(16), 2);
  const mm = toFixed(Number(timeM).toString(16), 2);
  const run = toFixed(runTime.toString(16), 2);
  const weekData = toFixed(parseInt(toFixed(week, 8), 2).toString(16), 2);

  return swithcs + hh + mm + run + weekData;
};

// const
// 数组范围值
const maxMinStrings = (min: number, max: number, step: number, strCode: string) => {
  let i = min;
  const numall = [];
  if (min !== max && max > min) {
    for (i; i <= max; i += step) {
      const num = { label: Strings.getLang(`${strCode}_${i}`, `${i}`), value: `${i}` };
      numall.push(num);
    }
  }

  return numall;
};

const fillMaxMin = (min: number, max: number, step: number) => {
  let i = min;
  const numall = [];
  if (min !== max && max > min) {
    for (i; i <= max; i += step) {
      const num = { label: toFixed(`${i}`, 2), value: toFixed(`${i}`, 2) };
      numall.push(num);
    }
  } else if (min === max) {
    const num = { label: toFixed(`${min}`, 2), value: toFixed(`${min}`, 2) };
    numall.push(num);
  }
  return numall;
};

const maxToMin = (min: number, max: number, step: number) => {
  let i = min;
  const numall = [];

  if (min !== max && max > min) {
    for (i; i <= max; i += step) {
      const num = { label: `${i}`, value: `${i}` };
      numall.push(num);
    }
  }
  if (min === max && max !== 0) {
    return [{ label: `${min}`, value: min }];
  }
  return numall;
};

const cutStr = (str: string, L: number) => {
  let result = '';
  const strlen = str.length; // 字符串长度
  const chrlen = str.replace(/[^\x00-\xff]/g, '**').length; // 字节长度

  if (chrlen <= L) {
    return str;
  }

  for (let i = 0, j = 0; i < strlen; i++) {
    const chr = str.charAt(i);
    if (/[\x00-\xff]/.test(chr)) {
      j++; // ascii码为0-255，一个字符就是一个字节的长度
    } else {
      j += 2; // ascii码为0-255以外，一个字符就是两个字节的长度
    }
    if (j <= L) {
      // 当加上当前字符以后，如果总字节长度小于等于L，则将当前字符真实的+在result后
      result += chr;
    } else {
      // 反之则说明result已经是不拆分字符的情况下最接近L的值了，直接返回
      return result;
    }
  }
  return result;
};
const changeFindIndex = (arr: any[], No: number) => {
  const result = arr.findIndex((item: any) => {
    return item.id === No;
  });
  return result;
};

// 定义返回数据的类型接口，替代any，提升类型安全
interface CustomData {
  mode: string;
  temp1: number;
  temp2: number;
  time: number;
  micro: string;
  humidity: string;
  hurricane: string;
}

// 定义默认返回数据（常量化，避免重复创建）
const DEFAULT_CUSTOM_DATA: CustomData[] = [
  {
    mode: '1',
    temp1: 100,
    temp2: 0,
    time: 1200,
    micro: MicroAssistedEnum.None,
    humidity: HumidityAssistEnum.none,
    hurricane: HurricaneAssistedEnum.Off,
  },
];

/**
 * 解析自定义数据字符串为结构化数据
 * @param val 原始数据字符串（格式：前缀 + 按28字符分割的十六进制数据）
 * @returns 结构化的自定义数据数组
 */
const getCustomData = (val: string): CustomData[] => {
  // 边界处理：过滤无效输入（null/undefined/空字符串）
  if (!val || val.trim() === '') {
    return DEFAULT_CUSTOM_DATA;
  }

  // 截取有效部分（从第4位开始）
  const validData = val.substring(4);

  // 检查数据长度是否符合28的整数倍
  if (validData.length % 28 !== 0) {
    return DEFAULT_CUSTOM_DATA;
  }

  // 按28字符分割数据
  const dataBlocks = partition(validData, 28);
  const resultList: CustomData[] = [];

  // 处理每个数据块
  dataBlocks.forEach((block) => {
    // 按2字符分割每个数据块（每个字段占2个十六进制字符）
    const fieldList = partition(block, 2);

    // 检查字段数量是否足够，避免索引越界
    if (fieldList.length < 11) {
      console.warn('Invalid data block format: insufficient fields', block);
      return; // 跳过无效数据块
    }

    // 解析十六进制字段（添加NaN处理，确保数值有效性）
    const parseHex = (hex: string, defaultValue: number): number => {
      const value = parseInt(hex, 16);
      return isNaN(value) ? defaultValue : value;
    };

    const mode = parseHex(fieldList[0], 0).toString();
    const temp1 = parseHex(`${fieldList[1]}${fieldList[2]}`, 0);
    const temp2 = parseHex(`${fieldList[3]}${fieldList[4]}`, 0);

    // 解析时间（小时、分钟、秒）
    const hours = parseHex(fieldList[5], 0);
    const minutes = parseHex(fieldList[6], 0);
    const seconds = parseHex(fieldList[7], 0);
    const time = hours * 3600 + minutes * 60 + seconds;

    const micro = microTextMap[parseHex(fieldList[8], 0).toString()];
    const humidity = humitityTextMap[parseHex(fieldList[9], 0).toString()];
    const hurricane = hurricaneTextMap[parseHex(fieldList[10], 0).toString()];

    // 添加到结果列表
    resultList.push({
      mode,
      temp1,
      temp2,
      time,
      micro,
      humidity,
      hurricane,
    });
  });

  // 确保返回非空数组（即使所有数据块无效，也返回默认值）
  return resultList.length > 0 ? resultList : DEFAULT_CUSTOM_DATA;
};
const getTimeHM = (val: number) => {
  const TH = Math.floor(val / 60);
  const TM = val % 60;
  const timeH = toFixed(TH.toString(), 2);
  const timeM = toFixed(TM.toString(), 2);
  const diyPutTimeH = toFixed(TH.toString(16), 2);
  const diyPutTimeM = toFixed(TM.toString(16), 2);
  return { timeH, timeM, diyPutTimeH, diyPutTimeM };
};

// 预约时间
const reservationTimeChange = (cookTime: number) => {
  // const { cookTime } = this.props

  // 食物的烹饪时间
  const cookH = Math.floor(cookTime / 60);
  const cookM = Math.floor(cookTime % 60);

  const nowTimeH = Number(moment().format('HH'));
  const nowTimeM = Number(moment().format('mm'));
  // 当前时间  + 烹饪时间
  let newH = nowTimeH + cookH;
  let newM = nowTimeM + cookM;
  // console.log('%c [ newH,newM ]-83', 'font-size:13px; background:pink; color:#bf2c9f;', newH, newM)
  if (newH >= 24) {
    newH -= 24;
  }
  if (newM >= 60) {
    newM -= 60;
    newH += 1;
    if (newH >= 24) {
      newH -= 24;
    }
  }

  let newMaxH = newH;
  let newMaxM = newM;

  if (newMaxM === 0) {
    newMaxM = 59;
    newMaxH -= 1;
  } else {
    newMaxM -= 1;
  }
  // 今天和明天 一样的判断 正数只显示明天 ，负数显示 今天 和 明天
  // console.log('===newMaxMnewMaxMnewMaxM', newMaxH, newMaxM, newH, newM);
  const nowTimeMin = nowTimeH * 60 + nowTimeM;

  // 烹饪时间为 24 小时 的时候

  const nowCookTimeAll = newH * 60 + newM;

  // 是否只显示 明天
  const twmJudge = nowTimeMin - nowCookTimeAll >= 0 || nowTimeMin - nowCookTimeAll === -1; // 正数只显示明天 ，负数显示 今天 和 明天
  // const nowCookTimeAll = newH * 60 + newM
  // console.log('%c [  ]-112', 'font-size:13px; background:pink; color:#bf2c9f;' ,twmJudge, nowTimeMin ,nowCookTimeAll,nowTimeMin-nowCookTimeAll)
  let tmTimeHMax = Math.floor(nowTimeMin / 60);
  let tmTimeMMax = Math.floor(nowTimeMin % 60);
  return { newH, newM, newMaxH, newMaxM, twmJudge, tmTimeHMax, tmTimeMMax };
};

// 预约时间的范围计算
const reservationTimeRangeChange = (cookTime: number, timesH: any, twmType: number) => {
  const { newH, newM, newMaxH, newMaxM, twmJudge, tmTimeHMax, tmTimeMMax } = reservationTimeChange(cookTime);
  const isTomorrow = twmJudge || twmType === 1
  const typeData = twmJudge
    ? [Strings.getLang('dsc_twm', 'TWM')]
    : [Strings.getLang('dsc_day', 'DAY'), Strings.getLang('dsc_twm', 'TWM')];

  const timeM = newM;
  const timeH = newH;
  // 假设今天 是 10 ：05 那么 今天 小时·的 范围 应该是 10：06 - 23：59
  // 明天的范围就是 00：00 - 10：05
  // 今天 的范围 就是
  const timeMMin = !isTomorrow ? (Number(timesH) === newH ? timeM : 0) : (twmJudge && Number(timesH) === newH ? timeM : 0);
  const timeMMax = isTomorrow && Number(timesH) === tmTimeHMax ? tmTimeMMax : 59;
  const timeHMin = !isTomorrow ? timeH : (twmJudge ? timeH : 0);
  const timeHMax = isTomorrow ? tmTimeHMax : 23;
  // timeMMax timeHMin timeHMax
  // console.log('===timeMMintimeMMintimeMMin', timeHMin, timeMMin, '-------', timeHMax, timeMMax);
  // 最大值 最小值
  return { timeHMin, timeMMin, timeHMax, timeMMax, typeData };
};

// 故障码解析的方法
/**
     * 获取异常提醒故障码
     */
// 故障码方法
const toBits = (remindCode: number) => remindCode.toString(2).split('').reverse();
const getRemindArr = (remindCode: number) => {
  let idxs: Array<number> = [];
  toBits(remindCode).map((item, idx) => {
    if (item === '1') idxs.push(idx + 1)
  })
  return idxs
}

export default {
  string2Today,
  getTimeData,
  putTimeData,
  maxMinStrings,
  fillMaxMin,
  maxToMin,
  cutStr,
  changeFindIndex,
  getCustomData,
  // putRecip,
  getTimeHM,
  reservationTimeChange,
  reservationTimeRangeChange,
  getRemindArr,
};
