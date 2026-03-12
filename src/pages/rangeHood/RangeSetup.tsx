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
import { SwitchButton, TYSdk, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import ModalPicker from '@/components/ModalPicker';
import Dp from '@/dp';
import ModalTimePicker from '@/components/ModalTimePick';
import Data from '../../data';

const { getTimeData, string2Today, putTimeData, maxMinStrings } = Data;
const { cx, width } = Radio;

class RangeSetupLayout extends Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      ...getTimeData(props.timingFreshAir),
      showTimeMode: false,
      showDelayMode: false,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.timingFreshAir !== this.props.timingFreshAir) {
      this.setState({ ...getTimeData(newProps.timingFreshAir) });
    }
  };

  /**
   * 
   *  timeSwitch: number;
    timeH: number;
    timeM: number;
    runTime: number;
    week: string;
   */
  changeRenderData = () => {
    // 暂无 dp
    const { delayedShutdown } = this.props;
    const renlistData = [
      {
        dpCode: Dp.timing_fresh_air,
        modeCode: 'showTimeMode',
        value: this.state.timeSwitch === 1,
        childText: `${string2Today(this.state.week)}${this.state.timeH}:${
          this.state.timeM
        }, ${Strings.formatValue('dsc_run_time', this.state.runTime)}`,
      },
      {
        dpCode: Dp.delayed_shutdown,
        modeCode: 'showDelayMode',
        value: Strings.getLang(`dsc_delayed_shutdown_${delayedShutdown}`, 'name'),
      },
    ];

    return renlistData;
  };

  _renderList = (item: any) => {
    // borderLine
    const { dpCode, value, modeCode } = item;
    const boolJudge = [Dp.timing_fresh_air].indexOf(dpCode) !== -1;
    const showChange = value;
    const borderJudeg = boolJudge && showChange ? styles.borderLine : {};
    return (
      <TouchableOpacity
        key={dpCode}
        disabled={boolJudge}
        style={styles.listView}
        onPress={() => {
          this.setState({ [modeCode]: true });
        }}
      >
        <View style={[styles.listCont, borderJudeg]}>
          <TYText text={Strings.getLang(`dsc_${dpCode}`, 'name')} style={styles.listText} />
          {!boolJudge && (
            <View style={styles.listLeft}>
              <TYText text={value} style={styles.listText} />
              <Image source={Images.rightArr} resizeMode="contain" style={styles.listArrImg} />
            </View>
          )}
          {boolJudge && (
            <SwitchButton
              value={showChange}
              onTintColor="#CDA285"
              tintColor="#B7B7B7"
              thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
              onValueChange={() => {
                this.setState({ timeSwitch: !value ? 1 : 0 }, () => {
                  TYSdk.device.putDeviceData({ [Dp.timing_fresh_air]: putTimeData(this.state) });
                });
              }}
              size={{
                width: cx(37),
                height: cx(13),
                activeSize: cx(11.5),
                margin: cx(1),
              }}
            />
          )}
        </View>

        {boolJudge && showChange && item.childText && (
          <TouchableOpacity
            style={styles.listCont}
            onPress={() => {
              this.setState({ [modeCode]: true });
            }}
          >
            <TYText text={Strings.getLang(`dsc_${dpCode}_sub`, 'name')} style={styles.listText} />
            <View style={styles.listLeft}>
              <TYText
                numberOfLines={1}
                text={item.childText}
                style={[styles.listText, { width: cx(240), textAlign: 'right' }]}
              />
              <Image source={Images.rightArr} resizeMode="contain" style={styles.listArrImg} />
            </View>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  // _renderListSwitch = () => {
  //   return (
  //     <View style={styles.listView}>
  //       {['0', '1'].map((item, index) => {
  //         const borderJudeg = index !== 2 - 1 ? styles.borderLine : {};
  //         return (
  //           <View key={+index} style={[styles.listCont, borderJudeg]}>
  //             <TYText
  //               text={Strings.getLang(`dsc_range_set_up_switch_${index}`, 'name')}
  //               style={styles.listText}
  //             />
  //             <SwitchButton
  //               value={false}
  //               onTintColor="#CDA285"
  //               tintColor="#B7B7B7"
  //               thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
  //               onValueChange={() => {}}
  //               size={{
  //                 width: cx(37),
  //                 height: cx(13),
  //                 activeSize: cx(11.5),
  //                 margin: cx(1),
  //               }}
  //             />
  //           </View>
  //         );
  //       })}
  //     </View>
  //   );
  // };

  render(): JSX.Element {
    const { delayedShutdown, timingFreshAir } = this.props;
    return (
      <View style={styles.container}>
        <View>
          <TYText text={Strings.getLang('dsc_range_set_up', 'name')} style={styles.setupTitles} />
          {this.changeRenderData().map((item) => this._renderList(item))}
        </View>
        <ModalPicker
          visible={this.state.showDelayMode}
          titles={Strings.getLang('dsc_delayed_shutdown', 'name')}
          selectData={[`${delayedShutdown}`]}
          data={[maxMinStrings(0, 10, 1, 'dsc_delayed_shutdown')]}
          onCancel={() => {
            this.setState({ showDelayMode: false });
          }}
          onConfirm={(arr) => {
            this.setState({ showDelayMode: false });
            TYSdk.device.putDeviceData({ [Dp.delayed_shutdown]: arr[0] });
          }}
        />
        <ModalTimePicker
          titles={Strings.getLang('dsc_timing_fresh_air', 'name')}
          selectValue={timingFreshAir}
          visible={this.state.showTimeMode}
          onCancel={() => {
            this.setState({ showTimeMode: false });
          }}
          onConfirm={(val) => {
            this.setState({ showTimeMode: false });
            TYSdk.device.putDeviceData({ [Dp.timing_fresh_air]: val });
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width: cx(340),
    marginTop: cx(30),
  },

  listView: {
    width: cx(340),
    borderRadius: cx(5),
    borderColor: 'rgba(0,0,0,0.11)',
    borderStyle: 'solid',
    borderWidth: cx(1),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    marginBottom: cx(9),
    // justifyContent: 'center',
  },

  listCont: {
    width: cx(308),
    height: cx(52),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  listArrImg: {
    width: cx(8),
    height: cx(13),
    marginLeft: cx(12),
  },
  setupTitles: {
    fontSize: cx(13),
    color: '#000000',
    opacity: 0.7,
    marginBottom: cx(11),
  },
  listLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'red',
  },
  borderLine: {
    borderBottomColor: 'rgba(151,151,151,0.3)',
    borderStyle: 'solid',
    borderBottomWidth: cx(1),
  },
  listText: {
    fontSize: cx(12),
    color: '#000000',
  },
  // listSwitchView: {},
});

const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  timingFreshAir: dpState[Dp.timing_fresh_air],
  delayedShutdown: dpState[Dp.delayed_shutdown],
});
export default connect(mapStateToProps)(RangeSetupLayout);
