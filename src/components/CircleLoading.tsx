/* eslint-disable react/sort-comp */
import React, { Component } from 'react';
import { ViewStyle, Animated } from 'react-native';
import Svg, { Circle, CircleProps, G } from 'react-native-svg';

type CircleLoadingProps = {
  /** 容器样式 */
  style?: ViewStyle;
  /** 是否加载中 */
  loading?: boolean;
  /** 半径 */
  radius: number;
  /**  */
  speed?: number;
  bgPath?: CircleProps;
  mainPath?: CircleProps;
};

export default class CircleLoading extends Component<
  typeof CircleLoading.defaultProps & CircleLoadingProps
> {
  static defaultProps = {
    loading: true,
    radius: 100,
    speed: 800,
    bgPath: {
      stroke: '#666',
      strokeWidth: 10,
    },
    mainPath: {
      stroke: '#fff',
      strokeWidth: 10,
    },
  };

  constructor(props: typeof CircleLoading.defaultProps & CircleLoadingProps) {
    super(props);
    const { radius, mainPath } = props;
    this.realMainRadius = radius - mainPath.strokeWidth / 2;
    this.offsetAniVal = new Animated.Value(Math.PI * this.realMainRadius * 2);
    this.rotateAniVal = new Animated.Value(0);
  }

  offsetAniVal: Animated.Value;

  rotateAniVal: Animated.Value;

  ani: any;

  mainPathRef: any;

  mainPathBoxRef: any;

  realMainRadius: number;

  componentDidMount() {
    this.offsetAniVal.addListener(({ value }) => {
      this.mainPathRef?.setNativeProps({
        strokeDashoffset: value,
      });
    });
    this.rotateAniVal.addListener(({ value }) => {
      this.mainPathBoxRef?.setNativeProps({
        transform: [{ rotate: `${value}deg` }],
      });
    });
    if (this.props.loading) {
      this.startLoading();
    }
  }

  componentWillReceiveProps(nextProps: typeof CircleLoading.defaultProps & CircleLoadingProps) {
    if (nextProps.loading !== this.props.loading) {
      if (nextProps.loading) {
        this.startLoading();
      } else {
        this.stopLoading();
      }
    }
  }

  componentWillUnmount() {
    this.ani?.stop();
  }

  startLoading = () => {
    this.ani?.stop();
    this.ani = Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(this.offsetAniVal, {
            toValue: Math.PI * this.realMainRadius,
            duration: this.props.speed,
            useNativeDriver: true,
            delay: 0,
          }),
          Animated.timing(this.rotateAniVal, {
            toValue: 180,
            duration: this.props.speed,
            useNativeDriver: true,
            delay: this.props.speed * 0.8,
          }),
        ]),
        Animated.parallel([
          Animated.timing(this.offsetAniVal, {
            toValue: Math.PI * this.realMainRadius * 2,
            duration: this.props.speed,
            useNativeDriver: true,
            delay: 0,
          }),
          Animated.timing(this.rotateAniVal, {
            toValue: 360,
            duration: this.props.speed,
            useNativeDriver: true,
            delay: 0,
          }),
        ]),
        Animated.timing(this.rotateAniVal, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
          delay: 0,
        }),
      ])
    );
    this.ani.start();
  };

  stopLoading = () => {
    this.ani?.stop();
    this.ani = Animated.parallel([
      Animated.timing(this.offsetAniVal, {
        toValue: Math.PI * this.realMainRadius * 2,
        duration: this.props.speed / 2,
        useNativeDriver: true,
        delay: 0,
      }),
      Animated.timing(this.rotateAniVal, {
        toValue: 360,
        duration: this.props.speed / 2,
        useNativeDriver: true,
        delay: 0,
      }),
    ]);
    this.ani.start(() => {
      this.rotateAniVal.setValue(0);
    });
  };

  render() {
    const { style, radius, bgPath, mainPath } = this.props;
    this.realMainRadius = radius - mainPath.strokeWidth / 2;
    const { realMainRadius } = this;
    return (
      <Svg
        ref={(r: any) => {
          this.mainPathBoxRef = r;
        }}
        width={radius * 2}
        height={radius * 2}
        style={style}
      >
        <Circle
          cx={radius}
          cy={radius}
          fill="none"
          r={radius - bgPath.strokeWidth / 2}
          {...bgPath}
        />
        <G x={radius} y={radius}>
          <Circle
            ref={(r: any) => {
              this.mainPathRef = r;
            }}
            rotation={-90}
            fill="none"
            r={this.realMainRadius}
            strokeDasharray={[realMainRadius * Math.PI * 2]}
            {...mainPath}
          />
        </G>
      </Svg>
    );
  }
}
