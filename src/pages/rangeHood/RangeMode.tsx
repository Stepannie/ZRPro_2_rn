import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
  Image,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';
import Radio from '@/radio';
import { TYSdk, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Dp from '@/dp';

const { cx, width } = Radio;

class RangeModeLayout extends Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {};
  }

  render(): JSX.Element {
    const data = ['1', '2', '3'];
    const { bootMode } = this.props;
    return (
      <View style={styles.container}>
        <TYText text={Strings.getLang('dsc_range_mode_title', 'mode')} style={styles.modelTitles} />
        <View style={styles.modeView}>
          {data.map((item, index) => {
            const selectJudge = item === bootMode;
            return (
              <View key={+index} style={{ alignItems: 'center', flexDirection: 'row' }}>
                <TouchableOpacity
                  style={styles.modeList}
                  onPress={() => {
                    TYSdk.device.putDeviceData({ [Dp.boot_mode]: item });
                  }}
                >
                  {/* <View /> */}
                  <Image
                    source={Images.windIcon}
                    resizeMode="contain"
                    style={[styles.modeImg, { tintColor: selectJudge ? '#CDA285' : '#2C2C2C' }]}
                  />
                  <TYText
                    text={Strings.getLang(`dsc_range_mode_${item}`)}
                    style={[styles.modeListText, { color: selectJudge ? '#CDA285' : '#000000' }]}
                  />
                </TouchableOpacity>
                {data.length - 1 !== index && <View style={styles.modelLine} />}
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
    width: cx(340),
    marginTop: cx(30),
  },
  modelTitles: {
    fontSize: cx(13),
    color: '#000000',
    opacity: 0.7,
  },
  modeView: {
    width: cx(340),
    height: cx(66),
    borderRadius: cx(5),
    borderColor: 'rgba(0,0,0,0.11)',
    borderWidth: cx(1),
    borderStyle: 'solid',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: cx(11),
  },
  modeList: {
    width: cx(113),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeListText: {
    fontSize: cx(12),
    marginTop: cx(9),
  },
  modeImg: {
    width: cx(17),
    height: cx(17),
  },
  modelLine: {
    width: cx(1),
    height: cx(25),
    backgroundColor: '#979797',
    opacity: 0.5,
  },
});

const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  bootMode: dpState[Dp.boot_mode],
});
export default connect(mapStateToProps)(RangeModeLayout);
