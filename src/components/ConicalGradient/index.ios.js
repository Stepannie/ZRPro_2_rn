import React, { Component } from 'react';
import { processColor, View } from 'react-native';
import _ from 'lodash';
import PropTypes from 'prop-types';
import Normal from './Normal';
import IOSConicalGradent from './Ios';
import { isLargeAppRnVersion } from './utils';

const fullDeg = Math.PI * 2;

export default class ConicalGradent extends Component {
  static propTypes = {
    outerRadius: PropTypes.number,
    innerRadius: PropTypes.number,
    segmentAngle: PropTypes.number,
    offsetAngle: PropTypes.number, // 偏移角度
    colors: PropTypes.arrayOf(
      PropTypes.shape({
        angle: PropTypes.number,
        color: PropTypes.string,
      })
    ),
  };
  static defaultProps = {
    outerRadius: 120,
    innerRadius: 80,
    offsetAngle: 0,
    colors: [{ angle: 0, color: 'red' }, { angle: fullDeg, color: 'green' }],
    segmentAngle: fullDeg / 360, // 每隔多少度切一个颜色
  };
  constructor(props) {
    super(props);
    this.state = {
      colors: this.getColors(this.props.colors),
    };
  }
  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.colors, this.props.colors)) {
      this.setState({ colors: [...nextProps.colors] });
    }
  }
  getColors(colors) {
    return [...colors].sort((a, b) => {
      return a.angle > b.angle;
    });
  }
  setColors(colors) {
    this.setState({ colors: this.getColors(colors) });
  }
  getIosProps() {
    const { outerRadius, innerRadius, offsetAngle } = this.props;
    const { colors } = this.state;
    const lastAngle = colors[colors.length - 1].angle;
    const list = colors
      .map(item => ({ angle: lastAngle - item.angle, color: item.color }))
      .reverse();
    list.push({ angle: fullDeg, color: list[0].color });
    const size = outerRadius * 2;
    return {
      innerRadius: innerRadius / outerRadius,
      fromDegree: ((offsetAngle - fullDeg + lastAngle) * 180) / Math.PI,
      colors: list.map(item => processColor(item.color)),
      stops: list.map(item => item.angle / fullDeg),
      style: { width: size, height: size },
    };
  }

  render() {
    const { colors } = this.state;
    if (isLargeAppRnVersion([5, 19])) {
      const { outerRadius } = this.props;
      const size = outerRadius * 2;
      return (
        <View style={{ width: size, height: size, borderRadius: outerRadius, overflow: 'hidden' }}>
          <IOSConicalGradent {...this.getIosProps()} />
        </View>
      );
    }
    return <Normal {...this.props} colors={colors} />;
  }
}
