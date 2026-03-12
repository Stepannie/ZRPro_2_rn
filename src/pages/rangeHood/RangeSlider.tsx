// import { PanelInfo } from '@/interface/PanelInfo';
// import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import { ImageStyle, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
// import { connect } from 'react-redux';
import Radio from '@/radio';
import { Slider, TYSdk, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Dp from '@/dp';

const { cx, width } = Radio;

interface RangeSliderProps {
  sliderVal: string;
  disabled?: boolean;
}

class RangeSliderLayout extends Component<RangeSliderProps, any> {
  constructor(props: RangeSliderProps) {
    super(props);
    this.state = {
      sliderStateVal: props.sliderVal,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.sliderVal !== this.props.sliderVal) {
      this.setState({ sliderStateVal: newProps.sliderVal });
    }
  };

  render(): JSX.Element {
    // const switchValue = this.props.disabled;
    const speedData = ['close', 'low', 'middle', 'high'];
    const { disabled } = this.props;
    return (
      <View style={styles.sliderViewAll}>
        <TYText text={Strings.getLang('dsc_wind_speed', 'name')} style={styles.sliderTitle} />
        <View style={styles.sliderAndText}>
          <View style={styles.sliders}>
            <Slider
              disabled={disabled}
              style={styles.sliderView}
              canTouchTrack={true}
              maximumValue={3}
              minimumValue={0}
              value={speedData.indexOf(this.state.sliderStateVal)}
              stepValue={1}
              trackStyle={styles.trackStyle}
              maximumTrackTintColor="#D8D8D8"
              minimumTrackTintColor="#CDA285"
              onValueChange={(vals) => {
                this.setState({ sliderStateVal: speedData[vals] });
              }}
              onSlidingComplete={(vals) => {
                this.setState({ sliderStateVal: speedData[vals] });
                TYSdk.device.putDeviceData({ [Dp.fan_speed_enum]: speedData[vals] });
              }}
            />
            <View style={[styles.sliderBg, { opacity: !disabled ? 1 : 0.6 }]}>
              <View
                style={{
                  width: cx((290 / 3) * speedData.indexOf(this.state.sliderStateVal)),
                  height: cx(9),
                  backgroundColor: !disabled ? '#CDA285' : 'transparent',
                }}
              />
            </View>
            <View style={styles.docList}>
              {speedData.map((item) => {
                const sizeValue = item === this.state.sliderStateVal && !disabled ? 23 : 13;
                return (
                  <View key={item} style={styles.docListView}>
                    <View
                      style={[
                        styles.doc,
                        {
                          width: cx(sizeValue),
                          height: cx(sizeValue),
                          borderRadius: cx(sizeValue / 2),
                          borderColor:
                            item === this.state.sliderStateVal && !disabled
                              ? 'rgba(205, 162, 133, 0.58)'
                              : 'rgba(153,153,153,0.38)',
                        },
                      ]}
                    />
                  </View>
                );
              })}
            </View>
          </View>
          <View style={styles.sliderTextList}>
            {['close', 'low', 'middle', 'high'].map((item, index) => {
              return (
                <TYText
                  key={+index}
                  text={Strings.getLang(`dsc_speed_${item}`)}
                  style={[styles.sliderText, { opacity: !disabled ? 1 : 0.4 }]}
                  numberOfLines={1}
                />
              );
            })}
          </View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  sliderViewAll: {
    width: cx(340),
    // alignItems: 'center',
  },
  sliderTitle: {
    fontSize: cx(13),
    color: '#000000',
    opacity: 0.7,
    marginLeft: cx(7.5),
  },
  sliders: {
    // backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
    width: cx(355),
    height: cx(25),
    position: 'relative',
  },
  sliderAndText: {
    marginTop: cx(9),
    borderRadius: cx(5),
    borderColor: 'rgba(0,0,0,0.11)',
    borderWidth: cx(1),
    borderStyle: 'solid',
    backgroundColor: '#FFFFFF',
    width: cx(340),
    height: cx(115),
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderBg: {
    width: cx(290),
    height: cx(9),
    backgroundColor: '#E8E8E8',
  },
  trackStyle: {
    width: cx(290),
    height: cx(25),
  },
  sliderView: {
    width: cx(290),
    height: cx(25),
    position: 'absolute',
    opacity: 0,
    zIndex: 9,
  },
  docList: {
    width: cx(305),
    height: cx(25),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
  },
  docListView: {
    width: cx(21),
    height: cx(21),
    alignItems: 'center',
    justifyContent: 'center',
  },
  doc: {
    backgroundColor: '#FFFFFF',

    borderWidth: cx(1),
    borderStyle: 'solid',
  },

  sliderTextList: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: cx(340),
    marginTop: cx(5),
  },

  sliderText: {
    width: cx(55),
    textAlign: 'center',
    color: '#000000',
    fontSize: cx(13),
  },
});

// const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
//   schema: devInfo.schema as PanelInfo.DpSchema,
//   devInfo,
//   dpState,
// });
export default RangeSliderLayout;
