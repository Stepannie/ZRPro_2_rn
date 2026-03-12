import React, { Component } from 'react';
import { Modal, Picker, TYText } from 'tuya-panel-kit';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Radio from '@/radio';
import Strings from '@/i18n';
import { HurricaneList } from '@/data/listDefine';
import { HurricaneAssistedEnum } from '@/data/enum';

const { cx, width } = Radio;
const pickerBoxWidth = cx(180);

/**飓风Plus辅助设置Modal */
interface HurricaneAssistModalPropsType {
    selectValue?: string; // 改为可选，避免强制传值导致父组件未传时报错
    visible: boolean;
    onConfirm: (val: string) => void;
    onCancel: () => void;
    onMaskPress?: () => void;
}


class HurricaneAssistModal extends Component<
    HurricaneAssistModalPropsType, any
> {
    constructor(props: HurricaneAssistModalPropsType) {
        super(props);
        this.state = {
            hurricaneValue: props.selectValue,
        };
    }

    componentWillReceiveProps = (newProps: any) => {
        if (newProps.selectValue !== this.props.selectValue) {
            this.setState({ hurricaneValue: newProps.selectValue });
        }
    };

    render(): JSX.Element {
        // 修复4：添加render日志，确认组件是否被渲染
        const { onCancel, visible, onConfirm, onMaskPress } = this.props;
        const { hurricaneValue } = this.state;
        const handleConfirm = () => {
            onConfirm(hurricaneValue || HurricaneAssistedEnum?.Off);
        }

        const renderPickerContent = () => {
            if (!HurricaneList) {
                console.error('HurricaneList 为空，无法渲染Picker');
                return null;
            }
            return (
                <View
                    style={{
                        width: pickerBoxWidth,
                        height: cx(211),
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 999,
                    }}
                >
                    <Picker
                        style={{
                            width: pickerBoxWidth,
                            height: cx(211),
                            backgroundColor: 'transparent',
                        }}
                        itemStyle={{
                            width: pickerBoxWidth,
                            height: cx(211),
                            fontSize: cx(18),
                            color: '#000000',
                            fontWeight: '500',
                        }}
                        textSize={cx(18)}
                        itemTextColor="#000000"
                        fontWeight="500"
                        visibleItemCount={6}
                        selectedValue={hurricaneValue}
                        onValueChange={(val) => {
                            this.setState({ hurricaneValue: val.toString() });
                        }}
                    >
                        {HurricaneList.map((item) => (
                            <Picker.Item
                                key={item}
                                value={item}
                                label={Strings.getLang(`dsc_hurricane_${item}`, 'name')}
                            />
                        ))}
                    </Picker>
                </View>
            );
        };

        return (
            <Modal visible={visible}
                alignContainer="bottom"
                onMaskPress={() => {
                    if (onMaskPress) {
                        onMaskPress();
                    }
                }}
                transparent={true}>
                <View style={styles.container}>
                    <View style={styles.modalTitle}>
                        <TouchableOpacity style={styles.titleTextView} onPress={onCancel}>
                            <TYText
                                text={Strings.getLang('dsc_cancel', 'Cancel')}
                                style={{ color: '#666666', fontSize: cx(15) }}
                            />
                        </TouchableOpacity>
                        <View style={styles.titleTextView}>
                            <TYText
                                text={Strings.getLang('dsc_custom_list_hurricane')}
                                style={{ color: '#000000', fontSize: cx(17) }}
                            />
                        </View>
                        <TouchableOpacity
                            style={styles.titleTextView}
                            onPress={handleConfirm} // 调用类方法，避免重复定义
                        >
                            <TYText
                                text={'确定'}
                                style={{ color: '#2C81FF', fontSize: cx(15) }}
                            />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.pickerContainer}>
                        {renderPickerContent()}
                    </View>
                </View>
            </Modal>
        );
    }
}

const styles = StyleSheet.create({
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
    pickerContainer: {
        backgroundColor: '#FFFFFF',
        width,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: cx(32),
    },
});

export default HurricaneAssistModal;
