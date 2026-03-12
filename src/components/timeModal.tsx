// import Images from '@/asset';
// import Strings from '@/i18n';
// import Radio from '@/radio';
// import moment from 'moment';
import React, { Component } from 'react';
// import {
//   Image,
//   ImageStyle,
//   StyleSheet,
//   TextStyle,
//   TouchableOpacity,
//   View,
//   ViewStyle,
// } from 'react-native';
import { Modal } from 'tuya-panel-kit';
import ReservaTionBody from './ReservaTionBody';
// import TimePickerType from './time-pick-type';

// const { toFixed } = Utils.CoreUtils;
// const { cx, width } = Radio;
interface TimeModalPropsType {
  titles: string;
  visible: boolean;
  onConfirm: (val: any) => void;
  onCancel: () => void;
  cookTime: number;
}
class TimeModalLayout extends Component<TimeModalPropsType, any> {
  constructor(props: TimeModalPropsType) {
    super(props);

    this.state = {};
  }

  render(): JSX.Element {
    const { titles, onConfirm, onCancel, visible, cookTime } = this.props;

    return (
      <Modal visible={visible} alignContainer="bottom">
        <ReservaTionBody
          visibleChange={visible}
          titles={titles}
          cookTime={cookTime}
          onCancel={onCancel}
          onConfirm={onConfirm}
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
// });
export default TimeModalLayout;
