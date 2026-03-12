import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';
import { CustomRecipChangePropsType, CustomRecipChangeStateType } from '@/pages/interface';
import Radio from '@/radio';
import { Modal, TYSdk, TYText } from 'tuya-panel-kit';
import Dp from '@/dp';
import Strings from '@/i18n';
import Images from '@/asset';

import modeConfig from '@/data/modeConfig';
import _ from 'lodash';
import Shadow from '@/components/Shadow';

const { cx } = Radio;
const { customText, getCustomMode, getShowData, weightRelevanceTime, microwaveData } = modeConfig;

interface CustomListProps {
  onDelete: (index: number) => void;
  listDataAll: any[];
  onList: (val: any, index: number) => void;
}

class CustomListLayout extends Component<CustomListProps, any> {
  constructor(props: any) {
    super(props);
    this.state = {
      //   recipData: [],
    };
  }

  /**
 *     const allTimerNo = _.times(11).slice(1);
    const rtcTimerList = this.props.TimesData // 这里面是数组对象 通过redux 来 判断吧 全局变量
    //拿到定时列表的每条定时id 
    const curTimerNo = rtcTimerList && rtcTimerList.map((d: any) => d.id);
    //返回⼀个过滤后的新数组，取第⼀个或者1 
    const timerId = _.difference(allTimerNo, curTimerNo)[0] || 1; // 这个是最新的一个id 
 */
  _renderList = (item: any, index: number) => {
    const { mode, temp1, temp2, time, humidity, micro, hurricane } = item;
    // console.log('item---_renderList', item);
    const { onDelete, onList } = this.props;
    // 直接通过数组字面量构建，避免多次push调用
    const listData: any[] = [
      // 所有模式都包含的"mode"项
      { listCode: 'mode', value: mode },
      // 根据不同mode添加对应的项（使用扩展运算符合并）
      ...(mode === Dp.dpThaw
        ? (() => {
            // 解冻模式：计算相关时间并添加weight和time项
            const { relTimeM, relTimeS } = weightRelevanceTime(temp1.toString());
            return [
              { listCode: 'weight', value: [temp1] },
              { listCode: 'time', value: Number(relTimeM * 60) + Number(relTimeS) },
            ];
          })()
        : mode === Dp.dpMicrowave
        ? // 微波模式：添加power和time项
          [
            { listCode: 'power', value: temp1 },
            { listCode: 'time', value: time },
          ]
        : // 其他模式：添加temp和time项
          [
            { listCode: 'temp', value: [temp1, temp2] },
            { listCode: 'time', value: time },
          ]),
      ...(humidity !== undefined ? [{ listCode: 'humidity', value: humidity }] : []),
      // ...(micro !== undefined ? [{ listCode: 'micro', value: micro }] : []),
      ...(hurricane !== undefined ? [{ listCode: 'hurricane', value: hurricane }] : []),
    ];
    return (
      <Shadow key={+index} style={styles.list}>
        <View style={styles.listTitle}>
          <View style={styles.leftTitle}>
            <View style={styles.sortNum}>
              <TYText
                text={`${index + 1}`}
                style={{ fontSize: cx(13), color: '#FFFFFF', fontWeight: '500' }}
              />
            </View>
            <TYText
              text={Strings.getLang(`dsc_custom_${getCustomMode(mode)}`, 'mode')}
              style={{ fontSize: cx(15), color: '#CDA285', fontWeight: '600' }}
            />
          </View>

          <TouchableOpacity
            onPress={() => {
              onDelete(index);
            }}
          >
            <Image
              source={Images.deleteIcon}
              resizeMode="contain"
              style={{ width: cx(15), height: cx(15) }}
            />
          </TouchableOpacity>
        </View>
        {listData.map((items: any, indexs: number) => {
          const { listCode, value } = items;
          return (
            <TouchableOpacity
              key={`${listCode}${index}`}
              style={[styles.listCon, listData.length - 1 !== indexs ? styles.borderBottom : {}]}
              onPress={() => {
                onList(listCode, index);
              }}
            >
              <TYText
                text={Strings.getLang(`dsc_custom_list_${listCode}`, 'name')}
                style={styles.listText}
              />
              <View style={styles.rightText}>
                <TYText text={customText(listCode, value, mode)} style={styles.listText} />
                <Image
                  source={Images.rightArr}
                  resizeMode="contain"
                  style={{ width: cx(8), height: cx(13), marginLeft: cx(12) }}
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </Shadow>
    );
  };

  render(): JSX.Element {
    const { listDataAll } = this.props;
    return <View>{listDataAll.map((item: any, index: any) => this._renderList(item, index))}</View>;
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  list: {
    width: cx(343),
    borderRadius: cx(5),
    // borderColor: 'rgba(0,0,0,0.11)',
    // borderStyle: 'solid',
    // borderWidth: cx(1),
    marginBottom: cx(16),
    alignItems: 'center',
  },
  sortNum: {
    width: cx(24),
    height: cx(24),
    borderRadius: cx(12),
    backgroundColor: '#CDA285',
    marginRight: cx(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
  listTitle: {
    width: cx(307),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: cx(18),
  },
  leftTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listCon: {
    width: cx(307),
    height: cx(60),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  borderBottom: {
    borderBottomWidth: cx(1),
    borderBottomColor: 'rgba(151,151,151,0.2)',
    borderStyle: 'solid',
  },
  rightText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listText: {
    fontSize: cx(12),
    color: '#000000',
  },
});
export default CustomListLayout;
