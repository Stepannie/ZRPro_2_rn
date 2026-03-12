import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import modeConfig from '@/data/modeConfig';
import CookTimePickerView from './CookTimePickView';

const { toFixed } = Utils.CoreUtils;
const { getTimeData } = modeConfig;
const { cx, width } = Radio;

interface ModalCookTimePickerProps {
  titles: string;
  visible: boolean;
  selectData: number;
  nowMode: string;
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  labelUnit?: string[];
  labelTitle?: string[];
  timeStep?: number;
}

class ModalCookTimePicker extends Component<ModalCookTimePickerProps, any> {
  constructor(props: ModalCookTimePickerProps) {
    super(props);
    this.state = {
      // selectData: this.changeTime(props.selectData),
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

  render(): JSX.Element {
    const {
      visible,
      titles,
      onMaskPress,
      onCancel,
      onConfirm,
      labelUnit,
      labelTitle,
      nowMode,
      selectData,
      timeStep,
    } = this.props;
    // const { data, maxValue, minValue } = getTimeData(this.state.selectData[0], nowMode);
    return (
      <Modal
        visible={visible}
        alignContainer="bottom"
        onMaskPress={() => {
          if (onMaskPress) {
            onMaskPress();
          }
        }}
      >
        <CookTimePickerView
          titles={titles}
          onCancel={onCancel}
          onConfirm={onConfirm}
          labelUnit={labelUnit}
          labelTitle={labelTitle}
          nowMode={nowMode}
          selectData={selectData}
          timeStep={timeStep}
        />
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
export default ModalCookTimePicker;
