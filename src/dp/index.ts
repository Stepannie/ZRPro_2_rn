const Dp = {
  probe_status: 'probe_status',
  probe_temp: 'probe_temp',
  humidity: 'humidity',
  weight: 'weight',
  dpNoMode: 'no', // 未选中 模式的值 非 dp 点

  dpSwitch: 'switch',
  start: 'start',
  cook_temperature: 'cook_temperature',
  temp_current: 'temp_current',
  appointment_time: 'appointment_time',
  cook_time: 'cook_time',
  remain_time: 'remain_time',
  fault: 'fault',
  rag_lock: 'rag_lock',
  cook_status: 'cook_status',
  lamp: 'lamp',
  cook_end_date: 'cook_end_date', // 预约烹饪结束日期
  all_mode: 'all_mode',
  // recipe_mode: 'recipe_mode',
  diy_mode: 'diy_mode',
  cloud_menu_id: 'cloud_menu_id',
  up_temp: 'up_temp',
  down_temp: 'down_temp',
  micro_output_power: 'micro_output_power', // 微波输出功率
  invertor_error: 'invertor_error',
  dpDiyMode: '20', // 自定义模式【用户】 非 dp 点
  dpDiyDevice: '37', // 自定义模式【设备】 非 dp 点
  dpRecipCloudMode: '36', // 云菜谱模式 非 dp 点
  dpRecipMode: '18', // 本地菜谱模式 非dp 点
  dpDescaling: '35', // 除垢模式 非 dp 点
  dpDrying: '32', // 烘干模式 非 dp 点
  dpDeodorize: '31', // 除味模式 非 dp 点
  dpThaw: '27', // 解冻模式 非 dp 点
  dpIndependent: '6', // 独立烘培模式 非 dp 点
  dpOneBread: '26', // 独立烘培模式 非 dp 点
  dpBakeTopBottom: '5', // 上下烤模式 非 dp 点
  dpFermentation: '28', // 发酵模式 非 dp 点
  dpQuickSteamMode: '1', // 快速蒸 非 dp 点
  dpMicrowave: '13', // 微波模式 非 dp 点
  dpMicrowaveSteam: '14', // 微蒸模式 非 dp 点
  dpMMicrowaveRoast: '15', // 微烤模式 非 dp 点
  dpMicrowaveFry: '16', // 微炸模式 非 dp 点
  dpMicrowaveStrew: '17', // 微炖模式 非 dp 点
  dpMicrowaveBaking: '19', // 微焗模式 非 dp 点
  preheat_setup: 'preheat_setup',
  hurricane_roasted: 'hurricane_roasted',
  micro_switch: 'micro_switch',   //微波开关
  micro_assisted: 'micro_assisted', //微波辅助
  remind: 'remind',   //异常提醒
  menu_id: 'cloud_menu_id', // 菜谱ID
  // recipeTime: 'recipe_time',  // 调整后的菜谱时间
};

export default Dp;
