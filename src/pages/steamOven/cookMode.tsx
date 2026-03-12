import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
import { TYText, Modal } from 'tuya-panel-kit';
import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import { CookModePropsType, CookModeStateType } from '@/pages/interface';
import Radio from '@/radio';
import Strings from '@/i18n';
import Images from '@/asset';
import Dp from '@/dp';
import Shadow from '@/components/Shadow';
import _ from 'lodash';
import ModalModeChange from '@/pages/ModalMode';
import modeConfig from '@/data/modeConfig'

const { cx, width } = Radio;
const { modeDataAll } = modeConfig

class CookModeLayout extends Component<CookModePropsType, CookModeStateType> {
  constructor(props: CookModePropsType) {
    super(props);
    this.state = {
      selectMode: 'steam',
      showModePick: false,
    };
  }

  componentWillReceiveProps(nextProps: Readonly<CookModePropsType>): void {
    // TODO  bugs 
    if ((nextProps.dpSwitch == false) || (this.props.cookStatus !== nextProps.cookStatus) || (nextProps.fault !== 0)) {
      this.setState({ showModePick: false });
      Modal.close()
    }
  }

  componentWillUnmount(): void {
    Modal.close()
  }

  // 模式列表
  _renderModeList = (item: string, index: number) => {
    const { selectMode } = this.state;
    const { dpSwitch, showTostTip, recipDataCloud, remindArr } = this.props;
    return (
      <TouchableOpacity
        key={item}
        style={styles.modeList}
        // disabled={selectOnceJudge}
        onPress={() => {
          if (dpSwitch) {
            this.setState({ selectMode: modeDataAll[index] }, () => {
              //用函数方法渲染弹窗是因为 组件在被卸载的时候弹窗未正常关闭界面卡死
              Modal.render(
                <ModalModeChange
                  remindArr={remindArr}
                  schema={this.props.schema}
                  mode={modeDataAll[index]}
                  visible={this.state.showModePick}
                  recipDataJudge={recipDataCloud.length < 10}
                  titles={Strings.getLang(`dsc_custom_${modeDataAll[index]}`, 'name')}
                  onCancel={() => {
                    Modal.close()
                  }}
                  onConfirm={(val) => {
                    Modal.close()
                    this.props.navigation.push('customChange', {
                      modeDataOnce: { ...val },
                    });
                  }}
                  onClose={() => {
                    Modal.close()
                  }}
                  nowTypes={'steam'}
                />,
                { alignContainer: 'bottom' }
              )
            });
          } else {
            showTostTip(Strings.getLang('dsc_switch_btn_tip', 'name'));
          }
        }}
      >
        <View style={[styles.modeListCon, { opacity: dpSwitch ? 1 : 0.4 }]}>
          <Image
            source={Images[`mode${item}`]}
            style={{
              width: cx(56),
              height: cx(54),
              // tintColor: selectJudge ? '#FFFFFF' : '#000000',
            }}
            resizeMode="contain"
          />
          <TYText
            text={Strings.getLang(`dsc_custom_${item}`, 'name')}
            numberOfLines={1}
            style={{
              fontSize: cx(14),
              color: '#000000',
              fontWeight: '500',
              marginTop: cx(5),
              width: cx(92),
              textAlign: 'center',
            }}
          />
        </View>
      </TouchableOpacity>
    );
  };

  render(): JSX.Element {
    return (
      <View style={styles.container}>
        <Shadow style={styles.conModeTemp}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              width: cx(340),
              paddingBottom: cx(20),
              paddingTop: cx(5),
            }}
          >
            {modeDataAll.map((item, index) => this._renderModeList(item, index))}
          </View>
        </Shadow>
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
  },
  conModeTemp: {
    width: cx(351),
    backgroundColor: '#FFFFFF',
    borderRadius: cx(5),
    marginVertical: cx(20),
    alignItems: 'center',
  },
  modeList: {
    width: cx(113),
    height: cx(93),
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: cx(32),
    // backgroundColor:'red',
  },
  modeListCon: {
    width: cx(102),
    height: cx(82),
    borderRadius: cx(5),
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: cx(16),
  },
});

const mapStateToProps = ({ dpState, devInfo, recipData, localDpState }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  cookTime: localDpState[Dp.cook_time],
  cookTemperature: localDpState[Dp.cook_temperature],
  downTemp: localDpState[Dp.down_temp],
  upTemp: localDpState[Dp.up_temp],
  allMode: localDpState[Dp.all_mode].toString(),
  recipDataCloud: recipData.recipDataCloud,
  dpSwitch: dpState[Dp.dpSwitch],
  cookStatus: dpState[Dp.cook_status],
  fault: dpState[Dp.fault],
});
export default connect(mapStateToProps)(CookModeLayout);
