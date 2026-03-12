/*
 * @Author: your name
 * @Date: 2023-10-18 10:40:14
 * @LastEditTime: 2023-11-20 11:18:40
 * @LastEditors: DESKTOP-S9CAGUI
 * @Description: 烹饪参数修改
 * @FilePath: \kitchen-electricity\KD_Steam_Box_ZR_Pro\src\components\ModalParam.tsx
 */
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
  ImageBackground,
} from 'react-native';
import Radio from '@/radio';
import { Modal, Toast, TYSdk, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Dp from '@/dp';
import TimeTemp from '@/components/TimeTemp';
import Humidity from '@/components/Humidity';
import Microwave from '@/components/Microwave';
import Shadow from '@/components/Shadow';
import modeConfig from '@/data/modeConfig';
import _ from 'lodash';
import NavModal from '@/components/NavModal';
import ReservaTionBody from '@/components/ReservaTionBody';
import { CooKStatus, MicroAssistedEnum } from '@/data/enum';
import { adjustTempValue } from '@/config/utilFun';

const {
  defaultCustomParam,
  notTempTimeData,
  modeScope,
  needHumidity,
  needMicro,
  getShowData,
  weightRelevanceTime,
  twoStep,
  twoStepParam,
  noReserveMode,
  putRecip,
} = modeConfig;

const { cx, cy, width } = Radio;
const { toFixed } = Utils.CoreUtils;

interface ModalParamProps {
  onCancel?: () => void;
  visible?: boolean;
  mode: string;
  cookTemperature: number;
  remainTime: any;
  upTemp: number;
  downTemp: number;
  cookTime: number;
  humidity: boolean;
  cookStatus: CooKStatus;
  microAssisted: MicroAssistedEnum;
  power: boolean;
  menuId: string;
}

// 修改参数类型枚举
enum modifyTypes {
  reservationTime = 'reservationTime',
  cookParams = 'cookParams',
}

class ModalParam extends Component<ModalParamProps, any> {
  constructor(props: ModalParamProps) {
    super(props);
    let temp = props.cookTemperature;
    let temp2 = 0;
    if (props.mode === Dp.dpIndependent) {
      temp = props.upTemp;
      temp2 = props.downTemp;
    }
    const { timeH, timeM, timeS } = this.changeTime(props.cookTime);
    let modifyType = modifyTypes.reservationTime;
    if (
      [CooKStatus.COOKING, CooKStatus.PAUSE, CooKStatus.PREHEATING].includes(
        props.cookStatus as CooKStatus
      )
    ) {
      modifyType = modifyTypes.cookParams;
    }
    this.state = {
      temp,
      temp2,
      timeH,
      timeM,
      timeS,
      selectMode: this.props.mode,
      humidity: this.props.humidity,
      microAssisted: this.props.microAssisted, // 微波辅助
      power: this.props.power,
      weight: '500',
      modifyType, // 修改参数类型
    };
  }

  changeTime = (val: number) => {
    const timeH = toFixed(`${Math.floor(val / 3600)}`, 2);
    const timeM = toFixed(`${Math.floor(val / 60) % 60}`, 2);
    const timeS = toFixed(`${val % 60}`, 2);
    return { timeH, timeM, timeS };
  };

  getPutDpData = () => {
    const { selectMode, power, temp, temp2, timeH, timeM, timeS, humidity, weight, microAssisted } =
      this.state;
    const {
      showPower,
      showTemp,
      showTime,
      showTwoTemp,
      showHumidity,
      showWeight,
      showPreheat,
      showMicro,
    } = getShowData(selectMode);
    const { timeMin, timeMax } = _.cloneDeep(modeScope[`modeConfig${this.state.selectMode}`]);
    const putData: any = {};
    if (showPower) {
      putData[Dp.micro_output_power] = Number(power);
    } else if (showTemp) {
      if (showTwoTemp) {
        putData[Dp.up_temp] = Number(temp);
        putData[Dp.down_temp] = Number(temp2);
      } else putData[Dp.cook_temperature] = Number(temp);
    }
    if (showTime) {
      let totalTime = Number(timeH) * 3600 + Number(timeM) * 60 + Number(timeS);
      if (totalTime > timeMax) {
        totalTime = timeMax;
      }
      if (totalTime < timeMin) {
        totalTime = timeMin;
      }
      putData[Dp.cook_time] = totalTime;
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

  _renderTitle = () => {
    const { onCancel, cookStatus, allMode } = this.props;
    const isDiyMode = allMode === Dp.dpDiyMode;
    const { modifyType } = this.state;
    if (
      cookStatus === 'reservation' &&
      [Dp.dpRecipMode, Dp.dpRecipCloudMode, Dp.dpDiyMode, Dp.dpDiyDevice].includes(allMode)
    ) {
      return (
        <View style={[styles.titleTextView, { marginTop: cx(15) }]}>
          <TYText
            numberOfLines={1}
            text={Strings.getLang('dsc_modify_reservation_time')}
            style={styles.title}
          />
        </View>
      );
    }
    return (
      <View style={styles.titleView}>
        {cookStatus === 'reservation' ? (
          <ImageBackground
            source={Images.modifyTypeBg}
            style={{ width: cx(350), height: cx(50), flexDirection: 'row' }}
            resizeMode="stretch"
          >
            <ImageBackground
              source={modifyType === modifyTypes.cookParams ? Images.modifyType : 0}
              style={{ width: cx(350) / 2, height: cx(50), justifyContent: 'center' }}
              resizeMode="stretch"
            >
              <TouchableOpacity
                onPress={() => {
                  this.setState({ modifyType: modifyTypes.cookParams });
                }}
              >
                <TYText
                  numberOfLines={1}
                  text={Strings.getLang('dsc_cooking_param', 'Cooking parameters')}
                  style={{
                    color: '#000',
                    fontSize: cx(15),
                    textAlign: 'center',
                    opacity: modifyType === modifyTypes.cookParams ? 1 : 0.5,
                  }}
                />
              </TouchableOpacity>
            </ImageBackground>
            <ImageBackground
              source={modifyType === modifyTypes.reservationTime ? Images.modifyType : 0}
              style={{ width: cx(350) / 2, height: cx(50), justifyContent: 'center' }}
              resizeMode="stretch"
            >
              <TouchableOpacity
                onPress={() => {
                  this.setState({ modifyType: modifyTypes.reservationTime });
                }}
              >
                <TYText
                  numberOfLines={1}
                  text={Strings.getLang('dsc_reservation_time', 'Reservation Time')}
                  style={{
                    color: '#000',
                    fontSize: cx(15),
                    textAlign: 'center',
                    opacity: modifyType === modifyTypes.reservationTime ? 1 : 0.5,
                  }}
                />
              </TouchableOpacity>
            </ImageBackground>
          </ImageBackground>
        ) : (
          <View style={styles.titleTextView}>
            <TYText
              numberOfLines={1}
              text={Strings.getLang('dsc_modify_parameters')}
              style={styles.title}
            />
            {/* <TYText numberOfLines={1} text={Strings.getLang('dsc_modify_parameters_tips')} style={styles.titleTips} /> */}
          </View>
        )}
      </View>
    );
  };

  getReservationCookTime = () => {
    const { allMode, recipData } = this.props;
    /**TODO:diy模式，包含用户diy或者设备diy */
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;
    // const allMode = this.state.selectMode;
    if (isDiyMode) {
      const cookTime = (recipData || []).reduce((p, e) => {
        return p + e.time;
      }, 0);
      return cookTime / 60;
    }
    const cookTime = Math.ceil(this.props.cookTime / 60);
    if (twoStep.indexOf(allMode) !== -1) {
      return twoStepParam[`twoStepParam${allMode}`];
    }
    if (allMode === Dp.dpMicrowave && cookTime < 1) {
      return 1;
    }
    return cookTime;
  };

  render(): JSX.Element {
    const { onCancel, allMode, recipData, nowStep, menuId } = this.props;
    const { selectMode, modifyType, temp, temp2, timeH, timeM, timeS } = this.state;
    /**TODO:diy模式，包含用户diy或者设备diy */
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;
    // const justShowTimeTemp =
    //   (!needHumidity.includes(this.state.selectMode)) &&
    //   (!needMicro.includes(this.state.selectMode)) || isDiyMode;
    const justShowTimeTemp = true
    return (
      // <Modal visible={visible} alignContainer="bottom">
      <View style={{ width, justifyContent: 'flex-end' }}>
        <View style={styles.container}>
          {this._renderTitle()}
          {modifyType === modifyTypes.reservationTime ? (
            <View>
              <ReservaTionBody
                ref={(ref) => (this.reservationRef = ref)}
                isModify={true}
                visibleChange={modifyType === modifyTypes.reservationTime}
                titles={''}
                cookTime={this.getReservationCookTime() + 1}
              />
            </View>
          ) : (
            <View style={{ width, height: justShowTimeTemp ? cy(220) : cy(400) }}>
              <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                alwaysBounceVertical={false}
                contentContainerStyle={{ width, alignItems: 'center', paddingBottom: cx(20) }}
              >
                <TouchableOpacity activeOpacity={1}>
                  <TimeTemp
                    justShowTimeTemp={justShowTimeTemp}
                    showTimeTemp={notTempTimeData.indexOf(selectMode) === -1}
                    schema={this.props.schema}
                    mode={selectMode}
                    temp={`${this.state.temp}`}
                    temp2={`${this.state.temp2}`}
                    timeH={this.state.timeH}
                    timeM={this.state.timeM}
                    timeS={this.state.timeS}
                    cookTemp={this.state.cookTemp}
                    power={`${this.state.power}`}
                    weight={this.state.weight}
                    onPickChange={(val) => {
                      this.setState((prevState: any) => {
                        let nextState: any = { ...val };
                        /** 独立模式：温度联动 */
                        if (selectMode === Dp.dpIndependent) {
                          const step = 20;
                          const { temp, temp2 } = prevState;
                          if (val.temp !== undefined) {
                            nextState.temp2 = adjustTempValue(val.temp, temp2, step);
                          }
                          if (val.temp2 !== undefined) {
                            nextState.temp = adjustTempValue(val.temp2, temp, step);
                          }
                        }
                        /** 解冻模式：weight → temp */
                        if (selectMode === Dp.dpThaw && val.weight !== undefined) {
                          nextState.temp = Number(val.weight);
                        }
                        /** 微波炉模式：强制清空湿度 */
                        if (selectMode === Dp.dpMicrowave) {
                          nextState.humidity = 'none';
                        }
                        return nextState;
                      });
                    }}
                  />
                  {/* {needHumidity.includes(this.state.selectMode) && !isDiyMode && (
                                        <Humidity
                                            modeData={['none', 'low', 'middle', 'high']}
                                            power={`${this.state.power}`}
                                            selectMode={this.state.selectMode}
                                            value={this.state.humidity}
                                            onChangeMode={(val) => {
                                                this.setState({ humidity: val });
                                            }}
                                        />
                                    )}
                                    {needMicro.includes(this.state.selectMode) && !isDiyMode && <Microwave
                                        modeData={['none', '100W', '200W', '300W']}
                                        selectMode={this.state.microAssisted}
                                        onChangeMode={(val) => {
                                            this.setState({ microAssisted: val });
                                        }}
                                    />
                                    } */}
                </TouchableOpacity>
              </ScrollView>
            </View>
          )}
          <NavModal
            cancelText={Strings.getLang('dsc_cancel', 'cancel')}
            confirmText={Strings.getLang('dsc_confirm', 'Confirm')}
            onCancel={onCancel}
            onConfirm={() => {
              if (this.state.selectMode === Dp.dpNoMode) {
                this.showTostChange(Strings.getLang('dsc_mode_no_tip', 'Tip'));
                return;
              }
              if (modifyType === modifyTypes.reservationTime) {
                const { values: newTime, endDay } = this.reservationRef.confirm();
                TYSdk.device.putDeviceData({
                  [Dp.appointment_time]: newTime,
                  [Dp.cook_end_date]: endDay,
                });
              } else {
                if (isDiyMode) {
                  const newRecip = _.cloneDeep(recipData);
                  const newObj = {
                    ...recipData[nowStep - 1],
                    temp1: Number(temp),
                    temp2: Number(temp2),
                    time: Number(timeH) * 3600 + Number(timeM) * 60 + Number(timeS),
                  };
                  newRecip.splice(nowStep - 1, 1, newObj);
                  const newData = { id: menuId, recip: newRecip, step: nowStep };
                  const nowData = {
                    [Dp.diy_mode]: putRecip(newData),
                    [Dp.all_mode]: Number(allMode),
                    // [Dp.cook_time]: newObj.time,
                    // [Dp.cook_temperature]: newObj.temp1,
                    [Dp.menu_id]: menuId.toString(),
                  };
                  // const nowData: any = newObj.mode === Dp.dpThaw ? {
                  //     [Dp.diy_mode]: putRecip(newData),
                  //     [Dp.cook_time]: newObj.time,
                  // } : {
                  //     [Dp.diy_mode]: putRecip(newData),
                  //     [Dp.cook_time]: newObj.time,
                  //     [Dp.cook_temperature]: newObj.temp1,
                  // };
                  TYSdk.device.putDeviceData({
                    ...nowData,
                  });
                } else {
                  TYSdk.device.putDeviceData({ ...this.getPutDpData() });
                }
              }
              onCancel();
            }}
          />
        </View>
      </View>
      // </Modal>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
    overflow: 'hidden',
  },
  modalTitle: {
    width,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: cx(15),
  },
  titleTextView: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCustm: {
    color: '#CDA285',
    fontSize: cx(15),
    width: cx(110),
    textAlign: 'right',
    marginRight: cx(30),
  },
  title: {
    color: '#000000',
    fontSize: cx(17),
    width: cx(110),
    textAlign: 'center',
  },
  titleTips: {
    color: '#AD774C',
    fontSize: cx(12),
    width: 'auto',
    textAlign: 'center',
  },
  lines: {
    width: cx(1),
    height: cx(51),
    backgroundColor: 'rgba(151,151,151,0.5)',
    marginTop: cx(10),
  },
  modeCion: {
    height: cx(101),
    width: cx(116),
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginLeft: cx(4),
  },
  titleStyle: {
    marginTop: cx(20),
    marginLeft: cx(10),
    marginBottom: cx(10),
  },
  noText: {
    opacity: 0.5,
    color: '#000000',
    fontWeight: '400',
    fontSize: cx(14),
    marginLeft: cx(20),
    marginTop: cx(30),
  },
});
export default ModalParam;
