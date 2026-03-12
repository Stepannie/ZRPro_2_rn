import React, { Component } from 'react';
import {
  ImageBackground,
  ImageStyle,
  StyleSheet,
  TextStyle,
  ViewStyle,
  View,
  Image,
} from 'react-native';

import Radio from '@/radio';
import { Progress, RotationView, TYText, Utils } from 'tuya-panel-kit';
import Images from '@/asset';
import Strings from '@/i18n';
import Dp from '@/dp';

import moment from 'moment';
import { CooKStatus } from '@/data/enum';
import modeConfig from '@/data/modeConfig';
import data from '@/data';

const { toFixed } = Utils.CoreUtils;
const { cx, width } = Radio;

const { showModifyMode, getNowStepID } = modeConfig;
const { getCustomData } = data;
interface ShowStatusProps {
  remainTime: number;
  allMode: string;
  appointmentTime: number;
  dpSwitch: boolean;
  cookTime: number;
  status: string;
  tempCurrent: number;
  menuId: string;
  diyMode: string;
}

class ShowStatus extends Component<ShowStatusProps, any> {
  constructor(props: ShowStatusProps) {
    super(props);
    this.state = {
      // steamed
    };
  }

  getTimeText = (allMode: string, val: number) => {
    // const isMirco = allMode === Dp.dpMicrowave;
    // const totalSec = isMirco ? Math.floor(val) : Math.floor(val + 59);
    const totalSec = Math.floor(val);
    const hour = toFixed(`${Math.floor(totalSec / 3600)}`, 2);
    const min = toFixed(`${Math.floor((totalSec % 3600) / 60)}`, 2);
    const sec = toFixed(`${totalSec % 60}`, 2);
    return `${hour}:${min}:${sec}`;

    // if (isMirco) {
    //   return `${hour}:${min}:${sec}`;
    // } else {
    //   return `${hour}:${min}`;
    // }
  };

  statusSubChange = (status: string) => {
    const { remainTime, allMode, appointmentTime, cookEndDate, tempCurrent } = this.props;

    // 烘干和除垢不能暂停
    const changeModeData = [Dp.dpDescaling, Dp.dpDrying, Dp.dpDeodorize];

    let showText = '';
    switch (status) {
      case CooKStatus.RESERVATION:
        {
          const nowDay = moment().format('YYYY-MM-DD');
          const diff = moment(cookEndDate).diff(moment(nowDay), 'days');
          let prefix = '';
          if (diff === 0) {
            prefix = Strings.getLang('dsc_day');
          } else if (diff === 1) {
            prefix = Strings.getLang('dsc_twm');
          }
          const hour = toFixed(`${Math.floor(appointmentTime / 60)}`, 2);
          const min = toFixed(`${Math.floor(appointmentTime % 60)}`, 2);
          showText = `${Strings.formatValue('dsc_resever_sub', `${prefix}${hour}:${min}`)}`;
        }
        break;
      case CooKStatus.COOKING:
        if (changeModeData.indexOf(allMode) !== -1) {
          showText = '';
        } else {
          showText = Strings.getLang('dsc_cook_status_cooking_tip', 'name');
        }
        break;
      case CooKStatus.DONE:
        showText = ''; // Strings.getLang('dsc_cook_status_done_tip', 'name');
        break;
      case CooKStatus.PAUSE:
        if (!changeModeData.includes(allMode)) {
          showText = `${Strings.formatValue(
            'dsc_pause_sub',
            this.getTimeText(allMode, remainTime)
          )}`;
        }
        break;
      case CooKStatus.PREHEATING:
        showText = '';
        break;
      default:
        showText = '';
        break;
    }
    return showText;
  };

  statusTextChangeTitle = (status: string) => {
    const { allMode, remainTime } = this.props;
    // 烘干和除垢不能暂停
    let showTextTitle = '';
    switch (status) {
      case CooKStatus.RESERVATION:
        showTextTitle = Strings.getLang('dsc_cook_status_reservation', 'name');
        break;
      case CooKStatus.PREAHEAT_WARMING:
        showTextTitle = Strings.getLang('dsc_preheat_warming', 'name');
        break;
      case CooKStatus.COOKING:
        showTextTitle = this.getTimeText(allMode, remainTime);
        if (allMode === Dp.dpDrying) {
          showTextTitle = Strings.getLang('dsc_drying', 'name');
        }
        if (allMode === Dp.dpDescaling) {
          showTextTitle = Strings.getLang('dsc_descaling', 'name');
        }
        if (allMode === Dp.dpDeodorize) {
          showTextTitle = Strings.getLang('dsc_deodorizing', 'name');
        }
        break;
      case CooKStatus.DONE:
        showTextTitle = Strings.getLang('dsc_cook_status_done', 'name');
        break;
      case CooKStatus.PREHEATING:
        showTextTitle = Strings.getLang('dsc_cook_status_heating', 'name');
        break;
      case CooKStatus.PAUSE:
        showTextTitle = Strings.getLang('dsc_cook_status_pause', 'name');
        break;
      case CooKStatus.WAIT:
        showTextTitle = Strings.getLang('dp_cook_status_wait', 'name');
        break;
      case CooKStatus.CANCEL:
      case CooKStatus.STANDBY:
        showTextTitle = Strings.getLang('dp_cook_status_standby', 'name');
        break;
      default:
        showTextTitle = '';
        break;
    }

    return showTextTitle;
  };

  showWoring = (status: string) => {
    // 蒸烤箱运行状态 ,蒸烤箱暂停状态,蒸烤箱预约状态,蒸烤箱结束状态
    const steamRunData = [
      CooKStatus.COOKING,
      CooKStatus.PAUSE,
      CooKStatus.DONE,
      CooKStatus.PREHEATING,
      CooKStatus.PREAHEAT_WARMING,
      CooKStatus.WAIT,
    ];
    return steamRunData.includes(status as CooKStatus);
  };

  render(): JSX.Element {
    const { dpSwitch, status, remainTime, cookTime, allMode, tempCurrent, menuId, diyMode } =
      this.props;
    /**判断diy模式时是否包含微波 */
    let isDiyIncludeMicrowave = false;
    /**禁用显示当前温度的模式 */
    const disableShowTempArray = [
      Dp.dpMicrowave,
      Dp.dpRecipMode,
      Dp.dpRecipCloudMode,
      Dp.dpDescaling,
      Dp.dpDrying,
      Dp.dpDeodorize,
      Dp.dpThaw,
    ];
    let nowObj: any = {};
    if (allMode === Dp.dpDiyDevice || allMode === Dp.dpDiyMode) {
      const { nowStep } = getNowStepID(diyMode);
      const recipData = getCustomData(diyMode);
      nowObj = { ...recipData[nowStep - 1] };
      isDiyIncludeMicrowave = disableShowTempArray.includes(nowObj.mode);
    }
    /**判断烹饪模式是否包含微波 */
    const isModeIncludeMicrowave = disableShowTempArray.includes(allMode);
    const isShowCurrentTemp = isDiyIncludeMicrowave || isModeIncludeMicrowave;
    const noShowSlider = [
      CooKStatus.DONE,
      CooKStatus.STANDBY,
      CooKStatus.CANCEL,
      CooKStatus.RESERVATION,
      CooKStatus.PREAHEAT_WARMING,
    ];
    return (
      <View
        style={{
          width: cx(253),
          height: cx(280),
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <View
          style={{
            width: cx(253),
            height: cx(253),
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ImageBackground
            source={Images[dpSwitch ? 'statusbg' : 'statusbgOff']}
            resizeMode="contain"
            style={styles.homeStatus}
          >
            <TYText
              text={
                dpSwitch
                  ? this.statusTextChangeTitle(status)
                  : Strings.getLang('dsc_close_dev', 'name')
              }
              numberOfLines={1}
              style={{
                fontSize: cx(27),
                color: '#000000',
                fontWeight: '500',
                width: cx(155),
                textAlign: 'center',
              }}
            />
            {this.statusSubChange(status) !== '' && (
              <TYText
                text={this.statusSubChange(status)}
                numberOfLines={1}
                style={{
                  fontSize: cx(13),
                  color: '#394150',
                  fontWeight: '400',
                  // width: cx(155),
                  marginTop: cx(14),
                  textAlign: 'center',
                }}
              />
            )}
          </ImageBackground>
          {noShowSlider.indexOf(status) === -1 && (
            <View
              style={{
                width: cx(215),
                height: cx(215),
                position: 'absolute',
                zIndex: -1,
              }}
            >
              <RotationView
                active={!['pause'].includes(status)}
                style={{ width: cx(215), height: cx(215), position: 'absolute' }}
              >
                <Image
                  source={Images.processing}
                  resizeMode="contain"
                  style={{ width: cx(215), height: cx(215) }}
                />
              </RotationView>
            </View>
          )}
        </View>
        {this.showWoring(status) && !isShowCurrentTemp && (
          <View>
            <TYText
              text={Strings.formatValue('dsc_temp_current', `${tempCurrent}`)}
              style={{ fontSize: cx(13), color: '#394150' }}
            ></TYText>
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  homeStatus: {
    width: cx(225),
    height: cx(225),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ShowStatus;
