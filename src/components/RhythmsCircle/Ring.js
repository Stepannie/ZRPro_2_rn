import React from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import Color from 'color';
import { Defs, LinearGradient, Path, Stop, Svg } from 'react-native-svg';

const fullDeg = Math.PI * 2;
const percent20Deg = fullDeg / 4;

const handleData = (data, innerRadius, outerRadius) => {
  if (data.length === 0) {
    return [];
  }

  const temp = [...data].sort((item1, item2) => item1.deg > item2.deg);
  let prevOne = temp[temp.length - 1];
  // 为了保证能够保证可以正常的展示渐变效果，当两个数据点间的角度大于45度时，会在0,45,90,135位置插入一个点
  const list = [];
  temp.forEach((item) => {
    const { deg: start, color: startColor } = prevOne;
    // eslint-disable-next-line
    let { deg: end, color: endColor } = item;
    let isLargeDeg = false;
    if (end <= start) {
      isLargeDeg = true;
      end += fullDeg;
    }
    const steps = Math.floor((end - start) / percent20Deg);
    const color1 = new Color(startColor).rgbArray();
    const color2 = new Color(endColor).rgbArray();
    const startDeg = Math.ceil(start / percent20Deg) * percent20Deg;
    for (let i = 0; i < steps; i++) {
      const deg = startDeg + percent20Deg * i;
      const percent = (deg - start) / (end - start);
      const stepColor = color1.map((c, j) => {
        return (color2[j] - c) * percent + c;
      });
      list.push({
        deg: deg % fullDeg,
        color: new Color().rgb(stepColor).rgbString(),
      });
    }
    prevOne = item;
    list.push(item);
  });
  prevOne = list[list.length - 1];
  return list.map((item, index) => {
    const { deg: start, color: startColor } = prevOne;
    const { deg: end, color: endColor } = item;
    const point1 = getPoint(start, innerRadius, outerRadius);
    const point2 = getPoint(end, innerRadius, outerRadius);

    let x1;
    let x2;
    let y1;
    let y2;
    if (point1.x < point2.x) {
      x1 = '0%';
      x2 = '100%';
    } else {
      x1 = '100%';
      x2 = '0%';
    }
    if (point1.y < point2.y) {
      y1 = '0%';
      y2 = '100%';
    } else {
      y1 = '100%';
      y2 = '0%';
    }

    prevOne = item;
    return {
      start,
      end,
      x1,
      y1,
      x2,
      y2,
      colors: [startColor, endColor],
    };
  });
};
const getPoint = (deg, radius, center) => {
  return {
    x: -radius * Math.sin(deg) + center,
    y: radius * Math.cos(deg) + center,
  };
};

const getPath = (start, end, innerRadius, outerRadius) => {
  const center = outerRadius;
  const { x: x1, y: y1 } = getPoint(start, innerRadius, center);
  const { x: x2, y: y2 } = getPoint(start, outerRadius, center);
  const { x: x3, y: y3 } = getPoint(end, outerRadius, center);
  const { x: x4, y: y4 } = getPoint(end, innerRadius, center);

  let isLargeCircle = 0;

  if (end < start) {
    // eslint-disable-next-line
    end += Math.PI * 2;
  }

  if (end - start > Math.PI) {
    isLargeCircle = 1;
  }
  return `M${x1} ${y1} L${x2} ${y2} A${outerRadius} ${outerRadius} 0 ${isLargeCircle} 1 ${x3} ${y3} L${x4} ${y4} A${innerRadius} ${innerRadius} 0 ${isLargeCircle} 0 ${x1} ${y1} Z`;
};
class Ring extends React.Component {
  static propTypes = {
    outerRadius: PropTypes.number.isRequired,
    innerRadius: PropTypes.number.isRequired,
    data: PropTypes.arrayOf(
      PropTypes.shape({
        deg: PropTypes.number,
        color: PropTypes.string,
      })
    ).isRequired,
  };

  constructor(props) {
    super(props);
    const { innerRadius, outerRadius, data } = this.props;
    this.nodes = handleData(data, innerRadius, outerRadius);
  }

  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.data, this.props.data)) {
      this.setData(nextProps.data);
    }
  }

  setData(data) {
    const { innerRadius, outerRadius } = this.props;
    this.nodes = handleData(data, innerRadius, outerRadius);
    this.forceUpdate();
  }

  render() {
    const { innerRadius, outerRadius } = this.props;
    const size = outerRadius * 2;
    return (
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Defs>
          {this.nodes.map(({ x1, y1, x2, y2, colors }, index) => (
            <LinearGradient
              // eslint-disable-next-line
              key={index}
              id={`linear${index}`}
              x1={`${x1}`}
              y1={`${y1}`}
              x2={`${x2}`}
              y2={`${y2}`}
            >
              <Stop offset="0" stopColor={colors[0]} stopOpacity="1" />
              <Stop offset="1" stopColor={colors[1]} stopOpacity="1" />
            </LinearGradient>
          ))}
        </Defs>
        {this.nodes.map(({ start, end, x1, x2, y1, y2 }, index) => {
          return (
            <Path
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              d={getPath(start, end, innerRadius, outerRadius)}
              fill={`url(#linear${index})`}
              // stroke="#fff"
              // strokeWidth="1"
            />
          );
        })}
      </Svg>
    );
  }
}

export default Ring;
