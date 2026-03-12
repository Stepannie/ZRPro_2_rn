import React, { Component } from 'react';
import { View, StyleSheet, Dimensions, Text, DeviceEventEmitter, Platform } from 'react-native';
import { Picker, TYText, Utils } from 'tuya-panel-kit';
import PropTypes from 'prop-types';
import { of } from 'rxjs';
import Radio from '@/radio';

import Strings from '../i18n';

const { RatioUtils } = Utils;
const backIcon = Platform.OS === 'ios';
// const asd =
const PickerView = Picker;
const { width } = Dimensions.get('window');
// const Time = {};
export default class TimePickerModalView extends Component {
  static propTypes = {
    name: PropTypes.string,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.bool]),
    defaultH: PropTypes.any,
    defaultM: PropTypes.any,
    defaultType: PropTypes.number,
    handleValueChangeH: PropTypes.func,
    handleValueChangeM: PropTypes.func,
    handleValueChangeType: PropTypes.func,
    onValueChange: PropTypes.func,
    startHour: PropTypes.number,
    endHour: PropTypes.number,
    type: PropTypes.any,
    timeHMax: PropTypes.number,
    timeHMin: PropTypes.number,
    timeMMax: PropTypes.number,
    timeMMin: PropTypes.number,
    changeVal: PropTypes.bool,
  };

  static defaultProps = {
    value: '',
    name: null,
    defaultH: null,
    defaultM: null,
    defaultType: null,
    onValueChange: null,
    handleValueChangeH: null,
    handleValueChangeM: null,
    handleValueChangeType: null,
    startHour: 1,
    endHour: 12,
    type: [Strings.getLang('dsc_am', 'AM'), Strings.getLang('dsc_pm', 'PM')],
    timeHMin: 0,
    timeHMax: 23,
    timeMMin: 0,
    timeMMax: 59,
    changeVal: false,
  };

  constructor(props) {
    super(props);
    this.handleComplete = this.handleComplete.bind(this);
    this.handleValueChangeH = this.handleValueChangeH.bind(this);
    this.handleValueChangeM = this.handleValueChangeM.bind(this);
    this.handleValueChangeType = this.handleValueChangeType.bind(this);

    this.selectedH =
      this.props.defaultH == null
        ? `${parseInt(Number(props.value / 10), 10)}`
        : this.props.defaultH;
    this.selectedM =
      this.props.defaultM == null
        ? `${Math.abs(Math.floor(Number(props.value % 10)))}`
        : this.props.defaultM;
    this.selectedType =
      this.props.defaultType == null ? Strings.getLang('dsc_am', 'AM') : this.props.defaultType;
    this.hours = [];

    // console.log('%c [  ]-79', 'font-size:13px; background:pink; color:#bf2c9f;', this.props)
    // this.initHour(props);
    // this.initMinData();
    this.state = {
      reloed: true,
    };
  }

  componentDidMount() {
    // Time = {};
    // console.log('%c [ 挂载 ]-89', 'font-size:13px; background:pink; color:#bf2c9f;', )
  }

  componentWillUnmount() {
    // Time = {};
  }

  componentWillReceiveProps(nextProps) {
    if (this.props.tense !== nextProps.tense) {
      this.initHour(nextProps);
      this.setState({ reloed: !this.state.reloed });
    }
    if (
      this.props.defaultH !== nextProps.defaultH ||
      this.props.defaultM !== nextProps.defaultM ||
      this.props.changeVal !== nextProps.changeVal
    ) {
      (this.selectedH = nextProps.defaultH), (this.selectedM = nextProps.defaultM);
    }
    if (
      this.props.defaultType !== nextProps.defaultType ||
      this.props.changeVal !== nextProps.changeVal
    ) {
      this.selectedType = nextProps.defaultType;
    }
  }

  initHour = (props) => {
    // const min = props.tense ? 0 : 1;
    // const max = props.tense ? 23 : 12;
    // timeHMin:0,
    // timeHMax:23,
    // timeMMin:0,
    // timeMMax:59,

    const min = this.props.timeHMin;
    const max = this.props.timeHMax;

    const zero = '0';
    this.hours = [];
    for (let i = min; i <= max; i += 1) {
      if (i < 10) {
        this.hours.push(zero + i.toString());
      } else {
        this.hours.push(i.toString());
      }
    }
  };

  initHourNew = (min, max) => {
    const zero = '0';
    const hours = [];
    for (let i = min; i <= max; i += 1) {
      if (i < 10) {
        hours.push(zero + i.toString());
      } else {
        hours.push(i.toString());
      }
    }
    return hours;
  };

  initMinDataNew(minMin, minMax) {
    const temps = [];

    const zero = '0';

    for (let i = minMin; i <= minMax; i += 1) {
      if (i < 10) {
        temps.push(zero + i.toString());
      } else {
        temps.push(i.toString());
      }
    }
    return temps;
  }

  initMinData() {
    this.temps = [];

    const minMax = this.props.timeMMax;
    const zero = '0';

    for (let i = minMin; i <= minMax; i += 1) {
      if (i < 10) {
        this.temps.push(zero + i.toString());
      } else {
        this.temps.push(i.toString());
      }
    }
  }

  handleComplete() {
    if (this.props.onValueChange) {
      if (Number(this.selectedH) * 10 < 0) {
        this.props.onValueChange(Number(this.selectedH) * 10 - Number(this.selectedM));
      } else {
        this.props.onValueChange(Number(this.selectedH) * 10 + Number(this.selectedM));
      }
      Modal.close();
    }
  }

  handleValueChangeH(v) {
    this.selectedH = v;
    this.props.handleValueChangeH(this.selectedH, this.selectedType);
  }

  handleValueChangeM(v) {
    this.selectedM = v;
    this.props.handleValueChangeM(v);
  }

  handleValueChangeType(v) {
    this.selectedType = v;
    this.props.handleValueChangeType(v);
    this.props.handleValueChangeM(this.selectedM);
    this.props.handleValueChangeH(this.selectedH, this.selectedType);
  }

  allFontSize = Radio.cx(18);

  render() {
    const { timeHMin, timeHMax, timeMMin, timeMMax } = this.props;
    // console.log('====dsdsadadada=ddddddddddddddddd=', timeHMin, timeHMax, timeMMin, timeMMax);
    return (
      <View style={styles.container}>
        <View style={styles.pick}>
          <TYText
            text={Strings.getLang('dsc_cook_now', 'Cooking')}
            style={[styles.textStyle, { opacity: 0 }]}
            numberOfLines={1}
          />
          {!this.props.tense && (
            <PickerView
              onValueChange={this.handleValueChangeType}
              selectedValue={this.selectedType}
              itemTextColor="#000"
              itemAlign="flex-end"
              selectedItemTextColor="#000"
              itemStyle={{ color: '#000', fontSize: this.allFontSize, textAlign: 'right' }}
              textSize={this.allFontSize}
              style={{
                backgroundColor: 'transparent',
                // flex: 0,
                width: Radio.cx(100),
              }}
              // style={{ backgroundColor: 'transparent', width: Radio.cx(335 - 50) / 2 }}
            >
              {this.props.type.map((k, i) => (
                <PickerView.Item key={i} label={k} value={i} />
              ))}
            </PickerView>
          )}
          <PickerView
            selectedValue={this.selectedH}
            onValueChange={this.handleValueChangeH}
            // loop={true}
            itemTextColor="#000"
            selectedItemTextColor="#000"
            itemStyle={{ color: '#000', fontSize: this.allFontSize }}
            textSize={this.allFontSize}
            style={{ backgroundColor: 'transparent', width: Radio.cx(80) }}
          >
            {this.initHourNew(timeHMin, timeHMax).map((k, i) => (
              <PickerView.Item key={i} label={k} value={k} />
            ))}
          </PickerView>
          <TYText
            text=":"
            style={[{ position: 'absolute' }, !this.props.tense && { left: '53%' }]}
          />
          <PickerView
            selectedValue={this.selectedM}
            onValueChange={this.handleValueChangeM}
            // loop={true}
            itemAlign="flex-start"
            itemTextColor="#000"
            selectedItemTextColor="#000"
            itemStyle={{ color: '#000', fontSize: this.allFontSize, textAlign: 'left' }}
            textSize={this.allFontSize}
            style={{ backgroundColor: 'transparent', width: Radio.cx(200) }}
            // style={{backgroundColor: 'transparent', width: Radio.cx(335 - 50) / 2, alignItems: 'flex-start',}}
          >
            {this.initMinDataNew(timeMMin, timeMMax).map((k, i) => (
              <PickerView.Item key={i} label={k} value={k} />
            ))}
          </PickerView>
          <TYText
            text={Strings.getLang('dsc_end', 'END')}
            style={styles.textStyle}
            numberOfLines={1}
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
    marginTop: RatioUtils.convertX(16),
    width: RatioUtils.width,
    marginBottom: RatioUtils.convertX(16),
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  pick: {
    width: RatioUtils.width,
    flexDirection: 'row',
    paddingHorizontal: RatioUtils.convertX(15),
    backgroundColor: 'transparent',
    // justifyContent: 'center',
    alignItems: 'center',
  },
  textStyle: {
    fontSize: Radio.cx(18),
    color: '#000',
    width: Radio.cx(80),
    textAlign: 'center',
    backgroundColor: 'transparent',
    position: 'absolute',
    left: Radio.width / 2 + Radio.cx(60),
  },
});
