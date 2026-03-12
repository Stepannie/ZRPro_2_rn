import React, { Component } from 'react';
import {
  ImageBackground,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Radio from '@/radio';
import { Modal, Picker, Slider, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import _ from 'lodash';
import Data from '@/data';
import Images from '@/asset';

const { cx, width } = Radio;
const { fillMaxMin, getTimeData, putTimeData } = Data;

interface ModalTimePickerProps {
  titles: string;
  visible: boolean;
  selectValue: string;
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
}

class ModalTimePicker extends Component<ModalTimePickerProps, any> {
  constructor(props: ModalTimePickerProps) {
    super(props);
    this.state = {
      //   selectData: props.selectData,
      ...getTimeData(props.selectValue),
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.visible !== this.props.visible) {
      // console.log('=selectValueselectValue', getTimeData(newProps.selectValue));

      this.setState({ ...getTimeData(newProps.selectValue) });
    }
  };

  _renderRunTime = () => {
    const maxValue = 60;
    const minValue = 5;
    //  3 285
    const leftVal = (282 / (maxValue - minValue)) * (this.state.runTime - minValue) + 3;
    return (
      <View style={{ width: cx(335), marginTop: cx(30), alignItems: 'center' }}>
        <TYText
          text={Strings.getLang('dsc_run_time_long_title', 'title')}
          style={[styles.titleStyles, { width: cx(335) }]}
        />
        <View style={styles.sliderstyleAll}>
          <ImageBackground
            source={Images.minView}
            style={[styles.minBgStyle, { left: cx(leftVal) }]}
            resizeMode="contain"
          >
            <TYText
              text={`${this.state.runTime}${Strings.getLang('dsc_min', 'min')}`}
              style={{ fontSize: cx(10), color: '#FFFFFF' }}
            />
          </ImageBackground>
          <View style={{ width: cx(316), alignItems: 'center', justifyContent: 'center' }}>
            <Slider
              style={styles.sliderStyle}
              maximumValue={60}
              minimumValue={5}
              stepValue={1}
              trackStyle={styles.trackStyle}
              thumbStyle={styles.thumbStyle}
              value={this.state.runTime}
              maximumTrackTintColor="#D8D8D8"
              minimumTrackTintColor="#CDA285"
              onValueChange={(val) => {
                this.setState({ runTime: val });
              }}
              onSlidingComplete={(val) => {
                this.setState({ runTime: val });
              }}
            />
            <View style={styles.docAllStyle}>
              <View style={styles.docStyle} />
              <View style={styles.docStyle} />
            </View>
          </View>
        </View>
        <View style={styles.sliderTextView}>
          <TYText
            text={`${minValue}${Strings.getLang('dsc_min', 'min')}`}
            style={{
              fontSize: cx(11),
              color: '#000000',
            }}
          />
          <TYText
            text={`${maxValue}${Strings.getLang('dsc_min', 'min')}`}
            style={{
              fontSize: cx(11),
              color: '#000000',
            }}
          />
        </View>
      </View>
    );
  };

  _renderPick = () => {
    const timeData = [
      {
        code: 'timeH',
        data: fillMaxMin(0, 23, 1),
        values: this.state.timeH,
        unitText: Strings.getLang('dsc_hour_unit', 'hour'),
      },
      {
        code: 'timeM',
        data: fillMaxMin(0, 59, 1),
        values: this.state.timeM,
        unitText: Strings.getLang('dsc_min_unit', 'min'),
      },
    ];
    return (
      <View style={styles.pickTitle}>
        <TYText text={Strings.getLang('dsc_run_time_title', 'Time')} style={styles.titleStyles} />
        <View style={styles.pickerAll}>
          {timeData.map((item, index) => {
            return (
              <View key={+index} style={styles.picks}>
                <Picker
                  style={{ width: cx(316 / 2), height: cx(210) }}
                  itemStyle={styles.itemStyle}
                  textSize={cx(17)}
                  itemTextColor="#000000"
                  visibleItemCount={5}
                  selectedValue={item.values}
                  onValueChange={(val) => {
                    this.setState({ [item.code]: val });
                  }}
                >
                  {item.data.map((items) => (
                    <Picker.Item key={items.value} value={items.value} label={items.label} />
                  ))}
                </Picker>
                <TYText text={item.unitText} style={styles.unitTextStyle} />
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  _renderWeekData = () => {
    return (
      <View style={styles.weekStyle}>
        <TYText text={Strings.getLang('dsc_repeat', 'Repeat')} style={styles.titleStyles} />
        <View style={styles.weekList}>
          {this.state.week.split('').map((item: string, index: number) => {
            const selectJudge = item === '1';
            return (
              <TouchableOpacity
                key={+index}
                style={[
                  styles.weekListView,
                  { backgroundColor: selectJudge ? '#CDA285' : '#FFFFFF' },
                ]}
                onPress={() => {
                  const newData: any[] = _.cloneDeep(this.state.week.split(''));
                  const changeVal = item === '1' ? '0' : '1';
                  newData.splice(index, 1, changeVal);
                  this.setState({ week: newData.join('') });
                }}
              >
                <TYText
                  text={Strings.getLang(`dsc_week_time_${index}`, 'name')}
                  style={{ fontSize: cx(11), color: selectJudge ? '#FFFFFF' : '#000000' }}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  render(): JSX.Element {
    const { visible, titles, onMaskPress, onCancel, onConfirm } = this.props;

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
                onConfirm(putTimeData(this.state));
              }}
            >
              <TYText
                text={Strings.getLang('dsc_confirm', 'Confirm')}
                style={{ color: '#CDA285', fontSize: cx(15) }}
              />
            </TouchableOpacity>
          </View>

          {this._renderPick()}
          {this._renderRunTime()}
          {this._renderWeekData()}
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
  pickTitle: {
    width: cx(335),
    marginTop: cx(30),
  },
  pickerAll: {
    width: cx(316),
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: 'red',
    // marginVertical: cx(25),
    marginTop: cx(17),
  },
  unitTextStyle: {
    width: cx(80),
    textAlign: 'right',
    fontSize: cx(13),
    color: '#000000',
    position: 'absolute',
  },
  titleStyles: {
    fontSize: cx(13),
    color: '#000000',
  },
  sliderStyle: {
    width: cx(306),
  },
  trackStyle: {
    width: cx(284),
    height: cx(3),
    marginLeft: cx(11),
    borderRadius: cx(0),
  },
  docStyle: {
    width: cx(11),
    height: cx(11),
    borderRadius: cx(5.5),
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(153,153,153,0.38)',
    borderWidth: cx(1),
    borderStyle: 'solid',
  },
  docAllStyle: {
    width: cx(306),
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: -1,
  },
  itemStyle: {
    width: cx(316 / 2),
    height: cx(210),
    fontSize: cx(17),
    color: '#000000',
  },
  picks: {
    width: cx(316 / 2),
    height: cx(210),
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderTextView: {
    width: cx(335),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  thumbStyle: {
    elevation: 0,
    shadowOpacity: 0,
    backgroundColor: '#FFFFFF',
    borderColor: 'rgba(214, 214, 214,1)',
    borderWidth: cx(1),
    borderStyle: 'solid',
    width: cx(25),
    height: cx(25),
    borderRadius: cx(12.5),
  },
  minBgStyle: {
    width: cx(46),
    height: cx(26),
    position: 'absolute',
    alignItems: 'center',
    // justifyContent: 'center',
    paddingTop: cx(4),
    top: cx(10),
  },
  sliderstyleAll: {
    width: cx(335),
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: cx(70),
    position: 'relative',
  },
  weekStyle: {
    width: cx(335),
    marginVertical: cx(30),
  },
  weekList: {
    width: cx(335),
    marginTop: cx(17),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  weekListView: {
    width: cx(37),
    height: cx(37),
    borderRadius: cx(37 / 2),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(0,0,0,0.08)',
    borderWidth: cx(1),
    borderStyle: 'solid',
  },
});
export default ModalTimePicker;
