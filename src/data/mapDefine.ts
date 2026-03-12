import { HumidityAssistEnum, HurricaneAssistedEnum, MicroAssistedEnum } from "./enum";

/**蒸汽辅助值匹配 */
export const humitityValueMap: Record<string, string> = {
    [HumidityAssistEnum.none]: '00',
    [HumidityAssistEnum.low]: '01',
    [HumidityAssistEnum.middle]: '02',
    [HumidityAssistEnum.high]: '03',
}
/**微波辅助值匹配 */
export const microValueMap: Record<string, string> = {
    [MicroAssistedEnum.None]: '00',
    [MicroAssistedEnum.Low]: '01',
    [MicroAssistedEnum.Middle]: '02',
    [MicroAssistedEnum.High]: '03',
}
/**飓风Plus辅助值匹配 */
export const hurricaneValueMap: Record<string, string> = {
    [HurricaneAssistedEnum.Off]: '00',
    [HurricaneAssistedEnum.On]: '01',
}
/**蒸汽辅助值匹配文本 */
export const humitityTextMap: Record<string, string> = {
    '0': HumidityAssistEnum.none,
    '1': HumidityAssistEnum.low,
    '2': HumidityAssistEnum.middle,
    '3': HumidityAssistEnum.high,
}
/**微波辅助值匹配文本 */
export const microTextMap: Record<string, string> = {
    '0': MicroAssistedEnum.None,
    '1': MicroAssistedEnum.Low,
    '2': MicroAssistedEnum.Middle,
    '3': MicroAssistedEnum.High,

}
/**飓风Plus辅助值匹配文本 */
export const hurricaneTextMap: Record<string, string> = {
    '0': HurricaneAssistedEnum.Off,
    '1': HurricaneAssistedEnum.On,
}