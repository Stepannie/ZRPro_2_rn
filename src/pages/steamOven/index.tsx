import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  DeviceEventEmitter,
  ImageBackground,
} from 'react-native';
import { connect } from 'react-redux';
import { SteamOvenPropsType, SteamOvenStateType } from '@/pages/interface';
import Radio from '@/radio';
import { TYSdk, TYText, Modal } from 'tuya-panel-kit';
import Strings from '@/i18n';

import Dp from '@/dp';
import { changeLocalDpState, changeRecipData } from '@/redux/modules/common';
import modeConfig from '@/data/modeConfig';
import data from '@/data';
import DeviceAPI from '@/api/DeviceAPI';
import _ from 'lodash';
import CookMode from './cookMode';
import RecipeMode from './recipeMode';
import CustomMode from './customMode';
import Working from './workingNew';
import ModalParam from '@/components/ModalParam';
import { CooKStatus } from '@/data/enum';
import Images from '@/asset';

const { cx, width } = Radio;
const { getCustomData } = data;
const { defaultCustomParam, getNowStepID, modeScope } = modeConfig;
class SteamOvenLayout extends Component<SteamOvenPropsType, SteamOvenStateType> {
  constructor(props: SteamOvenPropsType) {
    super(props);
    this.state = {
      selectMode: this.getChangeMode(props.allMode),
      layoutInfo: {
        width: 0,
        height: 0,
      },
    };
  }

  componentDidMount() {
    this.getCloudRecipData();
    this.listener = DeviceEventEmitter.addListener('modifyParams', this.showModifyParams);
    // console.log('SteamOvenLayout componentDidMount', this.listener)
  }

  /**
   * 设备运行时点开修改参数
   */
  showModifyParams = () => {
    // console.log('showmodifyparams---进来',this.props)
    const {
      cookStatus,
      appointment_time,
      cookMode,
      cook_temperature,
      upTemp,
      downTemp,
      remain_time,
      cookTime,
      micro_output_power,
      humidity,
      microAssisted,
      diyMode,
      menuId,
    } = this.props;
    /**TODO:diy模式，包含用户diy或者设备diy */
    const { nowStep } = getNowStepID(diyMode);
    const recipData = getCustomData(diyMode);
    const selectData = recipData[nowStep - 1] || recipData[0];
    const isDiyMode = cookMode === Dp.dpDiyMode || cookMode === Dp.dpDiyDevice;
    const nowMode = recipData[nowStep - 1]?.mode;
    // const getNowData = isDiyMode ? _.cloneDeep(modeScope[`modeConfig${nowMode}`]) : _.cloneDeep(modeScope[`modeConfig${cookMode}`]);
    // const { timeStep } = getNowData;
    // const { mode, temp1, temp2, time } = selectData;
    // console.log('mode, temp1, temp2, time', mode, temp1, temp2, time)
    // const timeH = String(Math.floor(time / 60 / 60)).padStart(2, '0');
    // const timeM = String(Math.floor(time / 60) % 60).padStart(2, '0');
    // const timeS = String(time % 60).padStart(2, '0');
    Modal.render(
      <ModalParam
        recipData={recipData}
        nowStep={nowStep}
        allMode={cookMode}
        menuId={menuId}
        appointment_time={appointment_time}
        onCancel={() => {
          Modal.close();
        }}
        mode={isDiyMode ? selectData.mode : cookMode} // 修改参数模式为自定义的时候 将mode值改为当前烹饪段的模式
        cookTemperature={isDiyMode ? selectData.temp1 : cook_temperature}
        upTemp={isDiyMode ? selectData.temp1 : upTemp}
        downTemp={isDiyMode ? selectData.temp2 : downTemp}
        remainTime={remain_time}
        cookTime={isDiyMode ? selectData.time : cookTime}
        cookStatus={cookStatus as CooKStatus}
        power={micro_output_power}
        humidity={humidity}
        microAssisted={microAssisted}
      />,
      { alignContainer: 'bottom' }
    );
  };

  componentWillUnmount() {
    if (this.listener) {
      this.listener.remove();
    }
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.allMode !== this.props.allMode) {
      const newMode = this.getChangeMode(newProps.allMode);
      if (this.state.selectMode !== newMode) {
        this.setState({ selectMode: newMode });
      }
      if (
        [Dp.dpRecipMode, Dp.dpRecipCloudMode, Dp.dpDiyMode, Dp.dpDiyDevice].indexOf(
          newProps.allMode
        ) === -1
      ) {
        const { timeDefault, tempDefault1, tempDefault2 } =
          defaultCustomParam[`paramMode${newProps.allMode}`];
        this.props.dispatch(
          changeLocalDpState({
            [Dp.cook_temperature]: tempDefault1,
            [Dp.up_temp]: tempDefault1,
            [Dp.down_temp]: tempDefault2,
            [Dp.cook_time]: timeDefault,
          })
        );
      }
    }
    // 步骤变化关闭弹窗, 防止发送旧数据
    if (newProps.diyMode !== this.props.diyMode) {
      Modal.close();
    }
  };

  getChangeMode = (mode: string) => {
    /**TODO:diy模式，包含用户diy或者设备diy */
    const isDiyMode = mode === Dp.dpDiyMode || mode === Dp.dpDiyDevice;
    const isRecipMode = mode === Dp.dpRecipMode || mode === Dp.dpRecipCloudMode;
    if (isDiyMode) {
      return 'custom_mode';
    }
    if (isRecipMode) {
      return 'local_recipes';
    }
    return 'cook_mode';
  };

  conatinerRef: any;

  calcLayout = () => {
    this.conatinerRef?.measure?.((x: any, y: any, w: any, h: any, px: any, py: any) => {
      // console.log('=this.layoutInfo.widththis.layoutInfo.width', w, h);
      this.setState({ layoutInfo: { width: w, height: h } });
      // this.layoutInfo.width = w;
      // this.layoutInfo.height = h;
    });
  };

  getCloudRecipData = async () => {
    const allTimerNo = _.times(11).slice(1);
    // const
    const allRecip = allTimerNo.map((item) => {
      return DeviceAPI.getDeviceCloudData(`recip${item}`);
    });
    const cloudRecipData: any[] = [];
    await Promise.all(allRecip).then((res) => {
      // console.log('=reree', res);
      // eslint-disable-next-line array-callback-return
      res.map((item) => {
        if (JSON.stringify(item) !== '{}') {
          cloudRecipData.push(item);
        }
      });
    });
    this.props.dispatch(changeRecipData({ recipDataCloud: cloudRecipData }));
  };

  _renderNav = () => {
    const navData = ['cook_mode', 'local_recipes', 'custom_mode'];
    /**TODO:对应的模式，分别为烹饪模式，本地菜谱模式，diy模式 */
    const putMode = ['1', Dp.dpRecipMode, Dp.dpDiyMode];
    return (
      <View style={styles.navStyle}>
        {navData.map((item, index) => {
          const selectJudge = this.state.selectMode === item;
          return (
            <TouchableOpacity
              key={item}
              style={[
                styles.navList,
                { borderBottomColor: selectJudge ? '#CDA286' : 'transparent' },
              ]}
              onPress={() => {
                this.props.navChange();
                // this.setState({ selectMode: item });
                // TYSdk.device.putDeviceData({ [Dp.all_mode]: putMode[index] });
                this.props.dispatch(changeLocalDpState({ [Dp.all_mode]: Number(putMode[index]) }));
                if (item === 'custom_mode') {
                  this.props.dispatch(changeRecipData({ customSelectID: 0 }));
                  this.getCloudRecipData();
                }
              }}
            >
              <TYText
                text={Strings.getLang(`dsc_steam_${item}`, 'name')}
                style={{
                  fontSize: cx(13),
                  color: '#000000',
                  opacity: selectJudge ? 1 : 0.7,
                  fontWeight: selectJudge ? '500' : '400',
                }}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  _renderBody = (code: string) => {
    const { showTostTip, remindArr } = this.props;
    switch (code) {
      case 'cook_mode':
        return (
          <CookMode
            remindArr={remindArr}
            navigation={this.props.navigation}
            showTostTip={showTostTip}
          />
        );
      case 'local_recipes':
        return <RecipeMode navigation={this.props.navigation} />;
      case 'custom_mode':
        return <CustomMode navigation={this.props.navigation} showTostTip={showTostTip} />;
      default:
        return (
          <CookMode
            navigation={this.props.navigation}
            remindArr={remindArr}
            showTostTip={showTostTip}
          />
        );
    }
  };
  // 说明书跳转栏
  _renderInstructionsBar = () => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (!this.state.isNavigating) {
            this.setState({ isNavigating: true }); // 设置为正在导航状态
            this.props.navigation.push('instructions', { productId: this.props.devInfo.productId });
            // 当导航操作完成（比如可以监听页面切换完成的回调，具体取决于导航库的功能），再将标志位设回false
            // 假设这里简单地通过一个定时器模拟操作完成后的状态重置，实际中要根据准确的时机来设置
            setTimeout(() => {
              this.setState({ isNavigating: false });
            }, 500);
          }
        }}
        style={{
          width: '94%',
          flexDirection: 'row',
          backgroundColor: 'white',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: cx(10),
          elevation: 2,
          shadowColor: '#333',
          shadowOffset: { width: 1, height: 1 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
          marginTop: 0,
          marginBottom: cx(30),
        }}
      >
        <TYText text="电子说明书" style={{ width: '90%', fontSize: cx(16), lineHeight: cx(50) }} />
        <ImageBackground
          source={Images.rightArr}
          style={{ width: cx(10), height: cx(14) }}
          resizeMode="cover"
        />
      </TouchableOpacity>
    );
  };

  render(): JSX.Element {
    const {
      cookStatus,
      fault,
      appointment_time,
      dpState,
      cook_temperature,
      upTemp,
      downTemp,
      remain_time,
      cookTime,
      micro_output_power,
      humidity,
      microAssisted,
    } = this.props;
    const dontShowWork = [CooKStatus.STANDBY, CooKStatus.CANCEL];
    const cookStatusJudge = dontShowWork.indexOf(cookStatus as CooKStatus) !== -1;
    const { selectMode } = this.state;
    return (
      <View
        style={styles.container}
        ref={(r) => {
          this.conatinerRef = r;
        }}
        onLayout={this.calcLayout}
      >
        {fault !== 0 && (
          <View
            style={[
              styles.faultView,
              { width: this.state.layoutInfo.width, height: this.state.layoutInfo.height },
            ]}
          />
        )}

        {cookStatusJudge && this._renderNav()}
        {cookStatusJudge && this._renderBody(this.state.selectMode)}
        {selectMode === 'cook_mode' && cookStatusJudge && this._renderInstructionsBar()}
        {!cookStatusJudge && <Working navigation={this.props.navigation} />}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    position: 'relative',
  },
  navStyle: {
    width: cx(340),
    flexDirection: 'row',
  },
  navList: {
    borderBottomWidth: cx(1.5),
    borderStyle: 'solid',
    marginRight: cx(37),
    minWidth: cx(54),
    alignItems: 'center',
    paddingBottom: cx(5),
  },
  faultView: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
    zIndex: 9999,
    elevation: 500,
    overflow: 'hidden',
  },
});

const mapStateToProps = ({ dpState, devInfo, localDpState }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  allMode: localDpState[Dp.all_mode].toString(),
  cookStatus: dpState[Dp.cook_status],
  fault: dpState[Dp.fault],
  micro_output_power: dpState[Dp.micro_output_power],
  remain_time: dpState[Dp.remain_time],
  cookTime: dpState[Dp.cook_time],
  upTemp: dpState[Dp.up_temp],
  downTemp: dpState[Dp.down_temp],
  humidity: dpState[Dp.humidity],
  microAssisted: dpState[Dp.micro_assisted],
  cook_temperature: dpState[Dp.cook_temperature],
  diyMode: dpState[Dp.diy_mode],
  cookMode: dpState[Dp.all_mode].toString(),
  menuId: dpState[Dp.menu_id],
});
export default connect(mapStateToProps)(SteamOvenLayout);
