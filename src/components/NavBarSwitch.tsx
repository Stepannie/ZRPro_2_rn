import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle, Image } from 'react-native';
import { TYSdk, TYText } from 'tuya-panel-kit';
import Radio from '@/radio';
import Images from '@/asset';
import Strings from '@/i18n';

const { cx } = Radio;

interface NavBarProps {
  left?: { onPress?: () => void; content?: JSX.Element };
  center?: { onPress?: () => void; content: JSX.Element };
  right?: { onPress?: () => void; content: JSX.Element };
  navigation?: any;
  color?: string;
  style?: ViewStyle;
  titles: any;
}

const NavBar: React.FC<NavBarProps> = (props) => {
  const _renderLeft = () => {
    const { left, navigation, color } = props;
    const content = (
      <TouchableOpacity
        style={{
          width: cx(60),
          height: cx(60),
          alignItems: 'flex-start',
          justifyContent: 'center',
          // backgroundColor: 'red',
        }}
        onPress={
          left?.onPress ||
          (() => {
            if (navigation?.canGoBack && navigation.canGoBack()) {
              navigation.pop();
            } else {
              TYSdk.mobile.back();
            }
          })
        }
      >
        {left?.content || (
          <Image
            style={{ tintColor: color, width: Radio.cx(18), height: Radio.cx(18) }}
            source={Images.Back}
            resizeMode="contain"
          />
        )}
      </TouchableOpacity>
    );
    return content;
  };

  const _renderCenter = () => {
    const { center, color, titles } = props;
    const content = center?.content || (
      <View style={{ alignItems: 'center' }}>
        <TYText
          text={titles}
          numberOfLines={1}
          style={{
            fontSize: cx(17),
            color: '#000000',
            opacity: 0.8,
            width: Radio.width - Radio.cx(200),
            textAlign: 'center',
          }}
        />
      </View>
    );
    return content;
  };

  const _renderRight = () => {
    const { right, color } = props;
    const defaultContent = (
      <TouchableOpacity
        style={{
          width: cx(100),
          height: cx(60),
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
        disabled={true}
        onPress={
          right?.onPress ||
          (() => {
            TYSdk.native.showDeviceMenu();
          })
        }
      >
        {right?.content || <TYText text="" style={{ width: cx(24), height: cx(24) }} />}
      </TouchableOpacity>
    );
    return defaultContent;
  };

  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.left}>{_renderLeft()}</View>
      <View style={[styles.center]}>{_renderCenter()}</View>
      {/* <View style={styles.right}>{_renderRight()}</View> */}
      <View style={styles.right}>{_renderRight()}</View>
    </View>
  );
};

NavBar.defaultProps = {
  color: '#fff',
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: Radio.isIos
      ? Radio.topBarHeight - Radio.statusBarHeight + cx(10)
      : Radio.topBarHeight + cx(10),
    width: Radio.viewWidth,
    marginTop: Radio.isIos ? Radio.statusBarHeight : 0,
  },
  left: {
    width: Radio.cx(80),
    paddingLeft: cx(16),
  },
  center: {
    width: Radio.width - Radio.cx(200),
    alignItems: 'center',
  },
  right: {
    width: Radio.cx(100),
    // paddingRight: Radio.cx(17),
    // paddingRight: cx(16),
    alignItems: 'flex-end',
    // backgroundColor:'red',
  },
});

export default NavBar;