import { ScrollView, StyleSheet, View, Text, Image, ImageBackground, TouchableOpacity, Dimensions, ActivityIndicator, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import React, { useEffect, useState, Component } from 'react';
import WebView from 'react-native-webview';
import { HomePropsType, RangeHoodPropsType, RangeHoodStateType } from '@/pages/interface';
import { RootStateType } from '@/interface/Redux';
import { PanelInfo } from '@/interface/PanelInfo';
import Dp from '@/dp';
import { connect } from 'react-redux';

// import { useSelector } from '@models';

class Instructions extends Component<any, any> {
    constructor(props: RangeHoodPropsType) {
        super(props);
        this.state = {
            timestamp: this.getInitialTimestamp() // 初始化时间戳
        };
    }
    private getInitialTimestamp = () => {
        return this.props.devInfo?.productId ? new Date().getTime() : 0;
    };
    // 仅在 productId 变化时更新 timestamp（安全的 props 变化处理）
    componentDidUpdate(prevProps: RangeHoodPropsType) {
        const prevProductId = prevProps.devInfo?.productId;
        const currentProductId = this.props.devInfo?.productId;

        // 只有当 productId 真正变化时，才更新时间戳（触发 URL 变化）
        if (prevProductId !== currentProductId) {
            this.setState({ timestamp: new Date().getTime() });
        }
    }
    // 核心：严格控制更新时机，仅在 productId 变化时允许重渲染
    shouldComponentUpdate(nextProps: RangeHoodPropsType, nextState: { timestamp: number }) {
        const currentProductId = this.props.devInfo?.productId;
        const nextProductId = nextProps.devInfo?.productId;

        // 只有两种情况允许更新：
        // 1. productId 发生变化
        // 2. timestamp 发生变化（由 productId 变化触发）
        return currentProductId !== nextProductId || this.state.timestamp !== nextState.timestamp;
    }
    // const pfdUrl = `https://oss.casdon.com.cn/manual/index.html?id=${devInfo.productId}&time=${new Date().getTime()}`;
    render(): JSX.Element {
        const { devInfo } = this.props;
        const { timestamp } = this.state;
        const productId = devInfo?.productId;
        // const pfdUrl = `https://oss.casdon.com.cn/manual/index.html?id=KD1061CTR-A3&time=${new Date().getTime()}`;
        const pfdUrl = `https://oss.casdon.com.cn/manual/index.html?id=${productId}&time=${timestamp}`;
        // const pfdUrl = `https://api.casdon.cloud/clink?pid=${productId}&c=ciot&mod=manual`;
        // const pfdUrl = `https://cn.bing.com/`;
        return (
            <View style={styles.webview}>
                <View style={styles.container}>
                    <WebView
                        source={{ uri: pfdUrl }}
                        style={styles.webview}
                        scalesPageToFit={true} // 使页面适应屏幕
                        javaScriptEnabled={true}
                        startInLoadingState={true}
                        allowsFullscreenVideo={true} // 确保可以全屏
                        onHttpError={(syntheticEvent) => {
                            const { nativeEvent } = syntheticEvent;
                            console.warn('HTTP Error: ', nativeEvent);
                        }}
                        onError={(syntheticEvent) => {
                            const { nativeEvent } = syntheticEvent;
                            console.warn('WebView Error: ', nativeEvent);
                        }}
                    />
                </View>
            </View>
        );
    }
};
const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',

    },
    loader: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -25 }, { translateY: -25 }],
    },
    webview: {
        flex: 1,
    },
});
const mapStateToProps = ({ dpState, devInfo }: RootStateType) => ({
    schema: devInfo.schema as PanelInfo.DpSchema,
    devInfo,
    dpState,
    dpSwitch: dpState[Dp.dpSwitch],
});
export default connect(mapStateToProps)(Instructions);