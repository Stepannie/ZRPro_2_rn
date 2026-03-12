import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  DeviceEventEmitter,
} from 'react-native';
import { connect } from 'react-redux';
import { HomeNavPropsType, HomeNavStateType } from '@/pages/interface';
import Radio from '@/radio';
import Images from '@/asset';
import { Dialog, TYSdk, TYText } from 'tuya-panel-kit';
import Dp from '@/dp';
import Strings from '@/i18n';
import Shadow from '@/components/Shadow';
import modeConfig from '@/data/modeConfig';
import data from '@/data';
import { CooKStatus } from '@/data/enum';
import { isMicroMode } from '@/config/utilFun';
import { fetchCloudRecipeParams } from '@/config/apiDefine';

const { cx, width, cy } = Radio;
const { showModifyMode, getNowStepID } = modeConfig;
const { getCustomData } = data;
// twoStep
class HomeNavLayout extends Component<HomeNavPropsType, HomeNavStateType> {
  constructor(props: HomeNavPropsType) {
    super(props);
    this.state = {
      showTime: false,
      cloudRecipeData: [],
    };
  }
  _isMounted = false; // 组件挂载状态标记

  componentDidMount() {
    this._isMounted = true;
    this._isMounted = true;
    const { allMode } = this.props;
    /**云菜谱 */
    if (allMode === Dp.dpRecipCloudMode) {
      this.fetchRecipeData(); // 提取为独立方法，便于复用
    }
  }

  getCookContext() {
    const { cookStatus, fault, allMode, diyMode } = this.props;

    const isFaultFree = fault === 0;
    const isReservation = cookStatus === CooKStatus.RESERVATION;
    const isRunningStatus = [
      CooKStatus.RESERVATION,
      CooKStatus.PAUSE,
      CooKStatus.DONE,
      CooKStatus.COOKING,
      CooKStatus.PREHEATING,
      CooKStatus.PREAHEAT_WARMING,
    ].includes(cookStatus as CooKStatus);

    const isCookingProcess = [
      CooKStatus.COOKING,
      CooKStatus.PAUSE,
      CooKStatus.PREHEATING,
      CooKStatus.PREAHEAT_WARMING,
      CooKStatus.RESERVATION,
    ].includes(cookStatus as CooKStatus);

    const isRecipeMode = allMode === Dp.dpRecipMode || allMode === Dp.dpRecipCloudMode;
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;

    return {
      cookStatus,
      isFaultFree,
      isReservation,
      isRunningStatus,
      isCookingProcess,
      isRecipeMode,
      isDiyMode,
      diyMode,
    };
  }
  buildSteamSwitchItem = () => {
    const { dpSwitch } = this.props;
    return {
      code: 'steamSwitch',
      dpCode: Dp.dpSwitch,
      Img: dpSwitch ? Images.switchOn : Images.switchOff,
      value: dpSwitch,
      text: Strings.getLang(`dsc_rangehood_switch_${dpSwitch ? 'on' : 'off'}`, 'name'),
      disabled: false,
      onPress: () => {
        TYSdk.device.putDeviceData({ [Dp.dpSwitch]: !dpSwitch });
      },
    };
  };
  buildStartItem = (disabled: boolean) => {
    const { start, isShowBottomRemind, bottomRemindText, showTostTip, allMode } = this.props;
    return {
      code: 'start',
      dpCode: Dp.start,
      Img: Images[start ? 'start' : 'stop'],
      value: start,
      text: Strings.getLang(`dsc_cooking_${start ? 'off' : 'on'}`, 'name'),
      disabled,
      onPress: () => {
        if (isShowBottomRemind) {
          showTostTip(bottomRemindText);
          return;
        }
        if (disabled) return;
        TYSdk.device.putDeviceData({ [Dp.start]: !start });
      },
    };
  };

  buildLampItem = (disabled: boolean) => {
    const { lamp, showTostTip } = this.props;
    return {
      code: 'steamlamp',
      dpCode: Dp.lamp,
      Img: Images[`lamp${lamp ? 'On' : 'Off'}`],
      value: lamp,
      text: Strings.getLang('dsc_lamp', 'lamp'),
      disabled,
      onPress: () => {
        if (disabled) {
          showTostTip(Strings.getLang('dsc_switch_btn_tip', 'name'));
          return;
        }
        TYSdk.device.putDeviceData({ [Dp.lamp]: !lamp });
      },
    };
  };
  buildCancelItem = (disabled: boolean) => {
    const { cookStatus } = this.props;
    const isDone = cookStatus === CooKStatus.DONE;
    return {
      code: 'cancel',
      dpCode: Dp.cook_status,
      Img: isDone ? Images.backNav : Images.cancelIcon,
      value: false,
      text: isDone
        ? Strings.getLang('dsc_done_nav_btn_text', 'Cancel')
        : Strings.getLang('dsc_cancel', 'Cancel'),
      disabled,
      onPress: () => {
        if (disabled) return;
        TYSdk.device.putDeviceData({
          [Dp.cook_status]: CooKStatus.CANCEL,
        });
      },
    };
  };

  canShowModify(ctx: ReturnType<typeof this.getCookContext>) {
    const { isReservation, isRecipeMode, isDiyMode } = ctx;
    const { allMode } = this.props;
    return (isReservation && isRecipeMode) || (!isRecipeMode && showModifyMode.includes(allMode));
  }

  canShowStart(ctx: ReturnType<typeof this.getCookContext>, isDiyModeValid: boolean) {
    const { allMode, start } = this.props;
    return !ctx.isReservation && !isDiyModeValid && allMode !== Dp.dpDescaling;
  }

  getNavData = () => {
    const ctx = this.getCookContext();
    const { cookStatus, dpSwitch, lamp, start, allMode } = this.props;

    const standbyData = [this.buildSteamSwitchItem(), this.buildLampItem(!dpSwitch)];

    if (!ctx.isRunningStatus) {
      return standbyData;
    }

    const runningData: any[] = [this.buildCancelItem(!ctx.isFaultFree)];

    if (ctx.isCookingProcess) {
      const { nowStep } = getNowStepID(ctx.diyMode);
      const recipData = getCustomData(ctx.diyMode);
      const currentStep = recipData[nowStep - 1] || {};

      const isDiyModeValid =
        ctx.isDiyMode &&
        [CooKStatus.COOKING, CooKStatus.PAUSE].includes(cookStatus as CooKStatus) &&
        nowStep <= 0;

      if (this.canShowStart(ctx, isDiyModeValid)) {
        runningData.push(this.buildStartItem(!ctx.isFaultFree || allMode === Dp.dpDescaling));
      }

      if (this.canShowModify(ctx)) {
        runningData.push({
          code: 'modify',
          Img: Images.modify,
          text: Strings.getLang('dsc_modify_parameters', 'Modify parameters'),
          disabled:
            !ctx.isFaultFree ||
            cookStatus === CooKStatus.PREAHEAT_WARMING ||
            (isDiyModeValid && currentStep.mode === Dp.dpThaw),
          onPress: () => DeviceEventEmitter.emit('modifyParams'),
        });
      }
    } else {
      runningData.push(this.buildLampItem(!dpSwitch || !ctx.isFaultFree));
    }

    return runningData;
  };

  // eslint-disable-next-line react/sort-comp
  _renderList = (item: any) => {
    if (!item) return null;

    const { cookStatus, fault } = this.props;
    const { code, dpCode, Img, value, text, disabled, onPress } = item;

    if (
      [CooKStatus.DONE, CooKStatus.RESERVATION].includes(cookStatus as CooKStatus) &&
      !['cancel', 'modify'].includes(code)
    ) {
      return null;
    }

    const isGrey = cookStatus === CooKStatus.PREAHEAT_WARMING && code === 'modify';

    return (
      <TouchableOpacity
        key={code}
        style={[styles.btnlist, { opacity: isGrey || disabled ? 0.5 : 1 }]}
        // disabled={disabled}
        onPress={() => {
          if (fault !== 0) return this.props.faultTip();
          onPress ? onPress() : TYSdk.device.putDeviceData({ [dpCode]: !value });
        }}
      >
        <Image
          source={Img}
          resizeMode="contain"
          style={[styles.listImgBig, { opacity: disabled ? 0.6 : 1 }]}
        />
        <TYText
          numberOfLines={1}
          text={text}
          style={[styles.imgText, { opacity: disabled ? 0.6 : 1 }]}
        />
      </TouchableOpacity>
    );
  };
  /**提示弹框显示 */
  showDialogFun = () => {
    Dialog.custom({
      title: '微波功能提醒',
      cancelText: '',
      confirmText: '',
      content: (
        <View style={styles.dialogContentPanel}>
          <TYText
            text="出于使用安全考虑，下发微波相关功能请到机器前操作。"
            style={styles.dialogContentTitle}
          />
          <TYText
            text="使用此功能请勿：放入金属器皿、密封包装、带壳鸡蛋；空载等。"
            style={styles.dialogContentTitle}
          />
        </View>
      ),
      footer: () => (
        <View style={styles.dialogFooterPanel}>
          <TouchableOpacity
            onPress={() => {
              Dialog.close();
            }}
            style={styles.dialogFooterBtnPanel}
          >
            <TYText style={styles.dialogFooterText} text="知道了" />
          </TouchableOpacity>
        </View>
      ),
    });
  };
  /**含微波相关模式时，显示微波相关模式提示 */
  renderMicroModeTip = () => {
    return (
      <TouchableOpacity style={styles.microModeView} onPress={this.showDialogFun}>
        <TYText text="含微波模式需到设备端进行操作" style={styles.microModeText} />
        <Image source={Images.whatIcon} style={styles.microModeIcon} />
      </TouchableOpacity>
    );
  };
  /**当微波相关模式或者diy、菜谱包含微波相关模式时,需要判断云菜谱 */
  isMicroMode = () => {
    const { allMode, diyMode, menuId, extraInfo } = this.props;
    const ctx = this.getCookContext();
    if (!ctx.isRunningStatus) return false;
    const { modeRecipData } = modeConfig;
    if (isMicroMode(allMode)) {
      return true;
    }
    //diy模式时，需要判断diyMode是否包含微波相关模式
    if (allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice) {
      // console.log('getCustomData(diyMode)', getCustomData(diyMode));
      return getCustomData(diyMode).some((item: any) => isMicroMode(item.mode));
    }
    if (allMode === Dp.dpRecipMode) {
      return modeRecipData[menuId]?.some((item: any) => isMicroMode(item.mode));
    }
    if (allMode === Dp.dpRecipCloudMode) {
      const { cloudRecipeData } = this.state;
      return this.state.cloudRecipeData?.some((item: any) => isMicroMode(item.mode));
    }
    /**云菜谱是否包含微波 */
    // if (allMode === Dp.dpRecipCloudMode) {
    //   const cloudRecipData = await fetchCloudRecipeParams(extraInfo, menuId);
    //   console.log('cloudRecipData', cloudRecipData);
    //   return cloudRecipData?.some((item: any) => isMicroMode(item.mode));
    //   // return modeRecipCloudData[menuId]?.some((item: any) => isMicroMode(item.mode));
    // }
    return false;
  };
  // 提取请求逻辑为独立方法
  fetchRecipeData = async () => {
    const { extraInfo, menuId } = this.props;
    // 确保extraInfo和menuId存在再请求
    if (!extraInfo || !menuId) {
      return;
    }
    try {
      // 使用async/await使代码更清晰
      const resParams = await fetchCloudRecipeParams(extraInfo, menuId);
      console.log('resParams', resParams);

      // 检查组件是否已卸载，避免内存泄漏
      if (this._isMounted) {
        this.setState({
          cloudRecipeData: resParams?.cookParams || [],
        });
      }
    } catch (error) {
      console.error('请求食谱数据失败:', error);
      // 确保组件已挂载再更新状态
      if (this._isMounted) {
        this.setState({
          // 可以根据实际需求重置其他状态
          cloudRecipeData: [],
        });
      }
    }
  };

  render(): JSX.Element {
    const { allMode, fault, cookStatus } = this.props;
    // console.log('cookMode----this.getNavData()', this.getNavData());
    return (
      <>
        {this.isMicroMode() ? (
          this.renderMicroModeTip()
        ) : (
          <Shadow style={styles.container}>
            {this.getNavData().map((item) => {
              return this._renderList(item);
            })}
          </Shadow>
        )}
      </>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    minHeight: cx(87),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    // backgroundColor: 'rgba(212, 51, 51, 0.9)',
    // borderTopWidth: cx(1),
    // borderTopColor: 'rgba(0,0,0,0.13)',
    // borderStyle: 'solid',
    paddingTop: cx(10),
    paddingBottom: Radio.iPhoneX ? cx(15) : cx(5),
  },
  btnlist: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: cx(100),
    height: cx(68),
    zIndex: 99,
  },
  listImg: {
    width: cx(29),
    height: cx(29),
    marginBottom: cx(12),
  },
  listImgBig: {
    width: cx(42),
    height: cx(42),
    marginBottom: cx(5),
  },
  imgText: {
    color: '#666666',
    fontSize: cx(14),
  },
  dialogContentPanel: {
    width: '100%',
    flexDirection: 'column',
    padding: cy(15),
  },
  microModeView: {
    width: width,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: cy(30),
  },
  microModeText: {
    fontSize: cx(14),
    color: 'rgba(0, 0, 0, 0.26)',
  },
  microModeIcon: {
    width: cx(16),
    height: cx(16),
    marginLeft: cx(5),
  },
  dialogContentTitle: {
    fontSize: cx(16),
    lineHeight: cx(16) * 1.5,
    color: 'rgba(0,0,0,0.6)',
    marginBottom: cy(16),
  },
  dialogContentSubTitle: {
    fontSize: cx(14),
    color: 'rgba(0,0,0,0.6)',
    marginTop: cy(16),
  },
  dialogFooterPanel: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: cy(5),
    marginBottom: cy(25),
  },
  dialogFooterBtnPanel: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#AC764A',
    paddingVertical: cy(10),
  },
  dialogFooterText: {
    fontSize: cx(14),
    color: '#fff',
  },
});

const mapStateToProps = ({
  dpState,
  devInfo,
  recipData,
  localDpState,
  extraInfo,
}: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  extraInfo,
  rangehoodSwitch: dpState[Dp.rangehood_switch],
  dpSwitch: dpState[Dp.dpSwitch],
  start: dpState[Dp.start],
  lamp: dpState[Dp.lamp],
  cookStatus: dpState[Dp.cook_status],
  light: dpState[Dp.light],
  appointmentTime: dpState[Dp.appointment_time],
  ragLock: dpState[Dp.rag_lock],
  fault: dpState[Dp.fault],
  customSelectID: recipData.customSelectID,
  allMode: dpState[Dp.all_mode].toString(),
  downTemp: dpState[Dp.down_temp],
  upTemp: dpState[Dp.up_temp],
  diyMode: dpState[Dp.diy_mode],
  cookTime: dpState[Dp.cook_time],
  cookTemperature: dpState[Dp.cook_temperature],
  menuId: dpState[Dp.cloud_menu_id],
  // recipeMode: localDpState[Dp.recipe_mode],
  // poweronoff:dpState[Dp.poweronoff],
});
export default connect(mapStateToProps)(HomeNavLayout);
