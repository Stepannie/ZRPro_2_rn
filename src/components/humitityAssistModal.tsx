import React, { Component } from 'react';
import { Modal, Picker, TYText, Utils } from 'tuya-panel-kit';
import ReservaTionBody from './ReservaTionBody';
import { ImageStyle, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';
import Radio from '@/radio';
import Strings from '@/i18n';
import modeConfig from '@/data/modeConfig';
import { HumitityList } from '@/data/listDefine';
const { cx, cy, width } = Radio;
const pickerBoxWidth = cx(180);

interface HumitityAssistModalPropsType {
    selectValue: string;
    visible: boolean;
    onConfirm: (val: any) => void;
    onCancel: () => void;
}

class HumitityAssistModal extends Component<HumitityAssistModalPropsType, any> {
    constructor(props: HumitityAssistModalPropsType) {
        super(props);
        this.state = {
            humidityValue: props.selectValue,
        };
    }
    componentWillReceiveProps = (newProps: any) => {
        if (newProps.selectValue !== this.props.selectValue) {
            this.setState({ humidityValue: newProps.selectValue });
        }
    };
    render(): JSX.Element {
        const { onCancel, onConfirm, visible, selectValue } = this.props;
        const { humidityValue } = this.state;
        // console.log('selectValue', selectValue);
        const renderPickerContent = () => {
            let pickDataAll = [];
            pickDataAll.push(
                {
                    code: 'humitity',
                    value: selectValue,
                    pickData: HumitityList,
                },
            );
            const dataLong = pickDataAll.length;
            return pickDataAll.map((item: any, index: number) => {
                const { code, value, pickData } = item;
                return (
                    <View
                        key={code}
                        style={{
                            width: pickerBoxWidth / dataLong,
                            height: cx(211),
                            position: 'relative',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 999,
                        }}
                    >
                        <Picker
                            style={{
                                width: pickerBoxWidth / dataLong,
                                height: cx(211),
                                backgroundColor: 'transparent',
                            }}
                            itemStyle={{
                                width: pickerBoxWidth / dataLong,
                                height: cx(211),
                                fontSize: cx(18),
                                color: '#000000',
                                fontWeight: '500',
                                backgroundColor: 'transparent',
                            }}
                            textSize={cx(18)}
                            itemTextColor="#000000"
                            fontWeight="500"
                            visibleItemCount={6}
                            selectedValue={value}
                            onValueChange={(val) => {
                                this.setState({
                                    humidityValue: val,
                                });
                            }}
                        >
                            {pickData.map((items: any) => (
                                <Picker.Item key={items} value={items} label={Strings.getLang(`dsc_humidity_${items}`, 'name')} />
                            ))}
                        </Picker>
                    </View>
                );
            })
        };
        const handleConfirm = () => {
            onConfirm(humidityValue);
        }

        return (
            <Modal visible={visible} alignContainer="bottom" transparent={true} >
                <View style={styles.container}>
                    <View style={styles.modalTitle}>
                        <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
                            <TYText
                                text={Strings.getLang('dsc_cancel', 'Cancel')}
                                style={{ color: '#666666', fontSize: cx(15) }}
                            />
                        </TouchableOpacity>
                        <View style={styles.titleTextView}>
                            <TYText text={Strings.getLang('dsc_custom_list_humidity')} style={{ color: '#000000', fontSize: cx(17) }} />
                        </View>
                        <TouchableOpacity style={styles.titleTextView}
                            onPress={handleConfirm}>
                            <TYText
                                text={'确定'}
                                style={{ color: '#2C81FF', fontSize: cx(15) }}
                            />
                        </TouchableOpacity>
                    </View>
                    <View
                        style={{
                            backgroundColor: '#FFFFFF',
                            width,
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexDirection: 'row',
                            paddingBottom: cx(32),
                        }}
                    >
                        {renderPickerContent()}
                    </View>
                </View>
            </Modal>
        );
    }
}

const styles = StyleSheet.create<{ [key: string]: ViewStyle | TextStyle | ImageStyle }>({
    container: {
        width,
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: cx(30),
        borderTopRightRadius: cx(30),
    },

    modalTitle: {
        width,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: cx(22),
    },

    titleTextView: {
        width: cx(80),
        alignItems: 'center',
        justifyContent: 'center',
    },
    pickerContanier: {
        height: cx(196),
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pickerItemStyle: {
        height: cx(196),
        fontSize: cx(18),
        color: '#000000',
    },
    pickerAll: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    labelUnit: {
        width: cx(120),
        position: 'absolute',
        textAlign: 'right',
        fontSize: cx(18),
        color: '#000000',
    },
});
export default HumitityAssistModal;
