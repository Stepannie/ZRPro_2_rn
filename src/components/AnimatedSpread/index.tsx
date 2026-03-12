import React from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';

interface AnimatedSpreadType {
  style?: ViewStyle;
  ripple: number; // 同时存在的圆数量
  initialDiameter: number;
  endDiameter: number;
  initialPosition: { top: number; left: number };
  rippleColor: string;
  intervals: number; // 间隔时间
  spreadSpeed: number; // 扩散速度
}

export default class AnimatedSpread extends React.Component<AnimatedSpreadType, any> {
  static defaultProps = {
    ripple: 3, // 同时存在的圆数量
    initialDiameter: 50,
    endDiameter: 200,
    initialPosition: { top: 10, left: 10 },
    rippleColor: '#5BC6AD',
    intervals: 1000, // 间隔时间
    spreadSpeed: 2000, // 扩散速度
  };

  cancelAnimated: any;

  animatedFun: any;

  constructor(props: AnimatedSpreadType) {
    super(props);
    const rippleArr = [];
    for (let i = 0; i < props.ripple; i++) rippleArr.push(0);
    this.state = {
      anim: rippleArr.map(() => new Animated.Value(0)),
    };
    this.cancelAnimated = false;
    this.animatedFun = null;
  }

  componentDidMount() {
    this.startAnimation();
  }

  componentWillUnmount() {
    this.stopAnimation();
  }

  startAnimation() {
    this.state.anim.map((val: any) => val.setValue(0));
    this.animatedFun = Animated.stagger(
      this.props.intervals,
      this.state.anim.map((val: any) => {
        return Animated.timing(val, {
          toValue: 1,
          duration: this.props.spreadSpeed,
          useNativeDriver: false,
        });
      })
    );
    this.cancelAnimated = false;
    this.animatedFun.start(() => {
      if (!this.cancelAnimated) {
        this.startAnimation();
      }
    });
  }

  stopAnimation() {
    this.cancelAnimated = true;
    this.animatedFun && this.animatedFun.stop();
    this.state.anim.map((val: any) => val.setValue(0));
  }

  render() {
    const { initialPosition, initialDiameter, endDiameter, rippleColor } = this.props;
    const r = endDiameter - initialDiameter; // 直径变化量,top与left的变化是直径的一半
    const rippleComponent = this.state.anim.map((val: any, index: string) => {
      return (
        <Animated.View
          key={`animatedView_${index}`}
          style={[
            styles.spreadCircle,
            { backgroundColor: rippleColor },
            {
              opacity: val.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0],
              }),
              height: val.interpolate({
                inputRange: [0, 1],
                outputRange: [initialDiameter, endDiameter],
              }),
              width: val.interpolate({
                inputRange: [0, 1],
                outputRange: [initialDiameter, endDiameter],
              }),
              top: val.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  initialPosition.top - initialDiameter / 2,
                  initialPosition.top - initialDiameter / 2 - r / 2,
                ],
              }),
              left: val.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  initialPosition.left - initialDiameter / 2,
                  initialPosition.left - initialDiameter / 2 - r / 2,
                ],
              }),
            },
          ]}
        />
      );
    });
    return (
      <View style={[styles.container, this.props.style]}>
        {rippleComponent}
        {this.props.children}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  spreadCircle: {
    borderRadius: 999,
    position: 'absolute',
  },
});
