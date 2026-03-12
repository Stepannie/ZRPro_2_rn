import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import PickerViewCust from './PickViewCust';
import CookTimePickerView from './CookTimePickView';
import CustomModePicker from './CustModePick';
import modeConfig from '@/data/modeConfig';
import Dp from '@/dp';
import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from '@/data/enum';

const { cx, width } = Radio;
const { needTwoTemp, defaultCustomParam, getTempData,
  modeScope,
  getShowData, weightRelevanceTime, needHumidity, needMicro, needHurricaneMode } = modeConfig;
const { toFixed } = Utils.CoreUtils;

interface ModalAddPickerProps {
  visible: boolean;
  onConfirm: (val: any) => void;
  onCancel: () => void;
}

class ModalAddPicker extends Component<ModalAddPickerProps, any> {
  constructor(props: ModalAddPickerProps) {
    super(props);
    this.state = {
      // selectData: props.selectData,
      // recipData: [],
      nowStep: 1,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.visible !== this.props.visible) {
      this.setState({ nowStep: 1 });
      this.addParamStep = {
        mode: '2',
        temp1: 100,
        temp2: 0,
        time: 20,
      };
    }
  };

  // 添加的默参数
  addParamStep = {
    mode: '2',
    temp1: 100,
    temp2: 0,
    time: 20,
  };
  _renderTemp = () => {
    const mode = this.addParamStep.mode;
    const { tempDefault1, tempDefault2 } = defaultCustomParam[`paramMode${mode}`];

    const temp1 = this.addParamStep.temp1;
    const temp2 = this.addParamStep.temp2;

    const upTemp = temp1 !== undefined ? temp1 : tempDefault1;
    const downTemp = temp2 !== undefined ? temp2 : tempDefault2;
    const allMode = mode !== undefined ? mode : '1';
    const cookTemperature = temp1 !== undefined ? temp1 : tempDefault1;
    const { tempPickData } = getTempData(allMode);
    const tempSelectJudge = needTwoTemp.indexOf(allMode) !== -1;
    const { onCancel } = this.props;
    return (
      <PickerViewCust
        selectData={tempSelectJudge ? [`${upTemp}`, `${downTemp}`] : [`${cookTemperature}`]}
        data={tempSelectJudge ? [tempPickData[0], tempPickData[0]] : tempPickData}
        titles={Strings.getLang('dsc_temp', 'Time')}
        onMaskPress={() => { }}
        confirmText={Strings.getLang('dsc_next', 'Next')}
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
          //   this.setState({ tempShowPick: false, nextChange: false });
          // this.setState({nowStep: 1 })
          onCancel();
        }}
        onConfirm={(val: any) => {
          if (tempSelectJudge) {
            this.addParamStep.temp1 = Number(val[0]);
            this.addParamStep.temp2 = Number(val[1]);
          } else {
            this.addParamStep.temp1 = Number(val[0]);
          }
          this.setState({ nowStep: 3 });
        }}
      />
    );
  };

  _renderTime = () => {
    const mode = this.addParamStep.mode;
    const { timeDefault } = defaultCustomParam[`paramMode${mode}`];

    const time = this.addParamStep.time;
    const cookTime = time !== undefined ? time : timeDefault;
    const allMode = mode !== undefined ? mode : '1';
    const { onConfirm, onCancel } = this.props;
    return (
      <CookTimePickerView
        selectData={cookTime * 60} // 暂时转换成秒
        nowMode={allMode}
        titles={Strings.getLang('dsc_time', 'Time')}
        labelUnit={[
          Strings.getLang('dsc_hour_unit', 'unit'),
          Strings.getLang('dsc_min_unit'),
          Strings.getLang('dsc_second'),
        ]}
        // cancelText = {}
        onCancel={() => {
          //   this.setState({ timeShowPick: false, nextChange: false });
          // this.setState({nowStep: 2 })
          onCancel();
        }}
        onConfirm={(val) => {
          // console.log('=valvalvalvalvalvalval', val);
          // const cloneData = _.cloneDeep(this.state.recipData);
          const getNew = { ...this.addParamStep };
          getNew.time = Number(val[0]) * 3600 + Number(val[1] * 60 + Number(val[2]));
          // cloneData.push(getNew);
          // this.setState(() => ({ recipData: cloneData }));
          // 确认事件赋值
          onConfirm(getNew);
        }}
      />
    );
  };

  _renderCustMode = () => {
    const selectModeChange = this.addParamStep.mode;
    const { onCancel } = this.props;
    return (
      <CustomModePicker
        titles={Strings.getLang('dsc_mode', 'mode')}
        confirmText={Strings.getLang('dsc_next', 'Next')}
        selectMode={selectModeChange}
        onCancel={() => {
          // this.setState({ modeShowPick: false, nextChange: false });
          onCancel();
        }}
        onConfirm={(val) => {
          const { mode } = val;
          const isNeedHumidity = needHumidity.indexOf(mode) !== -1;
          const isNeedMicrowave = needMicro.indexOf(mode) !== -1;
          const isNeedHurricane = needHurricaneMode.indexOf(mode) !== -1;
          const { timeDefault, tempDefault1, tempDefault2 } =
            defaultCustomParam[`paramMode${mode}`];
          this.addParamStep = {
            mode,
            temp1: tempDefault1,
            temp2: tempDefault2,
            time: timeDefault,
            ...(isNeedHumidity ? { humidity: HumidityAssistEnum.none } : {}),
            ...(isNeedMicrowave ? { micro: MicroAssistedEnum.None } : {}),
            ...(isNeedHurricane ? { hurricane: HurricaneAssistedEnum.Off } : {}),
          };
          this.setState({ nowStep: 2 });
        }}
      />
    );
  };

  _renderTimeTemp = () => {
    const { mode } = this.addParamStep;
    const { timeDefault, tempDefault1, tempDefault2 } = defaultCustomParam[`paramMode${mode}`];
    const { time, temp1, temp2 } = this.addParamStep;
    const upTemp = temp1 !== undefined ? temp1 : tempDefault1;
    const downTemp = temp2 !== undefined ? temp2 : tempDefault2;
    const cookTime = time !== undefined ? time : timeDefault;
    const allMode = mode !== undefined ? mode : '1';
    const cookTemperature = temp1 !== undefined ? temp1 : tempDefault1;
    const { tempPickData } = getTempData(allMode);
    const tempSelectJudge = needTwoTemp.indexOf(allMode) !== -1;
    const timeS = time !== undefined ? String(time % 60).padStart(2, '0') : String(timeDefault % 60).padStart(2, '0');
    const power = temp1 !== undefined ? temp1.toString() : '1100';
    const weight = temp1 !== undefined ? temp1.toString() : '500';
    const { timeMin, timeMax } = _.cloneDeep(modeScope[`modeConfig${allMode}`]);
    const { onConfirm, onCancel } = this.props;
    return (
      <PickerViewCust
        selectData={{
          ...tempSelectJudge ? { temp: `${upTemp}`, temp2: `${downTemp}` } : { temp: `${cookTemperature}` },
          timeH: `${toFixed(Math.floor(cookTime / 3600), 2)}`,
          timeM: toFixed(Math.floor(cookTime / 60 % 60), 2),
          timeS: timeS,
          weight: weight,
          power: power,
        }}
        nowMode={allMode}
        titles={Strings.getLang('dsc_temp_time', 'name')}
        onMaskPress={() => { }}
        confirmText={Strings.getLang('dsc_next', 'Next')}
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
          onCancel();
        }}
        onConfirm={(val: any) => {
          const getNew = { ...this.addParamStep };
          let totalTime = Math.floor(Number(val.timeH)) * 3600 + Math.floor(Number(val.timeM)) * 60 + Math.floor(Number(val.timeS));
          if (totalTime > timeMax) { totalTime = timeMax; }
          if (totalTime < timeMin) { totalTime = timeMin; }
          getNew.time = totalTime;
          getNew.temp1 = Number(val.temp);
          if (tempSelectJudge) {
            getNew.temp2 = Number(val.temp2);
          }
          // 增加解冻模式的处理
          if (getNew.mode === Dp.dpThaw) {
            const { relTimeM, relTimeS } = weightRelevanceTime(val.weight)
            getNew.time = Number(relTimeM) * 60 + Number(relTimeS);
            getNew.temp1 = Number(val.weight);
          }
          // 确认事件赋值
          onConfirm(getNew);
        }}
      />
    );
  };

  render(): JSX.Element {
    const { visible } = this.props;
    return (
      <Modal visible={visible} alignContainer="bottom">
        {this.state.nowStep === 1 && this._renderCustMode()}
        {this.state.nowStep === 2 && this._renderTimeTemp()}
        {/* {this.state.nowStep === 2 && this._renderTemp()} */}
        {/* {this.state.nowStep === 3 && this._renderTime()} */}
      </Modal>
    );
  }
}

// const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
//   container: {
//     width,
//     alignItems: 'center',
//     backgroundColor: '#FFFFFF',
//     borderTopLeftRadius: cx(30),
//     borderTopRightRadius: cx(30),
//   },
//   modalTitle: {
//     width,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginTop: cx(22),
//   },
//   titleTextView: {
//     width: cx(80),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   pickerAll: {
//     width,
//     flexDirection: 'row',
//     alignItems: 'center',
//     // backgroundColor: 'red',
//     marginVertical: cx(60),
//   },
//   labelUnit: {
//     width: cx(80),
//     position: 'absolute',
//     textAlign: 'right',
//     fontSize: cx(17),
//     color: '#000000',
//   },
//   labelTitle: {
//     width: cx(120),
//     position: 'absolute',
//     textAlign: 'left',
//     fontSize: cx(15),
//     color: '#000000',
//   },
// });
export default ModalAddPicker;
