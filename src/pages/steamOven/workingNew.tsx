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
import { fetchCloudRecipeDetail, fetchCloudRecipeParams } from '@/config/apiDefine';
import { parseRecipeSteps } from '@/config/utilFun';
import {
  CooKStatus,
  HumidityAssistEnum,
  HurricaneAssistedEnum,
  MicroAssistedEnum,
} from '@/data/enum';

const { cx, cy, width } = Radio;
const {
  customText,
  needTwoTemp,
  getNowStepID,
  modeRecipData,
  getModeCookStep,
  getShowData,
  modeScope,
  showModifyMode,
  needHumidity,
  needHurricaneMode,
  needMicro,
} = modeConfig;
const { toFixed } = Utils.CoreUtils;
const { changeFindIndex, getCustomData } = data;

class WorkingLayout extends Component<WorkingPropsType, WorkingStateType> {
  constructor(props: WorkingPropsType) {
    super(props);
    this.state = {
      cloudRecipeName: '',
      cloudRecipeData: [],
    };
  }
  _isMounted = false; // 组件挂载状态标记
  // 提取请求逻辑为独立方法
  fetchRecipeData = async () => {
    const { extraInfo, menuId } = this.props;
    // 确保extraInfo和menuId存在再请求
    if (!extraInfo || !menuId) {
      return;
    }
    try {
      // 使用async/await使代码更清晰
      const [resDetail, resParams] = await Promise.all([
        fetchCloudRecipeDetail(extraInfo, menuId),
        fetchCloudRecipeParams(extraInfo, menuId),
      ]);

      // 检查组件是否已卸载，避免内存泄漏
      if (this._isMounted) {
        this.setState({
          cloudRecipeName: resDetail?.name || '',
          cloudRecipeData: resParams?.cookParams || [],
        });
      }
    } catch (error) {
      console.error('请求食谱数据失败:', error);
      // 确保组件已挂载再更新状态
      if (this._isMounted) {
        this.setState({
          // 可以根据实际需求重置其他状态
          cloudRecipeName: '',
          cloudRecipeData: [],
        });
      }
    }
  };

  componentDidMount = () => {
    this._isMounted = true;
    const { allMode } = this.props;
    /**本地菜谱 */
    if (allMode === Dp.dpRecipMode) {
      this.getCloudRecipData();
    }
    /**云菜谱 */
    if (allMode === Dp.dpRecipCloudMode) {
      this.fetchRecipeData(); // 提取为独立方法，便于复用
    }
  };
  componentWillUnmount() {
    this._isMounted = false;
  }
  // 监听属性变化，当extraInfo或menuId更新时重新请求
  componentDidUpdate(prevProps: any) {
    const { extraInfo, menuId, allMode } = this.props;
    // 只有当extraInfo、menuId或allMode发生变化，且满足条件时才重新请求
    if (
      (extraInfo !== prevProps.extraInfo ||
        menuId !== prevProps.menuId ||
        allMode !== prevProps.allMode) &&
      allMode === Dp.dpRecipCloudMode
    ) {
      this.fetchRecipeData();
    }
  }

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
    const { cookTime, cookTemperature, downTemp, upTemp, allMode, menuId, cookStatus } = this.props;
    const showOnceData = [Dp.dpDrying, Dp.dpDescaling];
    const recipJudge = allMode !== Dp.dpRecipMode;
    const modeParam = getModeCookStep(this.props)[0]?.modeParam;

    return (
      <Shadow
        style={{
          width: cx(343),
          borderRadius: cx(5),
          paddingLeft: cx(20),
          paddingRight: cx(20),
          paddingTop: cx(15),
          marginBottom: cx(10),
        }}
      >
        <View
          style={{
            height: cx(30),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TYText
            text={Strings.getLang('dsc_cooking_param', 'name')}
            style={{ color: '#000', fontSize: cx(15), fontWeight: '400' }}
          />
        </View>
        <View style={styles.lines2} />

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: cx(30),
          }}
        >
          <Image
            source={Images[`modeIcon${allMode}`]}
            style={{ width: cx(35), height: cx(31), marginRight: cx(8) }}
            resizeMode="contain"
          />
          <TYText
            numberOfLines={1}
            text={Strings.getLang(`dsc_all_mode_${allMode}`, 'name')}
            style={styles.nameTitle}
          />
        </View>
        <View style={styles.cookModeView}>
          {modeParam.map((item, index) => {
            const { listCode, value } = item;
            return (
              <View key={listCode} style={styles.onceModeView}>
                <TYText
                  text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                  style={{
                    fontSize: cx(12),
                    color: '#000',
                    fontWeight: '400',
                    opacity: 0.5,
                    marginRight: cx(14),
                  }}
                />
                <TYText
                  text={customText(listCode, value, allMode)}
                  style={{ fontSize: cx(13), fontWeight: '500', color: '#000' }}
                />
              </View>
            );
          })}
        </View>
      </Shadow>
    );
  };

  _renderCustomRecip = () => {
    // const { ovenRecipData, steamRecipData, nowType, steamDiy, ovenDiy, steamStatus, ovenStatus } =
    //   this.props;
    let name = '--';
    const {
      ovenSetTemp, // 烤箱设置温度
      cook_temperature, // 蒸烤箱温度
      allMode, // 蒸模式选择
      nowType,
      cook_time, // 蒸烤箱工作时间
      modifyModelTime,
      diyMode, //	DIY菜谱
      recipDataCloud,
      cookStatus,
    } = this.props;
    // const diyMode = diyMode;
    // const allMode = all_mode;
    const nowStatus = cookStatus;
    const { nowStep } = getNowStepID(diyMode);
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;
    let findIndex = -1;

    if (allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice) {
      const { menuId } = this.props;
      findIndex = changeFindIndex(recipDataCloud, Number(menuId));
      const getNowReecip = { ...recipDataCloud[findIndex === -1 ? 0 : findIndex] };
      name = getNowReecip.name;
    }
    // const { name } = getNowReecip;

    // 通过菜谱 id 拿到当前数组
    const recipData = getCustomData(diyMode);
    // console.log('recipData---数据解析', recipData);
    return (
      <Shadow
        style={{
          width: cx(343),
          borderRadius: cx(5),
          paddingLeft: cx(20),
          paddingRight: cx(20),
          paddingTop: cx(15),
          paddingBottom: cx(28),
          marginBottom: cx(10),
        }}
      >
        {findIndex !== -1 && (
          <>
            <View
              style={{
                height: cx(30),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <View style={styles.customRecipTitle}>
                <TYText
                  text={name || '--'}
                  style={{ color: '#000', fontSize: cx(15), fontWeight: '400' }}
                />
              </View>
            </View>
            <View style={styles.lines2} />
          </>
        )}

        {recipData &&
          recipData.map((items: any, indexs: any) => {
            const { mode, temp1, temp2, time, humidity, micro, hurricane } = items;
            const updownJudge = modeScope[`modeConfig${mode}`].tempMax.length >= 2;
            let listData: any = [];
            if (mode === Dp.dpThaw) {
              listData.push({
                listCode: 'weight',
                value: temp1,
              });
            } else if (mode === Dp.dpMicrowave) {
              listData.push({
                listCode: 'power',
                value: temp1,
              });
            } else {
              listData.push({
                listCode: 'temp',
                value: updownJudge ? [temp1, temp2] : [temp1],
              });
            }
            listData.push({
              listCode: 'time',
              value: time,
            });
            const isHumidity =
              needHumidity.indexOf(mode) !== -1 && humidity !== HumidityAssistEnum.none;
            if (isHumidity) {
              listData.push({
                listCode: 'humidity',
                value: humidity,
              });
            }
            const isMicrowave = needMicro.indexOf(mode) !== -1 && micro !== MicroAssistedEnum.None;
            if (isMicrowave) {
              listData.push({
                listCode: 'micro',
                value: micro,
              });
            }
            const isHurricane =
              needHurricaneMode.indexOf(mode) !== -1 && micro !== HurricaneAssistedEnum.Off;
            if (isHurricane) {
              listData.push({
                listCode: 'hurricane',
                value: hurricane,
              });
            }
            // console.log('listData', listData);
            const findJudge = nowStep > indexs + 1 || nowStatus === 'done';
            return (
              <View key={indexs} style={{}}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: cx(30) }}>
                  <Image
                    source={Images[`modeIcon${mode}`]}
                    style={{ width: cx(35), height: cx(31), marginRight: cx(8) }}
                    resizeMode="contain"
                  />
                  <TYText
                    numberOfLines={1}
                    text={Strings.getLang(`dsc_all_mode_${mode}`, 'name')}
                    style={styles.nameTitle}
                  />
                </View>

                {(nowStep >= indexs + 1 || nowStatus === 'done') && (
                  <View
                    style={[
                      styles.cookingView,
                      { backgroundColor: findJudge ? '#EAEBEC' : '#CDA285' },
                    ]}
                  >
                    <TYText
                      numberOfLines={1}
                      text={Strings.getLang(findJudge ? 'dsc_cook_over' : 'dsc_cooking', 'Cooking')}
                      style={[styles.cookingText, { color: findJudge ? '#7F7F7F' : '#FFFFFF' }]}
                    />
                  </View>
                )}

                <View style={styles.infoView}>
                  {listData.map((item: any, index: number) => {
                    const { listCode, value } = item;
                    return (
                      <View
                        key={listCode}
                        style={{ flexDirection: 'row', alignItems: 'center', width: '50%' }}
                      >
                        <View style={styles.onceModeView}>
                          <TYText
                            text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                            style={{
                              fontSize: cx(12),
                              color: '#000',
                              fontWeight: '400',
                              opacity: 0.5,
                              // width: cx(65),
                              // lineHeight: cy(20),
                              marginRight: cx(14),
                            }}
                          />
                          <TYText
                            text={customText(listCode, value, mode, nowType, 'min')}
                            style={{
                              fontSize: cx(13),
                              fontWeight: '500',
                              color: '#000',
                              // lineHeight: cy(20),
                            }}
                          />
                        </View>
                      </View>
                    );
                  })}
                </View>
                {indexs !== recipData.length - 1 && (
                  <View style={[styles.lines2, styles.linesItem]} />
                )}
              </View>
            );
          })}
      </Shadow>
    );
  };

  neizhicaipuFun = () => {
    const { allMode, menuId, cookTime, cookStatus } = this.props;
    const name = Strings.getLang(`dsc_recip_title_${menuId}`, 'name');
    const recipData = modeRecipData[menuId];
    // console.log('recipData---数据解析', recipData);
    return (
      <Shadow
        style={{
          width: cx(343),
          borderRadius: cx(5),
          paddingLeft: cx(20),
          paddingRight: cx(20),
          paddingTop: cx(15),
          paddingBottom: cx(15),
          marginBottom: cx(20),
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={[styles.customRecipTitle, { width: cx(303) }]}>
            <TYText text={name} style={{ color: '#000', fontSize: cx(15), fontWeight: '400' }} />
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center' }}
              onPress={() => {
                this.props.navigation.push('recipeDetails', { code: menuId, from: 'cookingView' });
              }}
            >
              <TYText
                text={Strings.getLang('dsc_view_recipes')}
                style={{ color: '#666', fontSize: cx(14) }}
              />
              <Image
                source={Images.rightArr}
                style={{ width: cx(8), height: cx(10), tintColor: '#666', marginLeft: cx(5) }}
                resizeMode="stretch"
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.lines2} />

        {recipData &&
          recipData.map((items: any, indexs: any) => {
            let { mode, temp1, temp2, time, humidity, micro, hurricane } = items;
            if (indexs === 0 && recipData.length === 1) {
              time = cookTime;
            }
            const listData = [
              {
                listCode: mode === Dp.dpMicrowave ? 'power' : 'temp',
                value: [temp1],
              },
              {
                listCode: 'time',
                value: time,
              },
            ];
            if (humidity) {
              listData.push({
                listCode: 'humidity',
                value: humidity,
              });
            }
            if (micro) {
              listData.push({
                listCode: 'micro',
                value: micro,
              });
            }
            if (hurricane) {
              listData.push({
                listCode: 'hurricane',
                value: micro,
              });
            }
            return (
              <View key={`${indexs}`}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: cx(30) }}>
                  <Image
                    source={Images[`modeIcon${mode}`]}
                    style={{ width: cx(35), height: cx(31), marginRight: cx(8) }}
                    resizeMode="contain"
                  />
                  <TYText
                    numberOfLines={1}
                    text={Strings.getLang(`dsc_all_mode_${mode}`, 'name')}
                    style={styles.nameTitle}
                  />
                </View>

                <View style={styles.cookModeView}>
                  {listData.map((item, index) => {
                    const { listCode, value } = item;
                    return (
                      <View style={styles.onceModeView} key={listCode}>
                        <TYText
                          text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                          style={{
                            fontSize: cx(12),
                            color: '#000',
                            fontWeight: '400',
                            opacity: 0.5,
                            marginRight: cx(14),
                          }}
                        />
                        <TYText
                          text={customText(listCode, value, mode)}
                          style={{ fontSize: cx(13), fontWeight: '500', color: '#000' }}
                        />
                      </View>
                    );
                  })}
                </View>
                {indexs !== recipData.length - 1 && (
                  <View style={[styles.lines2, styles.linesItem]} />
                )}
              </View>
            );
          })}
      </Shadow>
    );
  };
  /**云菜谱参数解析 */
  cloudRecipeFun = (cloudRecipeName: string, cloudRecipeData: any) => {
    const { allMode, menuId, extraInfo } = this.props;
    console.log('cloudRecipeData', cloudRecipeData);
    console.log('extraInfo', extraInfo);
    // const { cloudRecipeName, cloudRecipeData } = this.state;
    const cloudRecipeDataNew = parseRecipeSteps(cloudRecipeData);
    // const recipData = modeRecipData[menuId]
    return (
      <Shadow
        style={{
          width: cx(343),
          borderRadius: cx(5),
          paddingLeft: cx(20),
          paddingRight: cx(20),
          paddingTop: cx(15),
          paddingBottom: cx(15),
          marginBottom: cx(10),
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={[styles.customRecipTitle, { width: cx(303) }]}>
            <TYText
              text={cloudRecipeName}
              style={{ color: '#000', fontSize: cx(15), fontWeight: '400' }}
            />
            {/* <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => {
              this.props.navigation.push('recipeDetails', { code: menuId, from: 'cookingView' });
            }}>
              <TYText
                text={Strings.getLang('dsc_view_recipes')}
                style={{ color: '#666', fontSize: cx(14) }}
              />
              <Image
                source={Images.rightArr}
                style={{ width: cx(8), height: cx(10), tintColor: '#666', marginLeft: cx(5) }}
                resizeMode="stretch"
              />
            </TouchableOpacity> */}
          </View>
        </View>
        <View style={styles.lines2} />

        {cloudRecipeDataNew.length > 0 &&
          cloudRecipeDataNew.map((items: any, indexs: any) => {
            const { mode, temp1, temp2, time, humidity, plusFan } = items;
            const modeText = Strings.getLang(`dsc_all_mode_${mode}`, 'name');
            const plusText = plusFan === 1 ? 'PLUS' : '';
            const modeTitle = `${modeText}${plusText}`;
            const listData = [
              {
                listCode: mode === Dp.dpMicrowave ? 'power' : 'temp',
                value: [temp1],
              },
              {
                listCode: 'time',
                value: time,
              },
            ];
            if (humidity) {
              listData.push({
                listCode: 'humidity',
                value: humidity,
              });
            }
            return (
              <View key={`${indexs}`}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: cx(30) }}>
                  <Image
                    source={Images[`modeIcon${mode}`]}
                    style={{ width: cx(35), height: cx(31), marginRight: cx(8) }}
                    resizeMode="contain"
                  />
                  <TYText numberOfLines={1} text={modeTitle} style={styles.nameTitle} />
                </View>

                <View style={styles.cookModeView}>
                  {listData.map((item, index) => {
                    const { listCode, value } = item;
                    return (
                      <View style={styles.onceModeView} key={listCode}>
                        <TYText
                          text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                          style={{
                            fontSize: cx(12),
                            color: '#000',
                            fontWeight: '400',
                            opacity: 0.5,
                            marginRight: cx(14),
                          }}
                        />
                        <TYText
                          text={customText(listCode, value, mode)}
                          style={{ fontSize: cx(13), fontWeight: '500', color: '#000' }}
                        />
                      </View>
                    );
                  })}
                </View>
                {indexs !== cloudRecipeDataNew.length - 1 && (
                  <View style={[styles.lines2, styles.linesItem]} />
                )}
              </View>
            );
          })}
      </Shadow>
    );
  };

  /**多步骤模式---比如一键面包 */
  _renderMoreStepWoring = (allModeNew: string) => {
    // const { recipDataCloud, diyMode } = this.props; showRecip
    // const { menuId, nowStep } = getNowStepID(diyM ode);
    const titleName = Strings.getLang(`dsc_all_mode_${Dp.dpOneBread}`, 'name');

    const moreStepRecipeNew = [
      {
        modeText: Strings.getLang(`dsc_all_mode_${Dp.dpFermentation}`, 'name'),
        mode: Dp.dpFermentation,
        temp1: 35,
        temp2: '',
        time: 2400,
      },
      {
        modeText: Strings.getLang(`dsc_all_mode_${Dp.dpBakeTopBottom}`, 'name'),
        mode: Dp.dpBakeTopBottom,
        temp1: 170,
        temp2: '',
        time: 1200,
      },
    ];

    const moreStepRecipe = moreStepRecipeNew;
    return (
      <View style={{ width: cx(343) }}>
        {/* <View style={styles.moreStepTitlePanel}>
          <Image
            source={Images[`modeIcon${allModeNew}`]}
            resizeMode="contain"
            style={{ width: cx(40), height: cx(40), marginRight: cx(6) }}
          />

          <TYText text={titleName} style={{ color: '#000000', opacity: 0.8, fontSize: cx(13) }} />
        </View> */}
        <View
          style={{
            height: cx(30),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <TYText
            text={Strings.getLang('dsc_cooking_param', 'name')}
            style={{ color: '#000', fontSize: cx(15), fontWeight: '400' }}
          />
        </View>
        {moreStepRecipe &&
          moreStepRecipe.map((items: any, indexs: any) => {
            const { modeText, temp1, temp2, time, mode } = items;
            const listData = [
              // {
              //   listCode: 'mode',
              //   value: modeText,
              // },
              {
                listCode: 'temp',
                value: [temp1],
              },
              {
                listCode: 'time',
                value: time,
              },
            ];
            return (
              <Shadow
                key={indexs}
                style={{
                  width: cx(343),
                  borderRadius: cx(5),
                  paddingLeft: cx(20),
                  paddingRight: cx(20),
                  paddingTop: cx(15),
                  marginBottom: cx(10),
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <Image
                    source={Images[`modeIcon${mode}`]}
                    style={{ width: cx(35), height: cx(31), marginRight: cx(8) }}
                    resizeMode="contain"
                  />
                  <TYText numberOfLines={1} text={modeText} style={styles.nameTitle} />
                </View>
                <View style={styles.cookModeView}>
                  {listData.map((item, index) => {
                    const { listCode, value } = item;
                    return (
                      <View key={listCode} style={styles.onceModeView}>
                        <TYText
                          text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                          style={{
                            fontSize: cx(12),
                            color: '#000',
                            fontWeight: '400',
                            opacity: 0.5,
                            marginRight: cx(14),
                          }}
                        />
                        <TYText
                          text={listCode === 'mode' ? value : customText(listCode, value, mode)}
                          style={{ fontSize: cx(13), fontWeight: '500', color: '#000' }}
                        />
                      </View>
                    );
                  })}
                </View>
              </Shadow>
            );
          })}
      </View>
    );
  };

  render(): JSX.Element {
    const { allMode } = this.props;
    console.log('props', this.props);
    const { cloudRecipeName, cloudRecipeData } = this.state;
    /**TODO:判断是否diy模式，包含用户diy或者设备diy */
    const isDiyMode = allMode === Dp.dpDiyMode || allMode === Dp.dpDiyDevice;
    return (
      <View style={styles.container}>
        {isDiyMode && this._renderCustomRecip()}
        {allMode === Dp.dpRecipMode && this.neizhicaipuFun()}
        {/*云菜谱信息 */}
        {allMode === Dp.dpRecipCloudMode && this.cloudRecipeFun(cloudRecipeName, cloudRecipeData)}
        {allMode === Dp.dpOneBread && this._renderMoreStepWoring(allMode)}
        {![
          Dp.dpDiyMode,
          Dp.dpRecipMode,
          Dp.dpRecipCloudMode,
          Dp.dpDiyDevice,
          Dp.dpOneBread,
        ].includes(allMode) && this._renderModeCook()}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  nameTitle: {
    fontSize: cx(15),
    color: '#25324B',
    fontWeight: '500',
  },
  infoView: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: cx(20),
    paddingLeft: cx(43),
  },
  infoItemView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: cx(107),
    backgroundColor: 'red',
  },
  container: {
    width: cx(350),
    alignItems: 'center',
    // marginTop: cx(60),
  },

  titleMode: {
    fontSize: cx(11),
    color: '#000000',
    opacity: 0.5,
  },
  modeSubText: {
    fontSize: cx(12),
    color: '#000000',
    marginLeft: cx(20),
  },
  cookModeView: {
    marginTop: cx(30),
    paddingLeft: cx(43),
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  onceModeView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: cx(250) / 2,
    marginBottom: cy(20),
  },
  customRecipTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  customListBody: {
    width: cx(343),
    minHeight: cx(100),
    paddingTop: cx(10),
    position: 'relative',
    marginBottom: cx(5),
  },
  customlistView: {
    width: cx(343),
    minHeight: cx(80),
    borderRadius: cx(5),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    paddingVertical: cx(20),
  },
  showParam: {
    flexDirection: 'row',
    marginLeft: cx(20),
  },
  cookingView: {
    width: cx(66),
    height: cx(23),
    position: 'absolute',
    top: cx(2),
    left: 0,
    backgroundColor: '#CDA285',
    borderRadius: cx(23 / 2),
    zIndex: 999,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    overflow: 'hidden',
  },
  cookingText: {
    color: '#FFFFFF',
    fontSize: cx(12),
    width: cx(46),
    textAlign: 'center',
    fontWeight: '600',
  },
  recipTextShow: {
    fontSize: cx(14),
    color: '#666666',
    width: cx(343),
    marginBottom: cx(10),
  },
  modelist: {
    width: cx(343),
    minHeight: cx(156),
    borderRadius: cx(5),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: cx(10),
  },
  lines: {
    width: cx(1),
    height: cx(16),
    marginRight: cx(42),
    backgroundColor: 'rgba(151,151,151,0.5)',
  },
  lines2: {
    width: '100%',
    opacity: 0.5,
    height: cx(1),
    marginTop: cx(15),
    backgroundColor: 'rgba(151,151,151,0.5)',
  },
  linesItem: {
    marginTop: cx(28),
  },
  modify_parameters: {
    backgroundColor: 'rgba(255,143,3,0.06)',
    width: cx(78),
    height: cx(26),
    borderRadius: cx(26),
    borderWidth: cx(0.5),
    borderColor: 'rgba(172,118,74,1)',
  },
});

const mapStateToProps = ({ dpState, devInfo, recipData, extraInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  extraInfo,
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
  humidity: dpState[Dp.humidity],
  microOutputPower: dpState[Dp.micro_output_power],
  microAssisted: dpState[Dp.micro_assisted],
  menuId: dpState[Dp.menu_id],
  //   useingRecip: recipData.useingRecip,
});
export default connect(mapStateToProps)(WorkingLayout);
