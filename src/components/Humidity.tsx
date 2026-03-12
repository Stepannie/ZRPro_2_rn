import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ScrollView,
  Image,
} from 'react-native';
import Radio from '@/radio';
import { TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Shadow from '@/components/Shadow';
import Dp from '@/dp';

const { cx, cy, width } = Radio;

interface HumidityProps {
  modeData: string[];
  selectMode: string;
  onChangeMode: (val: string) => void;
  power: string;
  value: string;
}



class Humidity extends Component<HumidityProps, any> {
  constructor(props: HumidityProps) {
    super(props);
    this.state = {};
  }

  humidityList = () => {
    const power = this.props.power || '1100';
    let list = []
    switch (power.toString()) {
      case '1100':
      case '1000':
        list = ['none', 'low'];
        break;
      case '900':
      case '800':
      case '700':
      case '600':
        list = ['none', 'low', 'middle'];
        break;
      default:
        list = ['none', 'low', 'middle', 'high'];
        break;
    }
    return list
  }

  render(): JSX.Element {
    const { onChangeMode, selectMode, modeData, value } = this.props;
    console.log('value', value)
    return (
      <View style={{ width, marginTop: cx(20) }}>
        <Shadow style={{ width, paddingHorizontal: cx(20) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: cx(15) }}>
            <Image source={Images.humiditylow} style={{ width: cx(35), height: cx(25) }} resizeMode='contain' />
            <TYText text={Strings.getLang('dsc_humidity_title', 'name')} style={styles.listTitle} />
          </View>
          <View style={styles.modeSelect}>
            {modeData.map((item, index) => {
              const selectJudge = item === value;
              const disabled = selectMode === Dp.dpMicrowave && !this.humidityList().includes(item);
              return (
                <View key={item} style={[styles.modeListView, { opacity: disabled ? 0 : 1 }]}>
                  <TouchableOpacity
                    disabled={disabled}
                    style={[styles.modelistBtn, selectJudge && styles.borderStyle]}
                    onPress={() => {
                      onChangeMode(item);
                    }}
                  >
                    <TYText
                      numberOfLines={1}
                      text={Strings.getLang(`dsc_humidity_${item}`, 'name')}
                      style={styles.modeText}
                    />
                  </TouchableOpacity>
                  {index !== 0 && !disabled && <View style={styles.lines} />}
                </View>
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
    color: '#000000',
    fontSize: cx(14),
    marginLeft: cx(10),
  },
  borderStyle: {
    borderStyle: 'solid',
    borderWidth: cx(1.5),
    borderColor: '#CDA285',
  },
  lines: {
    position: 'absolute',
    left: 0,
    width: cx(1),
    height: cx(20),
    backgroundColor: '#979797',
    opacity: 0.5,
  },
  modeListView: {
    width: cx(335) / 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'rgba(171,171,171,0.2)',
    position: 'relative',
  },
  modelistBtn: {
    width: cx(335) / 4 - cx(20),
    height: cx(28),
    borderRadius: cx(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeText: {
    textAlign: 'center',
    fontSize: cx(14),
    color: '#000000',
  },
  modeSelect: {
    paddingVertical: cy(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // paddingHorizontal: cx(10),
  },
});
export default Humidity;
