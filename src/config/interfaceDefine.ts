interface ContextProps {
    fromType?: 'home' | 'nfc' | 'qr_recipe' | 'recipe_cook',
    token?: string,
    clientId?: string,
    ciotPid?: string,
    ciotDid?: string,
    tuyaPid?: string,
    tuyaDid?: string,
    userName?: string,
    userId?: string,
    extra?: any,
    appVersion?: string
    env?: 'dev' | 'uat' | 'prod'

}
interface RouterProps {
    uri: string;
    params: any;
}
interface ConfigProps {
}
export interface ExtraInfoProps {
    context: ContextProps;
    router: RouterProps;
    config: ConfigProps;
}