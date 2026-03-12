import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import modeConfig from '@/data/modeConfig';

const { customModeData, getCustomMode } = modeConfig;
const { cx, width } = Radio;

interface ModalCustomPickerProps {
  titles: string;
  selectMode: string;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  confirmText?: string;
  cancelText?: string;

}

class CustomModePicker extends Component<ModalCustomPickerProps, any> {
  constructor(props: ModalCustomPickerProps) {
    super(props);
    this.state = {
      modeClass: getCustomMode(props.selectMode),
      mode: props.selectMode,
    };
  }

  //   componentWillReceiveProps = (newProps: any) => {
  //     if (newProps.visible !== this.props.visible) {
  //       this.setState({ modeClass: getCustomMode(newProps.selectMode), mode: newProps.selectMode });
  //     }
  //   };

  modePickData = Object.keys(customModeData).map((item) => {
    return { label: Strings.getLang(`dsc_custom_${item}`, 'name'), value: item };
  });

  render(): JSX.Element {
    const { titles, onCancel, onConfirm, confirmText, cancelText } = this.props;
    const modeData: any[] = customModeData[this.state.modeClass].map((item: any) => {
      return { label: Strings.getLang(`dsc_all_mode_${item}`, 'name'), value: item };
    });

    const data = [this.modePickData, modeData];

    const selectData = [this.state.modeClass, this.state.mode];
    return (
      <View style={styles.container}>
        <View style={styles.modalTitle}>
          <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
            <TYText
              text={cancelText || Strings.getLang('dsc_cancel', 'Cancel')}
              style={{ color: '#666666', fontSize: cx(15) }}
            />
          </TouchableOpacity>
          <View style={styles.titleTextView}>
            <TYText text={titles} style={{ color: '#000000', fontSize: cx(17) }} />
          </View>
          <TouchableOpacity
            style={styles.titleTextView}
            onPress={() => {
              onConfirm({ modeClass: this.state.modeClass, mode: this.state.mode });
            }}
          >
            <TYText
              text={confirmText || Strings.getLang('dsc_confirm', 'Confirm')}
              style={{ color: '#CDA285', fontSize: cx(15) }}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.pickerAll}>
          {data.map((item, index) => {
            return (
              <View
                key={+index}
                style={{
                  width: width / data.length,
                  height: cx(196),
                  position: 'relative',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Picker
                  style={{ width: width / data.length, height: cx(196) }}
                  itemStyle={{
                    width: width / data.length,
                    height: cx(196),
                    fontSize: cx(17),
                    color: '#000000',
                  }}
                  textSize={cx(17)}
                  itemTextColor="#000000"
                  visibleItemCount={5}
                  selectedValue={selectData[index]}
                  onValueChange={(val) => {
                    const newVal = _.cloneDeep(selectData);
                    newVal.splice(index, 1, val);
                    if (newVal[0] !== this.state.modeClass) {
                      const changMode = _.cloneDeep(customModeData[newVal[0]]);
                      // console.log('=changModechangMode', changMode);
                      // console.log('=newValnewValnewVal', changMode);

                      this.setState(() => ({ modeClass: newVal[0], mode: changMode[0] }));
                    } else {
                      this.setState(() => ({ modeClass: newVal[0], mode: newVal[1] }));
                    }
                  }}
                >
                  {item.map((items) => (
                    <Picker.Item key={items.value} value={items.value} label={items.label} />
                  ))}
                </Picker>
              </View>
            );
          })}
        </View>
      </View>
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
export default CustomModePicker;
