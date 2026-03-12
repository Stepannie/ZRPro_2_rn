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
import Radio from '@/radio';
import { Modal, Picker, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';

import { DragSortableView } from '@/components/react-native-drag-sort';
import Images from '@/asset';
import modeConfig from '@/data/modeConfig';

const { cx, width } = Radio;

const { getCustomMode } = modeConfig;
interface ModalSortProps {
  titles: string;
  visible: boolean;
  data: any[];
  onMaskPress?: () => void;
  onCancel: () => void;
  onConfirm: (val: any) => void;
}

class ModalSort extends Component<ModalSortProps, any> {
  constructor(props: ModalSortProps) {
    super(props);
    this.state = {
      //   changeData: props.data,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (newProps.visible !== this.props.visible) {
      //   this.setState({ changeData: newProps.data });
      this.changeData = newProps.data;
    }
  };

  changeDataID = (data: any[]) => {
    return data.map((item, index) => {
      return { id: index, ...item };
    });
  };

  changeData = this.props.data;

  render(): JSX.Element {
    const { visible, titles, onMaskPress, onCancel, onConfirm, data } = this.props;

    return (
      <Modal
        visible={visible}
        alignContainer="bottom"
        onMaskPress={() => {
          if (onMaskPress) {
            onMaskPress();
          } else {
            onCancel();
          }
        }}
      >
        <View style={styles.container}>
          <View style={styles.modalTitle}>
            <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
              <TYText
                text={Strings.getLang('dsc_cancel', 'Cancel')}
                style={{ color: '#666666', fontSize: cx(15) }}
              />
            </TouchableOpacity>
            <View style={styles.titleTextView}>
              <TYText text={titles} style={{ color: '#000000', fontSize: cx(17) }} />
            </View>
            <TouchableOpacity
              style={styles.titleTextView}
              onPress={() => {
                onConfirm(this.changeData);
              }}
            >
              <TYText
                text={Strings.getLang('dsc_confirm', 'Confirm')}
                style={{ color: '#CDA285', fontSize: cx(15) }}
              />
            </TouchableOpacity>
          </View>

          <View style={{ width: cx(369), height: cx(240), marginVertical: cx(20) }}>
            <DragSortableView
              dataSource={this.changeDataID(data)} // 必须要有一个唯一值 不然会有问题
              parentWidth={cx(369)}
              childrenWidth={cx(369)}
              childrenHeight={cx(69)}
              marginChildrenTop={10}
              
              onDataChange={(datas: any) => {
                //  赋值出来刷新了界面 不能用state
                this.changeData = datas;
              }}
              scaleStatus="scaleY"
              keyExtractor={(item: any, index: any) => item.id}
              //   onClickItem={(data, item, index) => {}}
              renderItem={(item, index) => {
                const { mode } = item;
                return (
                  <View style={styles.movList}>
                    <View style={styles.lefts}>
                      <View style={styles.moveTextNum}>
                        <TYText text={`${index + 1}`} style={{ color: '#FFFFFF' }} />
                      </View>
                      <TYText
                        text={Strings.getLang(`dsc_custom_${getCustomMode(mode)}`, 'name')}
                        style={styles.customText}
                      />
                      <TYText
                        text={Strings.getLang(`dsc_all_mode_${mode}`, 'name')}
                        style={styles.modeMinText}
                      />
                    </View>

                    <Image
                      source={Images.sortConIcon}
                      resizeMode="contain"
                      style={{ width: cx(16), height: cx(12) }}
                    />
                  </View>
                );
              }}
            />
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
  movList: {
    width: cx(369),
    height: cx(69),
    backgroundColor: '#FFFFFF',
    borderRadius: cx(5),
    borderColor: 'rgba(0,0,0,0.11)',
    borderWidth: cx(1),
    borderStyle: 'solid',
    paddingHorizontal: cx(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moveTextNum: {
    width: cx(26),
    height: cx(26),
    borderRadius: cx(13),
    backgroundColor: '#CDA285',
    marginRight: cx(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  lefts: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeMinText: {
    fontSize: cx(12),
    fontWeight: '600',
    color: '#394150',
    opacity: 0.7,
  },
  customText: {
    fontSize: cx(15),
    fontWeight: '600',
    color: '#CDA285',
    marginRight: cx(20),
  },
});
export default ModalSort;
