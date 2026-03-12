import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import { Image, ImageStyle, StyleSheet, TextStyle, View, ViewStyle } from 'react-native';
import { connect } from 'react-redux';
import { RangeHoodPropsType, RangeHoodStateType } from '@/pages/interface';
import Radio from '@/radio';
import { TYText } from 'tuya-panel-kit';
import Dp from '@/dp';
import Strings from '@/i18n';
import RangeSlider from './RangeSlider';
import RangeMode from './RangeMode';
import RangeSetup from './RangeSetup';

const { cx, width } = Radio;

class RangeHoodLayout extends Component<RangeHoodPropsType, RangeHoodStateType> {
  constructor(props: RangeHoodPropsType) {
    super(props);
    this.state = {
      layoutInfo: {
        width: 0,
        height: 0,
      },
    };
  }

  conatinerRef: any;

  calcLayout = () => {
    this.conatinerRef?.measure?.((x: any, y: any, w: any, h: any, px: any, py: any) => {
      // console.log('=this.layoutInfo.widththis.layoutInfo.width', w, h);
      this.setState({ layoutInfo: { width: w, height: h } });
      // this.layoutInfo.width = w;
      // this.layoutInfo.height = h;
    });
  };

  _renderCleanStatus = () => {
    const { clean } = this.props;

    let cleancColor = '#CDA285';
    switch (clean) {
      case 'poor':
        cleancColor = '#FF501B';
        break;
      case 'good':
        cleancColor = '#FFAD00';
        break;
      case 'great':
        cleancColor = '#CDA285';
        break;
      default:
        cleancColor = '#CDA285';
        break;
    }

    return (
      <View style={styles.cleanAll}>
        <TYText text={Strings.getLang('dsc_clean_title', 'name')} style={styles.cleanText} />
        <View style={styles.cleanView}>
          <View style={[styles.cleanRound, { borderColor: cleancColor }]}>
            <TYText
              numberOfLines={2}
              text={Strings.getLang(`dsc_clean_${clean}`, 'name')}
              style={{
                fontSize: cx(12),
                color: cleancColor,
                // width: cx(),
                // textAlign: 'center',
                // backgroundColor: 'red',
              }}
            />
          </View>
          <TYText
            text={Strings.getLang(`dsc_clean_content_${clean}`, 'name')}
            style={styles.cleanContentText}
          />
        </View>
      </View>
    );
  };

  render(): JSX.Element {
    const { fanSpeed, rangehoodSwitch, fault } = this.props;

    return (
      <View
        style={styles.container}
        ref={(r) => {
          this.conatinerRef = r;
        }}
        onLayout={this.calcLayout}
      >
        {fault !== 0 && (
          <View
            style={[
              styles.faultView,
              { width: this.state.layoutInfo.width, height: this.state.layoutInfo.height },
            ]}
          />
        )}
        <RangeSlider sliderVal={fanSpeed} disabled={!rangehoodSwitch} />
        <RangeMode />
        {this._renderCleanStatus()}
        <RangeSetup />
        {/*  */}
        {/* <View /> */}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    position: 'relative',
  },
  cleanAll: {
    width: cx(340),
    marginTop: cx(30),
  },
  cleanView: {
    width: cx(340),
    height: cx(66),
    flexDirection: 'row',
    alignItems: 'center',
    // paddingLeft: cx(15),
    borderColor: 'rgba(0,0,0,0.11)',
    borderRadius: cx(5),
    borderWidth: cx(1),
    borderStyle: 'solid',
    marginTop: cx(9),
  },
  cleanText: {
    opacity: 0.7,
    fontSize: cx(13),
    color: '#000000',
  },
  cleanRound: {
    width: cx(40),
    height: cx(40),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: cx(20),
    borderWidth: cx(1),
    borderStyle: 'solid',
    marginHorizontal: cx(15),
    overflow: 'hidden',
  },
  cleanContentText: {
    fontSize: cx(12),
    color: '#4C4C4C',
    width: cx(255),
    // backgroundColor: 'red',
  },
  faultView: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    opacity: 0.5,
    zIndex: 99,
  },
});

const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  fanSpeed: dpState[Dp.fan_speed_enum],
  rangehoodSwitch: dpState[Dp.rangehood_switch],
  clean: dpState[Dp.clean],
  fault: dpState[Dp.fault],
});
export default connect(mapStateToProps)(RangeHoodLayout);
