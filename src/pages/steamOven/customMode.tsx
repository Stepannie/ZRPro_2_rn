import React, { Component } from 'react';
import {
  Image,
  ImageStyle,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  ImageBackground,
} from 'react-native';
import { connect } from 'react-redux';
import { Dialog, Swipeout, Toast, TYSdk, TYText } from 'tuya-panel-kit';
import { PanelInfo } from '@/interface/PanelInfo';
import { RootStateType } from '@/interface/Redux';
import { CustomModePropsType, CustomModeStateType } from '@/pages/interface';
import Radio from '@/radio';
import Strings from '@/i18n';
import Images from '@/asset';
import modeConfig from '@/data/modeConfig';
import Dp from '@/dp';
import SwipeoutList from '@/components/SwipeoutList';
import _ from 'lodash';
import { changeLocalDpState, changeRecipData } from '@/redux/modules/common';
import DeviceAPI from '@/api/DeviceAPI';
import ModalTip from '@/components/ModalTip';
import Shadow from '@/components/Shadow';
import ModalCustom from '@/components/ModalCustom';

const { minToHour, customText, putRecip, getNowStepID } = modeConfig;
const { cx, width } = Radio;
class CustomModeLayout extends Component<CustomModePropsType, CustomModeStateType> {
  constructor(props: CustomModePropsType) {
    super(props);
    this.state = {
      // selectMode: 'cook_mode',
      // showTip: false,
      // selectID: getNowStepID(props.diyMode).meunId,
      tenShowTip: false,
      showEidt: '-1',
      showMModalData: { id: -1, name: '', recip: [] },
      showModal: false,
      selectIndex: -1,
      isNavigating: false // 初始化为未在导航状态
    };
  }

  componentWillReceiveProps = (newProps: any) => {
    // if (this.props.diyMode !== newProps.diyMode) {
    //   const { meunId } = getNowStepID(newProps.diyMode);
    //   this.setState({ selectID: meunId });
    //   // customSelectID
    // }
    // if (JSON.stringify(this.props.recipDataCloud) !== JSON.stringify(newProps.recipDataCloud)) {
    //   this.setState({ selectID: 0 }); customSelectID
    // }
  };

  getCloudRecipData = async () => {
    const allTimerNo = _.times(11).slice(1);
    // const
    const allRecip = allTimerNo.map((item) => {
      return DeviceAPI.getDeviceCloudData(`recip${item}`);
    });
    const cloudRecipData: any[] = [];
    await Promise.all(allRecip).then((res) => {
      // console.log('=reree', res);
      // eslint-disable-next-line array-callback-return
      res.map((item) => {
        if (JSON.stringify(item) !== '{}') {
          cloudRecipData.push(item);
        }
      });
    });
    this.props.dispatch(changeRecipData({ recipDataCloud: cloudRecipData }));
  };

  _renderNotData = () => {
    return (
      <View style={styles.noDataView}>
        <TYText
          text={Strings.getLang('dsc_no_custom_tip', 'name')}
          style={{ fontSize: cx(13), color: '#000000', opacity: 0.6 }}
        />
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            // this.props.navigation.push('customChange');
            this.addBtnOnclick(this.props);
          }}
        >
          <Image source={Images.addIcon} style={styles.addIconImgStyle} />
          <TYText
            text={Strings.getLang('dsc_add', 'add')}
            style={{ fontSize: cx(11), color: '#FFFFFF' }}
          />
        </TouchableOpacity>
      </View>
    );
  };

  dialogTip = (item: any, index: number, datas: any) => {
    Dialog.confirm({
      title: Strings.getLang('dsc_delete_tip', 'Tip'),
      subTitle: Strings.getLang('dsc_delete_tip_sub', 'sub'),
      cancelText: Strings.getLang('dsc_cancel', 'Cancel'),
      confirmText: Strings.getLang('dsc_confirm', 'Confirm'),
      confirmTextStyle: { color: '#000000' },
      onConfirm: (data, { close }) => {
        const { id } = item;
        DeviceAPI.saveDeviceCloudData(`recip${id}`, {}).then((res) => {
          // if (res) {
          const cloneData: any[] = _.cloneDeep(datas);
          cloneData.splice(index, 1);
          this.props.dispatch(changeRecipData({ recipDataCloud: cloneData, customSelectID: 0 }));
          // }
        });
        close();
      },
    });
  };

  recipModeText = (recip: any[]) => {
    let showText = '';
    // eslint-disable-next-line array-callback-return
    recip.map((items, index) => {
      const { mode } = items;
      showText += `${Strings.getLang(`dsc_all_mode_${mode}`, 'name')}${index !== recip.length - 1 ? '+' : ''
        }`;
    });
    return showText;
  };

  _renderRecipList = (item: any, indexs: number) => {
    const { name, recip, id } = item;
    const selectJudge = this.state.showEidt === `${id}`;
    const { dpSwitch } = this.props;

    // console.log('%c [  ]-135', 'font-size:13px; background:pink; color:#bf2c9f;', item);
    return (
      // <TouchableOpacity style={{ width: cx(340) }} key={id}>
      <View key={`${indexs}`} style={[styles.recipList, Radio.isIos && { zIndex: 999 - indexs }]}>
        {selectJudge && (
          <ImageBackground source={Images.editTip} resizeMode="contain" style={styles.editShowBg}>
            <TouchableOpacity
              style={[styles.eidtBtn, { marginTop: cx(5) }]}
              onPress={() => {
                this.setState({ showEidt: '-1' });
                this.props.navigation.push('customChange', { item: { ...item, index: indexs } });
              }}
            >
              <TYText text={Strings.getLang('dsc_edit', 'EDIT')} style={styles.eidtTextStyle} />
            </TouchableOpacity>
            <View style={{ width: cx(48), height: cx(1), backgroundColor: '#979797' }} />
            <TouchableOpacity
              style={styles.eidtBtn}
              onPress={() => {
                this.dialogTip(item, indexs, this.props.recipDataCloud);
                this.setState({ showEidt: '-1' });
              }}
            >
              <TYText text={Strings.getLang('dsc_delete', 'Delete')} style={styles.eidtTextStyle} />
            </TouchableOpacity>
          </ImageBackground>
        )}
        <Shadow style={styles.recipListShadow}>
          <TouchableOpacity
            style={[styles.recipListView]}
            // disabled={true}
            onPress={() => {
              this.setState({ showModal: true, selectIndex: indexs }, () => {
                this.setState({ showMModalData: item });
              });
              // 菜谱下发diyMode
              // putRecip(item);
              // this.setState({ selectID: id });
              // this.props.dispatch(changeRecipData({ useingRecip: { ...item } }));
              // this.props.dispatch(changeRecipData({ customSelectID: id }));
              // // TYSdk.device.putDeviceData({ [Dp.diy_mode]: putRecip(item) });
              // this.props.dispatch(changeLocalDpState({ [Dp.diy_mode]: putRecip(item) }));
            }}
          >
            <View style={styles.recipTitle}>
              {/* <View /> */}
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={Images.custIcon}
                  resizeMode="contain"
                  style={{ width: cx(16), height: cx(16), marginRight: cx(9) }}
                />
                <TYText
                  numberOfLines={1}
                  text={name}
                  style={[styles.listText, { opacity: dpSwitch ? 0.8 : 0.5 }]}
                />
              </View>

              <TouchableOpacity
                style={{
                  width: cx(35),
                  height: cx(16),
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  // backgroundColor: 'blue',
                }}
                onPress={() => {
                  // console.log('==== 编辑');
                  // this.props.navigation.push('customChange', { item: { ...item, index: indexs } });
                  this.setState({ showEidt: selectJudge ? '-1' : `${id}` });
                }}
              >
                <Image
                  source={Images.showMore}
                  resizeMode="contain"
                  style={{ width: cx(14), height: cx(14) }}
                />
              </TouchableOpacity>
            </View>

            <TYText
              numberOfLines={1}
              text={this.recipModeText(recip)}
              style={{
                width: cx(140),
                fontSize: cx(12),
                opacity: dpSwitch ? 0.8 : 0.5,
                color: '#000000',
                paddingLeft: cx(25),
              }}
            />
          </TouchableOpacity>
        </Shadow>
      </View>
    );
  };

  addBtnOnclick = async (props: any) => {
    await this.getCloudRecipData();
    this.setState({ showEidt: '-1' });
    if (props.recipDataCloud.length < 10) {
      if (!this.state.isNavigating) {
        this.setState({ isNavigating: true }); // 设置为正在导航状态
        props.navigation.push('customChange');
        setTimeout(() => {
          this.setState({ isNavigating: false });
        }, 500);
      }
    } else {
      props.showTostTip(Strings.getLang('dsc_recip_tip_10', 'name'));
    }
  };

  render(): JSX.Element {
    const { recipDataCloud, showTostTip } = this.props;

    return (
      <View style={styles.container}>
        {/* {this._renderNotData()} */}
        {/* {recipDataCloud.map((item: any, index: number) => this._renderRecipList(item, index))} */}
        {/* {this._renderNav()} */}
        {/*  */}
        {/* <View /> */}
        {recipDataCloud.length > 0 ? (
          <View
            style={{ width, paddingHorizontal: cx(6.5), flexDirection: 'row', flexWrap: 'wrap' }}
          >
            {recipDataCloud.map((item, indexs) => this._renderRecipList(item, indexs))}
            {recipDataCloud.length > 0 && recipDataCloud.length < 10 && (
              <Shadow style={styles.addcustm}>
                <TouchableOpacity
                  style={styles.addcustBtn}
                  onPress={() => {
                    this.addBtnOnclick(this.props);
                  }}
                >
                  <Image
                    source={Images.custAdd}
                    style={{
                      width: cx(20),
                      height: cx(20),
                      marginRight: cx(12),
                    }}
                  />
                  <TYText
                    text={Strings.getLang('dsc_add', 'add')}
                    style={{ fontSize: cx(14), color: '#FF7003', fontWeight: '500' }}
                  />
                </TouchableOpacity>
              </Shadow>
            )}
            <View style={{ height: cx(60), width: cx(300) }} />
          </View>
        ) : (
          this._renderNotData()
        )}

        <ModalCustom
          titles={Strings.getLang('dsc_custom_title', 'name')}
          visible={this.state.showModal}
          dpSwitch={this.props.dpSwitch}
          onCancel={() => {
            this.setState({ showModal: false });
          }}
          onConfirm={() => {
            this.setState({ showModal: false });
            this.props.navigation.push('customChange', {
              item: { ...this.state.showMModalData, index: this.state.selectIndex },
            });
          }}
          diyData={this.state.showMModalData}
        />
        {/* <ModalTip
          visible={this.state.showTip}
          titles=""
          cancelText=""
          confirmText=""
          onCancel={() => {}}
          onConfirm={() => {}}
        /> */}

        {/* <Toast
          show={this.state.tenShowTip}
          text={Strings.getLang('dsc_recip_tip_10', 'name')}
          onFinish={() => {
            this.setState({ tenShowTip: false });
          }}
        /> */}
      </View>
    );
  }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
  container: {
    width,
    alignItems: 'center',
    marginTop: cx(10),
  },
  noDataView: {
    width: cx(300),
    marginVertical: cx(100),
    alignItems: 'center',
  },
  addBtn: {
    width: cx(150),
    height: cx(30),
    borderRadius: cx(15),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    backgroundColor: '#CDA285',
    marginTop: cx(33),
  },
  listText: {
    fontSize: cx(14),
    color: '#000000',
    width: cx(75),
    fontWeight: '500',
    // backgroundColor: 'red',
  },
  recipListView: {
    width: cx(170),
    height: cx(88),
    borderRadius: cx(5),
    paddingTop: cx(16),
    paddingBottom: cx(20),
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    // elevation: 3,
    // marginBottom: cx(12),
  },
  recipList: {
    width: cx(181),
    height: cx(99),
    // borderRadius: cx(5),
    alignItems: 'center',
    justifyContent: 'center',
    // marginHorizontal: cx(5.5),
    // marginVertical: cx(5.5),
    // position: 'relative',
    // elevation: 3,
    // backgroundColor: '#FFFFFF',
  },
  recipListShadow: {
    width: cx(170),
    height: cx(88),
    borderRadius: cx(5),
    alignItems: 'center',
    justifyContent: 'center',
    // marginHorizontal: cx(5.5),
    // marginVertical: cx(5.5),
    // position: 'relative',
    // elevation: 3,
    // backgroundColor: '#FFFFFF',
  },
  recipTitle: {
    width: cx(142),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // backgroundColor: 'red',
  },
  // line: {
  //   width: cx(1),
  //   height: cx(12),
  //   marginHorizontal: cx(15),
  //   backgroundColor: 'rgba(151,151,151,0.5)',
  // },
  // lsitTextAll: {
  //   width: cx(308),
  //   flexDirection: 'row',
  //   // alignItems: 'center',
  //   marginTop: cx(14),
  // },
  // textlineAll: {
  //   width: cx(285),
  //   marginLeft: cx(10),
  //   flexDirection: 'row',
  //   flexWrap: 'wrap',
  //   alignItems: 'center',
  //   // backgroundColor:
  // },
  addcustm: {
    width: cx(170),
    height: cx(88),
    borderRadius: cx(5),
    marginHorizontal: cx(5.5),
    marginVertical: cx(5.5),
  },
  addcustBtn: {
    width: cx(170),
    height: cx(88),
    borderRadius: cx(5),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  // addBtnMin: {
  //   minWidth: cx(150),
  //   height: cx(30),
  //   borderRadius: cx(15),
  //   alignItems: 'center',
  //   justifyContent: 'center',
  //   backgroundColor: '#FFFFFF',
  //   // borderColor: 'rgba(0,0,0,0.12)',
  //   // borderWidth: cx(1),
  //   // borderStyle: 'solid',
  //   paddingHorizontal: cx(15),
  //   flexDirection: 'row',
  //   // marginTop: cx(9),
  //   marginBottom: cx(20),
  // },
  addIconImgStyle: {
    width: cx(12),
    height: cx(12),
    tintColor: '#FFFFFF',
    marginRight: cx(8),
  },
  eidtTextStyle: {
    fontSize: cx(13),
    color: '#FFFFFF',
    fontWeight: '500',
  },
  editShowBg: {
    position: 'absolute',
    width: cx(70),
    height: cx(102),
    right: cx(8),
    top: cx(38),
    zIndex: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  eidtBtn: {
    width: cx(62),
    height: cx(44),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ dpState, devInfo, recipData, localDpState }: RootStateType) => ({
  schema: devInfo.schema as PanelInfo.DpSchema,
  devInfo,
  dpState,
  recipDataCloud: recipData.recipDataCloud,
  customSelectID: recipData.customSelectID,
  diyMode: localDpState[Dp.diy_mode],
  dpSwitch: dpState[Dp.dpSwitch],
});
export default connect(mapStateToProps)(CustomModeLayout);
