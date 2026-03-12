import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { numberProp } from 'react-native-svg/lib/props';
import extractGradient from 'react-native-svg/lib/extract/extractGradient';
import createReactNativeComponentClass from 'react-native-svg/lib/createReactNativeComponentClass';
import { ClipPathAttributes } from 'react-native-svg/lib/attributes';

function arrayDiffer(a, b) {
  if (a == null || b == null) {
    return true;
  }
  if (a.length !== b.length) {
    return true;
  }
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return true;
    }
  }
  return false;
}

const GradientAttributes = {
  gradient: {
    diff: arrayDiffer,
  },
  gradientUnits: true,
  gradientTransform: {
    diff: arrayDiffer,
  },
  cx: true,
  cy: true,
  ...ClipPathAttributes,
};

// eslint-disable-next-line react/prefer-stateless-function
export default class ConicalGradient extends Component {
  static displayName = 'ConicalGradient';
  static propTypes = {
    cx: numberProp.isRequired,
    cy: numberProp.isRequired,
    gradientUnits: PropTypes.oneOf(['objectBoundingBox', 'userSpaceOnUse']),
    id: PropTypes.string.isRequired,
  };

  static defaultProps = {
    cx: '50%',
    cy: '50%',
  };

  render() {
    let { props } = this;
    return (
      <RNSVGConicalGradient
        cx={props.cx.toString()}
        cy={props.cy.toString()}
        {...extractGradient(this.props)}
      />
    );
  }
}

const RNSVGConicalGradient = createReactNativeComponentClass('RNSVGConicalGradient', () => ({
  validAttributes: GradientAttributes,
  uiViewClassName: 'RNSVGConicalGradient',
}));
