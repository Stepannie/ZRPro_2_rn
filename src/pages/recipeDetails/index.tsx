import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageBackground,
  ImageStyle,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
// import { RecipeDetailsPropsType, RecipeDetailsStateType } from '@/pages/interface';
import { Dialog, Toast, TopBar, TYSdk, TYText } from 'tuya-panel-kit';
import Images from '@/asset';

import Radio from '@/radio';
import Strings from '@/i18n';
import Dp from '@/dp';
import NavModal from '@/components/NavModal';
import TimeModal from '@/components/timeModal';
import modeConfig from '@/data/modeConfig';
import MenuDataCN from './config';
import MenuDataEN from './configEn';
import RecipeTimeModal from '@/components/recipeTimeModal';
import { CooKStatus, RecipeTimeModalType } from '@/data/enum';
import { isMicroMode, isWorking } from '@/config/utilFun';
const { recipCookTime, modeRecipData } = modeConfig;

const { cx, width, cy, height } = Radio;
class RecipeDetailsLayout extends Component<any, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      tipShow: false,
      reserShow: false,
      recipeTimeModalShow: false, //烹饪时间设置弹框
      recipeTimeType: RecipeTimeModalType.Normal,
      isMultiRecipe: false, //是否有多段菜谱
      isMiscroRecipe: false, //是否微波模式
      recipData: modeRecipData['1'],
    };
  }
  menuId = this.props.route.params?.code || '1';
  dataType: any = `menu${this.props.route.params?.code}`;

  MenuData = Strings.language === 'zh' || Strings.language === 'zh_CN' ? MenuDataCN : MenuDataEN;

  datas =
    this.MenuData[this.dataType] !== undefined ? this.MenuData[this.dataType] : this.MenuData.menu1;
  /**关机或者工作状态时，关闭预约弹框和烹饪时间设置弹框 */
  componentWillReceiveProps = (newProps: any) => {
    if (
      newProps.cookStatus !== this.props.cookStatus ||
      newProps.dpSwitch !== this.props.dpSwitch
    ) {
      if (isWorking(newProps.cookStatus) || !newProps.dpSwitch) {
        this.setState({
          reserShow: false,
          recipeTimeModalShow: false,
        });
      }
    }
  };
  /**
   * TODO
   * 判断是否是多段菜谱 */
  componentDidMount(): void {
    const { menuId } = this;
    if (!modeRecipData || !modeRecipData[menuId]) return;
    const currentRecipes = modeRecipData[menuId];
    const isMultiRecipe = currentRecipes.length > 1;

    /** 是否包含微波相关模式 */
    const isMicroRecipe = currentRecipes.some((item: any) => isMicroMode(item.mode));

    const nextState: Partial<Record<string, any>> = {
      isMultiRecipe,
      isMiscroRecipe: isMicroRecipe,
    };

    /** 单配方时，才需要计算 recipeTimeType */
    if (!isMultiRecipe && currentRecipes[0]) {
      const { mode } = currentRecipes[0];
      nextState.recipeTimeType = isMicroMode(mode)
        ? RecipeTimeModalType.Mirco
        : RecipeTimeModalType.Normal;
    }
    this.setState(nextState);
  }
  _renderTopBar = () => {
    // console.log('=StringsStrings', c);
    const { titleText } = this.datas;
    return (
      <TopBar
        background="transparent"
        color="#000"
        title={titleText}
        leftActions={[
          {
            source: Images.Back,
            onPress: () => this.props.navigation.pop(),
          },
        ]}
        actions={[
          {
            style: { width: cx(24), height: cx(24) },
          },
        ]}
      />
    );
  };

  _renderFoods = () => {
    const { foods } = this.datas;
    return (
      <View style={styles.IngredientsView}>
        <View style={styles.headView}>
          <View style={styles.dotsView} />
          <TYText
            text={Strings.getLang('dsc_ingredients', 'Ingredients')}
            style={styles.categoryText}
          />
        </View>
        {foods.map((item: any, index: number) => {
          const { foodname, weightValue, title } = item;
          return (
            <View key={`foodname${index}`} style={styles.foodView}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {item.foodImg && (
                  <Image source={Images.notice} resizeMode="stretch" style={styles.foodImage} />
                )}
                <TYText
                  text={title}
                  style={{ fontSize: cx(14), fontWeight: '500', color: '#333333' }}
                />
                <TYText text={foodname} style={{ fontSize: cx(14), color: '#333333' }} />
              </View>
              <TYText
                numberOfLines={1}
                text={weightValue}
                style={{
                  fontSize: cx(14),
                  color: '#828282',
                  width: cx(170),
                  textAlign: 'right',
                }}
              />
            </View>
          );
        })}
      </View>
    );
  };

  getReservationCookTime = (cookId: any) => {
    // return recipCookTime[cookId];
    const time = modeRecipData[cookId].reduce((p: number, e: any) => p + e.time, 0);
    return time / 60;
  };

  _renderStep = () => {
    const { cookStep } = this.datas;
    return (
      <View style={styles.IngredientsView}>
        <View style={styles.headView}>
          <View style={styles.dotsView} />
          <TYText text={Strings.getLang('dsc_cook_step', 'Step')} style={styles.categoryText} />
        </View>
        {cookStep.map((item, index) => {
          const { stepText } = item;
          return (
            <View key={`step${index}`} style={styles.stepView}>
              <TYText
                text={`${index + 1}、${stepText}`}
                style={{ fontSize: cx(14), color: '#333333', lineHeight: cx(24) }}
              />
              {item.stepImg && (
                <Image
                  source={item.stepImg}
                  style={{
                    width: cx(345),
                    height: cx(162),
                    borderRadius: cx(10),
                    marginTop: cx(5),
                  }}
                  resizeMode="cover"
                />
              )}
            </View>
          );
        })}
      </View>
    );
  };

  // 小提示渲染
  renderPrompt = () => {
    const { prompt } = this.datas;
    return (
      <View style={styles.IngredientsView}>
        {/* <View style={styles.headView}>
              <View style={styles.dotsView} />
              <TYText text={Strings.getLang('dsc_cook_step', 'Step')} style={styles.categoryText} />
            </View> */}
        {prompt.map((item, index) => {
          const { promptText, title } = item;
          return (
            <View key={`${index}`} style={styles.stepView}>
              {/* {item.title && (
                  <TYText
                    text={title||}
                    style={{ fontSize: cx(14), color: '#333333' }}
                  />
                )} */}
              <TYText
                text={title || `${index}、${promptText}`}
                style={{ fontSize: cx(14), color: '#333333' }}
              />
              {item.stepImg && (
                <Image
                  source={item.stepImg}
                  style={{
                    width: cx(345),
                    height: cx(162),
                    borderRadius: cx(10),
                    marginTop: cx(5),
                  }}
                  resizeMode="cover"
                />
              )}
            </View>
          );
        })}
      </View>
    );
  };

  renderNutrition = () => {
    const { nutrition } = this.datas;
    return (
      <View style={styles.IngredientsView}>
        <View
          style={{
            width: cx(345),
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: 'row',
            paddingBottom: cx(15),
            borderBottomWidth: cx(0.5),
            borderColor: '#e0e0e0',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.dotsView} />
            <TYText text={Strings.getLang('dsc_nutrition', 'name')} style={styles.categoryText} />
          </View>
          <TouchableOpacity>
            <TYText
              text={Strings.getLang('dsc_nutrition_all', 'name')}
              style={{ fontSize: cx(13), color: '#828282' }}
            />
          </TouchableOpacity>
        </View>
        {nutrition.map((item: { nutritionText: any; nutritionValue: any }, index: any) => {
          const { nutritionText, nutritionValue } = item;
          return (
            <View key={`${index}nutrition`} style={styles.foodView}>
              <TYText text={nutritionText} style={{ fontSize: cx(14), color: '#333333' }} />

              <TYText text={nutritionValue} style={{ fontSize: cx(14), color: '#828282' }} />
            </View>
          );
        })}
      </View>
    );
  };
  handleConfirm = (val: any) => {
    const { recipeTimeType } = this.state;
    TYSdk.device.putDeviceData({
      [Dp.all_mode]: Number(Dp.dpRecipMode),
      // [Dp.recipe_mode]: this.props.route.params?.code,
      [Dp.menu_id]: this.props.route.params?.code.toString(),
      [Dp.cook_time]: val,
      [Dp.start]: true,
    });
    this.setState({ recipeTimeModalShow: false }, () => {
      this.props.navigation.pop();
    });
  };
  /**显示提示 */
  showTip = (text: string) => {
    this.setState({
      tipShow: true,
      tipText: text,
    });
  };
  /**提示弹框显示 */
  showDialogFun = () => {
    Dialog.custom({
      title: '微波功能提醒',
      cancelText: '',
      confirmText: '',
      content: (
        <View style={styles.dialogContentPanel}>
          <TYText
            text="出于使用安全考虑，下发微波相关功能请到机器前操作。"
            style={styles.dialogContentTitle}
          />
          <TYText
            text="使用此功能请勿：放入金属器皿、密封包装、带壳鸡蛋；空载等。"
            style={styles.dialogContentSubTitle}
          />
        </View>
      ),
      footer: () => (
        <View style={styles.dialogFooterPanel}>
          <TouchableOpacity
            onPress={() => {
              Dialog.close();
            }}
            style={styles.dialogFooterBtnPanel}
          >
            <TYText style={styles.dialogFooterText} text="知道了" />
          </TouchableOpacity>
        </View>
      ),
    });
  };
  render(): JSX.Element {
    const { titleText, nutrition, cookStep, foods, titleImg, prompt } = this.datas;
    const { cookStatus, dpSwitch } = this.props;
    const { isMultiRecipe, recipeTimeType, isMiscroRecipe, tipShow, tipText } = this.state;
    // 是否在工作中
    // const isWorking = [CooKStatus.RESERVATION, CooKStatus.COOKING, CooKStatus.PAUSE].includes(
    //   cookStatus
    // );
    // 跳转来源
    const from = this.props.route.params.from || '';
    const noReserve = this.getReservationCookTime(this.props.route.params?.code) >= 1440;
    return (
      <ImageBackground source={Images.homeBg} resizeMode="stretch" style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#fcf7f3" />
        {this._renderTopBar()}
        <ScrollView contentContainerStyle={{ paddingBottom: cy(100), flexGrow: 1 }}>
          <ImageBackground
            source={titleImg}
            resizeMode="cover"
            style={{ width, height: cx(272) }}
          />
          <View style={styles.titleBoxView}>
            <TYText text={titleText} style={styles.titleText} />
          </View>
          {foods && <View style={styles.lineStyle} />}
          {foods && this._renderFoods()}
          {nutrition && <View style={styles.lineStyle} />}
          {nutrition && this.renderNutrition()}
          {cookStep && <View style={styles.lineStyle} />}
          {cookStep && this._renderStep()}
          {prompt && this.renderPrompt()}
        </ScrollView>
        {from !== 'cookingView' && (
          <View
            style={{
              width: width,
              height: cy(60),
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <NavModal
              noReserve={noReserve}
              onReserve={() => {
                // 1️⃣ 设备未开机
                if (!dpSwitch) {
                  return this.showTip(Strings.getLang('dsc_recip_switch', 'name'));
                }
                // 2️⃣ 设备工作中
                if (isWorking(cookStatus)) {
                  return this.showTip('设备工作中，暂不可操作');
                }
                // 3️⃣ 不支持预约
                if (noReserve) {
                  return;
                }
                // 4️⃣ 微波菜谱特殊逻辑
                if (isMiscroRecipe) {
                  return this.showDialogFun();
                }
                // 5️⃣ 正常进入预约弹窗
                this.setState({ reserShow: true });
              }}
              onStart={() => {
                /**TODO */
                // 处理关闭状态
                if (!dpSwitch) {
                  return this.setState({
                    tipShow: true,
                    tipText: Strings.getLang('dsc_recip_switch', 'name'),
                  });
                }
                // 处理设备工作中状态
                if (isWorking(cookStatus)) {
                  return this.setState({ tipShow: true, tipText: '设备工作中，暂不可操作' });
                }
                /**处理微波模式的菜谱 */
                if (isMiscroRecipe) {
                  this.showDialogFun();
                  return;
                }
                // 判断是否是二段菜谱，二段菜谱不可修改时间
                if (isMultiRecipe) {
                  TYSdk.device.putDeviceData({
                    [Dp.all_mode]: Number(Dp.dpRecipMode),
                    [Dp.menu_id]: this.menuId.toString(),
                    [Dp.start]: true,
                  });
                  this.props.navigation.pop();
                } else {
                  this.setState({
                    recipeTimeModalShow: true,
                  });
                }
              }}
            />
          </View>
        )}
        <TimeModal
          visible={this.state.reserShow}
          titles={Strings.getLang('dsc_reservation', 'name')}
          cookTime={this.getReservationCookTime(this.props.route.params?.code) + 1}
          onCancel={() => {
            this.setState({ reserShow: false });
            // onClose();
          }}
          onConfirm={(val, endDay) => {
            TYSdk.device.putDeviceData({
              [Dp.all_mode]: Number(Dp.dpRecipMode),
              [Dp.menu_id]: this.props.route.params?.code.toString(),
              [Dp.appointment_time]: val,
              [Dp.cook_end_date]: endDay,
            });
            this.setState({ reserShow: false }, () => {
              this.props.navigation.pop();
            });
            // onClose();
          }}
        />
        <RecipeTimeModal
          visible={this.state.recipeTimeModalShow}
          recipeTimeType={recipeTimeType}
          titles={Strings.getLang('dsc_reservation', 'name')}
          recipeTime={modeRecipData[this.props.route.params?.code][0].time}
          onCancel={() => {
            this.setState({ recipeTimeModalShow: false });
          }}
          onConfirm={this.handleConfirm}
        />
        <Toast
          show={tipShow}
          showPosition="center"
          text={tipText}
          onFinish={() => {
            this.setState({ tipShow: false });
          }}
        />
      </ImageBackground>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  titleBoxView: {
    width,
    backgroundColor: '#fff',
    paddingVertical: cx(14),
    paddingLeft: cx(15),
  },
  titleText: {
    fontSize: cx(20),
    fontWeight: '600',
    color: '#333',
  },
  IngredientsView: {
    width,
    backgroundColor: '#fff',
    paddingHorizontal: cx(15),
    paddingVertical: cx(13),
    // marginTop: cx(5),
  },
  dotsView: {
    width: cx(10),
    height: cx(10),
    backgroundColor: '#CDA285',
    borderRadius: cx(3),
    marginRight: cx(10),
  },
  categoryText: {
    fontSize: cx(18),
    fontWeight: '600',
    color: '#333',
  },
  headView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: cx(15),
    borderBottomWidth: cx(0.5),
    borderColor: '#e0e0e0',
  },
  foodImage: {
    width: cx(24),
    height: cx(24),
    borderRadius: cx(12),
    overflow: 'hidden',
    marginRight: cx(10),
  },
  foodView: {
    width: cx(345),
    marginVertical: cx(7),
    // backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepView: {
    width: cx(345),
    marginVertical: cx(7),

    // alignItems: 'center',
    // justifyContent: 'space-between',
  },
  lineStyle: {
    width,
    height: cx(5),
    backgroundColor: '#F2F2F2',
  },
  // cookBtn: {
  //   width: cx(214),
  //   height: cx(50),
  //   backgroundColor: '#CDA285',
  //   borderRadius: cx(30),
  //   marginBottom: Radio.iPhoneX ? cx(10) : cx(5),
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  startBtn: {
    width: cx(214),
    height: cx(45),
    borderRadius: cx(45 / 2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  reserveBtn: {
    width: cx(102),
    height: cx(45),
    borderRadius: cx(45 / 2),
    borderStyle: 'solid',
    borderWidth: cx(1),
    borderColor: '#CDA285',
    alignItems: 'center',
    justifyContent: 'center',
  },
  startText: {
    width: cx(194),
    fontSize: cx(16),
    fontWeight: '500',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  reserveText: {
    width: cx(78),
    fontSize: cx(16),
    fontWeight: '500',
    color: '#CDA285',
    textAlign: 'center',
  },
  dialogContentPanel: {
    width: '100%',
    flexDirection: 'column',
    padding: cy(15),
  },
  dialogContentTitle: {
    fontSize: cx(16),
    lineHeight: cx(16) * 1.5,
    color: 'rgba(0,0,0,0.6)',
  },
  dialogContentSubTitle: {
    fontSize: cx(14),
    color: 'rgba(0,0,0,0.6)',
    marginTop: cy(16),
  },
  dialogFooterPanel: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: cy(5),
    marginBottom: cy(25),
  },
  dialogFooterBtnPanel: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#AC764A',
    paddingVertical: cy(10),
  },
  dialogFooterText: {
    fontSize: cx(14),
    color: '#fff',
  },
});

const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  dpSwitch: dpState[Dp.dpSwitch],
  cookStatus: dpState[Dp.cook_status],
});
export default connect(mapStateToProps)(RecipeDetailsLayout);
