import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  BackHandler,
  Image,
  ImageStyle,
  Keyboard,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
import { CustomRecipChangePropsType, CustomRecipChangeStateType } from '@/pages/interface';
import Radio from '@/radio';
import { Toast, TYSdk, TYText, Utils } from 'tuya-panel-kit';

import Strings from '@/i18n';
import NavBar from '@/components/NavBar';
import Images from '@/asset';
import ModalCustomPicker from '@/components/ModalCustomPick';
import ModalPicker from '@/components/ModalPicker';
import ModalCookTimePicker from '@/components/ModalCookTimePick';
import modeConfig from '@/data/modeConfig';
import _ from 'lodash';
import DeviceAPI from '@/api/DeviceAPI';
import { changeRecipData } from '@/redux/modules/common';
import data from '@/data';

import ModalSort from '@/components/ModalSort';
import ModalTip from '@/components/ModalTip';
import Shadow from '@/components/Shadow';
import ModalAddPicker from '@/components/ModalAddPicker';
import CustomList from './customList';
import Dp from '@/dp';
import HumitityAssistModal from '@/components/humitityAssistModal';
import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from '@/data/enum';
import MicroAssistModal from '@/components/microAssistModal';
import HurricaneAssistModal from '@/components/hurricaneAssistModal';

const { cutStr } = data;
const { cx, width } = Radio;
const {
  getTempData,
  needTwoTemp,
  modeScope,
  defaultCustomParam,
  weightRelevanceTime,
  getShowData,
  needHumidity,
  needMicro,
  needHurricaneMode,
} = modeConfig;
const { toFixed } = Utils.CoreUtils;

class CustomRecipChangeLayout extends Component<
  CustomRecipChangePropsType,
  CustomRecipChangeStateType
> {
  constructor(props: CustomRecipChangePropsType) {
    super(props);
    this.state = {
      recipName: '',
      recipData: [],
      modeShowPick: false,
      tempTimeShowPick: false,
      humidityShowPick: false,
      microShowPick: false,
      hurricaneShowPick: false,
      selectNowChange: {
        mode: '1',
        temp1: 100,
        temp2: 0,
        time: 1200,
      },
      updataJudge: props.route.params?.item !== undefined,
      updataIndex: 0,
      updataId: 0,
      stepTipShow: false,
      nameTipShow: false,
      showSort: false,
      showTipTwo: false,
      nextChange: false,
      showSaveTip: false,
      addStatus: false,
      tenRecipTip: false,
    };
  }

  componentDidMount() {
    // console.log('==this', );
    // console.log('=updataJudgeupdataJudge', this.state.updataJudge);

    if (this.state.updataJudge) {
      const { item } = this.props.route.params;
      const { id, name, recip, index } = item;
      this.setState({
        recipName: name,
        recipData: recip,
        updataIndex: index,
        updataId: id,
      });
    }

    if (this.props.route.params?.modeDataOnce) {
      const nowData = [this.props.route.params?.modeDataOnce];
      this.setState({ recipData: nowData });
    }

    BackHandler.addEventListener('hardwareBackPress', this.topBarDialog);
    // 监听事件
    this.keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', this._keyboardDidHide);
  }

  componentWillUnmount() {
    // 当组件移除时，取消监听
    this.keyboardDidHideListener.remove();
    BackHandler.removeEventListener('hardwareBackPress', this.topBarDialog);
  }

  nowAllRecipData = this.props.recipDataCloud;

  onSave = async () => {
    // console.log('======savesavesave');

    const rtcTimerList = _.cloneDeep(this.props.recipDataCloud);
    if (this.state.updataJudge) {
      const updataRecip = {
        id: this.state.updataId,
        name: this.state.recipName,
        recip: this.state.recipData,
      };
      DeviceAPI.saveDeviceCloudData(`recip${this.state.updataId}`, updataRecip).then((res) => {
        // console.log('===resresres',res);

        // if (res) {

        rtcTimerList.splice(this.state.updataIndex, 1, updataRecip);
        this.props.dispatch(changeRecipData({ recipDataCloud: rtcTimerList, customSelectID: 0 }));
        // }
      });
      this.props.navigation.pop();
    } else {
      await this.getCloudRecipData();
      if (this.nowAllRecipData.length < 10) {
        const allTimerNo = _.times(11).slice(1); // 这里面是数组对象 通过redux 来 判断吧 全局变量
        // 拿到定时列表的每条定时id
        const curTimerNo = rtcTimerList && rtcTimerList.map((d: any) => d.id);
        // 返回⼀个过滤后的新数组，取第⼀个或者1
        const timerId = _.difference(allTimerNo, curTimerNo)[0] || 1; // 这个是最新的一个id

        const recip = {
          id: timerId,
          name: this.state.recipName,
          recip: this.state.recipData,
        };
        DeviceAPI.saveDeviceCloudData(`recip${timerId}`, recip).then((res) => {
          // if (res) {
          rtcTimerList.push(recip);
          this.props.dispatch(changeRecipData({ recipDataCloud: rtcTimerList, customSelectID: 0 }));
        });
        this.props.navigation.pop();
      } else {
        this.setState({ tenRecipTip: true });
      }
    }
    // 修改或保存后直接下发 ？
  };

  keyboardDidHideListener: any;

  inputRef: any = React.createRef();

  _keyboardDidHide = () => {
    this.inputRef.current.blur(); // 使输入框失去焦点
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
    this.nowAllRecipData = cloudRecipData;
    this.props.dispatch(changeRecipData({ recipDataCloud: cloudRecipData }));
  };

  topBarDialog = async () => {
    // 首先 就是 是否是修改
    if (this.state.updataJudge) {
      // 是修改
      const { item } = this.props.route.params;
      const { id, name, recip } = item;
      const recips = {
        id,
        name,
        recip,
      };
      const stateData = {
        id: this.state.updataId,
        name: this.state.recipName,
        recip: this.state.recipData,
      };
      if (JSON.stringify(recips) !== JSON.stringify(stateData)) {
        this.setState({ showSaveTip: true });
      } else {
        this.props.navigation.pop();
      }
    } else if (this.state.recipName !== '' || this.state.recipData.length !== 0) {
      this.setState({ showSaveTip: true });
    } else {
      this.props.navigation.pop();
    }
    await this.getCloudRecipData();
    return true;
  };

  _rederTopBars = () => {
    return (
      <NavBar
        left={{
          onPress: () => {
            // TYSdk.native.back();
            // this.props.navigation.pop();
            this.topBarDialog();
          },
        }}
        right={{
          content: (
            <View style={styles.topBtn}>
              <TYText
                text={Strings.getLang('dsc_save', 'Save')}
                style={{ fontSize: cx(11), color: '#FFFFFF' }}
              />
            </View>
          ),
          onPress: () => {
            // console.log('===========savesave');
            if (this.state.recipName.length !== 0 && this.state.recipName !== '') {
              if (this.state.recipData.length !== 0) {
                this.onSave();
              } else {
                this.setState({ stepTipShow: true });
              }
            } else {
              this.setState({ nameTipShow: true });
            }
          },
        }}
        color="rgba(0,0,0,0.90)"
      />
    );
  };

  _renderTextInPut = () => {
    return (
      <Shadow style={styles.textInPutView}>
        <TextInput
          ref={this.inputRef}
          style={styles.textInput}
          placeholder={Strings.getLang('dsc_custome_in_put', 'name')}
          placeholderTextColor="rgba(0,0,0,0.3)"
          value={this.state.recipName}
          onChangeText={(text) => {
            const changeText: any = cutStr(text, 20); // 10 个中文的限制
            this.setState({ recipName: changeText });
          }}
        />
      </Shadow>
    );
  };

  _renderHeader = () => {
    return (
      <View style={styles.headers}>
        <TYText
          text={Strings.getLang('dsc_parameter', 'param')}
          style={{ fontSize: cx(14), opacity: 0.7, color: '#666666' }}
        />
        <TouchableOpacity
          style={styles.sortStyle}
          onPress={() => {
            // console.log('=====调整');
            if (this.state.recipData.length > 1) {
              this.setState({ showSort: true });
            } else {
              this.setState({ showTipTwo: true });
            }
          }}
        >
          <Image
            source={Images.sortIcon}
            style={{ width: cx(12), height: cx(12), marginRight: cx(6) }}
            resizeMode="contain"
          />
          <TYText
            text={Strings.getLang('dsc_sort', 'Sort')}
            style={{ fontSize: cx(14), color: '#000000' }}
          />
        </TouchableOpacity>
      </View>
    );
  };

  // 添加的默参数
  addParamStep = {
    mode: '1',
    temp1: 100,
    temp2: 0,
    time: 20,
  };

  _renderAddStepBtn = () => {
    return (
      <TouchableOpacity
        style={styles.addStepBtn}
        onPress={() => {
          // this.setState({ modeShowPick: true });addParamStep
          // const getNewData = _.cloneDeep(this.state.recipData);
          // getNewData.push(this.defaultsStep);
          // this.setState(() => ({ recipData: getNewData }));
          this.setState({ addStatus: true });
        }}
      >
        <Image
          source={Images.addIcon}
          resizeMode="contain"
          style={{ width: cx(12), height: cx(12), tintColor: '#CDA285', marginRight: cx(10) }}
        />
        <TYText
          text={Strings.getLang('dsc_add_cook', 'add')}
          style={{ fontSize: cx(12), color: '#CDA285' }}
        />
      </TouchableOpacity>
    );
  };

  _renderTimeTempPick = () => {
    // const { cookTime, allMode } = this.props;
    const nextJudge = false;
    const {
      time: selectTime,
      mode: selectMode,
      temp1: selectTemp1,
      temp2: selectTemp2,
    } = this.state.selectNowChange;
    const mode = nextJudge ? this.addParamStep.mode : selectMode !== undefined ? selectMode : '2';
    const { timeDefault, tempDefault1, tempDefault2 } = defaultCustomParam[`paramMode${mode}`];
    const getNowData = _.cloneDeep(modeScope[`modeConfig${mode}`]);
    const { showPower, showTemp, showTime, showWeight, showTwoTemp, showSec } = getShowData(mode);

    const { timeStep } = getNowData;

    const time = nextJudge ? this.addParamStep.time : selectTime;
    const temp1 = nextJudge ? this.addParamStep.temp1 : selectTemp1;
    const temp2 = nextJudge ? this.addParamStep.temp2 : selectTemp2;

    const upTemp = temp1 !== undefined ? temp1 : tempDefault1;
    const downTemp = temp2 !== undefined ? temp2 : tempDefault2;
    const cookTime = time !== undefined ? time : timeDefault;
    const cookTemperature = temp1 !== undefined ? temp1 : tempDefault1;
    const allMode = mode !== undefined ? mode : '2';
    const tempSelectJudge = needTwoTemp.indexOf(allMode) !== -1;
    const power = temp1 !== undefined ? temp1.toString() : '1100';
    const weight = temp1 !== undefined ? temp1.toString() : '500';

    // 计算小时：总秒数 ÷ 3600（1小时=3600秒），取整数部分
    const timeH = Math.floor(selectTime / 3600)
      .toString()
      .padStart(2, '0');

    // 计算分钟：先扣除小时部分的秒数（totalSeconds % 3600），再 ÷ 60，取整数部分
    const remainingSecondsAfterHour = selectTime % 3600; // 扣除小时后的剩余秒数
    const timeM = Math.floor(remainingSecondsAfterHour / 60)
      .toString()
      .padStart(2, '0');

    // 计算秒：总秒数 ÷ 60 的余数（即扣除所有完整分钟后的剩余秒数）
    const timeS = Math.floor(selectTime % 60)
      .toString()
      .padStart(2, '0');
    return (
      // 单个自定义阶段的编辑啊
      <ModalCookTimePicker
        selectData={{
          ...(tempSelectJudge
            ? { temp: `${upTemp}`, temp2: `${downTemp}` }
            : { temp: `${cookTemperature}` }),
          timeH: timeH,
          // timeM: toFixed(selectTime / 60 % 60, 2),
          timeM: timeM,
          timeS: timeS,
          weight: weight,
          power: power,
        }}
        // data={timePickData}
        nowMode={allMode}
        timeStep={timeStep}
        titles={Strings.getLang(
          showWeight ? 'dsc_weight_time' : showPower ? 'dsc_power_time' : 'dsc_temp_time',
          'name'
        )}
        visible={this.state.tempTimeShowPick}
        // labelUnit={[
        //   Strings.getLang('dsc_hour_unit', 'unit'),
        //   Strings.getLang('dsc_min_unit'),
        //   Strings.getLang('dsc_second'),
        // ]}
        onMaskPress={() => {}}
        onCancel={() => {
          this.setState({ tempTimeShowPick: false, nextChange: false });
        }}
        onConfirm={(val) => {
          const cloneData = _.cloneDeep(this.state.recipData);
          /**新增 */
          if (nextJudge) {
            const getNew = { ...this.addParamStep };
            getNew.time =
              Number(val.timeH) * 60 * 60 + Number(val.timeM) * 60 + (Number(val.timeS) || 0);

            cloneData.push(getNew);
          } else {
            /**修改 */
            const { selectIndex, humidity, micro, hurricane } = this.state.selectNowChange;
            const nowChangeData = { ...cloneData[selectIndex] };

            nowChangeData.time =
              Number(val.timeH) * 60 * 60 + Number(val.timeM) * 60 + (Number(val.timeS) || 0);
            nowChangeData.temp1 = Number(val.temp);
            if (tempSelectJudge) {
              nowChangeData.temp2 = Number(val.temp2);
            }
            // 增加解冻模式的处理
            if (nowChangeData.mode === Dp.dpThaw) {
              const { relTimeM, relTimeS } = weightRelevanceTime(val.weight);
              nowChangeData.time = Math.floor(relTimeM) * 60 + Math.floor(relTimeS);
              nowChangeData.temp1 = Number(val.weight);
            }
            cloneData.splice(selectIndex, 1, nowChangeData);
          }
          this.setState(() => ({
            tempTimeShowPick: false,
            nextChange: false,
            recipData: cloneData,
          }));
        }}
      />
    );
  };

  _renderTempPick = () => {
    // const { cookTemperature } = this.props;this.addParamStep
    const nextJudge = false;
    const { temp1: selectTemp1, temp2: selectTemp2, mode: selectMode } = this.state.selectNowChange;
    const mode = nextJudge ? this.addParamStep.mode : selectMode;
    const { tempDefault1, tempDefault2 } = defaultCustomParam[`paramMode${mode}`];

    const temp1 = nextJudge ? this.addParamStep.temp1 : selectTemp1;
    const temp2 = nextJudge ? this.addParamStep.temp2 : selectTemp2;

    // const temps1 = nextJudge ?
    const upTemp = temp1 !== undefined ? temp1 : tempDefault1;
    const downTemp = temp2 !== undefined ? temp2 : tempDefault2;
    const allMode = mode !== undefined ? mode : '1';
    const cookTemperature = temp1 !== undefined ? temp1 : tempDefault1;
    const { tempPickData } = getTempData(allMode);
    const tempSelectJudge = needTwoTemp.indexOf(allMode) !== -1;

    return (
      <ModalPicker
        selectData={tempSelectJudge ? [`${upTemp}`, `${downTemp}`] : [`${cookTemperature}`]}
        data={tempSelectJudge ? [tempPickData[0], tempPickData[0]] : tempPickData}
        titles={Strings.getLang('dsc_temp', 'Time')}
        visible={this.state.tempShowPick}
        onMaskPress={() => {}}
        confirmText={
          nextJudge
            ? Strings.getLang('dsc_next', 'Next')
            : Strings.getLang('dsc_confirm', 'Confirm')
        }
        labelUnit={
          tempSelectJudge
            ? [Strings.getLang('dsc_temp_unit', '℃'), Strings.getLang('dsc_temp_unit', '℃')]
            : [Strings.getLang('dsc_temp_unit', '℃')]
        }
        labelTitle={
          tempSelectJudge
            ? [Strings.getLang('dsc_temp_up', 'Up'), Strings.getLang('dsc_temp_down', 'Down')]
            : ['']
        }
        onCancel={() => {
          this.setState({ tempShowPick: false, nextChange: false });
        }}
        onConfirm={(val) => {
          if (nextJudge) {
            if (tempSelectJudge) {
              this.addParamStep.temp1 = Number(val[0]);
              this.addParamStep.temp2 = Number(val[1]);
            } else {
              this.addParamStep.temp1 = Number(val[0]);
            }
            this.setState({ tempShowPick: false }, () => {
              this.setState({ timeShowPick: true });
            });
          } else {
            // this.setState({ tempShowPick: false });
            // TYSdk.device.putDeviceData({ [Dp.all_mode]: val[0] });
            const { selectIndex } = this.state.selectNowChange;
            const cloneData = _.cloneDeep(this.state.recipData);
            const nowChangeData = { ...cloneData[selectIndex] };
            if (tempSelectJudge) {
              nowChangeData.temp1 = Number(val[0]);
              nowChangeData.temp2 = Number(val[1]);
            } else {
              nowChangeData.temp1 = Number(val[0]);
            }
            cloneData.splice(selectIndex, 1, nowChangeData);
            // console.log('=nowChangeDatanowChangeDatanowChangeData', nowChangeData);

            this.setState(() => ({ tempShowPick: false, recipData: cloneData }));
          }
        }}
      />
    );
  };

  _renderCustMode = () => {
    const nextJudge = false;
    const modeChange1 =
      this.state.selectNowChange.mode !== undefined ? this.state.selectNowChange.mode : '1';
    const selectModeChange = nextJudge ? this.addParamStep.mode : modeChange1;
    return (
      <ModalCustomPicker
        visible={this.state.modeShowPick}
        titles={Strings.getLang('dsc_mode', 'mode')}
        confirmText={
          nextJudge
            ? Strings.getLang('dsc_next', 'Next')
            : Strings.getLang('dsc_confirm', 'Confirm')
        }
        selectMode={selectModeChange}
        onMaskPress={() => {}}
        onCancel={() => {
          this.setState({ modeShowPick: false, nextChange: false });
          // this.addParamStep.mode = '1';
        }}
        onConfirm={(val) => {
          const { mode } = val;
          const isHumidity = needHumidity.indexOf(mode) !== -1;
          const isMicro = needMicro.indexOf(mode) !== -1;
          const isHurricane = needHurricaneMode.indexOf(mode) !== -1;
          const { timeDefault, tempDefault1, tempDefault2 } =
            defaultCustomParam[`paramMode${mode}`];
          if (nextJudge) {
            this.addParamStep = {
              mode,
              temp1: tempDefault1,
              temp2: tempDefault2,
              time: timeDefault,
              ...(isHumidity ? { humidity: HumidityAssistEnum.none } : {}),
              ...(isMicro ? { micro: MicroAssistedEnum.None } : {}),
              ...(isHurricane ? { hurricane: HurricaneAssistedEnum.Off } : {}),
            };
            this.setState({ modeShowPick: false }, () => {
              this.setState({ tempShowPick: true });
            });
          } else {
            const { selectNowChange, recipData: originalRecipData } = this.state;
            const { selectIndex } = selectNowChange;

            if (selectIndex < 0 || selectIndex >= originalRecipData.length) {
              console.warn('无效索引:', selectIndex);
              return;
            }

            // 1. 克隆并强制清除humidity（双重保障）
            const originalItem = originalRecipData[selectIndex] || {};
            // 方式1: 解构排除
            // 单次解构：同时排除humidity和micro，并设置默认值（如需保留默认值）
            const {
              humidity = HumidityAssistEnum.none,
              micro = MicroAssistedEnum.None,
              hurricane = HurricaneAssistedEnum.Off,
              ...clonedItem
            } = originalItem;
            // 方式2: 显式删除（额外保障）
            if ('humidity' in clonedItem) {
              delete clonedItem.humidity;
            }
            // 方式2: 显式删除（额外保障）
            if ('micro' in clonedItem) {
              delete clonedItem.micro;
            }
            // 方式2: 显式删除（额外保障）
            if ('hurricane' in clonedItem) {
              delete clonedItem.hurricane;
            }

            // 2. 构建新数据
            const nowChangeData = {
              ...clonedItem,
              mode,
              temp1: tempDefault1,
              temp2: tempDefault2,
              time: timeDefault,
            };

            // 3. 仅在isHumidity为true时才添加humidity
            if (isHumidity) {
              nowChangeData.humidity = HumidityAssistEnum.none;
            }
            if (isMicro) {
              nowChangeData.micro = MicroAssistedEnum.None;
            }
            if (isHurricane) {
              nowChangeData.hurricane = HurricaneAssistedEnum.Off;
            }

            // 调试验证：检查humidity是否存在
            // console.debug(
            //   `isHumidity=${isHumidity} 时，humidity属性${'humidity' in nowChangeData ? '存在' : '不存在'}`,
            //   nowChangeData
            // );

            // 4. 更新数组
            const updatedRecipData = originalRecipData.map((item, idx) =>
              idx === selectIndex ? nowChangeData : item
            );
            this.setState({
              modeShowPick: false,
              recipData: updatedRecipData,
            });
          }
        }}
      />
    );
  };
  /**湿度选择的界面 */
  _renderCustHumitityAssist = () => {
    const { humidityShowPick, recipData, selectNowChange } = this.state;
    const { selectIndex, humidity } = selectNowChange;
    const cloneData = _.cloneDeep(recipData);
    return (
      <HumitityAssistModal
        visible={humidityShowPick}
        selectValue={humidity}
        onCancel={() => {
          this.setState({ humidityShowPick: false });
        }}
        onConfirm={(val) => {
          const nowChangeData = {
            ...cloneData[selectIndex],
            humidity: val,
          };
          // 还要判断范围
          cloneData.splice(selectIndex, 1, nowChangeData);
          this.setState(() => ({ humidityShowPick: false, recipData: cloneData }));
        }}
      />
    );
  };
  /**微波辅助选择的界面 */
  _renderCustMicrowaveAssist = () => {
    const { microShowPick, recipData, selectNowChange } = this.state;
    const { selectIndex, micro } = selectNowChange;
    const cloneData = _.cloneDeep(recipData);
    return (
      <MicroAssistModal
        visible={microShowPick}
        selectValue={micro}
        onCancel={() => {
          this.setState({ microShowPick: false });
        }}
        onConfirm={(val) => {
          const nowChangeData = {
            ...cloneData[selectIndex],
            micro: val,
          };
          // 还要判断范围
          cloneData.splice(selectIndex, 1, nowChangeData);
          this.setState(() => ({ microShowPick: false, recipData: cloneData }));
        }}
      />
    );
  };
  /**飓风Plus辅助选择的界面 */
  _renderCustHurricaneAssist = () => {
    const { hurricaneShowPick, recipData, selectNowChange } = this.state;
    // 处理可能的空状态（避免解构失败导致方法中断）
    if (!selectNowChange) {
      console.warn('selectNowChange 为空，返回空组件');
      return null; // 避免后续代码报错中断执行
    }
    const { selectIndex, hurricane } = selectNowChange;
    const cloneData = _.cloneDeep(recipData);
    return (
      <HurricaneAssistModal
        visible={hurricaneShowPick}
        selectValue={hurricane}
        onMaskPress={() => {}}
        onCancel={() => {
          this.setState({ hurricaneShowPick: false });
        }}
        onConfirm={(val) => {
          const nowChangeData = {
            ...cloneData[selectIndex],
            hurricane: val,
          };
          // 还要判断范围
          cloneData.splice(selectIndex, 1, nowChangeData);
          this.setState(() => ({ hurricaneShowPick: false, recipData: cloneData }));
        }}
      />
    );
  };

  render(): JSX.Element {
    const { recipData, selectNowChange, humidityShowPick, microShowPick, hurricaneShowPick } =
      this.state;
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        {this._rederTopBars()}
        <ScrollView
          contentContainerStyle={{ alignItems: 'center', width }}
          showsVerticalScrollIndicator={false}
          alwaysBounceVertical={false}
        >
          <View style={{ paddingBottom: cx(30), paddingTop: cx(10) }}>
            {this._renderTextInPut()}
            {this._renderHeader()}

            <CustomList
              listDataAll={this.state.recipData}
              onDelete={(val) => {
                const deletData = _.cloneDeep(this.state.recipData);
                deletData.splice(val, 1);
                this.setState(() => ({ recipData: deletData }));
              }}
              onList={(code, index) => {
                // const newCode = code === 'cooktemp' ? 'temp' : code;
                this.setState(
                  (state) => ({
                    selectNowChange: { ...state.recipData[index], selectIndex: index },
                  }),
                  () => {
                    if (
                      code === 'temp' ||
                      code === 'time' ||
                      code === 'weight' ||
                      code === 'power'
                    ) {
                      this.setState({ tempTimeShowPick: true });
                    }
                    this.setState({ [`${code}ShowPick`]: true });
                    // this.setState({ [`${newCode}ShowPick`]: true });
                  }
                );
              }}
            />
            {this.state.recipData.length < 3 && this._renderAddStepBtn()}
          </View>
        </ScrollView>
        {this._renderTimeTempPick()}
        {/* {this._renderTimePick()}
        {this._renderTempPick()} */}
        {this._renderCustMode()}
        {this._renderCustHumitityAssist()}
        {this._renderCustMicrowaveAssist()}
        {this._renderCustHurricaneAssist()}
        {/* <View /> */}
        <ModalAddPicker
          visible={this.state.addStatus}
          onCancel={() => {
            this.setState({ addStatus: false });
          }}
          onConfirm={(val) => {
            const cloneData = _.cloneDeep(this.state.recipData);
            cloneData.push(val);
            this.setState({ addStatus: false, recipData: cloneData });
          }}
        />
        <ModalSort
          visible={this.state.showSort}
          data={this.state.recipData}
          titles={Strings.getLang('dsc_sort', 'Sort')}
          onCancel={() => {
            this.setState({ showSort: false });
          }}
          onConfirm={(val) => {
            this.setState({ showSort: false, recipData: val });
          }}
        />

        <ModalTip
          visible={this.state.showSaveTip}
          titles={Strings.getLang('dsc_save_tip', 'Tip')}
          cancelText={Strings.getLang('dsc_quit', 'name')}
          confirmText={Strings.getLang('dsc_quit_save', 'name')}
          confirmTextStyle={{ color: '#CDA285' }}
          closeImg={Images.close}
          onCancel={() => {
            this.setState({ showSaveTip: false }, () => {
              this.props.navigation.pop();
            });
          }}
          onConfirm={() => {
            this.setState({ showSaveTip: false }, () => {
              // this.props.navigation.pop();
              if (this.state.recipName.length !== 0 && this.state.recipName !== '') {
                if (this.state.recipData.length !== 0) {
                  this.onSave();
                } else {
                  this.setState({ stepTipShow: true });
                }
              } else {
                this.setState({ nameTipShow: true });
              }
            });
          }}
          onClose={() => {
            this.setState({ showSaveTip: false });
          }}
        />
        <Toast
          show={this.state.stepTipShow}
          showPosition="center"
          text={Strings.getLang('dsc_custom_once_tip', 'name')}
          onFinish={() => {
            this.setState({ stepTipShow: false });
          }}
        />

        <Toast
          show={this.state.nameTipShow}
          showPosition="center"
          text={Strings.getLang('dsc_custom_name_tip', 'name')}
          onFinish={() => {
            this.setState({ nameTipShow: false });
          }}
        />
        <Toast
          show={this.state.showTipTwo}
          showPosition="center"
          text={Strings.getLang('dsc_custom_once_tip_2', 'name')}
          onFinish={() => {
            this.setState({ showTipTwo: false });
          }}
        />
        <Toast
          show={this.state.tenRecipTip}
          showPosition="center"
          text={Strings.getLang('dsc_recip_tip_10', 'name')}
          onFinish={() => {
            this.setState({ tenRecipTip: false });
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    flex: 1,
    width,
    alignItems: 'center',
    // position: 'relative',
  },
  topBtn: {
    width: cx(59),
    height: cx(24),
    borderRadius: cx(12),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#CDA285',
  },
  textInPutView: {
    width: cx(343),
    height: cx(57),
    borderRadius: cx(5),
    // borderColor: 'rgba(0,0,0,0.11)',
    // borderStyle: 'solid',
    // borderWidth: cx(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    width: cx(301),
    height: cx(37),
    fontSize: cx(17),
    color: '#000000',
    padding: 0,
    textAlign: 'center',
  },
  headers: {
    width: cx(335),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: cx(28),
    marginBottom: cx(21),
  },
  sortStyle: {
    width: cx(120),
    height: cx(40),
    // backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  addStepBtn: {
    width: cx(343),
    height: cx(41),
    borderRadius: cx(5),
    borderColor: '#CDA285',
    borderStyle: 'solid',
    borderWidth: cx(1),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
});

const mapStateToProps = ({ dpState, devInfo, recipData }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  recipDataCloud: recipData.recipDataCloud,
});
export default connect(mapStateToProps)(CustomRecipChangeLayout);
