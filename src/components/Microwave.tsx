/*
 * @Author: your name
 * @Date: 2023-08-29 18:30:36
 * @LastEditTime: 2023-10-26 18:54:41
 * @LastEditors: DESKTOP-S9CAGUI
 * @Description: In User Settings Edit
 * @FilePath: \kitchen-electricity\KD_Steam_Box_ZR_Pro\src\pages\ModalMode\humidity copy.tsx
 */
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

const { cx, cy, width } = Radio;

interface HumidityProps {
  modeData: string[];
  selectMode: string;
  onChangeMode: (val: string) => void;
}

class Microwave extends Component<HumidityProps, any> {
  constructor(props: HumidityProps) {
    super(props);
    this.state = {};
  }

  _renderLine = (modeData: any[], index: number, nowmode: string, noItem: string) => {
    if (modeData[index + 1] !== undefined && modeData[index + 1] === nowmode) {
      return;
    }
    if (noItem === nowmode) {
      return;
    }

    if (index !== modeData.length - 1) {
      return <View style={styles.lines} />;
    }
  };

  render(): JSX.Element {
    // const modedata = ['1', '2', '3', '4', '5'];
    const { onChangeMode, selectMode, modeData } = this.props;

    return (
      <View style={{ width, marginTop: cx(20) }}>
        <Shadow style={{ width, paddingHorizontal: cx(20) }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: cx(15) }}>
            <Image source={Images.modeIcon14} style={{ width: cx(35), height: cx(25) }} resizeMode='contain' />
            <TYText text={Strings.getLang('dsc_microwave_assisted', 'name')} style={styles.listTitle} />
          </View>
          <View style={styles.modeSelect}>
            {modeData.map((item, index) => {
              const selectJudge = item === selectMode;
              return (
                <View key={item} style={styles.modeListView}>
                  <TouchableOpacity
                    style={[styles.modelistBtn, selectJudge && styles.borderStyle]}
                    onPress={() => {
                      onChangeMode(item);
                    }}
                  >
                    <TYText
                      numberOfLines={1}
                      text={Strings.getLang(`dsc_microwave_${item}`)}
                      style={styles.modeText}
                    />
                  </TouchableOpacity>
                  {index !== modeData.length - 1 && <View style={styles.lines} />}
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
    right: 0,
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
export default Microwave;
