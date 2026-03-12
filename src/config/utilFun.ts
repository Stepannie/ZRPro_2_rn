import Dp from "@/dp";
import { ExtraInfoProps } from "./interfaceDefine";
import { HumidityMapValue } from "./mapDefine";
import { CooKStatus, MicroAssistedEnum } from "@/data/enum";

/**
 * 安全解析单个参数（支持字符串自动JSON解析，非字符串直接返回）
 * @param value 待解析的值（可能是字符串或原始对象）
 * @returns 解析后的值（解析失败返回空对象）
 */
const safeParseSingle = (value: unknown): any => {
    // 非字符串直接返回（已处理原始对象的情况）
    if (typeof value !== 'string') {
        return value ?? {}; // 处理null/undefined，兜底空对象
    }

    try {
        // 处理转义引号并解析JSON
        return JSON.parse(value.replace(/\\"/g, '"'));
    } catch (error) {
        console.error('解析单个参数失败:', error, '原始值:', value);
        return {}; // 解析失败兜底空对象，避免后续逻辑出错
    }
};
/**
 * 解析应用参数（支持字符串自动JSON解析，非字符串直接使用）
 * @param params 原始参数对象
 * @returns 标准化后的参数对象（结构固定为{context, router, config}）
 */
export const parseAppParams = (params: any) => {
    try {
        // 处理空参数：直接返回结构完整的空对象
        if (!params || typeof params !== 'object') {
            return { context: {}, router: {}, config: {} };
        }

        // 从参数中提取字段（兼容可能缺失的情况）
        const { context, router, config } = params as ExtraInfoProps;

        // 统一解析三个字段，逻辑复用
        return {
            context: safeParseSingle(context),
            router: safeParseSingle(router),
            config: safeParseSingle(config)
        };
    } catch (error) {
        console.error('参数解析主流程失败:', error);
        return null; // 主流程异常返回null（区分于正常的空对象）
    }
};
/**
 * 解析食谱步骤数据为指定格式
 * @param {Array} originalData - 原始步骤数据数组
 * @returns {Array} 解析后的步骤数组，每个对象包含mode、temp1、temp2、time、humidity字段
 */
export function parseRecipeSteps(originalData: any) {
    // 检查输入是否为有效数组
    if (!Array.isArray(originalData)) {
        console.error('输入数据必须是数组');
        return [];
    }

    return originalData.map(step => {
        // 计算总时间（分钟）
        const totalMinutes = (step.timeHour || 0) * 3600 + (step.timeMin || 0) * 60 + (step.timeSec || 0);

        return {
            // 模式信息（使用modeName作为主要模式名称）
            mode: step.modeIndex.toString(),
            // 主要温度（从argPrimary提取，转为数字）
            temp1: step.argPrimary ? Number(step.argPrimary) : 0,
            // 次要温度（原始数据中未提供，默认为null）
            temp2: step.argSecondary ? Number(step.argSecondary) : 0,
            // 总时间（分钟）
            time: totalMinutes,
            // 湿度（原始数据中未提供，默认为null）
            humidity: step.plusSteam ? HumidityMapValue[Number(step.plusSteam)] : 0,
            /**Plus */
            plusFan: step.plusFan ? Number(step.plusFan) : 0,
        };
    });
}
/**上下温度调整的方法函数，适用于独立模式 */
export const adjustTempValue = (newVal: string, currentVal: string, step: number) => {
    const numNewVal = Number(newVal);
    const numCurrentVal = Number(currentVal);
    // console.log('numNewVal', numNewVal);
    // console.log('numCurrentVal', numCurrentVal);
    if (numNewVal - numCurrentVal > step) {
        return numNewVal - step;
    } else if (numCurrentVal - numNewVal > step) {
        return numNewVal + step;
    } else {
        return numCurrentVal;
    }
};
/**
 * 检查食谱数据中是否存在微波模式，确定是否显示微波提示
 * @param recipData 食谱数据数组
 * @returns 是否显示微波提示（存在任意一项mode为Dp.dpMicrowave则返回true）
 */
export const checkShowMicroTip = (
    recipData: Array<{ mode: string, micro: string }> // 假设每项包含mode属性
): boolean => {
    // 定义需要检查的目标模式（集中管理，便于后续修改）
    const targetModes = [
        Dp.dpMicrowave,
        Dp.dpThaw,
        Dp.dpQuickSteamMode,
        Dp.dpMicrowaveSteam,
        Dp.dpMMicrowaveRoast,
        Dp.dpMicrowaveFry,
        Dp.dpMicrowaveStrew,
        Dp.dpMicrowaveBaking,
    ];
    const isModeValid = !!recipData?.some(item => targetModes.includes(item.mode));
    const isMicrowave = !!recipData?.some(item => item.micro && item.micro !== MicroAssistedEnum.None);

    // 数组不存在或为空时直接返回false，否则检查是否包含目标模式
    return isModeValid || isMicrowave;
};

/**对token做一层校验判断 */
export const validateToken = (token: string): string => {
    if (!token) {
        return '';
    }
    if (token.startsWith('Bearer ')) {
        return token;
    }
    return `Bearer ${token}`;
}
/** 判断是否是微波相关模式 */
export const isMicroMode = (mode: string) => {
    return [
        Dp.dpMicrowave,
        Dp.dpQuickSteamMode,
        Dp.dpMicrowaveSteam,
        Dp.dpMMicrowaveRoast,
        Dp.dpMicrowaveFry,
        Dp.dpMicrowaveStrew,
        Dp.dpMicrowaveBaking,
        Dp.dpThaw
    ].includes(mode);
}
/**判断是否工作中 */
export const isWorking = (status: CooKStatus) => {
  return [CooKStatus.COOKING,CooKStatus.PAUSE, CooKStatus.PREHEATING, CooKStatus.PREAHEAT_WARMING, CooKStatus.RESERVATION].includes(status);
};