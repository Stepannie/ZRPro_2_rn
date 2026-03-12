import React from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { View, StyleSheet, Image, PanResponder } from 'react-native';
import Images from '@/asset';
import ConicalGradient from '../ConicalGradient';

const totalTime = 24 * 60;
const fullDeg = Math.PI * 2;
// 最小间隔时间为15分钟对应的角度
const stepTime = 15;

const getPoint = (deg, radius, center) => {
  return {
    x: -radius * Math.sin(deg) + center,
    y: radius * Math.cos(deg) + center,
  };
};

class Rhythms extends React.Component {
  static propTypes = {
    size: PropTypes.number,
    ringWidth: PropTypes.number,
    thumbSize: PropTypes.number,
    thumbStyle: PropTypes.number,
    data: PropTypes.arrayOf(
      PropTypes.shape({
        time: PropTypes.number,
        icon: PropTypes.any,
        color: PropTypes.string,
      })
    ),
    disabled: PropTypes.bool,
    disabledOpacity: PropTypes.number,
    stepOverEnabled: PropTypes.bool,
    onGrant: PropTypes.func,
    onMove: PropTypes.func,
    onRelease: PropTypes.func,
    onChange: PropTypes.func,
  };

  static defaultProps = {
    size: 280,
    ringWidth: 40,
    thumbSize: 36,
    data: [],
    disabled: false,
    disabledOpacity: 1,
    stepOverEnabled: false, // 是否可以滑过超过上一个节点和下一个节点
    thumbStyle: null,
    onGrant() {},
    onMove() {},
    onRelease() {},
    onChange() {},
  };

  constructor(props) {
    super(props);

    this.initSize(this.props);
    this.state = this.initData(this.props);

    this.dragEnabled = false;
    this.markRefs = [];
    this._panResponder = PanResponder.create({
      onStartShouldSetPanResponder: this.handleSetPanResponder,
      // onMoveShouldSetPanResponder: () => !this.props.disabled && this.dragEnabled,
      onPanResponderTerminationRequest: () => !(!this.props.disabled && this.dragEnabled),
      onPanResponderGrant: this.onGrant,
      onPanResponderMove: this.onMove,
      onPanResponderRelease: this.onRelease,
    });
  }

  componentWillReceiveProps(nextProps) {
    if (!_.isEqual(nextProps.data, this.props.data)) {
      this.setState(this.initData(nextProps));
    }
  }

  onGrant = () => {};

  onMove = (e, g) => {
    this.moveMark(g, this.props.onMove, false);
  };

  onRelease = (e, g) => {
    this.dragEnabled = false;
    this.moveMark(g, this.props.onRelease, true);
  };

  setMarkRef = (index) => (ref) => {
    this.markRefs[index] = ref;
  };

  getRingColors(data) {
    return data.map(({ time, color }) => ({
      color,
      angle: (time / totalTime) * fullDeg,
    }));
  }

  handleStepOver(time) {
    let newTime = time;
    const { data } = this.state;
    if (data.length === 1) {
      return newTime;
    }
    const { dragIndex } = this;
    if (this.props.stepOverEnabled) {
      // 是否大于下一个点
      if (data.length > 1) {
        let nextMark;
        let prevMark;
        if (data.length - 1 === dragIndex) {
          nextMark = data[0];
          prevMark = data[dragIndex - 1];
        } else {
          nextMark = data[dragIndex + 1];
          if (dragIndex === 0) {
            prevMark = data[data.length - 1];
          } else {
            prevMark = data[dragIndex - 1];
          }
        }
        let { time: maxTime } = nextMark;
        const { time: minTime } = prevMark;
        // 如果最小值大，说明中间有0度，最大值加上360
        if (minTime > maxTime) {
          maxTime += totalTime;
          if (newTime < minTime) {
            newTime += totalTime;
          }
        }
        // 最大值和最小值的所占角度的剩余部分的一半
        const rangeDiffTime = (totalTime + minTime - maxTime) / 2;
        if (maxTime - newTime < stepTime && maxTime - newTime > -rangeDiffTime) {
          newTime = (maxTime - stepTime) % totalTime;
        } else if (minTime === 0 && newTime > maxTime) {
          // 边界为0情况
          newTime = minTime + stepTime;
        } else if (
          newTime - minTime < stepTime ||
          (newTime > maxTime && (newTime % totalTime) - minTime < stepTime)
        ) {
          newTime = (minTime + stepTime) % totalTime;
        }
      }
    } else {
      // 是否重叠了，需要注意有可能出现多个节点并排的情况
      // 统计不能选择的时间区
      const ranges = [];
      data.forEach(({ time }, index) => {
        if (index === dragIndex) {
          return;
        }
        let min = time - stepTime;
        let rangType = 0; // 第三个元素表示： 0为闭区间，1为左开区间，-1为右开区间
        if (min < 0) {
          ranges.push([totalTime - min, totalTime, -1]);
          min = 0;
          rangType = 1;
        }
        let max = time + stepTime;
        if (max > totalTime) {
          ranges.push([0, max - totalTime, 1]);
          max = totalTime;
          rangType = -1;
        }
        ranges.push([min, max, rangType]);
      });
      // 合并区间
      ranges.sort(([item1], [item2]) => (item1 > item2 ? 1 : item1 < item2 ? -1 : 0));
      const mergeRanges = [ranges[0]];
      ranges.reduce((r, current, index) => {
        const prevRange = r[r.length - 1];
        const [prevMin, prevMax] = prevRange;
        const [min, max, nextType] = current;
        if (min <= prevMax) {
          if (max > prevMax) {
            prevRange[1] = max;
            if (nextType <= 0) {
              prevRange[2] = nextType;
            }
          }
        } else {
          r.push(current);
        }
        return r;
      }, mergeRanges);
      // 当前手指是否在非选择范围内
      mergeRanges.some(([min, max, type]) => {
        if (type === 0) {
          if (newTime >= min && max >= newTime) {
            if (newTime < (min + max) / 2) {
              newTime = min;
            } else {
              newTime = max;
            }
            return true;
          }
        } else if (type === 1) {
          if (newTime > min && max >= newTime) {
            newTime = max;
            return true;
          }
        } else if (type === -1) {
          if (newTime >= min && max > newTime) {
            newTime = min;
            return true;
          }
        }

        return false;
      });
    }
    return newTime;
  }

  moveMark({ dx, dy }, callback, needUpdateState) {
    const { data } = this.state;
    const { dragIndex, outerRadius, ringRadius } = this;
    const mark = data[dragIndex];
    const markRef = this.markRefs[dragIndex];
    if (!mark || !markRef) {
      return;
    }

    const { deg } = mark;
    const { x, y } = getPoint(deg, ringRadius, outerRadius);
    const newX = x + dx;
    const newY = y + dy;
    const length = Math.sqrt((newX - outerRadius) ** 2 + (newY - outerRadius) ** 2);
    let angle = Math.acos((newY - outerRadius) / length);
    if (newX > outerRadius) {
      angle = fullDeg - angle;
    }

    // 角度对应的时间
    let time = Math.floor((angle * totalTime) / fullDeg);
    // 是否是允许的时间范围

    time = this.handleStepOver(time);
    // 转回成角度，确保不出现跳动问题
    angle = (time / totalTime) * fullDeg;

    const point = getPoint(angle, ringRadius, outerRadius);
    markRef &&
      markRef.setNativeProps({
        style: {
          top: point.y,
          left: point.x,
        },
      });

    const newData = data.map((item, index) => {
      if (index !== dragIndex) {
        return item;
      }
      return {
        ...item,
        deg: angle,
        time,
      };
    });
    callback && callback(newData);
    // onChange
    this.props.onChange(newData);
    // this.ringRef.setData(newData);
    this.ringRef.setColors(this.getRingColors(newData));
    if (needUpdateState) {
      this.setState({ data: newData });
    }
  }

  initData(props) {
    const { data } = props;
    return {
      data: data.map(({ index, time, icon, color }) => ({
        index,
        time,
        icon,
        color,
        deg: (time / totalTime) * fullDeg,
      })),
    };
  }

  initSize(props) {
    const { size, ringWidth } = props;
    this.size = size;
    this.ringWidth = ringWidth;
    this.innerSize = size - ringWidth * 2;
    this.innerRadius = this.innerSize / 2;
    this.outerRadius = size / 2;
    this.ringRadius = (this.innerRadius + this.outerRadius) / 2;
  }

  handleSetPanResponder = (e) => {
    if (this.props.disabled) {
      return false;
    }
    const { locationX, locationY } = e.nativeEvent;
    const { data } = this.state;
    const { thumbSize } = this.props;
    const { outerRadius, ringRadius } = this;
    let selectIndex = -1;
    const exist = data.some(({ deg }, index) => {
      const { x, y } = getPoint(deg, ringRadius, outerRadius);
      const length = Math.sqrt((x - locationX) ** 2 + (y - locationY) ** 2);
      if (length <= thumbSize / 2) {
        selectIndex = index;
        this.dragEnabled = true;
        return true;
      }
      return false;
    });
    this.dragIndex = selectIndex;
    if (exist) {
      return true;
    }
    return false;
  };

  render() {
    const { innerRadius, outerRadius, size, innerSize, ringRadius } = this;
    const { data } = this.state;
    const { thumbSize, thumbStyle, disabled, disabledOpacity } = this.props;
    const bgSize = innerSize - 12;
    return (
      <View
        accessibilityLabel="Rhythms_Circle_picker"
        style={[disabled && { opacity: disabledOpacity }]}
      >
        {/* <Ring
          ref={ref => (this.ringRef = ref)}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          data={data}
        /> */}
        <ConicalGradient
          ref={(ref) => (this.ringRef = ref)}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          colors={this.getRingColors(data)}
          offsetAngle={fullDeg / 4}
          segmentAngle={Math.PI / 60}
        />
        <Image
          source={Images.timeBg}
          style={{
            position: 'absolute',
            top: (size - bgSize) / 2,
            left: (size - bgSize) / 2,
            width: bgSize,
            height: bgSize,
          }}
          resizeMode="contain"
        />
        <View style={[styles.thumbBox, { width: size, height: size }]}>
          {data.map((item, index) => {
            const point = getPoint(item.deg, ringRadius, outerRadius);
            return (
              <View
                key={item.time}
                ref={this.setMarkRef(index)}
                style={[
                  styles.thumbStyle,
                  {
                    width: thumbSize,
                    height: thumbSize,
                    borderRadius: thumbSize / 2,
                    transform: [{ translateX: -thumbSize / 2 }, { translateY: -thumbSize / 2 }],
                    left: point.x,
                    top: point.y,
                  },
                  thumbStyle,
                ]}
              >
                <Image
                  source={item.icon}
                  style={{ width: thumbSize, height: thumbSize, borderRadius: thumbSize / 2 }}
                />
              </View>
            );
          })}
        </View>
        <View
          style={[styles.thumbBox, { width: size, height: size }]}
          pointerEvents="box-only"
          {...this._panResponder.panHandlers}
        />
      </View>
    );
  }
}

export default Rhythms;

const styles = StyleSheet.create({
  thumbBox: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,
  },
  thumbStyle: {
    backgroundColor: '#222430',
    position: 'absolute',
  },
});
