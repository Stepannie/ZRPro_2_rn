import _ from 'lodash';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { DoorApi, PeriodicPassword, RequestDataTypes } from './interface';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import request from './common';

const creatDoorPeriodicPassword = (params: PeriodicPassword): Promise<any> => {
  return new Promise((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.device.zigbee.newTempPwd.create',
      postData: params,
      v: '1.0',
    };
    if (__DEV__) {
      console.log('--creatDoorPeriodicPassword--', requestData);
    }
    requestData.postData.schedule = JSON.stringify(requestData.postData.schedule);
    request(requestData, resolve, reject);
  });
};

const DoorAPI: DoorApi = {
  creatDoorPeriodicPassword,
};

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
export default DoorAPI;
