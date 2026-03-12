import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Picker, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';

import modeConfig from '@/data/modeConfig';

import Shadow from '@/components/Shadow';
import Dp from '@/dp';
import getScale from '@/components/common';

const {
  getTimeData,
  getTempData,
  getShowData,
  microwaveData,
  fixedTempTimeData,
  weightRelevanceTime,
} = modeConfig;
const { cx, width } = Radio;
const { toFixed } = Utils.CoreUtils;
const pickerBoxWidth = cx(350);

interface TimeTempProps {
  temp: any;
  temp2: any;
  timeH: any;
  timeM: any;
  onPickChange: (val: any) => void;
  mode: string;
  cookTemp: any;
  power: any;
  timeStep?: number; // 步长
}

class TimeTemp extends Component<TimeTempProps, any> {
  constructor(props: TimeTempProps) {
    super(props);
    this.state = {};
  }

  changeTime = (val: number) => {
    const timeH = toFixed(`${Math.floor(val / 60)}`, 2);
    const timeM = toFixed(`${val % 60}`, 2);
    return { timeH, timeM };
  };

  _renderShowPicker = (pickDataAll: any) => {
    const { onPickChange, mode, timeH, timeM, timeStep } = this.props;
    const dataLong = pickDataAll.length;
    const { showTwoTemp, showSec } = getShowData(mode);
    const tempCodeData = ['temp', 'temp2'];
    const { data, maxValue, minValue } = getTimeData(timeH, mode, showSec, timeM, timeStep);

    return pickDataAll.map((item, index) => {
      const { code, value, pickData } = item;
      let unit = Strings.getLang(`dsc_${code.toLocaleLowerCase()}_unit`, 'name');
      if (showTwoTemp && ['temp', 'temp2'].includes(code)) {
        unit += `${Strings.getLang(`dsc_${code.toLocaleLowerCase()}_double`, 'name')}`;
      }
      return (
        <View
          key={code}
          style={{
            width: pickerBoxWidth / dataLong,
            height: cx(211),
            position: 'relative',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999,
          }}
        >
          <Picker
            style={{
              width: pickerBoxWidth / dataLong,
              height: cx(211),
              backgroundColor: 'transparent',
            }}
            itemStyle={{
              width: pickerBoxWidth / dataLong,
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
              if (code === 'weight' || code === 'power') {
                onPickChange({ [code]: val });
                return;
              }
              if (tempCodeData.indexOf(code) === -1) {
                let timeAllMin = minValue;
                if (code === 'timeH') {
                  timeAllMin = Number(val) * 60 + Number(timeM);
                } else {
                  timeAllMin = Number(timeH) + Number(val);
                }
                if (timeAllMin > maxValue) {
                  onPickChange({ ...this.changeTime(maxValue) });
                } else if (timeAllMin < minValue) {
                  onPickChange({ ...this.changeTime(minValue) });
                } else {
                  onPickChange({ [code]: val });
                }
              } else if (code === 'temp' || code === 'temp2') {
                onPickChange({ [code]: Number(val) });
              } else {
                onPickChange({ [code]: val });
              }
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
    });
  };

  render(): JSX.Element {
    const {
      temp,
      timeH,
      timeM,
      timeS,
      onPickChange,
      mode,
      showTimeTemp,
      temp2,
      weight,
      power,
      justShowTimeTemp,
      timeStep,
    } = this.props;
    const { showPower, showTemp, showTime, showWeight, showTwoTemp, showSec } = getShowData(mode);
    const { tempPickData } = getTempData(mode);
    const { data, maxValue, minValue } = getTimeData(timeH, mode, showSec, timeM, timeStep);
    if (!showTemp && !showTime && !showPower && !showWeight) {
      return (
        <View style={{ marginTop: cx(30) }}>
          <TYText text={Strings.getLang('dsc_temp_time', 'name')} style={styles.listTitle} />

          <Shadow style={styles.modeTimeTemp}>
            <TYText
              text={Strings.getLang('dsc_no_temp_time', 'time')}
              style={{ fontSize: cx(14), color: '#000000', opacity: 0.5 }}
            />
          </Shadow>
        </View>
      );
    }
    let pickDataAll = [];
    if (showWeight) {
      const { relTimeM, relTimeS } = weightRelevanceTime(weight);
      pickDataAll.push(
        {
          code: 'weight',
          value: weight,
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
          value: temp,
          pickData: tempPickData[0],
        },
      ];
      if (tempPickData.length > 1) {
        pickDataAll.push({
          code: 'temp2',
          value: temp2,
          pickData: tempPickData[1],
        });
      }
    }
    if (showPower) {
      pickDataAll.push({
        code: 'power',
        value: power.toString(),
        pickData: microwaveData,
      });
    }
    if (showTime) {
      pickDataAll.push(
        {
          code: 'timeH',
          value: timeH,
          pickData: data[0],
        },
        {
          code: 'timeM',
          value: timeM,
          pickData: data[1],
        }
      );
    }
    if (showSec) {
      pickDataAll.push({
        code: 'timeS',
        value: timeS,
        pickData: data[2],
      });
    }
    /**一键面包模式文本开发 */
    if (!showTimeTemp && mode === Dp.dpOneBread) {
      return (
        <View style={{ marginTop: cx(30) }}>
          <TYText text={Strings.getLang('dsc_temp_time', 'name')} style={[styles.listTitle]} />
          <Shadow style={styles.modeTimeTemp}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TYText
                text="1"
                style={{ fontWeight: 'bold', color: '#CDA285', fontSize: cx(18), width: cx(12) }}
              />
              <TYText
                text={Strings.getLang(`dsc_all_mode_${Dp.dpFermentation}`)}
                style={{ marginLeft: cx(30), width: cx(80) }}
              />
              <TYText
                text={`35${Strings.getLang('dsc_temp_unit')}`}
                style={{
                  marginHorizontal: cx(40),
                  width: cx(60),
                  textAlign: 'left',
                }}
              />
              <TYText
                text={`40${Strings.getLang('dsc_timem_unit')}`}
                style={{ width: cx(60), textAlign: 'left' }}
              />
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: cx(45),
                width: cx(12),
              }}
            >
              <TYText text="2" style={{ fontWeight: 'bold', color: '#CDA285', fontSize: cx(18) }} />
              <TYText
                text={Strings.getLang(`dsc_all_mode_${Dp.dpBakeTopBottom}`)}
                style={{ marginLeft: cx(30), width: cx(80) }}
              />
              <TYText
                text={`170${Strings.getLang('dsc_temp_unit')}`}
                style={{
                  marginHorizontal: cx(40),
                  width: cx(60),
                  textAlign: 'left',
                }}
              />
              <TYText
                text={`20${Strings.getLang('dsc_timem_unit')}`}
                style={{ width: cx(60), textAlign: 'left' }}
              />
            </View>
          </Shadow>
        </View>
      );
    }

    return (
      <View>
        {justShowTimeTemp ? (
          <View
            style={[styles.timeTempPickView, { justifyContent: 'flex-start', marginTop: cx(20) }]}
          >
            {/* // 渲染选择器组件 */}
            {this._renderShowPicker(pickDataAll)}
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
          </View>
        ) : (
          <View style={{ width, marginTop: cx(20) }}>
            {/* // 渲染标题文本 */}
            <TYText
              text={Strings.getLang(
                showWeight ? 'dsc_weight_time' : showPower ? 'dsc_power_time' : 'dsc_temp_time',
                'name'
              )}
              style={styles.listTitle}
            />
            {showTimeTemp ? (
              <Shadow style={[styles.timeTempPickView, { justifyContent: 'flex-start' }]}>
                <TYText
                  style={{
                    width: pickerBoxWidth,
                    height: Radio.isIos ? cx(35) : cx(70),
                    position: 'absolute',
                    zIndex: 9,
                  }}
                />
                {/* // 渲染选择器组件 */}
                {this._renderShowPicker(pickDataAll)}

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
              </Shadow>
            ) : (
              <Shadow style={styles.noTimeTemp}>
                {/* // 根据模式显示预设的文本 */}
                {fixedTempTimeData.includes(mode) ? (
                  mode != '22' ? (
                    <TYText
                      text={`${temp == 0 ? `` : `${temp}${Strings.getLang('dsc_temp_unit')}`}${
                        temp != 0 && timeM != 0 ? ',' : ''
                      } ${timeM == 0 ? '' : `${timeM}${Strings.getLang('dsc_timem_unit')}`}`}
                      style={{ fontSize: cx(14), color: '#000000', opacity: 0.9 }}
                    />
                  ) : (
                    <TYText text="100℃ ,60分" />
                  )
                ) : (
                  <TYText
                    text={Strings.getLang('dsc_no_temp_time', 'time')}
                    style={{ fontSize: cx(14), color: '#000000', opacity: 0.5 }}
                  />
                )}
              </Shadow>
            )}
            {/* </>} */}
          </View>
        )}
      </View>
    );
  }
}
const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  listTitle: {
    marginLeft: cx(20),
    color: '#000000',
    fontSize: cx(14),
    marginBottom: cx(15),
  },

  timeTempPickView: {
    width,
    height: cx(211),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    position: 'relative',
  },
  noTimeTemp: {
    width,
    height: cx(76),
    justifyContent: 'center',
    paddingHorizontal: cx(20),
  },
  modeTimeTemp: {
    width,
    height: cx(150),
    justifyContent: 'center',
    paddingHorizontal: cx(20),
  },
});
export default TimeTemp;
