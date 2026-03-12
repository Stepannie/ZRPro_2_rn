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
import { Modal, SwitchButton, Toast, TYSdk, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';

import modeConfig from '@/data/modeConfig';
import Dp from '@/dp';

import Images from '@/asset';
import NavModal from './NavModal';
import ReservaTionBody from './ReservaTionBody';
import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from '@/data/enum';
import { checkShowMicroTip } from '@/config/utilFun';

const { customText, putRecip, needHumidity, needPreHeatMode, needMicro, needHurricaneMode } = modeConfig;
const { cx, cy, width } = Radio;

interface ModalCustomProps {
  titles: string;
  visible: boolean;
  dpSwitch: boolean;
  //   diyMode: string;
  diyData: any;
  onCancel: () => void;
  onConfirm: () => void;
}

class ModalCustom extends Component<ModalCustomProps, any> {
  constructor(props: ModalCustomProps) {
    super(props);
    this.state = {
      showTost: false,
      preHeatSwitch: false,
    };
  }

  getReservationCookTime = () => {
    const { diyData } = this.props;

    // 处理无效数据：diyData不存在或为空时返回0
    if (!diyData || diyData === '' || !diyData.recip || !Array.isArray(diyData.recip)) {
      return 0;
    }

    // 1. 累加所有item的time，得到总秒数
    const totalSeconds = diyData.recip.reduce((acc: number, item: any) => {
      // 确保time是有效数字，避免NaN影响累加
      const itemTime = Number(item.time) || 0;
      return acc + itemTime;
    }, 0);

    // 2. 将总秒数转换为分钟：整数部分为基础分钟，秒数>0则+1
    const baseMinutes = Math.floor(totalSeconds / 60);
    const hasRemainingSeconds = totalSeconds % 60 > 0;
    const totalMinutes = hasRemainingSeconds ? baseMinutes + 1 : baseMinutes;

    return totalMinutes;
  };

  showTostChange = (text: string) => {
    this.setState({ showTostText: text }, () => {
      this.setState({ showTost: true });
    });
  };

  _renderTitle = () => {
    const { onCancel, onConfirm, titles } = this.props;
    return (
      <View style={styles.modalTitle}>
        <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
          <TYText
            text={Strings.getLang('dsc_cancel', 'Cancel')}
            style={{
              color: '#666666',
              fontSize: cx(15),
              width: cx(110),
              textAlign: 'left',
              paddingLeft: cx(20),
            }}
          />
        </TouchableOpacity>
        <View style={styles.titleTextView}>
          <TYText text={titles} style={styles.title} />
        </View>
        <TouchableOpacity style={styles.titleTextView} onPress={onConfirm}>
          <TYText
            text={Strings.getLang('dsc_edit', 'name')}
            style={[styles.addCustm, { opacity: 1, paddingRight: cx(20) }]}
          />
        </TouchableOpacity>
      </View>
    );
  };

  _renderList = (item: any, index: number) => {
    const { preHeatSwitch } = this.state;
    const { time, temp1, temp2, mode, humidity, micro, hurricane } = item;
    // console.log('item---diycustom', item);
    let isShowPreHeat = false;
    if (index === 0 && needPreHeatMode.includes(mode)) {
      isShowPreHeat = true;
    }
    const isHumidity = needHumidity.includes(mode);
    const isMicrowave = needMicro.includes(mode);
    const isHurricane = needHurricaneMode.includes(mode);
    return (
      <View key={index}>
        {isShowPreHeat && (
          <View style={styles.listStyle}>
            <View style={styles.preHeatPanel}>
              <View style={styles.leftPreHeatPanel}>
                <Image source={Images.preHeatIcon} style={styles.preHeatImg} />
                <TYText style={styles.listAllText} text='预热' />
              </View>
              <View style={styles.rightPreHeatPanel}>
                <SwitchButton
                  value={preHeatSwitch}
                  onTintColor="#CDA285"
                  tintColor="#B7B7B7"
                  thumbStyle={{ elevation: 0, shadowOpacity: 0 }}
                  onValueChange={() => {
                    this.setState({
                      preHeatSwitch: !preHeatSwitch
                    });
                  }}
                  size={{
                    width: cx(38),
                    height: cx(20),
                    activeSize: cx(18),
                    margin: cx(1),
                  }}
                />
              </View>

            </View>
          </View>
        )}
        <View style={styles.listStyle}>
          <TYText
            text={`${index + 1}`}
            style={{
              fontSize: cx(18),
              color: '#CDA285',
              padding: 0,
              width: cx(25),
              marginTop: Radio.isIos ? cx(0) : cx(-2.5),
            }}
          />
          <View>
            <TYText
              text={Strings.getLang(`dsc_all_mode_${mode}`, 'name')}
              style={styles.listAllText}
            />
            <View style={{ flexDirection: 'row', display: 'flex', flexWrap: 'wrap' }}>
              <TYText text={customText(mode === Dp.dpThaw ? 'weight' : mode === Dp.dpMicrowave ? 'power' : 'temp', mode === Dp.dpMicrowave || mode === Dp.dpThaw ? temp1 : [temp1, temp2], mode)} style={styles.paramPanel} />
              <TYText text={customText('time', time, mode)} style={[styles.paramPanel, { width: '35%' }]} />
              {isHumidity && humidity !== HumidityAssistEnum.none && <TYText text={customText('humidity', humidity, mode)} style={styles.paramPanel} />}
              {isMicrowave && micro !== MicroAssistedEnum.None && <TYText text={`微波${customText('micro', micro, mode)}`} style={styles.paramPanel} />}
              {isHurricane && hurricane === HurricaneAssistedEnum.On && <TYText text={Strings.getLang('dsc_custom_list_hurricane')} style={styles.paramPanel} />}

            </View>
          </View>
        </View>
      </View>
    );
  };

  render(): JSX.Element {
    const { visible, diyData, onCancel, dpSwitch } = this.props;
    const { id, name, recip } = diyData;
    const noReserve = this.getReservationCookTime() >= 1440;
    const { preHeatSwitch } = this.state;
    const isShowMicroTip = checkShowMicroTip(recip);
    return (
      <Modal visible={visible} alignContainer="bottom">
        <View style={styles.container}>
          {!this.state.reserShow && (
            <View style={styles.showBody}>
              {this._renderTitle()}
              <View style={{ flex: 1, alignItems: 'center' }}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  alwaysBounceVertical={false}
                  contentContainerStyle={{ width, alignItems: 'center', paddingBottom: cx(68) }}>
                  <TouchableOpacity activeOpacity={1}>
                    <View style={styles.titlesView}>
                      <Image
                        source={Images.custIcon}
                        resizeMode="contain"
                        style={{ width: cx(23), height: cx(23), marginRight: cx(14) }}
                      />
                      {name && (
                        <TYText
                          text={name}
                          style={{ fontSize: cx(17), fontWeight: '500', color: '#25324B' }}
                        />
                      )}
                    </View>
                    {recip &&
                      recip.map((item: any, index: number) => {
                        return this._renderList(item, index);
                      })}
                  </TouchableOpacity>
                </ScrollView>
              </View>
              {/* </ScrollView> */}
              {isShowMicroTip && (
                <View style={styles.tipView}>
                  <Image source={Images.notices} resizeMode="contain" />
                  <TYText style={styles.tipTxt} text={Strings.getLang('dsc_mode_tip', 'Tip')} />
                </View>
              )}
              <NavModal
                noReserve={noReserve}
                onReserve={() => {
                  if (noReserve) return
                  if (dpSwitch) {
                    this.setState({ reserShow: true });
                  } else {
                    this.showTostChange(Strings.getLang('dsc_switch_btn_tip', 'Tip'));
                  }
                }}
                onStart={() => {
                  if (dpSwitch) {
                    const nowData: any = {
                      [Dp.diy_mode]: putRecip(diyData),
                      [Dp.all_mode]: Number(Dp.dpDiyMode),
                      [Dp.menu_id]: id.toString(),
                      [Dp.preheat_setup]: preHeatSwitch,
                    };
                    nowData[Dp.start] = true;
                    TYSdk.device.putDeviceData({
                      ...nowData,
                    });
                    onCancel();
                  } else {
                    this.showTostChange(Strings.getLang('dsc_switch_btn_tip', 'Tip'));
                  }
                }}
              />
            </View>
          )}
          {this.state.reserShow && (
            <ReservaTionBody
              visibleChange={this.state.reserShow}
              titles={Strings.getLang('dsc_reservation', 'name')}
              cookTime={this.getReservationCookTime() + 1}
              onCancel={() => {
                this.setState({ reserShow: false });
                // onClose();
              }}
              onConfirm={(val, endDay) => {
                const nowData = {
                  [Dp.diy_mode]: putRecip(diyData),
                  [Dp.all_mode]: Number(Dp.dpDiyMode),
                  [Dp.cook_end_date]: endDay,
                  [Dp.menu_id]: id.toString(),
                  [Dp.preheat_setup]: preHeatSwitch,
                };
                nowData[Dp.appointment_time] = val;
                TYSdk.device.putDeviceData({
                  ...nowData,
                });
                this.setState({ reserShow: false });
                onCancel();
              }}
            />
          )}

          <Toast
            show={this.state.showTost}
            text={this.state.showTostText}
            showPosition="bottom"
            style={{ marginBottom: cx(100) }}
            onFinish={() => {
              this.setState({ showTost: false });
            }}
          />
        </View>
      </Modal>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width, height: '100%', justifyContent: 'flex-end'
  },
  modalTitle: {
    width,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: cx(22),
    // paddingHorizontal: cx(20),
    // marginBottom: cx(10),
  },
  titleTextView: {
    width: cx(110),
    height: cx(55),
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'blue',
  },
  title: {
    color: '#000000',
    fontSize: cx(17),
    width: cx(110),
    textAlign: 'center',
  },
  titlesView: {
    width: cx(326),
    paddingVertical: cx(22),
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: cx(30),
    borderBottomWidth: cx(1),
    borderBottomColor: 'rgba(151,151,151,0.4)',
    borderStyle: 'solid',
  },
  listAllText: {
    fontSize: cx(15),
    fontWeight: '400',
    color: '#000000',
    opacity: 0.8,
    marginRight: cx(36),
    // minWidth: cx(90),
  },
  paramPanel: {
    width: '30%',
    fontSize: cx(15),
    fontWeight: '400',
    color: '#000000',
    opacity: 0.8,
    marginTop: cx(20),
  },
  listStyle: {
    width: cx(326),
    paddingTop: cx(25),
    paddingBottom: cx(30),
    flexDirection: 'row',
    borderBottomWidth: cx(1),
    borderBottomColor: 'rgba(151,151,151,0.4)',
    borderStyle: 'solid',
  },
  addCustm: {
    color: '#25324B',
    fontSize: cx(15),
    width: cx(110),
    textAlign: 'right',
  },
  showBody: {
    width,
    height: '88%',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
    overflow: 'hidden',
  },
  preHeatPanel: {
    width: cx(326),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftPreHeatPanel: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  preHeatImg: {
    width: cx(23), height: cx(23), marginRight: cx(14)
  },
  tipView: {
    width,
    height: cx(38),
    backgroundColor: 'rgb(255,253,218)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipTxt: {
    fontSize: cx(12),
    color: '#000',
    opacity: 0.7,
    marginLeft: cx(3),
  },
});
export default ModalCustom;
