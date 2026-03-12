import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import modeConfig from '@/data/modeConfig';
import CustomModePicker from './CustModePick';

const { customModeData, getCustomMode } = modeConfig;
const { cx, width } = Radio;

interface ModalCustomPickerProps {
  titles: string;
  visible: boolean;
  selectMode: string;
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  confirmText?: string;
}

class ModalCustomPicker extends Component<ModalCustomPickerProps, any> {
  constructor(props: ModalCustomPickerProps) {
    super(props);
    this.state = {
      modeClass: getCustomMode(props.selectMode),
      mode: props.selectMode,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.visible !== this.props.visible) {
      this.setState({ modeClass: getCustomMode(newProps.selectMode), mode: newProps.selectMode });
    }
  };

  modePickData = Object.keys(customModeData).map((item) => {
    return { label: Strings.getLang(`dsc_custom_${item}`, 'name'), value: item };
  });

  render(): JSX.Element {
    const { visible, titles, onMaskPress, onCancel, onConfirm, confirmText, selectMode } = this.props;
    // const modeData: any[] = customModeData[this.state.modeClass].map((item: any) => {
    //   return { label: Strings.getLang(`dsc_all_mode_${item}`, 'name'), value: item };
    // });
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
        <CustomModePicker
          titles={titles}
          onConfirm={onConfirm}
          onCancel={onCancel}
          confirmText={confirmText}
          selectMode={selectMode}
        />
      </Modal>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
    width,
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: 'red',
    marginVertical: cx(25),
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
export default ModalCustomPicker;
