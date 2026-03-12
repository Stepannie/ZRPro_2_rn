import Images from '@/asset';
import Strings from '@/i18n';
import Radio from '@/radio';
import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ImageBackground,
} from 'react-native';
import { Modal, TYText, Utils } from 'tuya-panel-kit';
import TimePickerType from './time-pick-type';
import data from '@/data';
import moment from 'moment';
import { SafeAreaView } from 'react-native-safe-area-context';
import { initialWindowMetrics } from 'react-native-safe-area-context';

const insets = initialWindowMetrics?.insets;
// vivo 兼容：底部至少留出 20px
const bottomSafeArea = Math.max(insets?.bottom ?? 0, 20);
const { cx, width, cy } = Radio;
const { reservationTimeChange, reservationTimeRangeChange } = data;
interface ReservaTionBodyPropsType {
  titles: string;
  visibleChange: boolean;
  onConfirm: (val: any) => void;
  onCancel: () => void;
  cookTime: number;
}
class ReservaTionBody extends Component<ReservaTionBodyPropsType, any> {
  constructor(props: ReservaTionBodyPropsType) {
    super(props);
    const { newH, newM } = reservationTimeChange(props.cookTime);
    this.state = {
      timeH: newH,
      timeM: newM,
      timesType: 0,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (
      this.props.cookTime !== newProps.cookTime ||
      this.props.visibleChange !== newProps.visibleChange
    ) {
      const { newH, newM } = reservationTimeChange(newProps.cookTime);
      this.setState({
        timeH: newH,
        timeM: newM,
        timesType: 0,
      });
    }
  };

  confirm = () => {
    const { timeH, timeM, timesType } = this.state;
    const { cookTime } = this.props;
    const { typeData } = reservationTimeRangeChange(cookTime, timeH, timesType);
    const values = Number(timeH) * 60 + Number(timeM) + 0; // 暂时给0
    let endDay = moment().format('YYYY-MM-DD');
    const { twmJudge } = reservationTimeChange(this.props.cookTime);
    if (twmJudge || timesType === 1) {
      endDay = moment().add(1, 'days').format('YYYY-MM-DD');
    }
    this.props.onConfirm && this.props.onConfirm(values, endDay);
    return { values, endDay };
  };

  render(): JSX.Element {
    const { titles, onConfirm, onCancel, visibleChange, cookTime, isModify } = this.props;
    const { timeH, timeM, timesType } = this.state;
    const { timeHMin, timeMMin, timeHMax, timeMMax, typeData } = reservationTimeRangeChange(
      cookTime,
      timeH,
      timesType
    );
    return (
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        <View style={styles.container}>
          {!isModify && (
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
              <View style={styles.titleTextView} />
            </View>
          )}
          <View style={{ marginTop: cx(30) }}>
            <TYText
              style={{ fontSize: cx(16), color: '#666' }}
              text="预约烹饪，全部模式均不启动【预热】"
            ></TYText>
          </View>

          <View
            style={{
              backgroundColor: '#FFFFFF',
              width,
              height: cy(300),
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: isModify ? 0 : cx(20),
              paddingBottom: cy(100),
              position: 'relative',
            }}
          >
            {/* {finish ? (
              this._renderComp(cookStartTime)
            ) : ( */}
            <TimePickerType
              defaultH={`${timeH}`}
              defaultM={`${timeM}`}
              defaultType={0}
              timeMMin={timeMMin}
              timeMMax={timeMMax}
              timeHMin={timeHMin}
              timeHMax={timeHMax}
              tense={false}
              changeVal={visibleChange}
              type={typeData}
              handleValueChangeType={(val: any) => {
                if (typeData.length > 1) {
                  this.setState({ timesType: val }, () => {
                    const { timeHMin } = reservationTimeRangeChange(cookTime, timeH, val);
                    const { timeHMin: h, timeMMin: m } = reservationTimeRangeChange(
                      cookTime,
                      timeHMin,
                      val
                    );
                    this.setState({ timeH: h, timeM: m });
                  });
                }
              }}
              handleValueChangeH={(val: any) => {
                const { timeMMin, timeMMax } = reservationTimeRangeChange(cookTime, val, timesType);
                if (timeM < timeMMin) {
                  this.setState({ timeM: timeMMin });
                } else if (timeM > timeMMax) {
                  this.setState({ timeM: timeMMax });
                }
                this.setState({ timeH: val });
              }}
              handleValueChangeM={(val: any) => {
                this.setState({ timeM: val });
              }}
            />
            {!isModify && (
              <TouchableOpacity style={styles.confirmButton} onPress={() => this.confirm()}>
                <ImageBackground
                  source={Images.longBtnBg}
                  resizeMode="cover"
                  style={styles.buttonBackground}
                >
                  <TYText
                    text={Strings.getLang('dsc_reser_start', 'Confirm')}
                    style={{ color: '#FFFFFF', fontSize: cx(15) }}
                  />
                </ImageBackground>
              </TouchableOpacity>
            )}
            {/* )} */}
          </View>
        </View>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  safeArea: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
    overflow: 'hidden',
  },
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
  confirmButton: {
    width: width,
    justifyContent: 'center',
    alignItems: 'center',
    height: cy(60),
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingBottom: cy(bottomSafeArea),
  },
  buttonBackground: {
    width: cx(341),
    height: cx(45),
    borderRadius: cx(45 / 2),
    backgroundColor: '#AC764A',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
export default ReservaTionBody;
