import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import Data from '@/data';

const { fillMaxMin } = Data;
const { toFixed } = Utils.CoreUtils;

const { cx, width } = Radio;

interface ModalReservationPickerProps {
  titles: string;
  visible: boolean;
  selectData: number;
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  labelUnit?: string[];
  labelTitle?: string[];
}

class ModalReservationPicker extends Component<ModalReservationPickerProps, any> {
  constructor(props: ModalReservationPickerProps) {
    super(props);
    this.state = {
      selectData: this.changeTime(props.selectData),
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.visible !== this.props.visible) {
      this.setState({ selectData: this.changeTime(newProps.selectData) });
    }
  };

  changeTime = (val: number) => {
    const timeH = toFixed(`${Math.floor(val / 60)}`, 2);
    const timeM = toFixed(`${val % 60}`, 2);
    return [timeH, timeM];
  };

  render(): JSX.Element {
    const { visible, titles, onMaskPress, onCancel, onConfirm, labelUnit, labelTitle } = this.props;
    // const {  maxValue, minValue } = getTimeData(this.state.selectData[0], nowMode);
    const data = [fillMaxMin(0, 23, 1), fillMaxMin(0, 59, 1)];
    return (
      <Modal
        visible={visible}
        alignContainer="bottom"
        onMaskPress={() => {
          if (onMaskPress) {
            onMaskPress();
          } else {
            onCancel();
          }
        }}
      >
        <View style={styles.container}>
          <View style={styles.modalTitle}>
            <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
              <TYText
                text={Strings.getLang('dsc_cancel', 'Cancel')}
                style={{ color: '#666666', fontSize: cx(15) }}
              />
            </TouchableOpacity>
            <View style={styles.titleTextView}>
              <TYText text={titles} style={{ color: '#000000', fontSize: cx(17) }} />
            </View>
            <TouchableOpacity
              style={styles.titleTextView}
              onPress={() => {
                onConfirm(Number(this.state.selectData[0]) * 60 + Number(this.state.selectData[1]));
              }}
            >
              <TYText
                text={Strings.getLang('dsc_confirm', 'Confirm')}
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
                    selectedValue={this.state.selectData[index]}
                    onValueChange={(val) => {
                      const newVal = _.cloneDeep(this.state.selectData);
                      newVal.splice(index, 1, val);
                      //   const nowMin = Number(newVal[0]) * 60 + Number(newVal[1]);

                      this.setState(() => ({ selectData: newVal }));
                    }}
                  >
                    {item.map((items) => (
                      <Picker.Item key={items.value} value={items.value} label={items.label} />
                    ))}
                  </Picker>

                  {labelUnit && labelUnit[index] !== undefined && labelUnit[index] !== '' && (
                    <TYText text={labelUnit[index]} style={styles.labelUnit} />
                  )}
                  {labelTitle && labelTitle[index] !== undefined && labelTitle[index] !== '' && (
                    <TYText text={labelTitle[index]} style={styles.labelTitle} />
                  )}
                </View>
              );
            })}
          </View>
        </View>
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
export default ModalReservationPicker;
