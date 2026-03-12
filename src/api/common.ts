import { TYSdk, Utils } from 'tuya-panel-kit';
import { RequestDataTypes } from './interface';
import StorageUtils from './storage';
import _ from 'lodash';

const { JsonUtils } = Utils;
const sucStyle = 'background: green; color: #fff;';
const beginStyle = 'background: blue; color: #fff;';
const errStyle = 'background: red; color: #fff;';
const LOCAL_DATA_KEY = 'LOCAL_DATA_KEY';
/**
 * 同步操作类型
 */
// eslint-disable-next-line no-shadow
enum SyncType {
  ADD,
  UPDATE,
  REMOVE,
}
const request = (
  { a, postData, v }: RequestDataTypes,
  resolve: (d: any) => void,
  reject: (d: any) => void
): void => {
  if (__DEV__) {
    console.log(TYSdk, `API begins to request: %c${a}%o`, beginStyle, { a, postData, v });
  }

  TYSdk.apiRequest(a, postData, v).then(
    (d: any) => {
      const response = JsonUtils.parseJSON(d);
      if (__DEV__) {
        console.log(`API Successful: %c${a}%o`, sucStyle, response);
      }
      resolve(response);
    },
    (e: Error) => {
      if (__DEV__) {
        console.log(`API Failed: %c${a}%o`, errStyle, e.message || e, { a, postData, v });
      }
      reject(e);
    }
  );
};
export function api(a: string, postData: any, v = '1.0'): Promise<any> {
  const sucStyle = 'background: green; color: #fff;';
  const errStyle = 'background: red; color: #fff;';
  return new Promise((resolve, reject) => {
    TYSdk.native.apiRNRequest(
      {
        a,
        postData,
        v,
      },
      (d: string) => {
        const data = typeof d === 'string' ? JSON.parse(d) : d;
        console.log(`API Success: %c${a}%o`, sucStyle, data);
        resolve(data);
      },
      (err: string) => {
        const e = typeof err === 'string' ? JSON.parse(err) : err;
        console.log(`API Failed: %c${a}%o`, errStyle, e.message || e.errorMsg || e);
        reject(err);
      }
    );
  });
}
export const syncComplete = async (code: string, data: any) => {
  const cacheData: any = StorageUtils.getDevItem(LOCAL_DATA_KEY) || {};
  const target = cacheData[code];
  console.log('syncComplete', data, target);
  // 校验数据是否被动过
  if (_.isEqual(data, target)) {
    switch (data.type) {
      case SyncType.ADD:
      case SyncType.UPDATE:
        target.status = 1;
        break;
      case SyncType.REMOVE:
        delete cacheData[code];
        break;
      default:
    }

    StorageUtils.setDevItem(LOCAL_DATA_KEY, cacheData);
  }
};

export default request;
