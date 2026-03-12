import React, { Component } from 'react';
import {
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ImageBackground,
} from 'react-native';
import Radio from '@/radio';
import { TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Images from '@/asset';
import Shadow from './Shadow';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

const insets = initialWindowMetrics?.insets;
// vivo 兼容：底部至少留出 20px
const bottomSafeArea = Math.max(insets?.bottom ?? 0, 20); // 保底留出安全区
const { cx, width, cy } = Radio;
interface NavModalProps {
  onReserve: () => void;
  onStart: () => void;
  noReserve?: boolean;
  cancelText?: string;
  confirmText?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
}
class NavModal extends Component<NavModalProps, any> {
  constructor(props: NavModalProps) {
    super(props);
    this.state = {};
  }

  render(): JSX.Element {
    const { onReserve, onStart, noReserve, cancelText, confirmText, onCancel, onConfirm } =
      this.props;

    return (
      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        <Shadow style={styles.container}>
          <TouchableOpacity
            disabled={noReserve}
            style={[
              styles.reserveBtn,
              { borderColor: noReserve ? 'rgba(205,162,133,0.4)' : 'rgba(205,162,133,1)' },
            ]}
            onPress={onCancel ? onCancel : onReserve}
          >
            <TYText
              text={cancelText ? cancelText : Strings.getLang('dsc_reservation', 'Reserve')}
              numberOfLines={1}
              style={[styles.reserveText, { opacity: noReserve ? 0.4 : 1 }]}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onConfirm ? onConfirm : onStart}>
            <ImageBackground
              source={Images.startBgBtn}
              resizeMode="stretch"
              style={styles.startBtn}
            >
              <TYText
                text={confirmText ? confirmText : Strings.getLang('dsc_start', 'Start')}
                numberOfLines={1}
                style={[styles.startText]}
              />
            </ImageBackground>
          </TouchableOpacity>
        </Shadow>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  safeArea: {
    backgroundColor: '#fff',
  },
  container: {
    width,
    paddingTop: cx(18),
    paddingBottom: cy(bottomSafeArea),
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: cx(20),
    backgroundColor: '#FFFFFF',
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
  startBtn: {
    width: cx(214),
    height: cx(45),
    borderRadius: cx(45 / 2),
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
});
export default NavModal;
