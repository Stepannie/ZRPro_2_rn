import { TYSdk, Utils } from 'tuya-panel-kit';
import { NativeModules, Platform } from 'react-native';
import { PanelInfo } from '@/interface/PanelInfo';
import RNFetchBlob from 'rn-fetch-blob';
import request from './common';
import { Automation, RequestDataTypes, Scene, SceneAPITypes } from './interface';

const api = function (a: string, postData: { [key: string]: any }): Promise<any> {
  return new Promise((resolve, reject) => {
    TYSdk.apiRequest(a, postData, '1.0').then(
      (d: any) => {
        const data = typeof d === 'string' ? JSON.parse(d) : d;
        resolve(data);
      },
      (err: Error) => {
        const e = typeof err === 'string' ? JSON.parse(err) : err;
        reject(e);
      }
    );
  });
};

const getScenePic = (sceneId: string, devInfo: PanelInfo.DevInfo) => {
  return api('tuya.m.device.scene.file.get', {
    gwId: devInfo.gwId || devInfo.devId,
    sceneId: `${sceneId}`,
  });
};

const getScenePicList = async function (devInfo: PanelInfo.DevInfo) {
  const deviceId = devInfo.devId || devInfo.gwId || 0;
  return api('tuya.m.device.scene.file.list', {
    gwIds: [deviceId],
  }).then((data) => data[deviceId]);
};

const editScenePic = function (
  sceneId: string,
  fileUrl: string,
  size: number,
  devInfo: PanelInfo.DevInfo
) {
  return api('tuya.m.device.scene.file.modify', {
    gwId: devInfo.gwId || devInfo.devId,
    sceneId: `${sceneId}`,
    fileUrl,
    size,
  });
};

const deleteScenePic = function (sceneId: string, devInfo: PanelInfo.DevInfo): Promise<any> {
  return api('tuya.m.device.scene.file.delete', {
    gwId: devInfo.gwId || devInfo.devId,
    sceneId: `${sceneId}`,
  });
};

const getAuth = function (fileName: string, devInfo: PanelInfo.DevInfo) {
  return api('tuya.m.storage.post.sign', {
    devId: devInfo.devId,
    biz: 'scene',
    type: 'image',
    isIE: false,
    uploadFileName: fileName,
  });
};

const uploadScenePic = async (
  res: any,
  sceneId: string,
  devInfo: PanelInfo.DevInfo
): Promise<any> => {
  try {
    const { devId } = devInfo;
    if (!devId || !sceneId) {
      throw new Error('Missing required params');
    }
    // 获取后缀
    const index = res.uri.lastIndexOf('.');
    const ext = (res.uri.substr(index + 1) || '').toLowerCase();
    const timestamp = Date.now();
    const filename = `${devId}_${sceneId}_${timestamp}.${ext}`;
    const auth = (await getAuth(filename, devInfo)) || {};
    const { sign, AWSAccessKeyId, ossAccessId, policy, cloudkey, bucketUrl } = auth;
    if (ext === 'gif') {
      throw new Error('Gif Not Supported');
    }
    let type = '';
    switch (ext) {
      case 'jpg':
      case 'jpeg':
        type = 'image/jpeg';
        break;
      case 'png':
        type = 'image/png';
        break;
      default:
        break;
    }

    const formData = new global.FormData();

    // 美国区
    if (AWSAccessKeyId) {
      formData.append('AWSAccessKeyId', AWSAccessKeyId);
    }
    // 中国区
    if (ossAccessId) {
      formData.append('OSSAccessKeyId', ossAccessId);
    }
    formData.append('Signature', sign);
    formData.append('policy', policy);
    formData.append('key', cloudkey);
    formData.append('file', {
      type,
      uri: res.uri,
      name: filename,
      size: res.fileSize,
    });
    const data = await global.fetch(bucketUrl, {
      headers: { 'Content-Type': 'multipart/form-data' },
      body: formData,
      method: 'POST',
    });

    // console.log('===dadadadadad', auth);
    // uploadPic(bucketUrl, auth, bucketUrl);
    if (data.ok) {
      // const ret = await editScenePic(sceneId, cloudkey, res.fileSize, devInfo);
      // if (!ret) {
      //   throw new Error('Edit Scene Pic Error');
      // }
      return cloudkey;
    }
    // return cloudkey;
    throw new Error('Fetch Error');
  } catch (e) {}
};
const getBindScene = (devId: string): Promise<Scene[]> => {
  return new Promise((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.linkage.rule.bind.wifi.query',
      postData: {
        devId,
      },
      v: '1.0',
    };
    request(requestData, resolve, reject);
  });
};

const getAutomation = (devId: string): Promise<Automation[]> => {
  return new Promise<Automation[]>((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.linkage.rule.brief.query',
      postData: {
        devId,
      },
      v: '1.0',
    };
    request(requestData, resolve, reject);
  });
};

const bindAutomation = (scene: Scene): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.linkage.rule.bind.wifi.save',
      postData: {
        ...scene,
      },
      v: '1.0',
    };
    request(requestData, resolve, reject);
  });
};
const unbindAutomation = ({ devId, btnId }: Scene): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.linkage.rule.bind.wifi.remove',
      postData: {
        devId,
        btnId,
      },
      v: '1.0',
    };
    request(requestData, resolve, reject);
  });
};
const excuteAutomation = ({ ruleId }: Scene): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    const requestData: RequestDataTypes = {
      a: 'tuya.m.linkage.rule.trigger',
      postData: {
        ruleId,
      },
      v: '1.0',
    };
    request(requestData, resolve, reject);
  });
};

const getUploadSign = (biz, uploadFileName, type = 'image', method = 'POST') => {
  return new Promise((resolve, reject) => {
    request(
      {
        a: 'tuya.m.storage.upload.sign',
        postData: {
          biz,
          type,
          uploadFileName,
          method, // 若仅支持PUT则返回PUT
        },
        v: '3.0',
      },
      (d) => {
        const data = Utils.JsonUtils.parseJSON(d);
        resolve(data);
      },
      (error) => {
        reject(error);
      }
    );
  });
};

const uploadImageFile = async (res: any, devInfo: any) => {
  try {
    const biz = 'scene';
    const index = res.uri.lastIndexOf('.');
    const ext = (res.uri.substr(index + 1) || '').toLowerCase();
    const timestamp = Date.now();
    const filename = `${devInfo.devId}_${timestamp}.${ext}`;
    const auth = (await getUploadSign(biz, filename)) || {};
    // console.log('====auth====', auth);
    const { headers, cloudKey, method, url, type, formData, postData } = auth;
    const isPutMethod = /put/gi.test(method);

    if (ext === 'gif') {
      throw new Error('Gif Not Supported');
    }
    let fileType = '';
    switch (ext) {
      case 'jpg':
      case 'jpeg':
        fileType = 'image/jpeg';
        break;
      case 'png':
        fileType = 'image/png';
        break;
      default:
        break;
    }

    let resData;
    if (isPutMethod) {
      if (!NativeModules.RNFetchBlob) {
        throw new Error('Current Version Not support RN Fetch Blob');
      } else {
        // const RNFetchBlob = require('rn-fetch-blob').default;
        resData = await RNFetchBlob.fetch(
          'PUT',
          url,
          headers,
          Platform.OS === 'ios' ? `RNFetchBlob-${res.uri}` : RNFetchBlob.wrap(res.path)
        );
      }
    } else if (/cos/gi.test(type)) {
      // 腾讯云cos post上传取formData, 其他区取postData，且body结构不同
      const body = new global.FormData();
      Object.keys(formData).forEach((key) => {
        body.append(key, formData[key]);
      });
      body.append('file', {
        type: fileType,
        uri: res.uri,
        name: filename,
        size: res.fileSize,
      });
      resData = await global.fetch(url, {
        headers,
        body,
        method: 'POST',
      });
    } else {
      const body = new global.FormData();
      const { sign, AWSAccessKeyId, ossAccessId, policy, bucketUrl } = postData;
      if (AWSAccessKeyId) {
        body.append('AWSAccessKeyId', AWSAccessKeyId);
      }
      if (ossAccessId) {
        body.append('OSSAccessKeyId', ossAccessId);
      }
      body.append('Signature', sign);
      body.append('policy', policy);
      body.append('key', cloudKey);
      body.append('file', {
        type: fileType,
        uri: res.uri,
        name: filename,
        size: res.fileSize,
      });

      resData = await global.fetch(bucketUrl, {
        headers: { 'Content-Type': 'multipart/form-data' },
        body,
        method: 'POST',
      });
    }
    console.log('====xml=====', resData);
    if (!resData) {
      throw new Error('Response Error');
    }
    const statusCode = isPutMethod ? resData.info().status : resData.status;

    return {
      success: /^2\d{2}/.test(statusCode),
      cloudKey,
    };
  } catch (err) {
    console.warn(' ======== upload error ======== ', err);
  }
};

const SceneAPI: SceneAPITypes = {
  uploadScenePic,
  deleteScenePic,
  getBindScene,
  getAutomation,
  bindAutomation,
  unbindAutomation,
  excuteAutomation,
  getScenePic,
  uploadImageFile,
};
export default SceneAPI;
