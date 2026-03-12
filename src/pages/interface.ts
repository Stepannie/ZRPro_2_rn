import { BaseContainerPropsType } from '@/interface/PropsTypes';
import { PanelInfo } from '@/interface/PanelInfo';
import { ExtraInfoProps } from '@/config/interfaceDefine';

export interface HomePropsType extends BaseContainerPropsType {
  devInfo: PanelInfo.DevInfo;
  extraInfo: any;
  dpSwitch: boolean;
  fault: any;
  ragLock: boolean;
  rangehoodSwitch: boolean;
  remainTime: number;
  allMode: string;
  probeStatus: boolean;
  probeTemp: number;
  cookTime: number;
  status: string;
  appointmentTime: number;
  tempCurrent: number;
  remind: number;
  menuId: string;
  diyMode: string;
}

export interface HomeStateType {
  [stateKey: string]: any;
  nowTypes: string;
}

export interface HomeNavPropsType extends BaseContainerPropsType {
  rangehoodSwitch: boolean;
  dpSwitch: boolean;
  start: boolean;
  lamp: boolean;
  cookStatus: string;
  light: boolean;
  appointmentTime: number;
  ragLock: boolean;
  devInfo: PanelInfo.DevInfo;
  faultTip: () => void;
  customTip: () => void;
  modeTip: () => void;
  types: string;
  fault: number;
  allMode: string;
  customSelectID: number;
  cookTime: number;
  showTostTip: (val: any) => void;
  bottomRemindText: string;
  isShowBottomRemind: boolean;
  diyMode: string;
  menuId: string;
  extraInfo: ExtraInfoProps;
}

export interface HomeNavStateType {
  [stateKey: string]: any;
}
export interface SteamOvenPropsType extends BaseContainerPropsType {
  allMode: string;
  cookStatus: string;
  fault: number;
  showTostTip: (val: any) => void;
  devInfo: PanelInfo.DevInfo;
  remindArr: number[];
  menuId: string;
}

export interface SteamOvenStateType {
  [stateKey: string]: any;
}

export interface RangeHoodPropsType extends BaseContainerPropsType {
  fanSpeed: string;
  rangehoodSwitch: boolean;
  clean: string;
  fault: number;
  devInfo: PanelInfo.DevInfo;
}

export interface RangeHoodStateType {
  [stateKey: string]: any;
}
export interface RecipePropsType extends BaseContainerPropsType {
  devInfo: PanelInfo.DevInfo;
  // recipeMode: number;
  menuId: string;
}

export interface RecipeStateType {
  [stateKey: string]: any;
}

export interface CookModePropsType extends BaseContainerPropsType {
  dpState: PanelInfo.DpState;
  cookTime: number;
  cookTemperature: number;
  downTemp: number;
  upTemp: number;
  allMode: string;
  showTostTip: (val: any) => void;
  recipDataCloud?: any;
  dpSwitch: boolean;
  devInfo: PanelInfo.DevInfo;
  cookStatus: string;
  fault: number;
  remindArr: number[];
}

export interface CookModeStateType {
  [stateKey: string]: any;
}

export interface CustomModePropsType extends BaseContainerPropsType {
  recipDataCloud: any[];
  diyMode: string;
  customSelectID: number;
  showTostTip: (val: any) => void;
  devInfo: PanelInfo.DevInfo;
}

export interface CustomModeStateType {
  [stateKey: string]: any;
}

export interface CustomRecipChangePropsType extends BaseContainerPropsType {
  recipDataCloud: any[];
  devInfo: PanelInfo.DevInfo;
}

export interface CustomRecipChangeStateType {
  [stateKey: string]: any;
  recipName: string;
  recipData: any[];
}
export interface WorkingPropsType extends BaseContainerPropsType {
  recipeMode: number;
  remainTime: number;
  cookTemperature: number;
  cookTime: number;
  downTemp: number;
  upTemp: number;
  allMode: string;
  cookStatus: string;
  cookEndDate: string;
  diyMode: string;
  recipDataCloud: any[];
  appointmentTime: number;
  devInfo: PanelInfo.DevInfo;
  menuId: string;
  extraInfo: ExtraInfoProps;
}

export interface WorkingStateType {
  [stateKey: string]: any;
}
