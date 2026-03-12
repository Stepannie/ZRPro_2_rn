import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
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
import { WorkingPropsType, WorkingStateType } from '@/pages/interface';
import Radio from '@/radio';
import { RotationView, TYSdk, TYText, Utils } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Dp from '@/dp';
import modeConfig from '@/data/modeConfig';
import data from '@/data';
import Shadow from '@/components/Shadow';
import DeviceAPI from '@/api/DeviceAPI';
import _ from 'lodash';
import { changeRecipData } from '@/redux/modules/common';
import { CooKStatus } from '@/data/enum';

const { cx, width } = Radio;
const { customText, needTwoTemp, getNowStepID, modeRecipData } = modeConfig;
const { toFixed } = Utils.CoreUtils;
const { changeFindIndex, getCustomData } = data;

class WorkingLayout extends Component<WorkingPropsType, WorkingStateType> {
  constructor(props: WorkingPropsType) {
    super(props);
    this.state = {
      // selectMode: 'cook_mode',
    };
  }

  componentDidMount = () => {
    this.getCloudRecipData();
  };

  componentWillReceiveProps(nextProps: Readonly<WorkingPropsType>, nextContext: any): void { }

  getTimeText = (val: number) => {
    const hour = toFixed(`${Math.floor(val / 3600)}`, 2);
    const min = toFixed(`${Math.floor((val % 3600) / 60)}`, 2);
    const sec = toFixed(`${val % 60}`, 2);
    return `${hour}:${min}:${sec}`;
  };

  changeSubText = (code: string) => {
    const { remainTime, allMode, appointmentTime } = this.props;

    let showText = '';
    switch (code) {
      case CooKStatus.RESERVATION:
        showText = `${Strings.getLang(`dsc_end_time`, 'name')}${this.getTimeText(appointmentTime)}`;
        break;
      case CooKStatus.COOKING:
        if (allMode === '17') {
          showText = '';
        } else {
          showText =
            allMode === '19'
              ? Strings.getLang('dsc_dry_off_time', 'name')
              : Strings.getLang('dsc_cook_status_cooking_tip', 'name');
        }

        break;
      case CooKStatus.DONE:
        showText = ''; // Strings.getLang('dsc_cook_status_done_tip', 'name');
        break;
      case CooKStatus.PAUSE:
        showText =
          allMode === '17' ? Strings.getLang('dsc_descaling') : this.getTimeText(remainTime);
        break;
      default:
        showText = '';
        break;
    }
    return showText;
  };

  //   muenData = Array.from(Array(30)).map((v, index) => index + 1);
  _renderBodys = () => {
    const { cookStatus, remainTime, allMode } = this.props;
    const showTextData = ['reservation', 'pause', 'done'];
    const showTextChange =
      showTextData.indexOf(cookStatus) !== -1
        ? Strings.getLang(`dsc_cook_status_${cookStatus}`, 'Done')
        : this.getTimeText(remainTime);
    const changeTextAllmode =
      cookStatus === CooKStatus.COOKING && allMode === '17'
        ? Strings.getLang('dsc_descaling', 'name')
        : showTextChange;
    // console.log('%c [  ]-78', 'font-size:13px; background:pink; color:#bf2c9f;', allMode)
    // const showSubTextChange = dsc_dLry_off_time borderDone

    const showText = this.changeSubText(cookStatus);

    const lodingData = [CooKStatus.RESERVATION, CooKStatus.COOKING, CooKStatus.PAUSE];

    const activeJudge = lodingData.indexOf(cookStatus as CooKStatus) !== -1;
    return (
      <View style={[styles.bodyStyle, !activeJudge && styles.borderDone]}>
        {activeJudge && (
          <RotationView
            active={cookStatus === 'pause' ? false : activeJudge}
            style={{ width: cx(202), height: cx(202), position: 'absolute' }}
          >
            <Image
              source={Images.processing}
              resizeMode="contain"
              style={{ width: cx(202), height: cx(202) }}
            />
          </RotationView>
        )}
        <TYText
          numberOfLines={2}
          text={changeTextAllmode}
          style={{ fontSize: cx(25), color: '#000000', width: cx(192), textAlign: 'center' }}
        />
        {showText !== '' && (
          <TYText
            numberOfLines={1}
            text={showText}
            style={{
              fontSize: cx(14),
              color: '#999999',
              marginTop: cx(15),
              width: cx(192),
              textAlign: 'center',
            }}
          />
        )}
      </View>
    );
  };

  getCloudRecipData = async () => {
    const allTimerNo = _.times(11).slice(1);
    // const
    const allRecip = allTimerNo.map((item) => {
      return DeviceAPI.getDeviceCloudData(`recip${item}`);
    });
    const cloudRecipData: any[] = [];
    await Promise.all(allRecip).then((res) => {
      // console.log('=reree', res);
      // eslint-disable-next-line array-callback-return
      res.map((item) => {
        if (JSON.stringify(item) !== '{}') {
          cloudRecipData.push(item);
        }
      });
    });
    this.props.dispatch(changeRecipData({ recipDataCloud: cloudRecipData }));
  };

  _renderModeCook = () => {
    const { cookTime, cookTemperature, downTemp, upTemp, allMode, menuId } = this.props;
    const showOnceData = ['19', '17'];
    const dryData = [
      {
        listCode: 'mode',
        value: allMode,
      },

      // {
      //   listCode: 'time',
      //   value: cookTime,
      // },
    ];

    const otherModeData = [
      {
        listCode: 'mode',
        value: allMode,
      },
      {
        listCode: 'temp',
        value: needTwoTemp.indexOf(allMode) !== -1 ? [upTemp, downTemp] : [cookTemperature],
      },
      // {
      //   listCode: 'time',
      //   value: cookTime,
      // },
    ];
    const listData = showOnceData.indexOf(allMode) !== -1 ? dryData : otherModeData;
    return (
      <Shadow style={styles.cookModeView}>
        {/* <View /> */}
        {listData.map((item, index) => {
          const { listCode, value } = item;
          return (
            <View key={listCode} style={styles.onceModeView}>
              <TYText
                text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                style={[styles.titleMode, { width: cx(104) }]}
              />
              <TYText
                text={
                  allMode === Dp.dpRecipMode && listCode === 'mode'
                    ? `${Strings.getLang(`dsc_recip_title_${menuId}`, 'name')}`
                    : customText(listCode, value, allMode)
                }
                style={[styles.modeSubText, { width: cx(104) }]}
              />
            </View>
          );
        })}
      </Shadow>
    );
  };

  _renderCustomRecip = () => {
    const { recipDataCloud, diyMode, menuId } = this.props;
    const { nowStep } = getNowStepID(diyMode);

    const findIndex = changeFindIndex(recipDataCloud, Number(menuId));
    // 通过菜谱 id 拿到当前数组
    const getNowReecip = { ...recipDataCloud[findIndex === -1 ? 0 : findIndex] };
    const { name } = getNowReecip;
    // console.log('=nowStepnowStep', nowStep, diyMode);
    const recipData = getCustomData(diyMode);
    return (
      <View style={{ width: cx(343) }}>
        {findIndex !== -1 && (
          <View style={styles.customRecipTitle}>
            <Image
              source={Images.customRecipIcon}
              resizeMode="contain"
              style={{ width: cx(10), height: cx(12), marginRight: cx(6) }}
            />

            <TYText
              text={findIndex === -1 ? '--' : name}
              style={{ color: '#000000', opacity: 0.8, fontSize: cx(13) }}
            />
          </View>
        )}

        {recipData &&
          recipData.map((items: any, indexs: any) => {
            const { mode, temp1, temp2, time } = items;
            const listData = [
              {
                listCode: 'mode',
                value: mode,
              },
              {
                listCode: 'temp',
                value: needTwoTemp.indexOf(mode) !== -1 ? [temp1, temp2] : [temp1],
              },
              {
                listCode: 'time',
                value: time,
              },
            ];
            return (
              <View key={+indexs} style={[styles.customListBody]}>
                {/* <View /> */}
                {nowStep === indexs + 1 && (
                  <View style={styles.cookingView}>
                    <TYText
                      numberOfLines={1}
                      text={Strings.getLang('dsc_cooking', 'Cooking')}
                      style={styles.cookingText}
                    />
                    {/* <View /> */}
                  </View>
                )}
                <Shadow style={styles.customlistView}>
                  <TYText text={`${indexs + 1}`} style={styles.stepNumStyle} />
                  <View style={styles.showParam}>
                    {listData.map((datItem: any) => {
                      const { listCode, value } = datItem;
                      return (
                        <View key={listCode} style={{ width: cx(99), alignItems: 'center' }}>
                          <TYText
                            text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                            style={styles.titleMode}
                          />
                          <TYText
                            text={customText(listCode, value, mode)}
                            style={styles.modeSubText}
                          />
                        </View>
                      );
                    })}
                  </View>
                </Shadow>
              </View>
            );
          })}
      </View>
    );
  };

  _renderMoreStepWoring = (mode: string, changeBool: any, recip: number) => {
    // const { recipDataCloud, diyMode } = this.props; showRecip
    // const { meunId, nowStep } = getNowStepID(diyM ode);
    const titleName = changeBool
      ? Strings.getLang(`dsc_recip_title_${recip}`, 'name')
      : Strings.getLang('dsc_all_mode_12', 'name');

    const recipDataNew = [
      {
        modeText: Strings.getLang(`dsc_all_mode_16`, 'name'),
        temp1: 35,
        temp2: '',
        time: 40,
      },
      {
        modeText: Strings.getLang(`dsc_bake_dry`, 'name'),
        temp1: 170,
        temp2: '',
        time: 28,
      },
    ];

    const recipData = changeBool ? modeRecipData[`${recip}`] : recipDataNew;
    return (
      <View style={{ width: cx(343) }}>
        <View style={styles.customRecipTitle}>
          <Image
            source={Images.customRecipIcon}
            resizeMode="contain"
            style={{ width: cx(10), height: cx(12), marginRight: cx(6) }}
          />

          <TYText text={titleName} style={{ color: '#000000', opacity: 0.8, fontSize: cx(13) }} />
        </View>
        {recipData &&
          recipData.map((items: any, indexs: any) => {
            const { modeText, temp1, temp2, time } = items;
            const listData = [
              {
                listCode: 'mode',
                value: modeText,
              },
              {
                listCode: 'temp',
                value: [temp1],
              },
              // {
              //   listCode: 'time',
              //   value: time,
              // },
            ];
            return (
              <View key={+indexs} style={[styles.customListBody]}>
                <Shadow style={styles.customlistView}>
                  <TYText text={`${indexs + 1}`} style={styles.stepNumStyle} />
                  <View style={styles.showParam}>
                    {listData.map((datItem: any) => {
                      const { listCode, value } = datItem;
                      return (
                        <View key={listCode} style={{ width: cx(99), alignItems: 'center' }}>
                          <TYText
                            text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                            style={styles.titleMode}
                          />
                          <TYText
                            text={listCode === 'mode' ? value : customText(listCode, value, mode)}
                            style={styles.modeSubText}
                          />
                        </View>
                      );
                    })}
                  </View>
                </Shadow>
              </View>
            );
          })}
      </View>
    );
  };

  render(): JSX.Element {
    const { allMode, menuId } = this.props;
    const modeStepRecip = Object.keys(modeRecipData).map((item) => Number(item));
    const showRecip = allMode === Dp.dpRecipMode && modeStepRecip.indexOf(Number(menuId)) !== -1;
    /**TODO:判断diy模式 ,包含用户diy和设备diy*/
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;

    // console.log('%c [  ]-343', 'font-size:13px; background:pink; color:#bf2c9f;', (allMode === '11'|| showRecip))
    return (
      <View style={styles.container}>
        {this._renderBodys()}
        {!(allMode === '12' || showRecip) &&
          (!isDiyMode ? this._renderModeCook() : this._renderCustomRecip())}
        {(allMode === '12' || showRecip) &&
          this._renderMoreStepWoring(allMode, showRecip, Number(menuId))}
        <View style={{ height: cx(20) }} />
        {/* {this._renderModeCook()} */}
        {/*  getNowStepID*/}
        {/* <View /> */}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width: cx(350),
    alignItems: 'center',
    // flexDirection: 'row',
    // flexWrap: 'wrap',
    marginTop: cx(40),
    // backgroundColor: 'blue',
  },
  bodyStyle: {
    width: cx(202),
    height: cx(202),
    // borderRadius: cx(81),
    borderRadius: cx(101),
    // borderWidth: cx(3),
    // borderColor: 'rgba(172,118,74,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: cx(25),
    position: 'relative',
  },
  borderDone: {
    borderRadius: cx(101),
    borderWidth: cx(3),
    borderColor: 'rgba(172,118,74,0.3)',
    borderStyle: 'solid',
  },
  titleMode: {
    fontSize: cx(11),
    color: '#000000',
    opacity: 0.8,
    textAlign: 'center',
  },
  modeSubText: {
    fontSize: cx(12),
    color: '#000000',
    textAlign: 'center',

    marginTop: cx(10),
  },
  onceModeView: {
    width: cx(114),
    alignItems: 'center',
  },
  cookModeView: {
    width: cx(343),
    minHeight: cx(108),
    flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    // borderColor: 'rgba(0,0,0,0.11)',
    // borderRadius: cx(5),
    // borderWidth: cx(1),
    borderStyle: 'solid',
    paddingVertical: cx(30),
  },
  customRecipTitle: {
    width: cx(343),
    flexDirection: 'row',
    // justifyContent: 'center',
    alignItems: 'center',
    marginBottom: cx(8),
    // backgroundColor: 'red',
  },
  customListBody: {
    width: cx(343),
    minHeight: cx(100),
    paddingTop: cx(10),
    position: 'relative',
  },
  customlistView: {
    width: cx(343),
    minHeight: cx(80),
    borderRadius: cx(5),
    backgroundColor: '#FFFFFF',
    // borderColor: 'rgba(0,0,0,0.11)',
    // borderWidth: cx(1),
    // borderStyle: 'solid',
    flexDirection: 'row',
    paddingVertical: cx(20),
  },
  stepNumStyle: {
    fontSize: cx(16),
    width: cx(25),
    textAlign: 'center',
    color: '#CDA285',
    marginTop: Radio.isIos ? cx(-2) : cx(-4),
    marginLeft: cx(5),
  },
  showParam: {
    width: cx(297),
    // alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  cookingView: {
    width: cx(56),
    height: cx(18),
    position: 'absolute',
    top: cx(2),
    left: 0,
    backgroundColor: '#CDA285',
    borderRadius: cx(9),
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 500,
  },
  cookingText: {
    color: '#FFFFFF',
    fontSize: cx(10),
    width: cx(46),
    textAlign: 'center',
  },
});

const mapStateToProps = ({ dpState, devInfo, recipData, localDpState }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  // recipeMode: dpState[Dp.recipe_mode],
  remainTime: dpState[Dp.remain_time],
  cookTemperature: dpState[Dp.cook_temperature],
  cookTime: dpState[Dp.cook_time],
  downTemp: dpState[Dp.down_temp],
  upTemp: dpState[Dp.up_temp],
  allMode: dpState[Dp.all_mode].toString(),
  cookStatus: dpState[Dp.cook_status],
  diyMode: dpState[Dp.diy_mode],
  recipDataCloud: recipData.recipDataCloud,
  appointmentTime: dpState[Dp.appointment_time],
  menuId: dpState[Dp.menu_id],
  //   useingRecip: recipData.useingRecip,
});
export default connect(mapStateToProps)(WorkingLayout);
