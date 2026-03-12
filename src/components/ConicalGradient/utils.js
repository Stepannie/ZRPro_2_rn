import { TYSdk } from 'tuya-panel-kit';

// eslint-disable-next-line import/prefer-default-export
export const isLargeAppRnVersion = target => {
  const versionInfo = TYSdk.mobile.mobileInfo.appRnVersion.split('.');
  if (+versionInfo[0] > +target[0]) {
    return true;
  } else if (
    versionInfo[1] !== undefined &&
    target[1] !== undefined &&
    +versionInfo[1] > +target[1]
  ) {
    return true;
  }
  if (versionInfo[2] !== undefined && target[2] !== undefined && +versionInfo[2] > +target[2]) {
    return true;
  }
  return false;
};
