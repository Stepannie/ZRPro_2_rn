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
import { Modal, TYText } from 'tuya-panel-kit';

const { cx, width } = Radio;
interface ModalTipProps {
  titles: string;
  visible: boolean;
  subTitle?: string;
  cancelText: string;
  confirmText: string;
  cancelTextStyle?: TextStyle;
  confirmTextStyle?: TextStyle;
  closeImg?: any;
  onCancel: () => void;
  onConfirm: (val: any) => void;
  onClose?: () => void;
  closeImgStyle?: ImageStyle;
}

class ModalTip extends Component<ModalTipProps, any> {
  constructor(props: ModalTipProps) {
    super(props);
    this.state = {};
  }

  render(): JSX.Element {
    const {
      visible,
      titles,
      subTitle,
      onCancel,
      onConfirm,
      cancelText,
      confirmText,
      cancelTextStyle,
      confirmTextStyle,
      closeImg,
      onClose,
    } = this.props;

    return (
      <Modal visible={visible} alignContainer="center">
        <View style={styles.container}>
          <View style={styles.tipBody}>
            <View style={styles.tipTextView}>
              <TYText text={titles} style={styles.TipTitle} />
              {subTitle && <TYText text={subTitle} style={styles.TipSub} />}
              {closeImg && (
                <TouchableOpacity onPress={onClose} style={styles.closeBtnView}>
                  <Image source={closeImg} resizeMode="contain" style={[styles.closeImg]} />
                </TouchableOpacity>
              )}
            </View>
            <View style={styles.bottomView}>
              <TouchableOpacity style={styles.btnView} onPress={onCancel}>
                <TYText text={cancelText} style={[styles.cancelStyle, { ...cancelTextStyle }]} />
              </TouchableOpacity>
              <View style={styles.lines} />
              <TouchableOpacity style={styles.btnView} onPress={onConfirm}>
                <TYText text={confirmText} style={[styles.confirmStyle, { ...confirmTextStyle }]} />
              </TouchableOpacity>
            </View>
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
  },
  tipBody: {
    width: cx(298),
    borderRadius: cx(8),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tipTextView: {
    width: cx(298),
    minHeight: cx(111),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: cx(20),
    borderBottomColor: '#DDDDDD',
    borderBottomWidth: cx(1),
    borderStyle: 'solid',
    position: 'relative',
  },
  TipTitle: {
    fontSize: cx(18),
    color: '#000000',
    width: cx(250),
    textAlign: 'center',
  },
  TipSub: {
    width: cx(250),
    fontSize: cx(14),
    color: '#888888',
    textAlign: 'center',
    marginTop: cx(10),
  },
  bottomView: {
    width: cx(298),
    height: cx(56),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnView: {
    width: cx(148.5),
    height: cx(56),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelStyle: {
    fontSize: cx(16),
    color: '#000000',
  },
  confirmStyle: {
    fontSize: cx(16),
    color: '#000000',
  },
  lines: {
    width: cx(1),
    height: cx(56),
    backgroundColor: '#DDDDDD',
  },
  closeImg: {
    width: cx(12),
    height: cx(12),
    tintColor: '#000000',
  },
  closeBtnView: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: cx(5),
    right: cx(5),
    width: cx(22),
    height: cx(22),
  },
});

export default ModalTip;
