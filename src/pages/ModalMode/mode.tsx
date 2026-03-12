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
import { TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Shadow from '@/components/Shadow';

const { cx, width } = Radio;

interface ModeProps {
  modeData: string[];
  selectMode: string;
  onChangeMode: (val: string) => void;
}

class Mode extends Component<ModeProps, any> {
  constructor(props: ModeProps) {
    super(props);
    this.state = {};
  }
  /**
   * 渲染分隔线
   * 
   * 本函数用于根据当前模式数据判断是否需要渲染一条分隔线其主要逻辑包括：
   * 1. 如果下一个模式数据与当前模式相同，则不渲染分隔线
   * 2. 如果当前模式是特定的无项模式，则不渲染分隔线
   * 3. 如果当前模式不是数据列表的最后一个，则渲染分隔线
   * 
   * @param modeData 模式数据数组，用于判断是否需要渲染分隔线
   * @param index 当前模式数据在数组中的索引
   * @param nowmode 当前的模式
   * @param noItem 特定的无项模式标识
   * @returns 如果满足条件，则返回一条渲染的分隔线，否则返回undefined
   */
  _renderLine = (modeData: any[], index: number, nowmode: string, noItem: string) => {
    // 如果下一个模式数据与当前模式相同，则不渲染分隔线
    if (modeData[index + 1] !== undefined && modeData[index + 1] === nowmode) {
      return;
    }
    // 如果当前模式是特定的无项模式，则不渲染分隔线
    if (noItem === nowmode) {
      return;
    }
    // 如果当前模式不是数据列表的最后一个，则渲染分隔线
    if (index !== modeData.length - 1) {
      return <View style={styles.lines} />;
    }
  };

  render(): JSX.Element {
    // 解构赋值，获取props中的modeData、onChangeMode和selectMode属性
    const { onChangeMode, selectMode, modeData } = this.props;
    // 渲染模式选择界面
    return (
      <View style={{ width, marginTop: cx(20) }}>
        <TYText text={Strings.getLang('dsc_select_mode', 'name')} style={styles.listTitle} />
        <Shadow style={{ width }}>
          <ScrollView
            horizontal={true}
            style={{ width, height: cx(101) }}
            showsHorizontalScrollIndicator={false}
            alwaysBounceHorizontal={false}
          >
            <View style={styles.modeSelect}>
              {/* 遍历modeData，生成模式选择项 */}
              {modeData.map((item, index) => {
                // 判断当前项是否为选中项
                const selectJudge = item === selectMode;
                return (
                  <View key={item} style={styles.modeListView}>
                    <TouchableOpacity
                      style={[styles.modelistBtn, selectJudge && styles.borderStyle]}
                      onPress={() => {
                        onChangeMode(item);
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        source={Images[`modeIcon${item}`]}
                        style={{ width: cx(35), height: cx(31) }}
                      />
                      <TYText
                        numberOfLines={1}
                        text={Strings.getLang(`dsc_all_mode_${item}`, 'name')}
                        style={styles.modeText}
                      />
                    </TouchableOpacity>
                    {/* 当前选中后 当前的不显示和上一个页不显示  */}
                    {/* 拿到下一个是否选中的状态 modeData[index + 1] === selectMode */}
                    {/* {selectJudge ? :} */}
                    {/* 渲染指示线，判断当前项和相邻项的状态 */}
                    {this._renderLine(modeData, index, selectMode, item)}
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </Shadow>
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  listTitle: {
    marginLeft: cx(20),
    color: '#000000',
    fontSize: cx(14),
    marginBottom: cx(15),
  },
  borderStyle: {
    borderStyle: 'solid',
    borderWidth: cx(1.5),
    borderColor: '#CDA285',
  },
  lines: {
    width: cx(1),
    height: cx(58),
    backgroundColor: '#979797',
    opacity: 0.5,
  },
  modeListView: {
    width: cx(116),
    height: cx(101),
    flexDirection: 'row',
    alignItems: 'center',
  },
  modelistBtn: {
    width: cx(115),
    height: cx(101),
    borderRadius: cx(3),
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeText: {
    width: cx(95),
    textAlign: 'center',
    fontSize: cx(14),
    color: '#000000',
    marginTop: cx(14),
  },

  modeSelect: {
    height: cx(101),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: cx(10),
  },
});
export default Mode;
