import { HumidityEnumCiotValue, HumidityEnumTuyaValue } from "./enumDefine";

export const HumidityMapValue = {
    [HumidityEnumCiotValue.None]: [HumidityEnumTuyaValue.None],
    [HumidityEnumCiotValue.Low]: [HumidityEnumTuyaValue.Low],
    [HumidityEnumCiotValue.Middle]: [HumidityEnumTuyaValue.Middle],
    [HumidityEnumCiotValue.High]: [HumidityEnumTuyaValue.High],
}