const modeData = {
  1: {
    mins: [[50, 50], 1],
    maxs: [[230, 230], 10800],
    step: [[10, 10], 1],
    values: [[180, 180], 1200],
    type: ['towTemp', 'HMS'],
  },
  2: {
    mins: [120, 1],
    maxs: [230, 10800],
    step: [10, 1],
    values: [200, 1200],
    type: ['temp', 'HMS'],
  },
  3: {
    mins: [120, 1],
    maxs: [230, 10800],
    step: [10, 1],
    values: [200, 1200],
    type: ['temp', 'HMS'],
  },
  9: {
    mins: [100, 1],
    maxs: [1000, 10800],
    step: [100, 1],
    values: [1000, 0],
    type: ['power', 'HMS'],
  },
  10: {
    mins: [35, 1],
    maxs: [45, 86400],
    step: [1, 1],
    values: [35, 0],
    type: ['temp', 'HM'],
  },
};

const getPickerData = (min: number, max: number, step: number, padNum: number) => {
  const pickerData = [] as any;
  for (let i = min; i < max; i += step) {
    pickerData.push({ value: i, label: padNum ? String(i).padStart(padNum) : `${i}` });
  }
};
