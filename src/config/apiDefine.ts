import axios, { AxiosInstance } from "axios";
import { ExtraInfoProps } from "./interfaceDefine";
import _ from "lodash";
export const devRequestUrl = 'https://dev.casdon.com.cn:30443/api'; // Development environment URL
export const proRequestUrl = 'https://api.casdon.cloud/api'; // Development environment URL
export const uatRequestUrl = 'https://uat.casdon.cloud/api';

// ================== axios 实例 ==================
const http: AxiosInstance = axios.create({
    baseURL: proRequestUrl, // 全局 baseURL
    timeout: 10000,
});

/**根据菜谱id获取菜谱详情 */
export const fetchCloudRecipeDetail = async (extraInfo: ExtraInfoProps, recipeId: string) => {
    const { tuyaPid, ciotDid, ciotPid, token, clientId } = extraInfo.context;
    const res = await http.get('/client-operation/recipe/platform/getRecipeMenuInfo', {
        params: {
            id: recipeId,
        },
        headers: {
            Authorization: token,
            clientid: clientId,
        },
    });
    let data;
    if (res.data && res.data.code === 200) {
        // 接口成功
        if (_.isEmpty(res.data.data)) {
            data = null; // 或保留空数据：data = res.data.data
        } else {
            data = res.data.data;
        }
    } else {
        // 接口失败
        console.log('接口失败', res.data?.msg || '未知错误');
        data = null;
    }

    // console.log('getRecipeMenuInfo', data);
    return data;
}

/**获取云菜谱烹饪参数 */
export const fetchCloudRecipeParams = async (extraInfo: ExtraInfoProps, recipeId: string) => {
    const { tuyaPid, ciotDid, ciotPid, token, clientId } = extraInfo.context;
    const res = await http.get('/client-operation/recipe/platform/toEcProtocol', {
        params: {
            recipeId: recipeId,
            pid: ciotPid,
        },
        headers: {
            Authorization: token,
            clientid: clientId,
        },
    });
    let data;
    if (res.data && res.data.code === 200) {
        // 接口成功
        if (_.isEmpty(res.data.data)) {
            // console.log('接口成功，但数据为空');
            data = null; // 或保留空数据：data = res.data.data
        } else {
            // console.log('接口成功，数据正常');
            data = res.data.data;
        }
    } else {
        // 接口失败
        console.log('接口失败', res.data?.msg || '未知错误');
        data = null;
    }

    // console.log('fetchCloudRecipeParams', data);
    return data;
};
/**根据涂鸦Pid获取Ciot的Pid */
export const fetchCiotPid = async (extraInfo: ExtraInfoProps) => {
    const { tuyaPid, ciotDid, ciotPid, token, clientId } = extraInfo.context;
    const res = await http.get(`/client-product/product/getProductInfoByTuyaPid/${tuyaPid}`, {
        headers: {
            Authorization: token,
            clientid: clientId,
        },
    });
    // console.log('fetchCiotPid', res.data);
    let data;
    if (res.data && res.data.code === 200) {
        // 接口成功
        if (_.isEmpty(res.data.data)) {
            // console.log('接口成功，但数据为空');
            data = null; // 或保留空数据：data = res.data.data
        } else {
            // console.log('接口成功，数据正常');
            data = res.data.data;
        }
    } else {
        // 接口失败
        console.log('接口失败', res.data?.msg || '未知错误');
        data = null;
    }
    return data;
};