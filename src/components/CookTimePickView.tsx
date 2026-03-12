import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import modeConfig from '@/data/modeConfig';
import Dp from '@/dp';
import { adjustTempValue } from '@/config/utilFun';

const { toFixed } = Utils.CoreUtils;
const { getTimeData, getTempData, getShowData, weightRelevanceTime, microwaveData } = modeConfig;
const { cx, width } = Radio;
const pickerBoxWidth = cx(350);

interface ModalCookTimePickerProps {
  titles: string;
  selectData: any;
  nowMode: string;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  labelUnit?: string[];
  labelTitle?: string[];
  cancelText?: string;
  confirmText?: string;
  timeStep?: number; // 步长
}

class CookTimePickerView extends Component<ModalCookTimePickerProps, any> {
  constructor(props: ModalCookTimePickerProps) {
    super(props);
    this.state = {
      selectData: props.selectData,
    };
  }

  // componentWillReceiveProps = (newProps: any) => {
  //   // if (newProps.visible !== this.props.visible) {
  //   //   const { maxValue, minValue } = getTimeData(this.state.selectData[0], newProps.nowMode);
  //   //   let nowData = this.changeTime(newProps.selectData);
  //   //   if (newProps.selectData > maxValue) {
  //   //     nowData = this.changeTime(maxValue);
  //   //   }
  //   //   if (newProps.selectData < minValue) {
  //   //     nowData = this.changeTime(minValue);
  //   //   }
  //   //   this.setState({ selectData: nowData });
  //   // }
  // };

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.selectData !== this.props.selectData) {
      this.setState({ selectData: newProps.selectData });
    }
  };

  changeTime = (val: number) => {
    const timeH = toFixed(`${Math.floor(val / 60)}`, 2);
    const timeM = toFixed(`${val % 60}`, 2);
    const timeS = toFixed(`${Math.floor((val % 60) % 60)}`, 2);
    return { timeH, timeM, timeS };
  };

  render(): JSX.Element {
    const { titles, onCancel, onConfirm, nowMode, cancelText, confirmText, timeStep } = this.props;
    const { selectData } = this.state;
    const { timeH, timeM, timeS } = selectData;
    const { tempPickData } = getTempData(nowMode);
    const { showPower, showTemp, showTime, showWeight, showTwoTemp, showSec } =
      getShowData(nowMode);
    const { data, maxValue, minValue } = getTimeData(timeH, nowMode, showSec, timeM, timeStep);

    let pickDataAll: any = [];
    if (showWeight) {
      const { relTimeM, relTimeS } = weightRelevanceTime(selectData.weight);
      pickDataAll.push(
        {
          code: 'weight',
          value: selectData.weight,
          pickData: tempPickData[0],
        },
        {
          code: 'timeM',
          value: relTimeM,
          pickData: [{ label: relTimeM, value: relTimeM }],
        },
        {
          code: 'timeS',
          value: relTimeS,
          pickData: [{ label: relTimeS, value: relTimeS }],
        }
      );
    }
    if (showTemp) {
      pickDataAll = [
        {
          code: 'temp',
          value: selectData.temp,
          pickData: tempPickData[0],
        },
      ];
      if (tempPickData.length > 1) {
        pickDataAll.push({
          code: 'temp2',
          value: selectData.temp2,
          pickData: tempPickData[1],
        });
      }
    }
    if (showPower) {
      pickDataAll.push({
        code: 'power',
        value: selectData.power,
        pickData: microwaveData,
      });
    }
    if (showTime) {
      pickDataAll.push(
        {
          code: 'timeH',
          value: selectData.timeH,
          pickData: data[0],
        },
        {
          code: 'timeM',
          value: selectData.timeM,
          pickData: data[1],
        }
      );
    }
    if (showSec) {
      pickDataAll.push({
        code: 'timeS',
        value: selectData.timeS,
        pickData: data[2],
      });
    }
    const dataLong = pickDataAll.length;
    const tempCodeData = ['temp', 'temp2'];
    return (
      <View style={styles.container}>
        <View style={styles.modalTitle}>
          <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
            <TYText
              text={cancelText || Strings.getLang('dsc_cancel', 'Cancel')}
              style={{ color: '#666666', fontSize: cx(15) }}
            />
          </TouchableOpacity>
          <View style={[styles.titleTextView, , { width: cx(120) }]}>
            <TYText text={titles} style={{ color: '#000000', fontSize: cx(17) }} />
          </View>
          <TouchableOpacity
            style={styles.titleTextView}
            onPress={() => {
              onConfirm(this.state.selectData);
            }}
          >
            <TYText
              text={confirmText || Strings.getLang('dsc_confirm', 'Confirm')}
              style={{ color: '#CDA285', fontSize: cx(15) }}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.pickerAll}>
          {pickDataAll.map((item, index) => {
            const { code, value, pickData } = item;
            const cWidth = (pickerBoxWidth - cx(10)) / dataLong;
            let unit = Strings.getLang(`dsc_${code.toLocaleLowerCase()}_unit`, 'name');
            if (showTwoTemp && ['temp', 'temp2'].includes(code)) {
              unit += `${Strings.getLang(`dsc_${code.toLocaleLowerCase()}_double`, 'name')}`;
            }
            return (
              <View
                key={+index}
                style={{
                  width: cWidth,
                  height: cx(211),
                  position: 'relative',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Picker
                  style={{
                    width: cWidth,
                    height: cx(211),
                    backgroundColor: 'transparent',
                  }}
                  itemStyle={{
                    width: cWidth,
                    height: cx(211),
                    fontSize: cx(18),
                    color: '#000000',
                    fontWeight: '500',
                    backgroundColor: 'transparent',
                  }}
                  textSize={cx(18)}
                  itemTextColor="#000000"
                  fontWeight="500"
                  visibleItemCount={6}
                  selectedValue={value}
                  onValueChange={(val) => {
                    // console.log('diy---修改', val);
                    const { selectData } = this.state;
                    const { nowMode } = this.props;
                    let nextSelectData = {
                      ...selectData,
                      [code]: val,
                    };
                    /**
                     * 一、非 tempCodeData 字段的时间校验
                     */
                    if (!tempCodeData.includes(code)) {
                      if (code === 'timeH' || code === 'timeM') {
                        const hour = code === 'timeH' ? Number(val) : Number(selectData.timeH);
                        const minute = code === 'timeM' ? Number(val) : Number(selectData.timeM);
                        const totalMin = hour * 60 + minute;
                        if (totalMin > maxValue) {
                          nextSelectData = {
                            ...selectData,
                            ...this.changeTime(maxValue),
                          };
                        } else if (totalMin < minValue) {
                          nextSelectData = {
                            ...selectData,
                            ...this.changeTime(minValue),
                          };
                        }
                      }
                    }
                    /**
                     * 二、模式相关的联动逻辑（来自第二段代码）
                     */
                    switch (nowMode) {
                      /** * 独立模式：温度联动*/
                      case Dp.dpIndependent: {
                        const step = 20;
                        const { temp, temp2 } = selectData;
                        if (code === 'temp') {
                          nextSelectData.temp2 = adjustTempValue(
                            val.toString(),
                            temp2,
                            step
                          ).toString();
                        }
                        if (code === 'temp2') {
                          nextSelectData.temp = adjustTempValue(
                            val.toString(),
                            temp,
                            step
                          ).toString();
                        }
                        break;
                      }
                      /*** 解冻模式：weight → temp*/
                      case Dp.dpThaw: {
                        if (code === 'weight') {
                          nextSelectData.temp = Number(val);
                        }
                        break;
                      }
                      /*** 微波炉模式：强制清空湿度*/
                      case Dp.dpMicrowave: {
                        nextSelectData.humidity = 'none';
                        break;
                      }
                      default:
                        break;
                    }

                    this.setState({ selectData: nextSelectData });
                  }}
                >
                  {pickData.map((items: any) => (
                    <Picker.Item key={items.value} value={items.value} label={items.label} />
                  ))}
                </Picker>
                <TYText
                  text={unit}
                  style={{
                    fontSize: code === 'weight' ? cx(18) : cx(15),
                    color: '#000000',
                    position: 'absolute',
                    left: ['weight', 'power'].includes(code) ? '75%' : '70%',
                  }}
                />
              </View>
            );
          })}
          <TYText
            style={{
              width: cx(1),
              height: cx(15),
              backgroundColor: '#979797',
              position: 'absolute',
              left:
                (showPower
                  ? pickerBoxWidth / 4
                  : showTwoTemp
                  ? pickerBoxWidth / 2
                  : pickerBoxWidth / 3) + cx(15),
            }}
          />
          {/* <View
            style={{
              width: cx(1),
              height: cx(30),
              backgroundColor: '#979797',
              opacity: dataLong === 4 ? (index === 1 ? 0.5 : 0) : index === 0 ? 0.5 : 0,
              position: 'absolute',
              right: -Radio.cx(15),
            }}
          /> */}
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
  },
  modalTitle: {
    width,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: cx(22),
  },
  titleTextView: {
    width: cx(80),
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerAll: {
    position: 'relative',
    width,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: cx(60),
  },
  labelUnit: {
    width: cx(80),
    position: 'absolute',
    textAlign: 'right',
    fontSize: cx(17),
    color: '#000000',
  },
  labelTitle: {
    width: cx(120),
    position: 'absolute',
    textAlign: 'left',
    fontSize: cx(15),
    color: '#000000',
  },
});
export default CookTimePickerView;
