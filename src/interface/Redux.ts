import { PanelInfo } from '@/interface/PanelInfo';

export interface RootStateType {
  dpState: PanelInfo.DpState;
  devInfo: PanelInfo.DevInfo;
  recipData?: any;
  localDpState?: any;
  extraInfo?: any;
}
