import React, { ReactElement } from "react"
import { View } from "react-native";

interface ShawRecContainerProp {
    width?: number,
    height?: number,
    elevation?: number,
    zIndex: number,
    children?: ReactElement,
    justifyContent?: any,
    alignItems?: any,
    marginTop?: number,
    borderRadius?: number,


}
const ShawRecContainer: React.FC<ShawRecContainerProp> = ({ width = 100, children, elevation = 99, zIndex = 99, justifyContent = 'center', alignItems = 'center', marginTop = 0, borderRadius = 10 }) => {
    return (
        <View style={{
            width: `${width}%`,
            backgroundColor: 'white',
            justifyContent: justifyContent,
            alignItems: alignItems,
            borderRadius: borderRadius,
            elevation: elevation,
            zIndex: zIndex,
            shadowColor: '#333',
            shadowOffset: { width: 1, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            marginTop: marginTop,
        }} >
            {children}
        </View>
    )
}
export default ShawRecContainer;
