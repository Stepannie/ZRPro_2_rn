import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
  Image,
  ImageBackground,
} from 'react-native';
import Radio from '@/radio';
import { Slider, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';

import Images from '@/asset';

import Shadow from '@/components/Shadow';

const { cx, width } = Radio;

interface RSeepProps {
  rSeep: number;
  onSlidingComplete: (val: any) => void;
  onValueChange: (val: any) => void;
  max: number;
  min: number;
  step: number;
}

class RSeep extends Component<RSeepProps, any> {
  constructor(props: RSeepProps) {
    super(props);
    this.state = {};
  }

  showTextChange = (max: number, min: number) => {
    // const { max, min } = this.props;
    let codeData: any[] = ['0', '1', '2'];
    // const getNowVal = (max - min) / 500;
    if (min === 1500 && max === 2500) {
      codeData = ['0', '1'];
    }
    if (min === 2000 && max === 3000) {
      codeData = ['1', '2'];
    }
    if (min === 1500 && max === 3000) {
      codeData = ['0', '1', '2'];
    }
    return codeData;
  };

  changeSlider = (max: number, min: number, rSeep: number) => {
    return 344 - 344 * ((rSeep - min) / (max - min));
  };

  render(): JSX.Element {
    const { rSeep, max, min, step, onSlidingComplete, onValueChange } = this.props;

    const nowSlider = 320 - 315 * ((rSeep - min) / (max - min));
    const showNumSlider = 3 + 314 * ((rSeep - min) / (max - min));
    const textData = this.showTextChange(max, min);
    // 范围在 1500 - 2500 和 2000 - 3000 然后 1500 - 3000 3
    return (
      <View style={{ width, marginTop: cx(54) }}>
        <TYText text={Strings.getLang('dsc_rotating_speed', 'name')} style={styles.listTitle} />
        <Shadow style={styles.RspeedView}>
          <ImageBackground
            source={Images.sliderNum}
            style={[styles.sliderShowNumBg, { left: cx(showNumSlider) }]}
            resizeMode="contain"
          >
            <TYText text={`${rSeep}`} style={{ fontSize: cx(14), color: '#FFFFFF' }} />
          </ImageBackground>
          <View style={styles.sliderAll}>
            <Slider
              style={styles.sliderStyle}
              canTouchTrack={true}
              maximumValue={max}
              minimumValue={min}
              stepValue={step}
              value={rSeep}
              thumbStyle={styles.thumbStyle}
              trackStyle={styles.trackStyle}
              renderThumb={() => {
                return (
                  <View style={styles.thumbStyle}>
                    <View style={styles.thumbMin} />
                  </View>
                );
              }}
              onSlidingComplete={onSlidingComplete}
              onValueChange={onValueChange}
            />
            <View style={styles.sliderbg}>
              <Image
                source={Images.sliderRSpeed}
                resizeMode="cover"
                style={[styles.sliderImg, { right: cx(nowSlider) }]}
              />
              <View style={styles.sliderMaxMinTextView}>
                <TYText text={`${min}`} style={styles.sliderMaxMinText} />
                <TYText text={`${max}`} style={styles.sliderMaxMinText} />
              </View>
              {textData.map((item, index) => {
                if (index === 0) {
                  return;
                }
                return (
                  <View
                    key={item}
                    style={[
                      styles.sliderLine,
                      { right: cx(this.changeSlider(max, min, 1500 + Number(item) * 500)) },
                    ]}
                  />
                );
              })}
            </View>
          </View>
          <View style={styles.sliderTextAll}>
            {textData.map((item, index) => {
              const longJudge = textData.length - 1 === index;
              let textAlign: any = 'center';
              if (index === 0) {
                textAlign = 'left';
              } else if (longJudge) {
                textAlign = 'right';
              }
              return (
                <TYText
                  text={Strings.getLang(`dsc_speed_status_${item}`, 'name')}
                  key={+index}
                  style={[{ textAlign }, styles.sliderText]}
                />
              );
            })}
          </View>
        </Shadow>
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  listTitle: {
    marginLeft: cx(20),
    color: '#000000',
    fontSize: cx(14),
    marginBottom: cx(15),
  },

  RspeedView: {
    width,
    height: cx(174),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  thumbStyle: {
    width: cx(32),
    height: cx(32),
    borderRadius: cx(16),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderAll: {
    width: cx(344),
    height: cx(32),
    position: 'relative',
    marginTop: cx(30),
    borderRadius: cx(16),
  },
  sliderStyle: {
    width: cx(344),
    height: cx(32),
    borderRadius: cx(16),
    position: 'absolute',
    zIndex: 99,
  },
  sliderImg: {
    position: 'absolute',
    width: cx(342),
    height: cx(30),

    zIndex: 9,
  },
  sliderbg: {
    width: cx(344),
    height: cx(32),
    position: 'relative',
    backgroundColor: 'rgba(216,216,216,0.8)',
    borderRadius: cx(16),
    overflow: 'hidden',
    borderWidth: cx(1),
    borderColor: 'rgba(216,216,216,0.8)',
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbMin: {
    width: cx(16),
    height: cx(16),
    borderRadius: cx(8),
    backgroundColor: '#b17d52',
  },
  trackStyle: {
    width: cx(344),
    height: cx(32),
    borderRadius: cx(16),
    opacity: 0,
  },
  sliderMaxMinTextView: {
    width: cx(330),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    zIndex: 10,
  },
  sliderMaxMinText: {
    fontSize: cx(14),
    color: '#000000',
  },
  sliderText: {
    width: cx(100),
    fontSize: cx(14),
    color: '#000000',
    opacity: 0.9,
  },
  sliderTextAll: {
    width: cx(330),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: cx(13),
  },
  sliderLine: {
    position: 'absolute',
    width: cx(1),
    height: cx(32),
    backgroundColor: '#FFFFFF',
    zIndex: 12,
  },
  sliderShowNumBg: {
    width: cx(113 / 2),
    height: cx(75 / 2),
    position: 'absolute',
    top: cx(27),
    alignItems: 'center',
    paddingTop: cx(6),
  },
});
export default RSeep;
