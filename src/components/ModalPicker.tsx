import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import PickerViewCust from './PickViewCust';
const { cx, width } = Radio;

interface ModalPickerProps {
  titles: string;
  visible: boolean;
  selectData: any[];
  data: { label: string; value: string }[][];
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  labelUnit?: string[];
  labelTitle?: string[];
  confirmText?: string;
}

class ModalPicker extends Component<ModalPickerProps, any> {
  constructor(props: ModalPickerProps) {
    super(props);
    this.state = {
      // selectData: props.selectData,
    };
  }

  // componentWillReceiveProps = (newProps: any) => {
  //   if (newProps.visible !== this.props.visible) {
  //     this.setState({ selectData: newProps.selectData });
  //   }
  // };

  render(): JSX.Element {
    const {
      visible,
      titles,
      data,
      onMaskPress,
      onCancel,
      onConfirm,
      labelUnit,
      labelTitle,
      confirmText,
      selectData,
    } = this.props;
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
        <PickerViewCust
         titles={titles}
         data={data}
         onCancel={onCancel}
         onConfirm={onConfirm}
         labelUnit={labelUnit}
         labelTitle={labelTitle}
         confirmText={confirmText}
         selectData={selectData}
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
export default ModalPicker;
