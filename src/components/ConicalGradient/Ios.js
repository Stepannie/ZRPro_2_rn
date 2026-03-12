import React, { Component } from 'react';
import { processColor, requireNativeComponent } from 'react-native';
import PropTypes from 'prop-types';

// eslint-disable-next-line react/prefer-stateless-function
export default class ConicalGradent extends Component {
  static propTypes = {
    fromDegree: PropTypes.number,
    colors: PropTypes.array,
    stops: PropTypes.arrayOf(PropTypes.number),
    innerRadius: PropTypes.number,
    style: PropTypes.any,
  };

  static defaultProps = {
    fromDegree: 0,
    colors: [processColor('red'), processColor('green')],
    stops: [0, 1],
    innerRadius: 0,
    style: null,
  };

  render() {
    return <RCTConicalGradent {...this.props} />;
  }
}

const RCTConicalGradent = requireNativeComponent('TYRCTConicGradientView', ConicalGradent);
