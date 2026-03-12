export enum CooKStatus {
    STANDBY = 'standby',
    WAIT = 'wait',
    RESERVATION = 'reservation',
    COOKING = 'cooking',
    CANCEL = 'cancel',
    DONE = 'done',
    PAUSE = 'pause',
    PREHEATING = 'preheating',
    PREAHEAT_WARMING = 'preheat_warming',
}

export enum MicroAssistedEnum {
    None = 'none',
    Low = '100W',
    Middle = '200W',
    High = '300W',
}
export enum RecipeTimeModalType {
    Mirco = 'mirco',
    Normal = 'normal',
}
/**humitity 类型 */
export enum HumidityAssistEnum {
    /**无 */
    none = 'none',
    /**低湿 */
    low = 'low',
    /**中湿 */
    middle = 'middle',
    /**高湿 */
    high = 'high',
}
export enum HurricaneAssistedEnum {
    Off = 'off',
    On = 'on',
}