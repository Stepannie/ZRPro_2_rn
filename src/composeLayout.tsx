import { TYSdk, Theme, NavigationComponentClass, DevInfo } from 'tuya-panel-kit';
import { Provider, connect, useSelector, ConnectedComponent } from 'react-redux';
import React, { Component } from 'react';
import { Store } from 'redux';
import _ from 'lodash';

import { View } from 'react-native';
import {
  devInfoChange,
  deviceChange,
  responseUpdateDp,
  changeLocalDpState,
  changeExtraInfo,
} from './redux/modules/common';
import theme from './theme';
import { RootStateType } from './interface/Redux';
import Dp from './dp';
import { parseAppParams, validateToken } from './config/utilFun';
import { ExtraInfoProps } from './config/interfaceDefine';

console.disableYellowBox = true;

const TYEvent = TYSdk.event;
const TYDevice = TYSdk.device;

// const RootIntercept = ({ RootComponent }: { RootComponent: ConnectedComponent<any, any> }) => {
const RootIntercept = (props: { RootComponent: React.ComponentType<any>; extraInfo?: any }) => {
  // const RootIntercept = (props: { RootComponent: ConnectedComponent<any, any> }, extraInfo: any) => {
  const { RootComponent, extraInfo } = props; // 从 props 中提取 RootComponent
  const { devInfo, dpState, localDpState } = useSelector(
    ({ devInfo, dpState, localDpState }: RootStateType) => ({
      devInfo,
      dpState,
      localDpState,
      extraInfo,
    })
  );

  // console.log('%c [  ]-26', 'font-size:13px; background:pink; color:#bf2c9f;', dpState);
  if (_.isEmpty(devInfo) || _.isEmpty(dpState) || _.isEmpty(localDpState)) {
    return <View />;
  }

  return <RootComponent extraInfo={extraInfo} />;
  //  return <RootComponent />;
};

const composeLayout = (
  store: Store,
  INavigator: NavigationComponentClass,
  extraInfo: any
): React.ReactNode => {
  const NavigatorLayoutContainer = connect(_.identity)(INavigator);
  const { dispatch } = store;

  TYEvent.on('deviceDataChange', (data: any) => {
    switch (data.type) {
      case 'dpData':
        dispatch(responseUpdateDp(data.payload));
        break;
      default:
        dispatch(deviceChange(data.payload));
        break;
    }
  });

  TYEvent.on('networkStateChange', (data) => {
    dispatch(deviceChange(data));
  });

  // const getCodeData = Object.keys(data.payload);
  // const changeData: any = {};
  // // eslint-disable-next-line array-callback-return
  // getCodeData.map((item) => {
  //   if (localDpData.indexOf(item) !== -1) {
  //     changeData[item] = data.payload[item];
  //   }
  // });
  // dispatch(changeLocalDpState({ ...changeData }));

  const localDpData = [
    Dp.all_mode,
    Dp.diy_mode,
    Dp.cook_temperature,
    Dp.cook_time,
    Dp.menu_id,
    // Dp.recipe_mode,
    Dp.up_temp,
    Dp.down_temp,
  ];
  class PanelComponent extends Component<{ devInfo: DevInfo }> {
    constructor(props: { devInfo: DevInfo }) {
      super(props);
      // const extraInfo = {
      //   context: {
      //     clientId: "428a8310cd442757ae699df5d894f051",
      //     fromType: "home",
      //     token: "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJsb2dpblR5cGUiOiJjbGllbnQiLCJsb2dpbklkIjoiYXBwX3VzZXI6YXkxNzEwOTI2ODczNzQzVGhrN2YiLCJyblN0ciI6IjRrT2NtWnR1SHVxcWgyNVNXaXFyR1dhbmVLTlB1TXg0IiwiY2xpZW50aWQiOiI0MjhhODMxMGNkNDQyNzU3YWU2OTlkZjVkODk0ZjA1MSIsImNsaWVudEtleSI6ImFwcCIsInR0byI6Mzg4ODAwMCwidXNlcklkIjoiYXkxNzEwOTI2ODczNzQzVGhrN2YiLCJ1c2VyTmFtZSI6IjE4MjE4NjQwNTAxIiwibmlja05hbWUiOiLnlJ_mtLvlrrYwNTAxIn0.2thXIIYnzQRdVCTo3gYHN3rMhgfx4H-qvKFtMQxRiXQ",
      //     tuyaDid: "vdevo174530203346679",
      //     tuyaPid: "sauzteb7hfrgzgas",
      //     userId: "ay1710926873743Thk7f",
      //     userName: "86-18218640501"
      //   },
      //   router: {},
      //   config: {}
      // };
      // dispatch(changeExtraInfo(extraInfo || {}));
      /**TODO:ExtraInfo 获取*/
      let { extraInfo } = this.props;
      // const tokenNew = 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJsb2dpblR5cGUiOiJjbGllbnQiLCJsb2dpbklkIjoiYXBwX3VzZXI6YXkxNzEwOTI2ODczNzQzVGhrN2YiLCJyblN0ciI6InhBT0U5S0p2Y1RFbG1lejRsTlA4VkM3V2k3U3l0WDZQIiwiY2xpZW50aWQiOiI0MjhhODMxMGNkNDQyNzU3YWU2OTlkZjVkODk0ZjA1MSIsImNsaWVudEtleSI6ImFwcCIsInR0byI6Mzg4ODAwMCwidXNlcklkIjoiYXkxNzEwOTI2ODczNzQzVGhrN2YiLCJ1c2VyTmFtZSI6IjE4MjE4NjQwNTAxIiwibmlja05hbWUiOiLnlJ_mtLvlrrYwNTAxIn0.W_uYr4m-llQs6Sn68CVnoehQkeckpZq_FL9uM9iCn-8'
      // console.log('extraInfo---', extraInfo);
      // const appPrams = parseAppParams(extraInfo) as ExtraInfoProps;
      const appParams = parseAppParams(extraInfo) as ExtraInfoProps;
      const nextAppParams: ExtraInfoProps = {
        ...appParams,
        context: {
          ...appParams.context,
          token: validateToken(appParams.context?.token as string),
        },
      };
      // console.log('composeLayout-----appPrams', nextAppParams);
      dispatch(changeExtraInfo(nextAppParams));
      // dispatch(changeExtraInfo(appPramsNew));
      if (props && props.devInfo && props.devInfo.devId) {
        TYDevice.setDeviceInfo(props.devInfo);
        TYDevice.getDeviceInfo().then((data: DevInfo) => {
          dispatch(devInfoChange(data));
          const localData: any = {};
          // eslint-disable-next-line array-callback-return
          localDpData.map((item) => {
            // localDpData
            const codeID: any = TYSdk.device.getDpIdByCode(item);
            const codeVal = data.dps[codeID];
            localData[item] = codeVal;
          });

          if (!data.dps[TYSdk.device.getDpIdByCode(Dp.dpSwitch)]) {
            localData[Dp.all_mode] = Number(Dp.dpNoMode);
          }

          dispatch(changeLocalDpState(localData));
        });
      } else {
        TYDevice.getDeviceInfo().then((data: DevInfo) => dispatch(devInfoChange(data)));
      }
    }

    render() {
      return (
        <Provider store={store}>
          <Theme theme={theme}>
            <RootIntercept RootComponent={NavigatorLayoutContainer} {...this.props} />
          </Theme>
        </Provider>
      );
    }
  }

  return PanelComponent;
};

export default composeLayout;
