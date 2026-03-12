import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageBackground,
  ImageStyle,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
import { HomePropsType, HomeStateType } from '@/pages/interface';
import Radio from '@/radio';
import { Toast, TYSdk, TYText, Modal } from 'tuya-panel-kit';
import Images from '@/asset';
import Strings from '@/i18n';
import Dp from '@/dp';
import _ from 'lodash';
import DeviceAPI from '@/api/DeviceAPI';
import { changeExtraInfo, changeLocalDpState, changeRecipData } from '@/redux/modules/common';
import modeConfig from '@/data/modeConfig';
import NavBarSwitch from '@/components/NavBarSwitch';
import HomeNav from './homeNav';
import SteamOven from '../steamOven';
import ShowStatus from './ShowStatus';
import data from '@/data';
import ShawRecContainer from '@/components/shawRecContainer';
import { api } from '@/api/common';
import { fetchCiotPid, fetchCloudRecipeParams } from '@/config/apiDefine';

const { defaultCustomParam, getNowStepID } = modeConfig;
const { cx, width } = Radio;
const { getCustomData, getRemindArr } = data;
const User_Customization_Key = 'userCustomization';

class HomeLayout extends Component<HomePropsType, HomeStateType> {
  constructor(props: HomePropsType) {
    super(props);
    this.state = {
      // steamed
      nowTypes: Dp.dpSwitch,
      childShow: false,
      faultShow: false,
      custonTipShow: false,
      modeTipShow: false,
      showTostText: '',
      showTost: false,
      layoutInfo: {
        width: 0,
        height: 0,
      },
      isShowTopRemind: false, // 顶部异常提醒【除垢提醒】
      isShowBottomRemind: false, // 底部异常提醒【柜门或缺水提醒】
      bottomRemindText: '', // 底部异常提醒文字
      remindCodeArray: [], // 异常故障数组
      isShowDescaleConfirmModal: false,
      noRemindAgain: false,
      isNavigating: false, // 初始化为未在导航状态
      extraInfoObj: props.extraInfo,
    };
  }

  updateRemindCodeArray = (remind: any) => {
    const remindArr = getRemindArr(remind);
    this.setState({ remindCodeArray: remindArr }, () => {
      this.getRemindShow(remindArr);
    });
  };
  /**
   * 组件挂载完成后执行的异步方法
   * 该方法根据默认自定义参数配置，设置初始的烹饪参数
   */
  componentDidMount = async () => {
    const { extraInfo, dispatch } = this.props;
    if (defaultCustomParam[`paramMode${this.props.allMode}`]) {
      const { timeDefault, tempDefault1, tempDefault2 } =
        defaultCustomParam[`paramMode${this.props.allMode}`];

      const changeDP = {
        [Dp.cook_temperature]: tempDefault1,
        [Dp.up_temp]: tempDefault1,
        [Dp.down_temp]: tempDefault2,
        [Dp.cook_time]: timeDefault,
      };

      // if(!this.props.dpSwitch){
      //   changeDP[Dp.all_mode] = '0'
      // }
      dispatch(changeLocalDpState({ ...changeDP }));
    }
    this.updateRemindCodeArray(this.props.remind);
    this.getDescaleRemind();
    const appParams = this.props.extraInfo;
    // fetchCloudRecipeParams(appParams).then((res) => {
    //   console.log('=cloudRecipData---', res);
    // })
    fetchCiotPid(appParams).then((res: any) => {
      const appParamsNew = {
        ...appParams,
        context: {
          ...appParams.context,
          ciotPid: res.pid,
        },
      };
      // console.log('=appParamsNew---', appParamsNew);
      dispatch(changeExtraInfo(appParamsNew));
    });
  };

  // eslint-disable-next-line react/sort-comp
  /**
   * // 异步获取云端食谱数据
   */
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
  /**
   * 当组件接收到新的props时调用此方法
   * 该方法用于处理即将传递给组件的新属性
   * 主要目的是检查新属性是否与当前属性中的不同
   * 如果不同，则显示相应的提示信息
   *
   * @param newProps 即将传递给组件的新属性对象
   */
  componentWillReceiveProps = (newProps: any) => {
    if (newProps.ragLock !== this.props.ragLock) {
      this.showTostTip(Strings.getLang(`dsc_lock_tip_${newProps.ragLock ? 'on' : 'off'}`, 'name'));
    }
    if (newProps.remind !== this.props.remind) {
      this.updateRemindCodeArray(newProps.remind);
    }
  };
  conatinerRef: any;
  /**
   * 计算布局信息
   *
   * 此函数用于测量并获取容器组件的布局信息，特别是宽度和高度
   * 它通过调用容器的 measure 方法来获取这些信息，并更新组件的状态以反映这些测量结果
   */
  calcLayout = () => {
    this.conatinerRef?.measure?.((x: any, y: any, w: any, h: any) => {
      this.setState({ layoutInfo: { width: w, height: h } });
    });
  };
  /**
   * 显示吐司提示
   *
   * 此函数的目的是更新组件的状态，以展示一个带有指定文本的吐司提示
   * 它先后更新两个状态变量：先更新显示的吐司文本，然后更新控制吐司显示隐藏的标志
   *
   * @param showText 要在吐司中显示的文本
   */
  showTostTip = (showText: string) => {
    this.setState(
      {
        showTostText: showText,
      },
      () => {
        this.setState({ showTost: true });
      }
    );
  };
  // 获取上下弹框是否显示
  getRemindShow = (arr: number[]) => {
    this.setState({
      isShowTopRemind: arr.includes(3) ? true : false,
    });
    if (arr.includes(1) && arr.includes(2)) {
      this.setState({
        isShowBottomRemind: true,
        bottomRemindText: '蒸烤箱炉门未关，请及时关闭',
      });
    } else if (arr.includes(1)) {
      this.setState({
        isShowBottomRemind: true,
        bottomRemindText: '蒸烤箱炉门未关，请及时关闭',
      });
    } else if (arr.includes(2)) {
      this.setState({
        isShowBottomRemind: true,
        bottomRemindText: '水箱水位过低，请及时补充水量',
      });
    } else {
      this.setState({
        isShowBottomRemind: false,
        bottomRemindText: '',
      });
    }
  };
  /**
   * 渲染顶部导航栏，包括设备信息和操作按钮
   * 此函数解释了导航栏的结构和如何响应用户交互
   */
  _renderTopBar = () => {
    const { dpSwitch, devInfo } = this.props;
    return (
      <NavBarSwitch
        color="rgba(0,0,0,0.90)"
        titles={this.props.devInfo.name}
        right={{
          content: (
            <View style={styles.rightTopView}>
              <View style={{ width: cx(46), height: cx(17) }} />
              <TouchableOpacity
                onPress={() => TYSdk.native.showDeviceMenu()}
                style={{ marginLeft: cx(10) }}
              >
                <Image
                  source={Images.setup}
                  resizeMode="contain"
                  style={{ width: cx(21), height: cx(21) }}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
    );
  };

  /**
   *
   * /** 渲染故障组件的方法
   */
  _renderFault = () => {
    return (
      <View style={styles.faultView}>
        <Image
          source={Images.faultIcon}
          resizeMode="contain"
          style={{ width: cx(36), height: cx(36) }}
        />
        <TYText
          text={Strings.getFaultString('fault', this.props.fault, this.props.schema)}
          style={styles.faluetStyle}
        />
      </View>
    );
  };
  /**
   *
   * 除垢事件
   */
  descaleAlartBtn = () => {
    // 判断柜门是否开启
    if (this.state.remindCodeArray.includes(1)) {
      this.showTostTip('请先关闭柜门！');
    } else {
      // 判断云端是否保存用户除垢提醒自定义数据,有便直接下发指令，否则弹出除垢确认弹框
      this.state.noRemindAgain
        ? TYSdk.device.putDeviceData({ [Dp.all_mode]: Number(Dp.dpDescaling) })
        : this.setState({ isShowDescaleConfirmModal: true });
      this.setState({ isShowTopRemind: false });
    }
  };
  /**
   *
   * 除垢确认事件
   */
  descaleConfirmBtn = () => {
    TYSdk.device.putDeviceData({ [Dp.all_mode]: Number(Dp.dpDescaling) });
    this.setState({
      isShowDescaleConfirmModal: false,
    });
  };
  /**
   * 下次不再提醒事件
   */
  noRemindAgainBtn = (code: string, cacheData: object) => {
    const { groupId, devId } = TYSdk.devInfo;
    return api(
      's.m.dev.property.save',
      {
        devId: groupId || devId,
        bizType: groupId ? 1 : 0,
        code,
        value: cacheData,
      },
      '3.0'
    ).then((data) => {
      this.setState({
        noRemindAgain: true,
        isShowDescaleConfirmModal: false,
        isShowTopRemind: false,
      });
    });
  };

  /**
   * 获取除垢是否下次提醒
   */
  getDescaleRemind = () => {
    const { groupId, devId } = TYSdk.devInfo;
    return api(
      's.m.dev.property.get',
      {
        devId: groupId || devId,
        bizType: groupId ? 1 : 0,
      },
      '2.0'
    ).then((data: Record<string, string>) => {
      if (data[User_Customization_Key] !== undefined) {
        this.setState({ noRemindAgain: true });
      }
    });
  };
  /**
   *
   * @returns 除垢确认框
   */
  descaleConfirmModal = () => {
    return (
      <Modal visible={this.state.isShowDescaleConfirmModal}>
        <View
          style={{
            backgroundColor: 'white',
            height: cx(400),
            borderTopLeftRadius: 25,
            borderTopRightRadius: 25,
          }}
        >
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <TouchableOpacity
              onPress={() => this.setState({ isShowDescaleConfirmModal: false })}
              style={{
                width: '20%',
                alignItems: 'center',
                justifyContent: 'center',
                height: cx(50),
              }}
            >
              <TYText
                style={{ fontSize: cx(14), color: '#999', lineHeight: cx(50) }}
                text={'取消'}
              />
            </TouchableOpacity>
          </View>
          <View style={{ height: cx(200), alignItems: 'center', justifyContent: 'center' }}>
            <ImageBackground
              source={Images.descaleIcon}
              style={{ width: cx(42), height: cx(45), marginBottom: cx(20) }}
              resizeMode="cover"
            />
            <TYText
              text="请提前将水盒加满水，"
              style={{ fontSize: cx(14), color: '#333', marginVertical: cx(6) }}
            />
            <TYText
              text="并加入2~4滴除垢剂、或1片除垢片。"
              style={{ fontSize: cx(14), color: '#333', marginVertical: cx(6) }}
            />
            <TYText
              text="注意：只可使⽤含柠檬酸的除垢剂或除垢⽚"
              style={{ fontSize: cx(14), color: '#333', marginVertical: cx(6) }}
            />
          </View>
          <View style={{ height: cx(150), alignItems: 'center', justifyContent: 'center' }}>
            <TouchableOpacity onPress={this.descaleConfirmBtn}>
              <ImageBackground
                source={Images.knowIcon}
                style={{ width: cx(240), height: cx(42) }}
                resizeMode="cover"
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                this.noRemindAgainBtn(User_Customization_Key, { noRemindAgain: 'yes' })
              }
            >
              <TYText
                text="下次不再提醒"
                style={{ fontSize: cx(14), color: '#333', marginTop: cx(20) }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };
  // 顶部异常提醒栏
  _renderTopRemind = () => {
    return (
      <View
        style={{
          position: 'absolute',
          top: '10%',
          left: 0,
          right: 0,
          zIndex: 99,
          elevation: 99,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ShawRecContainer width={94}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              marginVertical: cx(18),
            }}
          >
            <View style={{ width: '18%', justifyContent: 'center', alignItems: 'center' }}>
              <ImageBackground
                source={Images.cleanIcon}
                style={{ width: cx(40), height: cx(40) }}
              />
            </View>
            <View style={{ width: '50%' }}>
              <TYText
                text={'蒸烤箱该除垢啦！'}
                style={{ fontSize: cx(18), color: '#333', fontWeight: 'bold' }}
              />
              <TYText
                text={'保持良好状态，烹饪更美味'}
                style={{ fontSize: cx(14), color: '#666', marginTop: cx(10) }}
              />
            </View>
            <View
              style={{
                width: '32%',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <TouchableOpacity
                style={{
                  width: '60%',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: cx(40),
                }}
                onPress={this.descaleAlartBtn}
              >
                <TYText
                  text={'除垢'}
                  style={{
                    fontSize: cx(14),
                    color: '#AC764A',
                    fontWeight: 'bold',
                    lineHeight: cx(40),
                  }}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  width: '40%',
                  justifyContent: 'center',
                  alignItems: 'flex-start',
                  height: cx(40),
                }}
                onPress={() => this.setState({ isShowTopRemind: false })}
              >
                <TYText
                  text={'关闭'}
                  style={{
                    fontSize: cx(14),
                    color: '#AC764A',
                    fontWeight: 'bold',
                    lineHeight: cx(40),
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </ShawRecContainer>
      </View>
    );
  };
  // 底部异常提醒栏
  _renderBottomBar = (text: string) => {
    return (
      <View
        style={{
          width: width,
          height: cx(50),
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#feffdb',
        }}
      >
        <ImageBackground
          source={Images.warnIcon}
          resizeMode="cover"
          style={{ width: cx(20), height: cx(20) }}
        />
        <TYText style={{ fontSize: cx(13), paddingLeft: cx(10), color: '#333' }} text={text} />
      </View>
    );
  };

  render(): JSX.Element {
    const {
      fault,
      remainTime,
      allMode,
      appointmentTime,
      cookEndDate,
      tempCurrent,
      cookTime,
      status,
      devInfo,
      dpSwitch,
      diyMode,
      probeTemp,
      probeStatus,
      // recipeMode,
      menuId,
      remind,
    } = this.props;
    const { nowStep } = getNowStepID(diyMode);
    const recipData = getCustomData(diyMode);
    // console.log('this.props', this.props);
    let cookingMode = allMode; //预热模式特殊判断
    if (allMode === '20' && nowStep > 0) {
      cookingMode = recipData[nowStep - 1].mode;
    }
    const { bottomRemindText, isShowTopRemind, isShowBottomRemind } = this.state;
    return (
      <ImageBackground source={Images.homeBg} resizeMode="stretch" style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fcf7f3" />
        {this._renderTopBar()}
        {isShowTopRemind && this._renderTopRemind()}
        <View style={{ flex: 1, alignItems: 'center' }}>
          {!devInfo.deviceOnline && <View style={[styles.onlineOff]} />}

          <View style={styles.homeBody}>
            <ScrollView
              style={{ flex: 1 }}
              automaticallyAdjustContentInsets={false}
              showsVerticalScrollIndicator={false}
              alwaysBounceVertical={false}
              contentContainerStyle={{ alignItems: 'center', width }}
              ref={(ref) => (this.scrollRef = ref)}
            // stickyHeaderIndices={[1]}
            >
              {fault === 0 && (
                <ShowStatus
                  remainTime={remainTime}
                  allMode={allMode}
                  appointmentTime={appointmentTime}
                  cookEndDate={cookEndDate}
                  dpSwitch={dpSwitch}
                  cookTime={cookTime}
                  status={status}
                  tempCurrent={tempCurrent}
                  cookingMode={cookingMode}
                  // recipeMode={menuId}
                  menuId={menuId}
                  diyMode={diyMode}
                />
              )}
              {probeStatus && fault === 0 ? (
                <TYText
                  text={`${Strings.getLang('dsc_probe_title', 'name')}${probeTemp}${Strings.getLang(
                    'dsc_probe_temp_unit',
                    'name'
                  )}`}
                  style={{
                    marginBottom: cx(30),
                    fontSize: cx(13),
                    color: '#394150',
                    height: cx(20),
                  }}
                />
              ) : (
                fault === 0 && (
                  <View style={{ width: cx(10), height: cx(20), marginBottom: cx(20) }} />
                )
              )}
              {fault !== 0 && this._renderFault()}
              {this.state.nowTypes === Dp.dpSwitch && (
                <SteamOven
                  remindArr={this.state.remindCodeArray}
                  navigation={this.props.navigation}
                  showTostTip={this.showTostTip}
                  navChange={() => {
                    this.scrollRef.scrollTo({ x: 0, y: 0, animated: false });
                  }}
                />
              )}
            </ScrollView>
            <View />
          </View>
          {isShowBottomRemind && this._renderBottomBar(bottomRemindText)}
          <HomeNav
            types={this.state.nowTypes}
            isShowBottomRemind={this.state.isShowBottomRemind}
            bottomRemindText={this.state.bottomRemindText}
            showTostTip={this.showTostTip}
            faultTip={() => {
              this.showTostTip(Strings.getLang(`dsc_fault_tip`, 'name'));
            }}
            customTip={() => {
              this.showTostTip(Strings.getLang(`dsc_custom_no_select_tip`, 'name'));
            }}
            modeTip={() => {
              this.showTostTip(Strings.getLang(`dsc_mode_no_tip`, 'name'));
            }}
          />

          {this.state.showTost !== '' && (
            <Toast
              show={this.state.showTost}
              text={this.state.showTostText}
              showPosition="center"
              onFinish={() => {
                this.setState({ showTost: false });
              }}
            />
          )}
          {this.descaleConfirmModal()}
        </View>
      </ImageBackground>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    flex: 1,
    alignItems: 'center',
    // backgroundColor: '#FFFFFF',
  },
  homeBody: {
    flex: 1,
    alignItems: 'center',
  },

  faluetStyle: {
    fontSize: cx(19),
    color: '#000000',
    marginTop: cx(14),
    width: cx(310),
    // backgroundColor: 'red',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  faultView: {
    width,
    minHeight: cx(250),
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: cx(30),
    // backgroundColor: 'blue',
  },
  onlineOff: {
    backgroundColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    elevation: 600,
    zIndex: 9999,
    width,
    height: '100%',
    overflow: 'hidden',
  },
  rightTopView: {
    width: cx(80),
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: cx(20),
  },
});
const mapStateToProps = ({ dpState, devInfo, localDpState, extraInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  extraInfo,
  rangehoodSwitch: dpState[Dp.rangehood_switch],
  dpSwitch: dpState[Dp.dpSwitch],
  fault: dpState[Dp.fault],
  ragLock: dpState[Dp.rag_lock],
  remainTime: dpState[Dp.remain_time],
  allMode: dpState[Dp.all_mode].toString(),
  appointmentTime: dpState[Dp.appointment_time],
  cookEndDate: dpState[Dp.cook_end_date],
  cookTime: dpState[Dp.cook_time],
  status: dpState[Dp.cook_status],
  probeStatus: dpState[Dp.probe_status],
  probeTemp: dpState[Dp.probe_temp],
  tempCurrent: dpState[Dp.temp_current],
  diyMode: dpState[Dp.diy_mode],
  // recipeMode: dpState[Dp.recipe_mode],
  menuId: dpState[Dp.menu_id],
  remind: dpState[Dp.remind],
  // allMode: localDpState[Dp.all_mode],
});
export default connect(mapStateToProps)(HomeLayout);
