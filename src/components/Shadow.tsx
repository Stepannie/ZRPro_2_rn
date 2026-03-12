import React from 'react';
import { StyleSheet, View } from 'react-native';
import Radio from '@/radio';

type ShadowType = {
  /**
   * 背景色
   */
  background: string;

  /**
   * 阴影色
   */
  shadowColor: string;

  /**
   * 样式
   */
  style?: any;

  /**
   * children
   */
  children: any;
};

const { cx, isIos } = Radio;

const Shadow = (props: ShadowType) => {
  const style = [
    styles.container,
    !isIos && styles.androidShadow,
    {
      backgroundColor: props.background,
      shadowColor: props.shadowColor,
    },
  ];

  return (
    <View style={Array.isArray(props.style) ? [...style, ...props.style] : [...style, props.style]}>
      {props.children}
    </View>
  );
};

Shadow.defaultProps = {
  // eslint-disable-next-line react/default-props-match-prop-types
  background: '#fff',
  // eslint-disable-next-line react/default-props-match-prop-types
  shadowColor: 'rgba(165, 166, 166,0.15)',
};

const styles = StyleSheet.create({
  container: {
    // 设置阴影偏移,该值会设置整个阴影的偏移，width可以看做x,height可以看做y,x向右为正，y向下为正
    shadowOffset: {
      width: cx(0),
      height: cx(5),
    },
    shadowOpacity: 1,
    shadowRadius: cx(10),
  },

  androidShadow: {
    elevation: 3,
  },
});

export default Shadow;
