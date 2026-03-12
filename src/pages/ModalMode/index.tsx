import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ScrollView,
  Image,
} from 'react-native';
import Radio from '@/radio';
import { Modal, Toast, TYSdk, TYText, Utils, SwitchButton } from 'tuya-panel-kit';
import Strings from '@/i18n';
import NavModal from '@/components/NavModal';

import Dp from '@/dp';
import modeConfig from '@/data/modeConfig';
import ReservaTionBody from '@/components/ReservaTionBody';
import _ from 'lodash';
import Images from '@/asset';
import Mode from './mode';
import TimeTemp from '@/components/TimeTemp';
import Humidity from '@/components/Humidity';
import Microwave from '@/components/Microwave';
import Shadow from '@/components/Shadow';
import { adjustTempValue, checkShowMicroTip } from '@/config/utilFun';
import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from '@/data/enum';

const { cx, width } = Radio;
const { toFixed } = Utils.CoreUtils;

const {
  modeScope,
  modeData,
  defaultCustomParam,
  notTempTimeData,
  twoStep,
  twoStepParam,
  customOnceModeData,
  noReserveMode,
  needHumidity,
  needHurricaneMode,
  getShowData,
  needPreHeatMode,
  preHeatOnMode,
  hurricaneOnMode,
  needMicroSwitch,
  mircoSwitchOnMode,
  needMicro,
  getTempData,
  weightRelevanceTime,
} = modeConfig;

interface ModalCookTimePickerProps {
  titles?: string;
  onConfirm: (val: any) => void;
  onCancel: () => void;
  mode: string;
  visible: boolean;
  onClose: () => void;
  recipDataJudge: boolean;
  remindArr: number[];
  //   visible: boolean;
  //   selectData: number;
  //   nowMode: string;
  //   onMaskPress?: () => void;
  //   onCancel: () => void;
  //   onConfirm: (val: any) => void;
  //   labelUnit?: string[];
  //   labelTitle?: string[];
}

class ModalModeChange extends Component<ModalCookTimePickerProps, any> {
  constructor(props: ModalCookTimePickerProps) {
    super(props);
    this.state = {
      // selectData: this.changeTime(props.selectData),
      reserShow: false,
      showTost: false,
      showTostText: '',
      selectMode: Dp.dpNoMode,
      temp: 180,
      temp2: 180,
      timeH: '00',
      timeM: '00',
      timeS: '00',
      timeStep: 1,
      rSeep: 2000, // 转速
      humidity: HumidityAssistEnum.low, // 湿度
      microAssisted: MicroAssistedEnum.Low, // 微波功率
      cookTemp: 180,
      power: 1100,
      weight: '500',
      preheat: true, // 预热开关
      hurricane: false,
      mircoSwitch: false, // 微波开关
    };
  }

  componentDidMount = () => {
    const getNowData = _.cloneDeep(modeData[this.props.mode]);
    const flag = preHeatOnMode.includes(getNowData[0]);
    const flagMirco = mircoSwitchOnMode.includes(getNowData[0]);
    this.setState({
      preheat: flag,
      mircoSwitch: flagMirco,
      selectMode: getNowData[0],
    });
  };

  componentWillUpdate(newProps: any, newState: any, newContext: any) {
    const getNowData = _.cloneDeep(modeScope[`modeConfig${newState.selectMode}`]);
    if (newState.selectMode !== this.state.selectMode) {
      const getNowParam = _.cloneDeep(defaultCustomParam[`paramMode${newState.selectMode}`]);
      const { timeDefault, tempDefault1, tempDefault2, humidity, microAssisted } = getNowParam;
      const timeH = String(Math.floor(timeDefault / 60 / 60)).padStart(2, '0');
      const timeM = String(Math.floor(timeDefault / 60) % 60).padStart(2, '0');
      const timeS = String(timeDefault % 60).padStart(2, '0');
      const { timeStep } = getNowData;
      const cookTemp = tempDefault1;
      const power = tempDefault1;
      // const weight = tempDefault1;
      const preheat = preHeatOnMode.includes(newState.selectMode);
      const hurricane = hurricaneOnMode.includes(newState.selectMode);
      const mircoSwitch = mircoSwitchOnMode.includes(newState.selectMode);
      this.setState({
        temp: tempDefault1,
        temp2: tempDefault2,
        timeH,
        timeM,
        timeS,
        timeStep,
        preheat,
        hurricane,
        mircoSwitch,
        cookTemp,
        power,
        humidity,
        microAssisted, // 微波功率
        // weight,
      });
    }
    if (newState.timeH !== this.state.timeH) {
      const { timeMin } = getNowData;
      if (
        Number(newState.timeM) <= Math.floor(timeMin / 60) % 60 &&
        Number(newState.timeH) <= Math.floor(timeMin / 60 / 60)
      ) {
        this.setState({ timeM: String(Math.floor(timeMin / 60) % 60).padStart(2, '0') });
      }
    }
  }

  getPutDpData = (typs: string) => {
    const {
      selectMode,
      power,
      cookTemp,
      temp,
      temp2,
      timeH,
      timeM,
      timeS,
      humidity,
      weight,
      preheat,
      hurricane,
      mircoSwitch,
      microAssisted,
    } = this.state;
    const {
      showPower,
      showTemp,
      showTime,
      showTwoTemp,
      showHumidity,
      showWeight,
      showPreheat,
      showHurricane,
      showMicroSwitch,
      showMicro,
    } = getShowData(selectMode);
    const { timeMin, timeMax } = _.cloneDeep(modeScope[`modeConfig${this.state.selectMode}`]);
    const putData: any = {
      [Dp.all_mode]: Number(selectMode),
    };
    if (typs === 'start') putData[Dp.start] = true;
    if (showPower) {
      putData[Dp.micro_output_power] = Number(power);
    } else if (showTemp) {
      if (showTwoTemp) {
        putData[Dp.up_temp] = Number(temp);
        putData[Dp.down_temp] = Number(temp2);
      } else putData[Dp.cook_temperature] = Number(temp);
    }
    if (showPreheat) {
      putData[Dp.preheat_setup] = preheat;
    }
    if (showHurricane) {
      putData[Dp.hurricane_roasted] = hurricane;
    }
    if (showMicroSwitch) {
      putData[Dp.micro_switch] = mircoSwitch;
    }
    if (showTime) {
      let totalTime = Number(timeH) * 3600 + Number(timeM) * 60 + Number(timeS);
      if (totalTime > timeMax) {
        totalTime = timeMax;
      }
      if (totalTime < timeMin) {
        totalTime = timeMin;
      }
      putData[Dp.cook_time] = selectMode === Dp.dpOneBread ? 3600 : totalTime;
    }
    if (showHumidity) {
      putData[Dp.humidity] = humidity;
    }
    if (showWeight) {
      const { relTimeM, relTimeS } = weightRelevanceTime(weight);
      putData[Dp.cook_time] = Number(relTimeM) * 60 + Number(relTimeS);
    }
    if (showMicro) {
      putData[Dp.micro_assisted] = microAssisted;
    }

    return putData;
  };

  getReservationCookTime = () => {
    const { selectMode, timeH, timeM, temp } = this.state;
    const allMode = selectMode;
    const thawTime = Math.floor(temp / 60) + 1;
    const cookTime = allMode === Dp.dpThaw ? thawTime : Number(timeH) * 60 + Number(timeM);
    // const cookTime = Number(this.state.timeH) * 60 + Number(this.state.timeM);
    if (twoStep.indexOf(allMode) !== -1) {
      return twoStepParam[`twoStepParam${allMode}`];
    }
    if (allMode === Dp.dpMicrowave && cookTime < 1) {
      return 1;
    }
    return cookTime;
  };

  changeTime = (val: number) => {
    const timeH = toFixed(`${Math.floor(val / 60)}`, 2);
    const timeM = toFixed(`${val % 60}`, 2);
    return { timeH, timeM };
  };

  showTostChange = (text: string) => {
    this.setState({ showTostText: text }, () => {
      this.setState({ showTost: true });
    });
  };

  _renderTitle = () => {
    const { onCancel, onConfirm, titles, recipDataJudge } = this.props;
    const {
      temp,
      timeH,
      timeM,
      timeS,
      timeStep,
      temp2,
      selectMode,
      humidity,
      microAssisted,
      hurricane,
    } = this.state;
    const isHumidity = needHumidity.indexOf(selectMode) !== -1;
    const isMicro = needMicro.indexOf(selectMode) !== -1;
    const isHurricane = needHurricaneMode.indexOf(selectMode) !== -1;
    const onConfirmChange = this.state.selectMode === Dp.dpNoMode;
    const custJudge = customOnceModeData.indexOf(this.state.selectMode) !== -1;
    return (
      <View style={styles.modalTitle}>
        <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
          <TYText
            numberOfLines={1}
            text={Strings.getLang('dsc_cancel', 'Cancel')}
            style={{
              color: '#666666',
              fontSize: cx(15),
              width: cx(110),
              textAlign: 'left',
              paddingLeft: cx(20),
            }}
          />
        </TouchableOpacity>
        <View style={styles.titleTextView}>
          <TYText numberOfLines={1} text={titles} style={styles.title} />
        </View>
        <TouchableOpacity
          style={styles.titleTextView}
          onPress={() => {
            if (onConfirmChange) {
              this.showTostChange(Strings.getLang('dsc_mode_no_tip', 'Tip'));
            } else if (custJudge) {
              if (recipDataJudge) {
                onConfirm({
                  time: Number(timeH) * 3600 + Number(timeM) * 60 + Number(timeS),
                  temp1: temp,
                  temp2: temp2,
                  mode: selectMode,
                  ...(isHumidity ? { humidity: humidity || HumidityAssistEnum.none } : {}),
                  ...(isMicro ? { micro: microAssisted || MicroAssistedEnum.None } : {}),
                  ...(isHurricane
                    ? {
                        hurricane: hurricane ? HurricaneAssistedEnum.On : HurricaneAssistedEnum.Off,
                      }
                    : {}),
                });
              } else {
                this.showTostChange(Strings.getLang('dsc_recip_tip_10', 'Tip'));
              }
            } else {
              this.showTostChange(Strings.getLang('dsc_cust_no_mode', 'Tip'));
            }
          }}
        >
          <TYText
            numberOfLines={1}
            text={Strings.getLang('dsc_add_titles', 'name')}
            style={[
              styles.addCustm,
              { opacity: onConfirmChange || !custJudge ? 0.4 : 1, paddingRight: cx(20) },
            ]}
          />
        </TouchableOpacity>
      </View>
    );
  };

  render(): JSX.Element {
    const { selectMode, microAssisted } = this.state;
    const { mode, visible, onClose, nowTypes, remindArr } = this.props;
    const { speedMin, speedMax } = modeScope[`modeConfig${this.state.selectMode}`];
    const noReserve = this.getReservationCookTime() >= 1440;
    const isShowMicroTip = checkShowMicroTip([{ mode: selectMode, micro: microAssisted }]);
    return (
      // <Modal visible={visible} alignContainer="bottom">
      <View style={{ width, height: '100%', justifyContent: 'flex-end' }}>
        {!this.state.reserShow && (
          <View style={styles.container}>
            {this._renderTitle()}
            <View style={{ flex: 1, alignItems: 'center' }}>
              <ScrollView
                showsVerticalScrollIndicator={false}
                alwaysBounceVertical={false}
                contentContainerStyle={{ width, alignItems: 'center', paddingBottom: cx(68) }}
              >
                <TouchableOpacity activeOpacity={1}>
                  <Mode
                    modeData={modeData[mode]}
                    selectMode={this.state.selectMode}
                    onChangeMode={(val) => {
                      this.setState({ selectMode: val });
                    }}
                  />
                  <TimeTemp
                    showTimeTemp={notTempTimeData.indexOf(selectMode) === -1}
                    nowTypes={nowTypes}
                    schema={this.props.schema}
                    mode={this.state.selectMode}
                    temp={`${this.state.temp}`}
                    temp2={`${this.state.temp2}`}
                    timeH={this.state.timeH}
                    timeM={this.state.timeM}
                    timeS={this.state.timeS}
                    timeStep={this.state.timeStep}
                    cookTemp={this.state.cookTemp}
                    power={this.state.power}
                    weight={this.state.weight}
                    onPickChange={(val) => {
                      this.setState({ ...val });
                      /** 兼容独立模式 */
                      if (selectMode === Dp.dpIndependent) {
                        const newState = _.cloneDeep(this.state);
                        const step = 20;
                        const { temp, temp2 } = newState;
                        let valNew;
                        if (val.temp) {
                          const tempNew2 = adjustTempValue(val.temp, temp2, step);
                          valNew = { ...val, temp2: tempNew2 };
                        } else if (val.temp2) {
                          const tempNew = adjustTempValue(val.temp2, temp, step);
                          valNew = { ...val, temp: tempNew };
                        }
                        this.setState({ ...valNew });
                      }
                      /**TODO: 兼容解冻模式 */
                      if (selectMode === Dp.dpThaw && val.weight !== undefined) {
                        const valNew = { ...val, temp: Number(val.weight) };
                        this.setState({ ...valNew });
                      }
                      /** 兼容微波炉模式 */
                      if (selectMode === Dp.dpMicrowave) {
                        this.setState({ humidity: 'none' });
                      }
                    }}
                  />
                  {/* 预热按钮 */}
                  {needPreHeatMode.includes(this.state.selectMode) && (
                    <View style={{ width, marginTop: cx(20) }}>
                      {/* <TYText text={Strings.getLang('dsc_preheat_str')} style={styles.listTitle} weight={500} /> */}
                      <Shadow style={styles.preheatView}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Image
                            style={{ width: cx(35), height: cx(35) }}
                            source={Images.modeIconPreheat}
                            resizeMode="contain"
                          />
                          <View style={{ marginLeft: cx(10) }}>
                            <TYText
                              style={styles.perheatTxt}
                              text={Strings.getLang('dsc_preheat_str')}
                            />
                            <TYText
                              style={styles.perheatLabelTxt}
                              text={Strings.getLang('dsc_preheat_label')}
                            />
                          </View>
                        </View>
                        <SwitchButton
                          value={this.state.preheat}
                          onTintColor="#CDA285"
                          tintColor="#B7B7B7"
                          thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
                          onValueChange={() => {
                            this.setState({
                              preheat: !this.state.preheat,
                            });
                          }}
                          size={{
                            width: cx(38),
                            height: cx(20),
                            activeSize: cx(18),
                            margin: cx(1),
                          }}
                        />
                      </Shadow>
                    </View>
                  )}
                  {/* 叠加飓风烤按钮 */}
                  {needHurricaneMode.includes(this.state.selectMode) && (
                    <View style={{ width, marginTop: cx(20) }}>
                      <Shadow style={styles.preheatView}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Image
                            style={{ width: cx(24), height: cx(24) }}
                            source={Images.plusHurricane}
                            resizeMode="contain"
                          />
                          <View style={{ marginLeft: cx(10) }}>
                            <TYText
                              style={{ fontSize: cx(14), color: '#000', lineHeight: cx(24) }}
                              text={Strings.getLang('dsc_hurricane_roasted_title')}
                            />
                          </View>
                        </View>
                        <SwitchButton
                          value={this.state.hurricane}
                          onTintColor="#CDA285"
                          tintColor="#B7B7B7"
                          thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
                          onValueChange={() => {
                            this.setState({
                              hurricane: !this.state.hurricane,
                            });
                          }}
                          size={{
                            width: cx(38),
                            height: cx(20),
                            activeSize: cx(18),
                            margin: cx(1),
                          }}
                        />
                      </Shadow>
                    </View>
                  )}
                  {/* 有微波辅助开关的 */}
                  {needMicroSwitch.includes(this.state.selectMode) && (
                    <View style={{ width, marginTop: cx(20) }}>
                      {/* <TYText text={Strings.getLang('dsc_preheat_str')} style={styles.listTitle} weight={500} /> */}
                      <Shadow style={styles.preheatView}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                          <Image
                            style={{ width: cx(35), height: cx(35) }}
                            source={Images.modeIcon1}
                            resizeMode="contain"
                          />
                          <View style={{ marginLeft: cx(10) }}>
                            <TYText
                              style={styles.perheatTxt}
                              text={Strings.getLang('dsc_microwave_assisted')}
                            />
                            {/* <TYText style={styles.perheatLabelTxt} text={Strings.getLang('dsc_mode_tip')} /> */}
                            <TYText
                              style={styles.perheatLabelTxt}
                              text={'请勿放入金属、密封包装、带壳鸡蛋、空载等'}
                            />
                          </View>
                        </View>
                        <SwitchButton
                          value={this.state.mircoSwitch}
                          onTintColor="#CDA285"
                          tintColor="#B7B7B7"
                          thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
                          onValueChange={() => {
                            this.setState({
                              mircoSwitch: !this.state.mircoSwitch,
                            });
                          }}
                          size={{
                            width: cx(38),
                            height: cx(20),
                            activeSize: cx(18),
                            margin: cx(1),
                          }}
                        />
                      </Shadow>
                    </View>
                  )}
                  {/* 有湿度辅助选项的 */}
                  {needHumidity.indexOf(this.state.selectMode) !== -1 && (
                    <Humidity
                      power={this.state.power}
                      selectMode={this.state.selectMode}
                      modeData={['none', 'low', 'middle', 'high']}
                      value={this.state.humidity}
                      onChangeMode={(val) => {
                        this.setState({ humidity: val });
                      }}
                    />
                  )}
                  {/* 有微波辅助选项 */}
                  {/* {needMicro.includes(this.state.selectMode) && (
                    <Microwave
                      modeData={['none', '100W', '200W', '300W']}
                      selectMode={this.state.microAssisted}
                      onChangeMode={(val) => {
                        this.setState({ microAssisted: val });
                      }}
                    />
                  )} */}
                </TouchableOpacity>
              </ScrollView>
            </View>
            {isShowMicroTip && (
              <View style={styles.tipView}>
                <Image source={Images.notices} resizeMode="contain" />
                <TYText style={styles.tipTxt} text={Strings.getLang('dsc_mode_tip', 'Tip')} />
              </View>
            )}
            <NavModal
              noReserve={noReserveMode.indexOf(this.state.selectMode) !== -1 || noReserve}
              onReserve={() => {
                if (noReserve) return;
                // if (remindArr.includes(1)) {
                //   this.showTostChange('请先关闭柜门！');
                //   return;
                // }
                if (this.state.selectMode !== Dp.dpNoMode) {
                  if (noReserveMode.indexOf(this.state.selectMode) !== -1) {
                    this.showTostChange(Strings.getLang('dsc_no_reserve', 'Tip'));
                  } else {
                    this.setState({ reserShow: true });
                  }
                } else {
                  this.showTostChange(Strings.getLang('dsc_mode_no_tip', 'Tip'));
                }
              }}
              onStart={() => {
                // if (remindArr.includes(1)) {
                //   this.showTostChange('请先关闭柜门！');
                //   return;
                // }
                if (this.state.selectMode !== Dp.dpNoMode) {
                  TYSdk.device.putDeviceData({
                    ...this.getPutDpData('start'),
                  });
                  onClose();
                } else {
                  this.showTostChange(Strings.getLang('dsc_mode_no_tip', 'Tip'));
                }
              }}
            />
          </View>
        )}

        {this.state.reserShow && (
          <ReservaTionBody
            visibleChange={this.state.reserShow}
            titles={Strings.getLang('dsc_reservation', 'name')}
            cookTime={this.getReservationCookTime() + 1}
            onCancel={() => {
              this.setState({ reserShow: false });
            }}
            onConfirm={(val, endDay) => {
              const nowData = {
                ...this.getPutDpData(''),
                [Dp.cook_end_date]: endDay,
              };
              nowData[Dp.appointment_time] = val;
              TYSdk.device.putDeviceData({
                ...nowData,
              });
              this.setState({ reserShow: false });
              onClose();
            }}
          />
        )}

        <Toast
          show={this.state.showTost}
          text={this.state.showTostText}
          showPosition="center"
          onFinish={() => {
            this.setState({ showTost: false });
          }}
        />
      </View>
      // </Modal>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    height: '88%',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
    overflow: 'hidden',
  },
  tipView: {
    width,
    height: cx(38),
    backgroundColor: 'rgb(255,253,218)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTxt: {
    fontSize: cx(12),
    color: '#000',
    opacity: 0.7,
    marginLeft: cx(3),
  },
  modalTitle: {
    width,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: cx(22),
    // paddingHorizontal: cx(20),
    // marginBottom: cx(10),
  },
  titleTextView: {
    width: cx(110),
    height: cx(55),
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'blue',
  },
  addCustm: {
    color: '#25324B',
    fontSize: cx(15),
    width: cx(110),
    textAlign: 'right',
  },
  title: {
    color: '#000000',
    fontSize: cx(17),
    width: cx(110),
    textAlign: 'center',
  },
  preheatView: {
    width,
    height: cx(68),
    // marginTop: cx(20),
    padding: cx(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  perheatTxt: {
    fontSize: cx(14),
    color: '#000',
    marginBottom: cx(5),
  },
  perheatLabelTxt: {
    fontSize: cx(12),
    color: '#000',
    opacity: 0.7,
  },
});
export default ModalModeChange;
