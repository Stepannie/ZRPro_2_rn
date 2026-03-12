import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { connect } from 'react-redux';

import Radio from '@/radio';
import { Swipeout, TYSdk, TYText } from 'tuya-panel-kit';
import Strings from '@/i18n';
import Shadow from './Shadow';
// import Images from '@/asset';

// import Dp from '@/dp';
// import _ from 'lodash';

const { cx, width } = Radio;

interface SwipeoutListProps {
  data: any[];
  style?: ViewStyle | TextStyle | ImageStyle;
  SwipeoutStyle?: ViewStyle | TextStyle | ImageStyle;
  onDelete: (item: any, index: number) => void;
  showList: (item: any, index: number) => JSX.Element;
}

class SwipeoutListLayout extends Component<SwipeoutListProps, any> {
  constructor(props: SwipeoutListProps) {
    super(props);
    this.state = {
      // selectMode: 'cook_mode',
      showData: this.changData(props.data),
      //   closeChange: false,
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    if (this.props.data !== newProps.data) {
      this.setState({ showData: this.changData(newProps.data) });
    }
  };

  changData = (data: any[]) => {
    const newData: any[] = data.map((item) => {
      return { ...item, swipeCloseStatus: false };
    });
    return newData;
  };

  swipeoutOnOpen = (index: number): void => {
    const TimeData = [].concat(this.state.showData);
    TimeData.forEach((item: any, mindex: number) => {
      // eslint-disable-next-line no-param-reassign
      item.swipeCloseStatus = mindex === index;
    });
    this.setState(() => ({ showData: TimeData }));
  };

  render(): JSX.Element {
    const { showList, style, onDelete, SwipeoutStyle } = this.props;

    // console.log('=showDatashowData', this.state.showData);

    return (
      <View style={styles.container}>
        {this.state.showData.map((item: any, index: number) => {
          //   const { swipeCloseStatus } = item;
          return (
            <Shadow key={+index} style={{ ...style }}>
              <View style={{overflow:'hidden',borderRadius:cx(5)}}>
                <Swipeout
                  style={[{ backgroundColor: 'transparent' }, { ...SwipeoutStyle }]}
                  autoClose={true}
                  close={!this.state.showData[index].swipeCloseStatus}
                  buttonWidth={cx(61)}
                  right={[
                    {
                      text: Strings.getLang('dsc_delete', 'Delete'),
                      fontSize: cx(16),
                      color: '#FFF',
                      backgroundColor: '#FF3636',
                      onPress: () => {
                        onDelete(item, index);
                      },
                    },
                  ]}
                  onOpen={() => this.swipeoutOnOpen(index)}
                >
                  {showList(item, index)}
                </Swipeout>
              </View>
            </Shadow>
          );
        })}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    // width,
    // alignItems: 'center',
    // marginTop: cx(10),
  },
});
export default SwipeoutListLayout;
