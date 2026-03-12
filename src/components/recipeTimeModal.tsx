import React, { Component } from 'react';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import ReservaTionBody from './ReservaTionBody';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import Strings from '@/i18n';
import modeConfig from '@/data/modeConfig';
import { RecipeTimeModalType } from '@/data/enum';
const { cx, cy, width } = Radio;
const pickerBoxWidth = cx(180);

interface RecipeTimeModalPropsType {
  recipeTimeType: RecipeTimeModalType;
  titles: string;
  visible: boolean;
  onConfirm: (val: any) => void;
  onCancel: () => void;
  recipeTime: number;
}

class RecipeTimeModal extends Component<RecipeTimeModalPropsType, any> {
  constructor(props: RecipeTimeModalPropsType) {
    super(props);

    this.state = {
      timeM: Math.floor(props.recipeTime / 60),
      timeS: Math.floor(props.recipeTime % 60),
    };
  }

  handleCook = () => {
    const { timeM, timeS } = this.state;
    const { recipeTimeType, onConfirm } = this.props;
    const totalSec =
      recipeTimeType === RecipeTimeModalType.Normal
        ? Number(timeM) * 60
        : Number(timeM) * 60 + Number(timeS);
    onConfirm(totalSec);
  };

  render(): JSX.Element {
    const { getRecipeTimeData } = modeConfig;
    const { onCancel, visible, recipeTimeType, recipeTime } = this.props;
    const { timeM, timeS } = this.state;
    const renderPickerContent = () => {
      let { data, currentMin, currentSec } = getRecipeTimeData(
        recipeTime,
        timeM,
        timeS,
        recipeTimeType
      );
      let pickDataAll = [];
      if (recipeTimeType === RecipeTimeModalType.Normal) {
        pickDataAll.push({
          code: 'timeM',
          value: currentMin,
          pickData: data[0],
        });
      } else {
        pickDataAll.push(
          {
            code: 'timeM',
            value: currentMin,
            pickData: data[0],
          },
          {
            code: 'timeS',
            value: currentSec,
            pickData: data[1],
          }
        );
      }
      const dataLong = pickDataAll.length;
      return pickDataAll.map((item: any, index: number) => {
        const { code, value, pickData } = item;
        let unit = Strings.getLang(`dsc_${code.toLocaleLowerCase()}_unit`, 'name');
        return (
          <View
            key={code}
            style={{
              width: pickerBoxWidth / dataLong,
              height: cx(211),
              position: 'relative',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 999,
            }}
          >
            <Picker
              style={{
                width: pickerBoxWidth / dataLong,
                height: cx(211),
                backgroundColor: 'transparent',
              }}
              itemStyle={{
                width: pickerBoxWidth / dataLong,
                height: cx(211),
                fontSize: cx(18),
                color: '#000000',
                fontWeight: '500',
                backgroundColor: 'transparent',
              }}
              textSize={cx(18)}
              itemTextColor="#000000"
              fontWeight="500"
              visibleItemCount={6}
              selectedValue={value}
              onValueChange={(val) => {
                if (code === 'timeM') {
                  // 分钟发生变化 → 重新计算合法范围
                  const result = getRecipeTimeData(
                    recipeTime,
                    Number(val), // 新的分钟
                    timeS, // 旧的秒数，getRecipeTimeData 内部会做合法修正
                    recipeTimeType
                  );

                  this.setState({
                    timeM: val,
                    timeS: result.currentSec, // ✅ 自动更新合法秒数
                  });
                } else if (code === 'timeS') {
                  // 秒数变化 → 直接更新
                  this.setState({
                    timeS: val,
                  });
                }
              }}
            >
              {pickData.map((items: any) => (
                <Picker.Item key={items.value} value={items.value} label={items.label} />
              ))}
            </Picker>
            <TYText
              text={unit}
              style={{
                fontSize: code === 'weight' ? cx(18) : cx(15),
                color: '#000000',
                position: 'absolute',
                left: ['weight', 'power'].includes(code) ? '75%' : '70%',
              }}
            />
          </View>
        );
      });
    };

    return (
      <Modal visible={visible} alignContainer="bottom" transparent={true}>
        <View style={styles.container}>
          <View style={styles.modalTitle}>
            <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
              <TYText
                text={Strings.getLang('dsc_cancel', 'Cancel')}
                style={{ color: '#666666', fontSize: cx(15) }}
              />
            </TouchableOpacity>
            <View style={styles.titleTextView}>
              <TYText text="烹饪时间" style={{ color: '#000000', fontSize: cx(17) }} />
            </View>
            <TouchableOpacity style={styles.titleTextView} onPress={this.handleCook}>
              <TYText text={'烹饪'} style={{ color: '#2C81FF', fontSize: cx(15) }} />
            </TouchableOpacity>
            {/* <View style={styles.titleTextView} /> */}
          </View>
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <TYText
              text={'可根据食材份量微调烹饪时间'}
              style={{
                color: '#999',
                fontSize: cx(14),
                marginTop: cx(30),
                marginBottom: cx(10),
              }}
            />
          </View>
          <View
            style={{
              backgroundColor: '#FFFFFF',
              width,
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              paddingBottom: cx(32),
            }}
          >
            {renderPickerContent()}
          </View>
        </View>
      </Modal>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: cx(30),
    borderTopRightRadius: cx(30),
  },

  modalTitle: {
    width,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: cx(22),
  },

  titleTextView: {
    width: cx(80),
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerContanier: {
    height: cx(196),
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerItemStyle: {
    height: cx(196),
    fontSize: cx(18),
    color: '#000000',
  },
  pickerAll: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelUnit: {
    width: cx(120),
    position: 'absolute',
    textAlign: 'right',
    fontSize: cx(18),
    color: '#000000',
  },
});
export default RecipeTimeModal;
