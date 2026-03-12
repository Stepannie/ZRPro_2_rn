import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageBackground,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
import { RecipePropsType, RecipeStateType } from '@/pages/interface';
import Radio from '@/radio';
import { TYSdk, TYText, TabBar } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Dp from '@/dp';
import { changeLocalDpState } from '@/redux/modules/common';

const { cx, width } = Radio;

class RecipeLayout extends Component<RecipePropsType, RecipeStateType> {
  constructor(props: RecipePropsType) {
    super(props);
    this.state = {
      // selectMode: 'cook_mode',
      activeKey2: '1',
      d2: [
        { key: '1', title: ' 全部 ' },
        { key: '2', title: ' 快手家常 ' },
        { key: '3', title: ' 悠享烘焙 ' },
        { key: '4', title: ' 肉食主义 ' },
        { key: '5', title: ' 水产鱼虾 ' },
        { key: '6', title: ' 米面杂粮 ' },
        { key: '7', title: ' 果蔬蛋奶 ' },
        { key: '8', title: ' 母婴健康 ' },
      ],
      muenData: Array.from(Array(120)).map((v, index) => index + 1),
      isNavigating: false // 初始化为未在导航状态
    };
  }

  changeTable = (value: any) => {
    let aaa: any = [];
    if (value === '1') {
      aaa = Array.from(Array(120)).map((v, index) => index + 1);
    } else if (value === '2') {
      aaa = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
    } else if (value === '3') {
      aaa = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34];
    } else if (value === '4') {
      aaa = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59];
    } else if (value === '5') {
      aaa = [60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71];
    } else if (value === '6') {
      aaa = [72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92];
    } else if (value === '7') {
      aaa = [93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108];
    } else if (value === '8') {
      aaa = [109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120];
    }
    this.setState({ activeKey2: value, muenData: aaa });
  };

  render(): JSX.Element {
    const { menuId } = this.props;
    return (
      <View style={styles.container}>
        <View style={{ marginTop: cx(20), marginLeft: -13, paddingLeft: 0 }}>
          <TabBar
            tabs={this.state.d2}
            activeKey={this.state.activeKey2}
            onChange={value => this.changeTable(value)}
            tabStyle={styles.menuTable}
            tabActiveStyle={styles.menuTableActive}
            activeColor="transparent"
            underlineStyle={{ backgroundColor: 'transparent' }}
            tabActiveTextStyle={{ color: '#000', fontSize: cx(12) }}
            tabTextStyle={{ color: '#00000070', fontSize: cx(12) }}
            wrapperStyle={{ paddingHorizontal: cx(20) }}
            style={{ backgroundColor: 'transparent' }}
          />
        </View>
        {this.state.muenData.map((item, index) => {
          return (
            <View key={+index} style={styles.listCont}>
              <TouchableOpacity
                style={[
                  styles.recipList,
                  { borderColor: 'rgba(0,0,0,0.11)' },
                ]}
                onPress={() => {
                  if (!this.state.isNavigating) {
                    this.setState({ isNavigating: true }); // 设置为正在导航状态
                    this.props.navigation.push('recipeDetails', { code: item });
                    this.props.dispatch(changeLocalDpState({ [Dp.menu_id]: item }));
                    setTimeout(() => {
                      this.setState({ isNavigating: false });
                    }, 500);
                  }
                }}
              >
                <ImageBackground
                  source={Images[`menuTitleImg${item}`]}
                  resizeMode="cover"
                  style={{
                    width: cx(164),
                    height: cx(104),
                    alignItems: 'flex-end',
                    paddingTop: cx(5),
                    paddingRight: cx(10),
                  }}
                >
                  {/* <TouchableOpacity
                    onPress={() => {
                      this.props.navigation.push('recipeDetails', { code: item });
                    }}
                  >
                    <Image
                      source={Images.details}
                      resizeMode="contain"
                      style={{ width: cx(20), height: cx(20) }}
                    />
                  </TouchableOpacity> */}
                </ImageBackground>
                <View style={styles.repicText}>
                  <TYText
                    numberOfLines={1}
                    text={Strings.getLang(`dsc_recip_title_${item}`, 'name')}
                    style={{ fontSize: cx(13), color: '#000000', width: cx(148) }}
                  />
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width: cx(350),
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: cx(10),
  },
  listCont: {
    width: cx(175),
    alignItems: 'center',
  },
  recipList: {
    width: cx(164),
    height: cx(140),
    borderRadius: cx(5),
    overflow: 'hidden',
    borderWidth: cx(2),
    borderStyle: 'solid',
    marginBottom: cx(10),
  },
  repicText: {
    width: cx(164),
    height: cx(36),
    justifyContent: 'center',
    paddingHorizontal: cx(8),
    flexWrap: 'wrap',
  },
  menuTable: {
    height: cx(25),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: cx(12),
    backgroundColor: 'transparent',
  },
  menuTableActive: {
    backgroundColor: '#D8D8D870',
    height: cx(25),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: cx(12),
  },
});

const mapStateToProps = ({ dpState, devInfo, localDpState }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  // recipeMode: localDpState[Dp.recipe_mode],
  menuId: localDpState[Dp.menu_id],
});
export default connect(mapStateToProps)(RecipeLayout);
