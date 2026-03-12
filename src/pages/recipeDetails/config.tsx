import Images from '@/asset';
import Strings from '@/i18n';
/**
 * ******说明***********
 * 此为菜谱详情的数据
 * 以第一个菜谱为举例
 * menu1 这个是代表第一个菜谱 menu2 这个是第二个菜谱以此类推
 * 后面的数字表示菜谱id
 *
 * 以下是属性说明
 * titleImg 这个是图片 这个你们不需要动
 * titleText 这个是菜谱名称，可以进行修改
 * foods 这个是材料
 * 材料中的属性
 * foodname 材料名称
 * weightValue 材料数量和单位
 * cookStep 这个是步骤属性
 * stepText 步骤文字
 *
 * 举例：
 * 目前需要修改 菜谱 1 的数据
 * 菜谱1 需要修改的地方为
 * 1. 更换图片
 * 2. 更换菜谱名称
 * 3. 更换材料和增加材料数量
 * 4. 更换步骤文字和减少步骤
 *
 * 修改过程
 * 1. 图片更换由面板进行更换，你们可以不用动这个地方
 * 2. 修改菜谱名称首先 找到菜谱 1 ----> menu1 然后找到名称的属性
 *    titleText ，找到后对它进行修改，修改后如下
 *    titleText: Strings.getLang('dsc_recip_title_1', 'name'),-----
 *    ------->titleText:'清蒸大包子'，这个就修改好了的名称，或这个不动
 *    对多语言进行修改 词条 'dsc_recip_title_1',
 *
 */

// 早餐鸡蛋杯	3D热风	180°C	15分钟
const menu1 = {
  titleImg: Images.menuTitleImg1,
  titleText: Strings.getLang('dsc_recip_title_1', 'name'),
  foods: [
    {
      foodname: '吐司',
      weightValue: '4片',
    },
    {
      foodname: '培根',
      weightValue: '4片',
    },
    {
      foodname: '鸡蛋',
      weightValue: '4个',
    },
    {
      foodname: '芝士碎',
      weightValue: '适量',
    },
    {
      foodname: '番茄酱',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '吐司去四边，用擀面杖压成薄片，四边中间各切一刀；',
    },
    {
      stepText: '折叠放入纸杯，刷上番茄酱；',
    },
    {
      stepText: '培根对半切成条状，横竖各放一条，再磕入一颗鸡蛋，撒上芝士碎；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将食物放在网架，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 元气杂粮蒸	健康蒸	100°C	30分钟
const menu2 = {
  titleImg: Images.menuTitleImg2,
  titleText: Strings.getLang('dsc_recip_title_2', 'name'),
  foods: [
    {
      foodname: '红薯',
      weightValue: '300克',
    },
    {
      foodname: '紫薯',
      weightValue: '200克',
    },
    {
      foodname: '玉米',
      weightValue: '200克',
    },
    {
      foodname: '花生',
      weightValue: '200克',
    },
    {
      foodname: '山药',
      weightValue: '200克',
    },
  ],
  cookStep: [
    {
      stepText: '将以上食材清洗干净，去皮切成块状；',
    },
    {
      stepText: '放入蒸笼里，摆放整齐，将蒸笼放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后即可取出享用。',
    },
  ],
};
// 牛奶燕麦粥	中火	500W	4分钟
const menu3 = {
  titleImg: Images.menuTitleImg3,
  titleText: Strings.getLang('dsc_recip_title_3', 'name'),
  foods: [
    {
      foodname: '燕麦片',
      weightValue: '50克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '300克',
    },
    {
      foodname: '红枣',
      weightValue: '10克',
    },
    {
      foodname: '细砂糖',
      weightValue: '7克',
    },
    {
      foodname: '枸杞',
      weightValue: '2克',
    },
  ],
  cookStep: [
    {
      stepText: '红枣、枸杞洗净，红枣去核切成条状；',
    },
    {
      stepText:
        '准备一个炖盅，加入燕麦片、纯牛奶、枸杞和红枣（不加盖），放入机器底层网架中心位置；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 快手酱香饼	空气炸	220°C	10分钟
const menu4 = {
  titleImg: Images.menuTitleImg4,
  titleText: Strings.getLang('dsc_recip_title_4', 'name'),
  foods: [
    {
      foodname: '原味手抓饼',
      weightValue: '3张',
    },
    {
      foodname: '葱花',
      weightValue: '适量',
    },
    {
      foodname: '熟白芝麻',
      weightValue: '适量',
    },
    {
      foodname: '洋葱',
      weightValue: '50克',
    },
    {
      foodname: '大蒜',
      weightValue: '50克',
    },
    {
      foodname: '豆瓣酱',
      weightValue: '1勺',
    },
    {
      foodname: '黄豆酱',
      weightValue: '1勺',
    },
    {
      foodname: '番茄酱',
      weightValue: '1勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '白糖',
      weightValue: '1勺',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '1勺',
    },
    {
      foodname: '五香粉',
      weightValue: '半勺',
    },
    {
      foodname: '鸡精',
      weightValue: '半勺',
    },
    {
      foodname: '清水',
      weightValue: '100克',
    },
  ],
  cookStep: [
    {
      stepText: '酱汁：准备上述调料，混合均匀；',
    },
    {
      stepText: '洋葱和大蒜切碎，倒入热油锅炒香，再倒入酱汁，炒至浓稠待用，将手抓饼平铺在烤盘里；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束取出，两面刷上酱汁，撒上熟白芝麻和葱花，切成小块即可享用。',
    },
  ],
};
// 芝士烤饭团	3D热风	180°C	10分钟
const menu5 = {
  titleImg: Images.menuTitleImg5,
  titleText: Strings.getLang('dsc_recip_title_5', 'name'),
  foods: [
    {
      foodname: '米饭',
      weightValue: '300克',
    },
    {
      foodname: '罐头玉米粒',
      weightValue: '50克',
    },
    {
      foodname: '火腿粒',
      weightValue: '100克',
    },
    {
      foodname: '海苔肉松',
      weightValue: '50克',
    },
    {
      foodname: '芝士片',
      weightValue: '2片',
    },
    {
      foodname: '生抽',
      weightValue: '1勺',
    },
    {
      foodname: '番茄酱',
      weightValue: '适量',
    },
    {
      foodname: '沙拉酱',
      weightValue: '适量',
    },
    {
      foodname: '黑芝麻',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '准备一碗米饭，加入玉米粒、火腿粒、海苔肉松、生抽，拌均匀；',
    },
    {
      stepText: '芝士片一切四，待用；',
    },
    {
      stepText: '准备一个圆碗，铺入保鲜膜，加入80克米饭，收口包成小圆球定型30分钟；',
    },
    {
      stepText:
        '拆掉保鲜膜，将饭团放在铺有油纸的烤盘里，每个饭团放上一片芝士片，挤上番茄酱和沙拉酱，撒少许黑芝麻；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 家常酿豆腐	高温蒸	120°C	15分钟
const menu6 = {
  titleImg: Images.menuTitleImg6,
  titleText: Strings.getLang('dsc_recip_title_6', 'name'),
  foods: [
    {
      foodname: '嫩豆腐',
      weightValue: '500克',
    },
    {
      foodname: '肉末',
      weightValue: '200克',
    },
    {
      foodname: '蛋黄',
      weightValue: '1个',
    },
    {
      foodname: '红葱头',
      weightValue: '几颗',
    },
    {
      foodname: '香葱',
      weightValue: '1颗',
    },
    {
      foodname: '虾米',
      weightValue: '20克（可不加)',
    },
    {
      title: '肉末调味',
    },
    {
      foodname: '胡椒粉',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '10克',
    },
    {
      foodname: '生粉',
      weightValue: '10克',
    },
    {
      foodname: '清水',
      weightValue: '10克',
    },
    {
      title: '酱汁',
    },
    {
      foodname: '辣椒酱',
      weightValue: '适量',
    },
    {
      foodname: '鱼露',
      weightValue: '适量',
    },
    {
      foodname: '胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '生抽',
      weightValue: '15克',
    },
    {
      foodname: '清水',
      weightValue: '30克',
    },
  ],
  cookStep: [
    {
      stepText:
        '红葱头、香葱头和虾米混合切碎，倒入肉末，加入胡椒粉、盐、生粉搅匀，再加入清水搅拌上劲；',
    },
    {
      stepText: '豆腐切成1.5-2厘米厚的块状，中间用勺子挖个洞出来，放入肉末压平，抹上一层蛋黄液；',
    },
    {
      stepText: '酿好的豆腐，放入不粘锅，将酿肉的那面小火煎至金黄即可；',
    },
    {
      stepText: '准备一个沙煲，放入豆腐块，淋上调好的酱汁，放入蒸烤箱底层的网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出撒上葱花即可享用。',
    },
  ],
};
// 肉末烧豆角	高火	900w	3+5分钟
const menu7 = {
  titleImg: Images.menuTitleImg7,
  titleText: Strings.getLang('dsc_recip_title_7', 'name'),
  foods: [
    {
      foodname: '长豆角',
      weightValue: '250克',
    },
    {
      foodname: '肉末',
      weightValue: '200克',
    },
    {
      foodname: '干辣椒丝',
      weightValue: '5克',
    },
    {
      foodname: '小米辣',
      weightValue: '几颗',
    },
    {
      foodname: '红油',
      weightValue: '2勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
  ],
  cookStep: [
    {
      stepText: '肉末加入料酒、蚝油、红油拌制均匀腌制10分钟；',
    },
    {
      stepText: '长豆角切成段，泡下水装入碟子里，放入机器底层网架中心；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '第一段程序结束听到蜂鸣声取出，加入腌制好的肉末酱、干辣椒丝、小米辣拌匀，再放入微蒸烤箱继续工作至完成；',
    },
    {
      stepText: '烹饪结束取出食用。',
    },
  ],
};
// 美味清蒸鱼	健康蒸	100°C	15分钟
const menu8 = {
  titleImg: Images.menuTitleImg8,
  titleText: Strings.getLang('dsc_recip_title_8', 'name'),
  foods: [
    {
      foodname: '鲈鱼',
      weightValue: '1条（500克）',
    },
    {
      foodname: '葱',
      weightValue: '适量',
    },
    {
      foodname: '姜',
      weightValue: '适量',
    },
    {
      foodname: '红辣椒',
      weightValue: '适量',
    },
    {
      foodname: '料酒',
      weightValue: '适量',
    },
    {
      foodname: '蒸鱼豉油',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '准备好葱丝、姜丝、红辣椒丝，泡在水里备用；',
    },
    {
      stepText: '鲈鱼处理干净，两面划刀，加入姜片、大葱段、料酒腌制10分钟；',
    },
    {
      stepText:
        '将腌制好的鲈鱼放入机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束后取出鲈鱼，并倒掉蒸鱼多余的汤汁，同时取出蒸熟的姜片和大葱；',
    },
    {
      stepText:
        '最后把切好的姜丝、辣椒丝、葱丝放在鱼身上，淋上热油激发出香味，再淋上蒸鱼豉油汁即可。',
    },
  ],
};
// 蒜蓉粉丝虾	健康蒸	100°C	12分钟
const menu9 = {
  titleImg: Images.menuTitleImg9,
  titleText: Strings.getLang('dsc_recip_title_9', 'name'),
  foods: [
    {
      foodname: '基围虾',
      weightValue: '250克',
    },
    {
      foodname: '粉丝',
      weightValue: '100克',
    },
    {
      foodname: '蒜末',
      weightValue: '30克',
    },
    {
      foodname: '小米辣',
      weightValue: '2个',
    },
    {
      foodname: '香葱',
      weightValue: '1根',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
    {
      foodname: '糖',
      weightValue: '少许',
    },
    {
      foodname: '胡椒粉',
      weightValue: '少许',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '生抽',
      weightValue: '1勺',
    },
    {
      foodname: '食用油',
      weightValue: '20克',
    },
  ],
  cookStep: [
    {
      stepText: '粉丝加入清水，提前泡制20分钟，小米辣、香葱切粒备用；',
    },
    {
      stepText: '虾去头去壳，处理干净对半切开；',
    },
    {
      stepText: '调制蒜蓉酱：蒜末中加入盐、糖、蚝油、胡椒粉、生抽混匀，淋上热油拌制均匀；',
    },
    {
      stepText:
        '泡好的粉丝沥干水分，铺入浅盘里，再摆上处理好的虾，铺上蒜蓉酱，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束后取出，撒上小米辣和葱花，淋上蒸鱼豉油和热油即可。',
    },
  ],
};
// 土豆炖排骨	高火	700w	20分钟
const menu10 = {
  titleImg: Images.menuTitleImg10,
  titleText: Strings.getLang('dsc_recip_title_10', 'name'),
  foods: [
    {
      foodname: '排骨',
      weightValue: '400克',
    },
    {
      foodname: '土豆',
      weightValue: '300克',
    },
    {
      foodname: '小葱',
      weightValue: '1根',
    },
    {
      foodname: '花椒粒',
      weightValue: '20粒',
    },
    {
      foodname: '干辣椒',
      weightValue: '6个',
    },
    {
      foodname: '八角',
      weightValue: '2个',
    },
    {
      foodname: '食盐',
      weightValue: '1勺',
    },
    {
      foodname: '老抽',
      weightValue: '1勺',
    },
    {
      foodname: '料酒',
      weightValue: '2勺',
    },
    {
      foodname: '豆瓣酱',
      weightValue: '2勺',
    },
    {
      foodname: '植物油',
      weightValue: '2勺',
    },
    {
      foodname: '清水',
      weightValue: '200克',
    },
  ],
  cookStep: [
    {
      stepText: '排骨泡出血水，洗净沥干，加入全部调料拌匀腌制10分钟；',
    },
    {
      stepText: '土豆去皮切块，小葱切葱花备用；',
    },
    {
      stepText: '腌制好的排骨加入土豆块拌匀放入炖碗里，倒入清水，放入机器底层网架中心位置；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出，撒上葱花即可享用。',
    },
  ],
};
// 沙茶焗猪肝
const menu11 = {
  titleImg: Images.menuTitleImg11,
  titleText: Strings.getLang('dsc_recip_title_11', 'name'),
  foods: [
    {
      foodname: '猪肝',
      weightValue: '200克',
    },
    {
      foodname: '蒜粒',
      weightValue: '20克',
    },
    {
      foodname: '生姜',
      weightValue: '几片',
    },
    {
      foodname: '青红辣椒',
      weightValue: '各1根',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '食用油',
      weightValue: '1小勺',
    },
    {
      foodname: '白醋',
      weightValue: '2勺',
    },
    {
      foodname: '沙茶酱、玉米淀粉',
      weightValue: '各1勺',
    },
    {
      foodname: '生抽、食用油',
      weightValue: '各2勺',
    },
  ],
  cookStep: [
    {
      stepText:
        '猪肝厚切成片，放入1小勺盐、2勺白醋，倒入清水（没过猪肝），浸泡30分钟后洗净控干水分；',
    },
    {
      stepText: '选择对应的智能菜谱，点按一键烹饪，砂锅放入蒸烤箱一同预热；',
    },
    {
      stepText: '猪肝片加入1勺沙茶酱，2勺生抽、1勺玉米淀粉，1勺食用油，抓拌均匀腌制10分钟；',
    },
    {
      stepText:
        '预热好的砂锅，倒入一勺食用油，蒜粒和姜片打底，倒入猪肝，表面放上青红椒段，放入预热好的蒸烤箱中层（搭配网架使用），烹饪结束放上葱段焖2分钟即可。',
    },
  ],
};
// 萝卜丝蒸牛肉
const menu12 = {
  titleImg: Images.menuTitleImg12,
  titleText: Strings.getLang('dsc_recip_title_12', 'name'),
  foods: [
    {
      foodname: '牛肉末',
      weightValue: '200克',
    },
    {
      foodname: '白萝卜',
      weightValue: '300克',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '盐',
      weightValue: '2克',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '老抽、胡椒粉',
      weightValue: '各1/2勺',
    },
    {
      foodname: '黄酒、食用油',
      weightValue: '各1勺',
    },
  ],
  cookStep: [
    {
      stepText: '牛肉末加入盐、老抽、生抽、黄酒、胡椒粉，拌制均匀，最后加入一勺油；',
    },
    {
      stepText: '萝卜切成丝，加入盐腌制10分钟，挤出汁水',
    },
    {
      stepText: '准备一个蒸碗，萝卜丝打底，再放上肉末；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出撒上葱花。',
    },
  ],
};
// 清蒸双脆
const menu13 = {
  titleImg: Images.menuTitleImg13,
  titleText: Strings.getLang('dsc_recip_title_13', 'name'),
  foods: [
    {
      foodname: '莴笋',
      weightValue: '300克',
    },
    {
      foodname: '山药',
      weightValue: '200克',
    },
    {
      foodname: '蒜末',
      weightValue: '5克',
    },
    {
      foodname: '香油',
      weightValue: '5克',
    },
    {
      foodname: '食用盐',
      weightValue: '2克',
    },
  ],
  cookStep: [
    {
      stepText: '莴笋去皮切成圆片，放入一勺盐拌匀，腌渍5分钟；',
    },
    {
      stepText: '山药切成薄片，泡入清水，清洗掉粘液；',
    },
    {
      stepText: '准备一个蒸碗或者蒸碟，山药片打底，再铺上莴笋片，加入蒜末，淋上香油；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出。',
    },
  ],
};
// 广式月饼	上下焙烤	180℃	5+15分钟
const menu14 = {
  titleImg: Images.menuTitleImg14,
  titleText: Strings.getLang('dsc_recip_title_14', 'name'),
  foods: [
    {
      foodname: '普通面粉（中筋）',
      weightValue: '200克',
    },
    {
      foodname: '月饼转化糖浆',
      weightValue: '150克',
    },
    {
      foodname: '花生油',
      weightValue: '50克',
    },
    {
      foodname: '枧水',
      weightValue: '3克',
    },
    {
      title: '蛋黄莲蓉馅',
    },
    {
      foodname: '鲜咸蛋黄',
      weightValue: '20个',
    },
    {
      foodname: '莲蓉馅',
      weightValue: '500克',
    },
    {
      title: '装饰蛋黄水',
    },
    {
      foodname: '蛋黄',
      weightValue: '1个',
    },
    {
      foodname: '清水',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText: '先制作月饼的饼皮，月饼糖浆中加入花生油和枧水，用蛋抽充分搅拌均匀；',
    },
    {
      stepText: '筛入面粉，揉到无干粉的状态就可以了，用保鲜膜包着冷藏醒面1 - 2小时；',
    },
    {
      stepText:
        '蛋黄倒入玉米油浸泡1小时，铺入烤盘，启动机器上下焙烤160­°C、7分钟，预热完成后将烤盘放入机器中层，烤制微微出油即可取出；',
    },
    {
      stepText: '蛋黄莲蓉馅：皮馅为15 - 20克：30 - 35克，将莲蓉馅料包入整颗蛋黄，大概30 - 35克；',
    },
    {
      stepText:
        '取15 - 20克饼皮，搓圆，压扁，包入一颗馅料，收好口，拍一层薄薄的面粉（防粘）， 然后刻模，把月饼轻轻推出模具，放在铺有油纸的烤盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText:
        '第一段程序结束听到蜂鸣声取出，晾凉刷蛋黄水，再放入机器烹饪至结束；刚烤好的月饼饼皮是软的，放凉之后会变硬，隔2 - 3天回油之后，饼皮变软后食用最佳。',
    },
  ],
};
// 宫廷桃酥	上下焙烤	170℃	18分钟
const menu15 = {
  titleImg: Images.menuTitleImg15,
  titleText: Strings.getLang('dsc_recip_title_15', 'name'),
  foods: [
    {
      foodname: '猪油',
      weightValue: '140克',
    },
    {
      foodname: '细砂糖',
      weightValue: '70克',
    },
    {
      foodname: '盐',
      weightValue: '2克',
    },
    {
      foodname: '蛋黄',
      weightValue: '40克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '170克',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '20克',
    },
    {
      foodname: '泡打粉',
      weightValue: '5克',
    },
    {
      foodname: '熟核桃碎',
      weightValue: '40克',
    },
    {
      foodname: '装饰蛋液',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '猪油、细砂糖、盐、蛋黄混合均匀；',
    },
    {
      stepText: '筛入泡打粉、玉米淀粉、低筋面粉翻拌成团，再加入核桃碎混合均匀；',
    },
    {
      stepText: '平均分成38克一个的小团按扁，放入铺有油纸的烤盘里；',
    },
    {
      stepText: '依次做好后中间用圆勺压一下，表面刷上一层蛋液，撒上黑芝麻；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '预热结束，打开炉门，将食物放入内腔中层烤盘，关上炉门继续烹饪；烹饪结束即可取出享用。',
    },
  ],
};
// 酥皮泡芙	上下焙烤	200°C /150°C	12分钟/30分钟
const menu16 = {
  titleImg: Images.menuTitleImg16,
  titleText: Strings.getLang('dsc_recip_title_16', 'name'),
  foods: [
    {
      title: '泡芙盖（酥皮）',
    },
    {
      foodname: '黄油',
      weightValue: '40克',
    },
    {
      foodname: '糖粉',
      weightValue: '25克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '45克',
    },
    {
      title: '泡芙部分',
    },
    {
      foodname: '纯牛奶',
      weightValue: '100克',
    },
    {
      foodname: '黄油',
      weightValue: '40克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '60克',
    },
    {
      foodname: '白糖',
      weightValue: '5克',
    },
    {
      foodname: '盐',
      weightValue: '1克',
    },
    {
      foodname: '鸡蛋（常温）',
      weightValue: '2个',
    },
    {
      title: '內馅',
    },
    {
      foodname: '淡奶油',
      weightValue: '200克',
    },
    {
      foodname: '细砂糖',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText:
        '泡芙盖：黄油提前软化加入糖粉拌至均匀，筛入低筋面粉，翻拌按压均匀，放在油纸上，盖上一层油纸擀成薄片，放入冰箱冷冻定型；',
    },
    {
      stepText:
        '泡芙体：将黄油和牛奶、白糖和盐小火加热至黄油融化煮开，转小火，加入过筛的低筋面粉，快速不停的搅拌至无干粉，继续加热1分钟左右，边加热边压拌面糊，至锅底有层粘膜即可（这一步是让面粉充分烫熟）；',
    },
    {
      stepText:
        '将面团糊转移至另一个盆里，凉至50 - 60℃，将蛋液分3 - 5次加入充分搅拌均匀，提起刮刀面糊呈4cm左右垂下的倒三角状即可（蛋液不一定使用完）；',
    },
    {
      stepText:
        '面糊装入裱花袋（裱花袋提前套上圆嘴），挤在铺好油纸的烤盘上，均匀间隔开的大小一致的圆形；',
    },
    {
      stepText: '将冻好的酥皮取出，用模具刻成圆形，盖在泡芙上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText:
        '烹饪结束取出放凉，淡奶油加入细砂糖用电动打蛋器打发至细腻浓稠状态装入裱花袋，挤入泡芙内即可。',
    },
  ],
  prompt: [{ title: '小贴士：' }, { promptText: '该配方量建议挤12 - 14个' }],
};
// Q弹麻薯	上下焙烤	150℃	35分钟
const menu17 = {
  titleImg: Images.menuTitleImg17,
  titleText: Strings.getLang('dsc_recip_title_17', 'name'),
  foods: [
    {
      foodname: '麻薯预拌粉',
      weightValue: '125克',
    },
    {
      foodname: '玉米油',
      weightValue: '20克',
    },
    {
      foodname: '蛋液',
      weightValue: '25克',
    },
    {
      foodname: '清水',
      weightValue: '60克',
    },
    {
      foodname: '蔓越莓干',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText: '清水、油、麻薯预拌粉、蛋液混合，然后用刮刀把它们按压均匀成一个面团；',
    },
    {
      stepText:
        '将面团放在硅胶垫揉搓（大概揉10分钟）至撑开面团表面光滑后，加入蔓越莓干碎，再揉均匀；',
    },
    {
      stepText: '分成25克一个的面团揉圆，放在铺有油纸的烤盘上，表面喷上水雾；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将食物放入内腔中层烤盘，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束焖2分钟取出。',
    },
  ],
};
// 焦糖布丁	3D热风+高湿	150°C	60分钟
const menu18 = {
  titleImg: Images.menuTitleImg18,
  titleText: Strings.getLang('dsc_recip_title_18', 'name'),
  foods: [
    {
      title: '焦糖',
    },
    {
      foodname: '细砂糖',
      weightValue: '40克',
    },
    {
      foodname: '清水',
      weightValue: '15克',
    },
    {
      title: '布丁体',
    },
    {
      foodname: '奶油奶酪',
      weightValue: '100克',
    },
    {
      foodname: '细砂糖',
      weightValue: '20克',
    },
    {
      foodname: '炼乳',
      weightValue: '60克',
    },
    {
      foodname: '鸡蛋',
      weightValue: '4个',
    },
    {
      foodname: '纯牛奶',
      weightValue: '200克',
    },
    {
      foodname: '淡奶油',
      weightValue: '100克',
    },
    {
      foodname: '香草精',
      weightValue: '2 - 3滴（可不加）',
    },
  ],
  cookStep: [
    {
      stepText:
        '制作焦糖：细砂糖和清水倒入奶锅里，小火加热（不要搅拌）至出现焦糖色关火，加入20克热水晃动均匀，倒入耐高温布丁杯里放凉备用；',
    },
    {
      stepText:
        '制作布丁体：奶油奶酪提前放置室温软化后，加入细砂糖、炼乳，搅拌至顺滑状态，分次加入4个鸡蛋液，每次搅拌均匀再加入下一个；',
    },
    {
      stepText:
        '再用熬制焦糖的锅加入纯牛奶和淡奶油，小火加热至边缘微微冒泡，边搅拌边加入奶酪鸡蛋液，搅拌均匀过筛两遍；',
    },
    {
      stepText:
        '轻轻倒入布丁杯里，8分满即可，放入烤盘盖上锡纸，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束后取出冷藏过夜，用小刀在杯子边缘划一圈，倒扣在盘子上，轻轻晃动脱模即可。',
    },
  ],
};
// 葡式蛋挞	立体烧烤	190°C	20分钟
const menu19 = {
  titleImg: Images.menuTitleImg19,
  titleText: Strings.getLang('dsc_recip_title_19', 'name'),
  foods: [
    {
      foodname: '蛋挞皮（直径7cm）',
      weightValue: '6 - 8个',
    },
    {
      foodname: '鸡蛋',
      weightValue: '2个',
    },
    {
      foodname: '细砂糖',
      weightValue: '25克',
    },
    {
      foodname: '淡奶油',
      weightValue: '50克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '60克',
    },
  ],
  cookStep: [
    {
      stepText: '鸡蛋打散加入细砂糖、纯牛奶和淡奶油，搅拌均匀，过筛一遍，筛入高量杯里；',
    },
    {
      stepText:
        '取出冷冻的蛋挞皮，均匀地摆在铺有油纸的的烤盘上，将蛋挞液依次倒入一个个蛋挞皮里8分满；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 鳕鱼披萨	底部热风	200°C	15分钟
const menu20 = {
  titleImg: Images.menuTitleImg20,
  titleText: Strings.getLang('dsc_recip_title_20', 'name'),
  foods: [
    {
      title: '披萨皮',
    },
    {
      foodname: '中筋面粉',
      weightValue: '150克',
    },
    {
      foodname: '橄榄油',
      weightValue: '10克',
    },
    {
      foodname: '酵母',
      weightValue: '2克',
    },
    {
      foodname: '盐',
      weightValue: ' 2克',
    },
    {
      foodname: '白糖',
      weightValue: '10克',
    },
    {
      foodname: '清水',
      weightValue: '80克',
    },
    {
      title: '披萨馅',
    },
    {
      foodname: '披萨酱',
      weightValue: '50克',
    },
    {
      foodname: '马苏里拉芝士碎',
      weightValue: '100克',
    },
    {
      foodname: '鳕鱼',
      weightValue: '100克',
    },
    {
      foodname: '玉米粒',
      weightValue: '60克',
    },
    {
      foodname: '洋葱',
      weightValue: '适量',
    },
    {
      foodname: '黄彩椒',
      weightValue: '1个',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText:
        '将所有原料倒入厨师机中，用中速搅拌成光滑的面团，面团取出放入玻璃碗里盖上保鲜膜发酵至2倍大；',
    },
    {
      stepText:
        '发酵好放入揉面垫，用手按压排气，再用擀面杖擀成比9寸模具大的中间薄四周厚的圆片，放入模具里与底部黏合按压紧实，多余的部分可裁掉，用叉子扎出密集的小孔；',
    },
    {
      stepText: '鳕鱼切成条状，加入少许白胡椒粉、盐腌制10分钟；玉米剥粒，洋葱切丝，黄椒切条；',
    },
    {
      stepText: '黄椒条、洋葱条铺入烤盘放入机器中层，用3D热风模式180­°C烤制8分钟去除部分水分；',
    },
    {
      stepText:
        '准备好后，披萨皮表面抹上一层披萨酱，再依次铺入一层芝士碎、培根、红黄彩椒、玉米粒和洋葱，最后铺上厚厚的一层芝士碎；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 核桃坚果派	上下焙烤	170°C	30分钟
const menu21 = {
  titleImg: Images.menuTitleImg21,
  titleText: Strings.getLang('dsc_recip_title_21', 'name'),
  foods: [
    {
      title: '派皮',
    },
    {
      foodname: '黄油',
      weightValue: '60克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '140克',
    },
    {
      foodname: '糖粉',
      weightValue: '50克',
    },
    {
      foodname: '鸡蛋',
      weightValue: '1个',
    },
    {
      title: '核桃馅',
    },
    {
      foodname: '核桃',
      weightValue: '150克',
    },
    {
      foodname: '黄油',
      weightValue: '25克',
    },
    {
      foodname: '红糖',
      weightValue: '50克',
    },
    {
      foodname: '蜂蜜',
      weightValue: '25克',
    },
    {
      foodname: '清水',
      weightValue: '20克',
    },
  ],
  cookStep: [
    {
      stepText: '黄油室温软化后加入糖粉拌均匀，筛入低筋面粉揉成絮状，加入鸡蛋液和成面团',
    },
    {
      stepText:
        '包上保鲜膜冷藏30分钟后，擀面杖擀薄平铺在派盘里，用叉子戳洞排气，防止鼓包，放入机器，立体烧烤模式，170度烤制15分钟',
    },
    {
      stepText:
        '焦糖核桃：锅中加入黄油和红糖、蜂蜜、清水，小火熬制浓稠后，加入核桃翻拌均匀，倒入烤好的派皮里，均匀地铺开',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层的网架上，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 可可马卡龙	上下焙烤	155°C	15分钟
const menu22 = {
  titleImg: Images.menuTitleImg22,
  titleText: Strings.getLang('dsc_recip_title_22', 'name'),
  foods: [
    {
      foodname: '杏仁粉',
      weightValue: '68克',
    },
    {
      foodname: '糖粉',
      weightValue: '73克',
    },
    {
      foodname: '可可粉',
      weightValue: '5克',
    },
    {
      foodname: '常温蛋清',
      weightValue: '56克',
    },
    {
      foodname: '细砂糖',
      weightValue: '51克',
    },
    {
      title: '巧克力甘纳许夹心',
    },
    {
      foodname: '黑巧克力',
      weightValue: '85克',
    },
    {
      foodname: '黄油',
      weightValue: '30克',
    },
    {
      foodname: '淡奶油',
      weightValue: '85克',
    },
  ],
  cookStep: [
    {
      stepText: '玻璃碗加入黄油和黑巧克力，隔水加热至融化',
    },
    {
      stepText:
        '淡奶油煮沸后，分3次加入巧克力液里，每次搅拌均匀再加入下一次，巧克力甘纳许夹心制作好了，保鲜膜贴面冷藏1小时',
    },
    {
      stepText: '杏仁粉、糖粉和可可粉用网筛过筛2遍后，混合均匀，待用；',
    },
    {
      stepText: '蛋清分3次加入细砂糖，高速打发到干性发泡；',
    },
    {
      stepText:
        '加入混合粉类，上下翻拌均匀至没有干粉，再将面糊沿盆壁挤压2圈，继续翻拌至提起刮刀面糊呈飘带状落下，装入套上圆形裱花嘴的裱花袋里；',
    },
    {
      stepText:
        '烤盘上铺硅胶垫，挤入直径5厘米的圆形面糊，震几下烤盘，用牙签挑破气泡，（可用3D热风模式40- 50°C烘干）晾至表皮形成不沾手的软壳，大概30 - 50分钟；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束后出炉冷却，挤入冷藏好的巧克力甘纳许夹心。',
    },
  ],
};
// 蔓越莓曲奇	上下焙烤	170°C	25分钟
const menu23 = {
  titleImg: Images.menuTitleImg23,
  titleText: Strings.getLang('dsc_recip_title_23', 'name'),
  foods: [
    {
      foodname: '软化黄油',
      weightValue: '150克',
    },
    {
      foodname: '糖粉',
      weightValue: '70克',
    },
    {
      foodname: '盐',
      weightValue: '1克',
    },
    {
      foodname: '鸡蛋液',
      weightValue: '30克',
    },

    {
      foodname: '低筋面粉',
      weightValue: '230克',
    },
    {
      foodname: '蔓越莓',
      weightValue: '65克',
    },
    {
      foodname: '朗姆酒',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText: '蔓越莓干切碎加入朗姆酒拌制均匀；',
    },
    {
      stepText:
        '软化黄油筛入糖粉，用电动打蛋器低速打发均匀，分2次加入鸡蛋液，打发均匀，筛入低筋面粉，加入蔓越莓干翻拌均匀；',
    },
    {
      stepText: '放入饼干模具修整，冷冻1小时以上至完全冻硬；',
    },
    {
      stepText:
        '切成1厘米的厚片，有间隙地放入铺有油纸的烤盘，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 俄罗斯大列巴	3D热风+低湿	150°C	35分钟
const menu24 = {
  titleImg: Images.menuTitleImg24,
  titleText: Strings.getLang('dsc_recip_title_24', 'name'),
  foods: [
    {
      title: '面团',
    },
    {
      foodname: '高筋面粉',
      weightValue: '680克',
    },
    {
      foodname: '细砂糖',
      weightValue: '100克',
    },
    {
      foodname: '盐',
      weightValue: '6克',
    },
    {
      foodname: '鸡蛋',
      weightValue: '4个',
    },
    {
      foodname: '纯牛奶',
      weightValue: '140克',
    },
    {
      foodname: '酵母',
      weightValue: '10克',
    },
    {
      foodname: '黄油',
      weightValue: '50克',
    },
    {
      title: '馅料',
    },
    {
      foodname: '核桃',
      weightValue: '60克',
    },
    {
      foodname: '蔓越莓干',
      weightValue: '60克',
    },
    {
      foodname: '葡萄干',
      weightValue: '60克',
    },
    {
      foodname: '杏仁片',
      weightValue: '60克',
    },
    {
      title: '装饰',
    },
    {
      foodname: '蛋黄液',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '所有原料混合均匀，揉成光滑的面团即可，不用出膜；',
    },
    {
      stepText:
        '放入大玻璃碗里，盖上保鲜膜，室温（28 - 30℃）发酵1小时至2倍大小，用食指戳面团中间不会回弹即可；',
    },
    {
      stepText:
        '将面团分成均等的2份，滚圆盖保鲜膜松弛15分钟，将面团擀成薄薄的长方形状，铺上一层果干，用双手从头卷起，卷紧实收口处捏紧；',
    },
    {
      stepText:
        '两条大列巴间隔放入铺有油纸的烤盘里，放入机器中层启动发酵模式35­°C、30分钟至1.5倍大小；',
    },
    {
      stepText: '表面刷上一层蛋黄液，用割刀割出斜口，露出果干；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪，根据上色程度中途可加盖锡纸；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 培根三明治	上下焙烤	180°C	15分钟	"
const menu25 = {
  titleImg: Images.menuTitleImg25,
  titleText: Strings.getLang('dsc_recip_title_25', 'name'),
  foods: [
    {
      foodname: '吐司片 ',
      weightValue: '3片',
    },
    {
      foodname: '培根 ',
      weightValue: '2片',
    },
    {
      foodname: '午餐肉',
      weightValue: '2片',
    },
    {
      foodname: '芝士片',
      weightValue: '2片',
    },
    {
      foodname: '什锦粒',
      weightValue: '20克',
    },
    {
      foodname: '沙拉酱',
      weightValue: '适量',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '蛋黄液',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '吐司去边，对半切开，午餐肉、芝士片对半切块；',
    },
    {
      stepText: '一片吐司片垫底，依次叠上芝士片、午餐肉片、芝士片、吐司片；',
    },
    {
      stepText:
        '再挤上沙拉酱，撒上什锦粒，最后盖上一片吐司片，包裹上一圈培根，收口朝下，摆放在铺有锡纸的烤盘上，表面刷一层蛋黄液，撒黑胡椒粉；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 芒果蛋糕卷	上下焙烤	160°C	25分钟
const menu26 = {
  titleImg: Images.menuTitleImg26,
  titleText: Strings.getLang('dsc_recip_title_26', 'name'),
  foods: [
    {
      foodname: '鸡蛋',
      weightValue: '5个',
    },
    {
      foodname: '纯牛奶',
      weightValue: '50克',
    },
    {
      foodname: '玉米油',
      weightValue: '50克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '50克',
    },
    {
      foodname: '白糖',
      weightValue: '50克',
    },
    {
      foodname: '柠檬汁或白醋',
      weightValue: '1克',
    },
    {
      title: '馅料',
    },
    {
      foodname: '淡奶油',
      weightValue: '250克',
    },
    {
      foodname: '白糖',
      weightValue: '20克',
    },
    {
      foodname: '芒果',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText:
        '蛋清和蛋白分离，放入两个干净无油无水的容器，然后将牛奶和色拉油混合搅拌至水油乳化状态，筛入低筋面粉，Z字型搅拌直至无干粉，加入蛋黄搅拌均匀备用；',
    },
    {
      stepText:
        '蛋白霜：蛋清加入柠檬汁或者白醋，用电动打蛋器先打至鱼泡状态后，分三次加入白糖，中高速打发至湿性发泡，提起打蛋器呈大弯勾状；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '这时将打好的1 / 3的蛋白加入蛋黄糊里，上下翻拌均匀（勿转圈搅拌），再加入到剩下的蛋白霜里，翻拌均匀，倒入铺好的油布 / 油纸的烤盘里，用刮板铺平后，轻震几下震出气泡；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '程序结束取出，将烤好的蛋糕胚脱模晾凉，淡奶油加白糖打发至细腻坚挺，芒果切粒；',
    },
    {
      stepText:
        '在蛋糕胚表面抹上一层淡奶油、铺上芒果粒卷起来，在收尾处用擀面杖向里推紧，冷藏保存2小时定型后，切块即可。',
    },
  ],
};
// 全麦戚风蛋糕	上下焙烤	140°C	45分钟
const menu27 = {
  titleImg: Images.menuTitleImg27,
  titleText: Strings.getLang('dsc_recip_title_27', 'name'),
  foods: [
    {
      foodname: '鸡蛋',
      weightValue: '3个',
    },
    {
      foodname: '色拉油',
      weightValue: '30克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '45克',
    },
    {
      foodname: '全麦面粉',
      weightValue: '50克',
    },
    {
      foodname: '细砂糖',
      weightValue: '30克',
    },
    {
      foodname: '蜂蜜',
      weightValue: '10克',
    },
    {
      foodname: '柠檬汁或白醋',
      weightValue: '1克',
    },
    {
      foodname: '香草精',
      weightValue: '2 - 3滴',
    },
  ],
  cookStep: [
    {
      stepText: '蛋清和蛋白分离，放入两个干净无油无水的容器；',
    },
    {
      stepText:
        '牛奶和色拉油混合搅拌至水油乳化状态，加入全麦面粉，Z字型搅拌直至无干粉，加入蛋黄、蜂蜜和香草精搅拌均匀备用；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '蛋白霜：蛋清加入柠檬汁或者白醋，用电动打蛋器先打至鱼泡状态后，分三次加入细砂糖，中高速打发至干性发泡，提起打蛋器呈立挺状；',
    },
    {
      stepText:
        '取1 / 3蛋白霜加入到蛋黄面糊中用橡皮刮刀翻拌均匀后，再把蛋黄糊加入剩余的蛋白霜里上下翻拌均匀；倒入6寸戚风模具中，震出气泡；',
    },
    {
      stepText: '预热结束，打开炉门，将模具放入内腔底层网架上，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束取出立马震一下排出大热气，立即倒扣完全冷却后脱模。',
    },
  ],
};
// 巴斯克芝士蛋糕	上下焙烤	200°C	25分钟
const menu28 = {
  titleImg: Images.menuTitleImg28,
  titleText: Strings.getLang('dsc_recip_title_28', 'name'),
  foods: [
    {
      foodname: '奶油奶酪芝士',
      weightValue: '250克',
    },
    {
      foodname: '细砂糖',
      weightValue: '60克',
    },
    {
      foodname: '鸡蛋',
      weightValue: '2个',
    },
    {
      foodname: '蛋黄',
      weightValue: '1个',
    },
    {
      foodname: '淡奶油',
      weightValue: '120克',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText: '室温软化的奶油奶酪切成小块，加入细砂糖，用电动打蛋器搅打至顺滑无颗粒状态；',
    },
    {
      stepText: '分三次加入常温的鸡蛋液用蛋抽搅拌均匀，再分三次加入淡奶油拌匀，筛入玉米淀粉拌匀；',
    },
    {
      stepText: '将面糊过滤一遍，倒入铺上油纸的6寸蛋糕模具，再轻震几下模具去除大气泡；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将模具放入内腔底层网架上，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出。',
    },
  ],
  prompt: [{ title: '小贴士：' }, { promptText: '冷藏后食用风味更佳' }],
};
// 草莓甜心软欧	上下焙烤	160°C	20分钟
const menu29 = {
  titleImg: Images.menuTitleImg29,
  titleText: Strings.getLang('dsc_recip_title_29', 'name'),
  foods: [
    {
      title: '面团',
    },
    {
      foodname: '高筋面粉',
      weightValue: '250克',
    },
    {
      foodname: '淡奶油',
      weightValue: '80克',
    },
    {
      foodname: '鸡蛋',
      weightValue: '50克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '50克',
    },
    {
      foodname: '细砂糖',
      weightValue: '35克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '85克',
    },
    {
      foodname: '盐',
      weightValue: '3克',
    },
    {
      foodname: '酵母',
      weightValue: '4克',
    },
    {
      foodname: '红丝绒液',
      weightValue: '5滴',
    },
    {
      title: '酥粒',
    },
    {
      foodname: '草莓粉',
      weightValue: '15克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '30克',
    },
    {
      foodname: '软化黄油',
      weightValue: '10克',
    },
    {
      foodname: '糖粉',
      weightValue: '18克',
    },
    {
      title: '奶油馅',
    },
    {
      foodname: '淡奶油',
      weightValue: '200克',
    },
    {
      foodname: '细砂糖',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText: '面团材料倒入厨师机揉制成扩展阶段，面团可以拉出薄膜，裂开成不规则锯齿状即可；',
    },
    {
      stepText:
        '面团收圆放入大玻璃碗里，盖上保鲜膜放入机器底层烤盘，启动发酵30°C（夏天28°C室温发酵）、40 - 60分钟，发至两倍大小，面团按压能缓慢回弹即可；',
    },
    {
      stepText:
        '发酵好的面团取出放在揉面垫上，分成均等的五份，分别排气滚圆，再擀成牛舌状，翻面卷起成长条状，收口朝下捏紧，整形好的面团均匀的摆放在铺有油纸的烤盘里，放入机器进行二次发酵，启动发酵35°C，30分钟；',
    },
    {
      stepText:
        '酥粒部分材料混合均匀，用手掌搓成酥粒，制作好冷藏备用（如果酥粒太湿粘手就加点低粉，如果结不成粒就加点点黄油）；',
    },
    {
      stepText: '发酵好的面包表面刷点蛋清与水的混合液，撒上酥粒；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将面包放入内腔底层，关上炉门继续烹饪；',
    },
    {
      stepText: '注意面包上色，程序结束后取出晾凉；',
    },
    {
      stepText: '面包中间切开，挤上打发好的奶油、摆上草莓，撒上防潮糖粉完成。',
    },
  ],
};
// 免揉乡村欧包	立体烧烤	220°C	45分钟
const menu30 = {
  titleImg: Images.menuTitleImg30,
  titleText: Strings.getLang('dsc_recip_title_30', 'name'),
  foods: [
    {
      foodname: '高筋面粉',
      weightValue: '300克',
    },
    {
      foodname: '清水',
      weightValue: '265克',
    },
    {
      foodname: '速发干酵母',
      weightValue: '1.5克',
    },
    {
      foodname: '盐',
      weightValue: '6克',
    },
  ],
  cookStep: [
    {
      stepText:
        '酵母粉加入清水里，搅拌融化后，倒入面粉、盐里，用刮刀翻拌成团，盖保鲜膜室温静置1小时左右；',
    },
    {
      stepText:
        '期间每隔30分钟对面团进行一次拉伸折叠（操作前先用水把手打湿以免粘手）然后继续让面团发酵至2倍大，室温28°C大概40 - 60分钟（发酵好的面团底部充满了小气泡），进行最后一次折叠，撒些面粉防粘；',
    },
    {
      stepText:
        '操作台撒上一层面粉，将面团倒扣在操作台上，把面团大致扯成四方形，将面团整圆，收口朝上放入撒面粉的发酵篮里，放入机器底层烤盘启动发酵模式35°C，40 - 60分钟左右，发至2倍大后取出；',
    },
    {
      stepText:
        '将珐琅锅放入机器底层烤盘，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '预热结束，取出珐琅锅，将发酵好的面团倒扣在油纸上，筛上面粉，割出十字花纹，借助油纸转移到预热好的珐琅锅里，盖上盖子，放进机器底层烤盘，关上炉门继续烹饪；',
    },
    {
      stepText: '烘烤20分钟，取掉盖子，继续烘烤至程序结束。',
    },
  ],
};
// 北海道吐司	上下焙烤	170°C	40分钟
const menu31 = {
  titleImg: Images.menuTitleImg31,
  titleText: Strings.getLang('dsc_recip_title_31', 'name'),
  foods: [
    {
      foodname: '高筋面粉',
      weightValue: '260克',
    },
    {
      foodname: '奶粉',
      weightValue: '15克',
    },
    {
      foodname: '鸡蛋液',
      weightValue: '35克',
    },
    {
      foodname: '白糖',
      weightValue: '30克',
    },
    {
      foodname: '淡奶油',
      weightValue: '60克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '100克',
    },
    {
      foodname: '耐高糖干酵母',
      weightValue: '3克',
    },
    {
      foodname: '黄油',
      weightValue: '20克',
    },
    {
      foodname: '盐',
      weightValue: '3克',
    },
  ],
  cookStep: [
    {
      stepText: '除黄油和盐的其他材料加入厨师机，面团揉光滑后加入黄油和盐揉出手套膜；',
    },
    {
      stepText:
        '面团滚圆放入一个碗里盖上保鲜膜，放入机器底层网架，启动发酵模式30­°C、60分钟，至面团按压能缓慢回弹即可；',
    },
    {
      stepText:
        '发酵好的面团等分3份滚圆松弛15 - 20分钟，用擀面杖擀开从上往下卷起来继续松弛20分钟；',
    },
    {
      stepText:
        '沿竖条方向擀开卷起来，放入吐司模具，继续放入机器底层网架，启动发酵模式35°C发酵到8分满，约1小时，盖上盖子；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将吐司模具放入内腔底层网架，关上炉门继续烹饪；',
    },
    {
      stepText: '上色满意后盖上锡纸以防上色过度，烹饪结束取出脱模放凉。',
    },
  ],
};
// 全麦菠菜咸口面包	上下焙烤	180°C	15分钟
const menu32 = {
  titleImg: Images.menuTitleImg32,
  titleText: Strings.getLang('dsc_recip_title_32', 'name'),
  foods: [
    {
      title: '烫种',
    },
    {
      foodname: '高筋面粉',
      weightValue: '50克',
    },
    {
      foodname: '细砂糖',
      weightValue: '4克',
    },
    {
      foodname: '盐',
      weightValue: '0.5克',
    },
    {
      foodname: '开水',
      weightValue: '50克',
    },
    {
      title: '面团',
    },
    {
      foodname: '高筋面粉',
      weightValue: '250克',
    },
    {
      foodname: '全麦粉',
      weightValue: '50克',
    },
    {
      foodname: '细砂糖',
      weightValue: '25克',
    },
    {
      foodname: '清水',
      weightValue: '185克',
    },
    {
      foodname: '烫种',
      weightValue: '全部',
    },
    {
      foodname: '干酵母',
      weightValue: '3克',
    },
    {
      foodname: '盐',
      weightValue: '5克',
    },
    {
      foodname: '黄油',
      weightValue: '20克',
    },
    {
      foodname: '菠菜叶',
      weightValue: '150克',
    },
    {
      title: '馅料',
    },
    {
      foodname: '脆皮热狗肠',
      weightValue: '150克',
    },
    {
      foodname: '马苏里拉芝士碎',
      weightValue: '150克',
    },
    {
      foodname: '芝士粉',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText:
        '烫种制作：高筋面粉、细砂糖和盐混合均匀后，加入开水拌制均匀，无干粉状态即可，盖保鲜膜冰箱冷藏一夜；',
    },
    {
      stepText:
        '面团制作：除黄油和菠菜叶之外的材料，倒入厨师机桶，揉制可以拉出厚膜时加入黄油，继续搅打至揉出光滑薄膜状态即可，加入切碎的菠菜叶拌均匀，30度发酵30 - 40分钟，至面团按压能缓慢回弹即可；',
    },
    {
      stepText: '一发好的面团分成均等的5份，分别排气滚圆，盖保鲜膜松弛20分钟；',
    },
    {
      stepText:
        '用擀面杖擀成牛舌状，翻面放上烤肠粒，撒上马苏里拉芝士碎，由上往下卷起成长条状，收口朝下捏紧，裹上一圈芝士粉，摆放在铺有油纸的烤盘里，放入机器底层进行二次发酵，选择发酵模式35°C、30分钟，发酵至1.5倍大小，二发好的面团割包；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将面团放入内腔底层烤盘上，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 芥末奶酪三文鱼法棍	3D热风	180°C	15分钟
const menu33 = {
  titleImg: Images.menuTitleImg33,
  titleText: Strings.getLang('dsc_recip_title_33', 'name'),
  foods: [
    {
      foodname: '三文鱼',
      weightValue: '200克',
    },
    {
      foodname: '法棍',
      weightValue: '1根',
    },
    {
      foodname: '牛油果',
      weightValue: '1个',
    },
    {
      foodname: '低脂奶酪',
      weightValue: '200克',
    },
    {
      foodname: '厚酸奶',
      weightValue: '100克',
    },
    {
      foodname: '黑胡椒盐',
      weightValue: '少量',
    },
    {
      foodname: '芥末',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText: '三文鱼切成细长条，加入黑胡椒盐抹匀腌制15分钟；',
    },
    {
      stepText: '法棍切成小段再对半切块，腌制好的三文鱼一起放入烤盘，将烤盘放入机器底层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '烹饪结束后取出，将三文鱼切成小块、牛油果切小块，待用；低脂奶酪、厚酸奶混合均匀后撒上黑胡椒酱、少量芥末混合均匀，加入三文鱼块、牛油果块，混合均匀；',
    },
    {
      stepText: '法棍抹上厚厚的奶酪三文鱼，再盖上一片法棍即可享用。',
    },
  ],
};
// 可可旋风蛋糕卷
const menu34 = {
  titleImg: Images.menuTitleImg34,
  titleText: Strings.getLang('dsc_recip_title_34', 'name'),
  foods: [
    {
      foodname: '鸡蛋',
      weightValue: '5个',
    },
    {
      foodname: '细砂糖',
      weightValue: '55克',
    },
    {
      foodname: '柠檬汁',
      weightValue: '3克',
    },
    {
      foodname: '牛奶',
      weightValue: '65克',
    },
    {
      foodname: '玉米油',
      weightValue: '40克',
    },
    {
      foodname: '低筋面粉',
      weightValue: '67克',
    },
    {
      foodname: '可可粉',
      weightValue: '10克',
    },
    {
      foodname: '开水',
      weightValue: '20克',
    },
  ],
  cookStep: [
    {
      stepText: '蛋清和蛋白分离，放入两个干净无油无水的容器，蛋清冷藏待用；',
    },
    {
      stepText:
        '牛奶和油乳化均匀后，筛入低筋面粉，用蛋抽Z字型搅拌至无干粉，加入蛋黄搅拌均匀；可可粉加入热水拌制均匀，待用；',
    },
    {
      stepText: '选择对应的智能菜谱，点按一键烹饪，开始预热蒸烤箱；',
    },
    {
      stepText:
        '蛋清加入几滴柠檬汁（或白醋） ，分三次加入细砂糖，用电动打蛋器高速打发至打发至纹路清晰有光泽，提起呈大弯钩即可；',
    },
    {
      stepText: '取1/3蛋白加入到蛋黄糊里，翻拌均匀后再倒回剩下的蛋白霜里翻拌均匀；',
    },
    {
      stepText: '取170g面糊加入可可酱翻拌均匀，可可面糊装进裱花袋里；',
    },
    {
      stepText:
        '蛋糕卷方盘铺上油布，倒入原味面糊，用刮板刮平后，挤上一层可可面糊，晃平后，用手指倾斜45度，触底插入蛋糕糊，划蛇形，再换个方向划一遍，轻震两下；',
    },
    {
      stepText:
        '将蛋糕卷放入预热好的蒸烤箱底层（搭配网架使用），烹饪结束立即取出，震出热气，转移到烤网晾凉至手温，将蛋糕卷卷紧冷藏定型20分钟，切块即可。',
    },
  ],
};
// 法式烤猪肘	高温蒸+3D热风	110°C转200°C	60分钟转40分钟
const menu35 = {
  titleImg: Images.menuTitleImg35,
  titleText: Strings.getLang('dsc_recip_title_35', 'name'),
  foods: [
    {
      foodname: '猪肘',
      weightValue: '1000克',
    },
    {
      foodname: '生抽 ',
      weightValue: '30克',
    },
    {
      foodname: '盐',
      weightValue: '10克',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '10克',
    },
    {
      foodname: '五香粉',
      weightValue: '10克',
    },
    {
      foodname: '料酒',
      weightValue: '20克',
    },
    {
      foodname: '清水',
      weightValue: '600克',
    },
    {
      foodname: '姜片',
      weightValue: '几片',
    },
  ],
  cookStep: [
    {
      stepText: '猪肘用流动的清水泡30分钟，泡去血水；',
    },
    {
      stepText:
        '准备半盆纯净水，加入盐、料酒、生抽、五香粉、黑胡椒粉、姜片，搅匀；加入洗干净的猪肘冷藏腌制一晚；',
    },
    {
      stepText:
        '腌制好的猪肘控干水分，放入机器底层网架上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '第一段烹饪结束，取出网架放凉，用牙签（或者针锤）扎孔，扎深扎密，看到有流油现象，擦干表面，刷上一层白醋再晾干；',
    },
    {
      stepText: '再将网架放入机器底层，底下放一个接油盘接油，关门继续运行；',
    },
    {
      stepText: '烹饪结束取出 ，可配上配菜享用。',
    },
  ],
};
// 山药排骨汤	高火+中火	1100w转500w	10分钟转20分钟
const menu36 = {
  titleImg: Images.menuTitleImg36,
  titleText: Strings.getLang('dsc_recip_title_36', 'name'),
  foods: [
    {
      foodname: '排骨',
      weightValue: '500克',
    },
    {
      foodname: '山药',
      weightValue: '300克',
    },
    {
      foodname: '生姜',
      weightValue: '几片',
    },
    {
      foodname: '葱花',
      weightValue: '适量',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText: '排骨泡去血水，清洗干净，山药去皮切成小段，生姜切片；',
    },
    {
      stepText: '排骨冷水下锅，再加入清水、料酒、生姜片，焯水后捞出清洗干净；',
    },
    {
      stepText: '将排骨、山药、生姜片，1升清水放入汤锅里，放入机器内腔底层网架中心位置；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出，放葱花、盐调味即可享用。',
    },
  ],
};
// 辣椒炒肉	高火	1100w	3分钟+3分钟
const menu37 = {
  titleImg: Images.menuTitleImg37,
  titleText: Strings.getLang('dsc_recip_title_37', 'name'),
  foods: [
    {
      foodname: '五花肉',
      weightValue: '300克',
    },
    {
      foodname: '青椒',
      weightValue: '100克',
    },
    {
      foodname: '红椒',
      weightValue: '100克',
    },
    {
      foodname: '大葱',
      weightValue: '半根',
    },
    {
      foodname: '生姜',
      weightValue: '5克',
    },
    {
      foodname: '大蒜',
      weightValue: '20克',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '老抽',
      weightValue: '1勺',
    },
    {
      foodname: '花椒',
      weightValue: '几颗',
    },
    {
      foodname: '豆瓣酱',
      weightValue: '2勺',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '白糖',
      weightValue: '1 / 2勺',
    },
  ],
  cookStep: [
    {
      stepText: '五花肉切大薄片，青红辣椒切段，大葱切葱叶、姜蒜切成片备用；',
    },
    {
      stepText:
        '先将五花肉片放入陶瓷碗里，放入机器底层网架中心位置，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '3分钟程序自动暂停，打开炉门，取出器皿；',
    },
    {
      stepText:
        '加入青椒、红椒、姜蒜片、花椒、小米辣、豆瓣酱、老抽、生抽、白糖翻拌均匀，将器皿重新放回机器，关上炉门继续烹饪3分钟；',
    },
    {
      stepText: '程序结束后将器皿取出，即可享用。',
    },
  ],
};
// 番茄炖牛腩	养生炖	130°C	60分钟
const menu38 = {
  titleImg: Images.menuTitleImg38,
  titleText: Strings.getLang('dsc_recip_title_38', 'name'),
  foods: [
    {
      foodname: '牛腩',
      weightValue: '500克',
    },
    {
      foodname: '番茄',
      weightValue: '3个',
    },
    {
      foodname: '洋葱',
      weightValue: '0.5个',
    },
    {
      foodname: '葱结',
      weightValue: '适量',
    },
    {
      foodname: '姜片',
      weightValue: '适量',
    },
    {
      foodname: '料酒',
      weightValue: '5克',
    },
    {
      foodname: '冰糖',
      weightValue: '10克',
    },
    {
      foodname: '番茄酱',
      weightValue: '20克',
    },
    {
      foodname: '老抽',
      weightValue: '10克',
    },
    {
      foodname: '生抽',
      weightValue: '5克',
    },
    {
      foodname: '蚝油',
      weightValue: '10克',
    },
    {
      foodname: '香叶',
      weightValue: '1片',
    },
    {
      foodname: '桂皮',
      weightValue: '1段',
    },
    {
      foodname: '八角',
      weightValue: '1个',
    },
  ],
  cookStep: [
    {
      stepText: '牛腩洗净切小块，冷水下锅，加入葱结、姜片、料酒，煮出浮沫后捞出清洗干净；',
    },
    {
      stepText: '番茄划十字，烫开水去皮后，取两个切碎，其中一个切大块，洋葱切块待用；',
    },
    {
      stepText: '热锅冷油，加入冰糖，炒出糖色后加入牛腩块裹上色后，加入洋葱、番茄酱，炒出汤汁；',
    },
    {
      stepText:
        '倒入炖锅，加入没过食材的温水，再加入老抽、生抽、蚝油、香叶、桂皮、八角，放入机器底层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束前10分钟放入番茄块，烹饪结束取出即可享用。',
    },
  ],
};
// 日式寿喜锅	养生炖	120°C	20分钟
const menu39 = {
  titleImg: Images.menuTitleImg39,
  titleText: Strings.getLang('dsc_recip_title_39', 'name'),
  foods: [
    {
      foodname: '肥牛卷',
      weightValue: '250克',
    },
    {
      foodname: '香菇',
      weightValue: '2-3朵',
    },
    {
      foodname: '蟹味菇',
      weightValue: '100克',
    },
    {
      foodname: '茼蒿',
      weightValue: '100克',
    },
    {
      foodname: '娃娃菜',
      weightValue: '100克',
    },
    {
      foodname: '金针菇',
      weightValue: '150克',
    },
    {
      foodname: '胡萝卜',
      weightValue: '几片',
    },
    {
      foodname: '魔芋结',
      weightValue: '200克',
    },
    {
      foodname: '白洋葱',
      weightValue: '50克',
    },
    {
      foodname: '柴鱼花',
      weightValue: '30克',
    },
    {
      foodname: '日本酱油：味淋：白糖',
      weightValue: '3: 3: 1',
    },
  ],
  cookStep: [
    {
      stepText: '锅里加入700毫升清水煮沸加入柴鱼花，煮出味道，过滤备用；',
    },
    {
      stepText: '大葱斜刀切，香菇雕花，胡萝卜切 花朵状，寿喜酱汁调制均匀待用；',
    },
    {
      stepText:
        '起热锅放入黄油加热化开，放入老豆腐每一面都煎至金黄，再切成小块，继续煎制大葱，味道出来后放入肥牛卷，再放入洋葱丝垫底，围上一圈娃娃菜、茼蒿、金针菇、蟹味菇、香菇、魔芋、豆腐，肥牛卷，最后放上胡萝卜点缀，淋上寿喜烧酱汁，倒入步骤1中的高汤300毫升；',
    },
    {
      stepText:
        '放入机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后即可取出享用。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    {
      promptText:
        '寿喜锅最正宗的吃法是用涮好的牛肉蘸生蛋黄吃。既能给滚烫的牛肉降温，还能让牛肉更加嫩滑多汁，如果要加生鸡蛋，需要购买巴氏杀菌鸡蛋。',
    },
  ],
};
// 蒜泥猪耳	健康蒸	95°C	120分钟
const menu40 = {
  titleImg: Images.menuTitleImg40,
  titleText: Strings.getLang('dsc_recip_title_40', 'name'),
  foods: [
    {
      foodname: '猪耳朵',
      weightValue: '400克',
    },
    {
      foodname: '葱花',
      weightValue: '5克',
    },
    {
      foodname: '蒜末',
      weightValue: '10克',
    },
    {
      foodname: '小米辣',
      weightValue: '2 - 4个',
    },
    {
      foodname: '香菜',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '20克',
    },
    {
      foodname: '姜片',
      weightValue: '20克',
    },
    {
      foodname: '花椒',
      weightValue: '3克',
    },
    {
      foodname: '桂皮',
      weightValue: '1块',
    },
    {
      foodname: '香叶',
      weightValue: '3片',
    },
    {
      foodname: '冰糖',
      weightValue: '20克',
    },
    {
      foodname: '生抽',
      weightValue: '2克',
    },
    {
      foodname: '老抽',
      weightValue: '40克',
    },
    {
      foodname: '料酒',
      weightValue: '50克',
    },
    {
      foodname: '清水',
      weightValue: '1000克',
    },
  ],
  cookStep: [
    {
      stepText: '将猪耳朵清洗干净；',
    },
    {
      stepText: '准备一个炖锅，放入猪耳朵及其上述调料，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '烹饪结束取出切薄片，葱花、蒜末、小米辣，淋上热油激发香味，倒入猪耳朵上，放上香菜拌均匀即可享用。',
    },
  ],
};
// 风味牛肉干	空气炸	150°C转120°C	30分钟+30分钟
const menu41 = {
  titleImg: Images.menuTitleImg41,
  titleText: Strings.getLang('dsc_recip_title_41', 'name'),
  foods: [
    {
      foodname: '牛腿肉',
      weightValue: '500克',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '鸡精',
      weightValue: '1勺',
    },
    {
      foodname: '花椒粉',
      weightValue: '1勺',
    },
    {
      foodname: '孜然粉',
      weightValue: '1勺',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '2勺',
    },
    {
      foodname: '辣椒粉',
      weightValue: '2勺',
    },
    {
      foodname: '白芝麻',
      weightValue: '2勺',
    },
    {
      foodname: '生抽',
      weightValue: '3勺',
    },
    {
      foodname: '蜂蜜',
      weightValue: '适量',
    },
    {
      foodname: '香叶',
      weightValue: '3片',
    },
    {
      foodname: '八角',
      weightValue: '3颗',
    },
  ],
  cookStep: [
    {
      stepText: '牛肉顺着纹路切成约1.5厘米厚，4 - 5厘米长的小粗条，加入清水浸泡30分钟去除血水；',
    },
    {
      stepText: '用厨房纸巾沥干水分后，加入以上调料混合抓匀，腌制60分钟以上；',
    },
    {
      stepText:
        '平铺在网架上，放入机器中层，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 惠灵顿牛排	3D热风+低湿	200°C	30分钟
const menu42 = {
  titleImg: Images.menuTitleImg42,
  titleText: Strings.getLang('dsc_recip_title_42', 'name'),
  foods: [
    {
      foodname: '新鲜牛里脊（12厘米长）',
      weightValue: '整条500克',
    },
    {
      foodname: '牛肝菌',
      weightValue: '200克',
    },
    {
      foodname: '口蘑',
      weightValue: '100克',
    },
    {
      foodname: '帕尔玛火腿',
      weightValue: '4片',
    },
    {
      foodname: '法式酥皮',
      weightValue: '2大张',
    },
    {
      foodname: '洋葱',
      weightValue: '1 / 4个',
    },
    {
      foodname: '大蒜',
      weightValue: '3瓣',
    },
    {
      foodname: '黄芥末酱',
      weightValue: '适量',
    },
    {
      foodname: '橄榄油',
      weightValue: '适量',
    },
    {
      foodname: '海盐',
      weightValue: '适量',
    },
    {
      foodname: '黑胡椒碎',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText:
        '修整牛肉，去掉筋膜部分，撒上海盐、黑胡椒碎、橄榄油涂抹一层，腌制入味，绑棉线利于牛肉定型；',
    },
    {
      stepText:
        '蘑菇酱制作：牛肝菌和口蘑用料理机捣碎，洋葱、大蒜切碎，起锅下入橄榄油，先将洋葱和蒜末炒香，再放入蘑菇碎，炒干水分后，加入盐、胡椒粒调味，盛出晾凉备用；',
    },
    {
      stepText:
        '铸铁锅加热至微微冒烟，下入牛排，用大火快速将四面煎至上色，牛排定型后去掉棉线，四面刷上一层黄芥末酱；',
    },
    {
      stepText:
        '铺一张保鲜膜，铺上一层火腿片、一层蘑菇酱，放上牛排，朝一个方向卷起来，卷紧收口收紧，冷藏1小时定型；',
    },
    {
      stepText:
        '准备一张酥皮，边缘处刷上一层蛋液，把牛排放上去卷起来，两边多余的部分折起来或者切掉，规整好形状，刷一层蛋黄液，再准备一张酥皮用酥皮刀拉出花纹，盖在表面修整贴紧，再刷上一层蛋黄液，撒适量粗盐；',
    },
    {
      stepText:
        '放入机器中层烤盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，烤盘放入内腔中层，关上炉门继续烹饪；烹饪结束即可取出享用。',
    },
  ],
};
// 低温慢煮和牛	鲜嫩蒸	60°C	60分钟
const menu43 = {
  titleImg: Images.menuTitleImg43,
  titleText: Strings.getLang('dsc_recip_title_43', 'name'),
  foods: [
    {
      foodname: '牛排',
      weightValue: '1块（180-200克）',
    },
    {
      foodname: '大蒜',
      weightValue: '1 - 3瓣',
    },
    {
      foodname: '黑胡椒盐',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
    {
      foodname: '迷迭香',
      weightValue: '1 - 2朵',
    },
    {
      foodname: '黄油',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText: '将牛排自然解冻后，用厨房纸巾控干水分，抹一层黄油、盐、黑胡椒调味腌制30分钟左右；',
    },
    {
      stepText: '同蒜粒、迷迭香一起放入可抽真空密封袋，用电泵抽去真空后；',
    },
    {
      stepText:
        '放入机器底层网架上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '烹饪结束后取出，放入热锅大火两面各煎30秒，煎制中放入黄油和大蒜、迷迭香，让香料的香味融入牛排里，煎制结束后大概为七分熟，切块摆盘即可享用。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    {
      promptText:
        '牛排厚度、煎制火力会影响牛排的熟度，上述煎制时间仅供参考，想要吃十分熟的话，可适当延长煎制时间。',
    },
  ],
};
// 姬松茸炖鸡	猛火	1100w转300w	10分钟转20分钟
const menu44 = {
  titleImg: Images.menuTitleImg44,
  titleText: Strings.getLang('dsc_recip_title_44', 'name'),
  foods: [
    {
      foodname: '鸡',
      weightValue: '半只',
    },
    {
      foodname: '姬松茸',
      weightValue: '50克',
    },
    {
      foodname: '党参',
      weightValue: '10克',
    },
    {
      foodname: '虫草花',
      weightValue: '30克',
    },
    {
      foodname: '枸杞',
      weightValue: '10克',
    },
    {
      foodname: '红枣',
      weightValue: '若干颗',
    },
    {
      foodname: '姜片',
      weightValue: '5片',
    },
    {
      foodname: '清水',
      weightValue: '1升',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '姬松茸、党参、虫草花，加入温水泡制30分钟；',
    },
    {
      stepText:
        '准备一个炖锅，先加入鸡，再倒入浸泡好的药材（连同泡制的汁水）、红枣和姜片，加入清水，放入机器底层网架中心位置；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束前5分钟加入枸杞和盐，烹饪结束取出即可享用。',
    },
  ],
};
// 奥尔良鸡翅	3D热风+低湿	195°C	18分钟
const menu45 = {
  titleImg: Images.menuTitleImg45,
  titleText: Strings.getLang('dsc_recip_title_45', 'name'),
  foods: [
    {
      foodname: '鸡翅中',
      weightValue: '500克',
    },
    {
      foodname: '奥尔良腌料',
      weightValue: '30克',
    },
    {
      foodname: '胡椒粉',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '将鸡翅洗净，用牙签扎孔；',
    },
    {
      stepText: '放入奥尔良腌料和孜然粉搅拌均匀，盖上保鲜膜腌制4小时；',
    },
    {
      stepText: '取出鸡翅均匀地摆放在铺有锡纸的烤盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 低温鸡胸色拉	鲜嫩蒸	65°C	60分钟
const menu46 = {
  titleImg: Images.menuTitleImg46,
  titleText: Strings.getLang('dsc_recip_title_46', 'name'),
  foods: [
    {
      foodname: '鸡胸肉',
      weightValue: '1块（250-300克）',
    },
    {
      foodname: '贝贝南瓜',
      weightValue: '1 / 4个',
    },
    {
      foodname: '牛油果',
      weightValue: '一个',
    },
    {
      foodname: '藜麦',
      weightValue: '20克',
    },
    {
      foodname: '小番茄',
      weightValue: '几颗',
    },
    {
      foodname: '苦苣',
      weightValue: '适量',
    },
    {
      foodname: '沙拉汁',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '鸡胸肉洗净，加入姜丝、盐、料酒、椒盐腌制10分钟；',
    },
    {
      stepText: '装入真空密封袋里，用电泵抽去真空后，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出，将鸡胸肉切块，放入平底锅两面煎制金黄上色；',
    },
    {
      stepText:
        '将烤好的贝贝南瓜，切配好的牛油果、小番茄，煮熟的藜麦、苦苣和鸡胸肉一起装盘，淋上沙拉汁即可享用。',
    },
  ],
};
// 五彩鸡肉串	空气炸	200°C	15分钟
const menu47 = {
  titleImg: Images.menuTitleImg47,
  titleText: Strings.getLang('dsc_recip_title_47', 'name'),
  foods: [
    {
      foodname: '鸡腿肉',
      weightValue: '250克',
    },
    {
      foodname: '青椒',
      weightValue: '1个',
    },
    {
      foodname: '红椒',
      weightValue: '1个',
    },
    {
      foodname: '黄椒',
      weightValue: '1个',
    },
    {
      foodname: '洋葱',
      weightValue: '1个',
    },
    {
      foodname: '奥尔良腌料',
      weightValue: '2勺',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '老抽',
      weightValue: '1勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '白砂糖',
      weightValue: '1勺',
    },
    {
      foodname: '黑胡椒碎',
      weightValue: '适量',
    },
    {
      foodname: '孜然粒',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '鸡腿肉改刀切块，放入所有调料腌制1小时以上入味；',
    },
    {
      stepText: '彩椒和洋葱切成块状，交替穿成肉串放在铺了锡纸的网架上；',
    },
    {
      stepText: '肉串刷油，撒上黑胡椒碎和孜然粒；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将网架放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束取出即可享用。',
    },
  ],
};
// 圣诞烤鸡	立体烧烤	140°C	60分钟
const menu48 = {
  titleImg: Images.menuTitleImg48,
  titleText: Strings.getLang('dsc_recip_title_48', 'name'),
  foods: [
    {
      foodname: '三黄鸡',
      weightValue: '1只（2.5-3斤）',
    },
    {
      foodname: '苹果',
      weightValue: '1个',
    },
    {
      foodname: '玉米',
      weightValue: '1根',
    },
    {
      foodname: '西蓝花',
      weightValue: '半朵',
    },
    {
      foodname: '胡萝卜',
      weightValue: '半根',
    },
    {
      foodname: '小番茄',
      weightValue: '7 - 8颗',
    },
    {
      foodname: '土豆',
      weightValue: '1个',
    },
    {
      foodname: '盐',
      weightValue: '1勺',
    },
    {
      foodname: '胡椒粉',
      weightValue: '1勺',
    },
    {
      foodname: '奥尔良腌料',
      weightValue: '20克',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '蜂蜜',
      weightValue: '2勺',
    },
    {
      foodname: '蚝油',
      weightValue: '3勺',
    },
    {
      title: '黄油蜂蜜酱',
    },
    {
      foodname: '黄油液和蜂蜜',
      weightValue: '1: 1调制',
    },
  ],
  cookStep: [
    {
      stepText: '整鸡去头去爪，加入奥尔良腌料，涂抹均匀，盖上保鲜膜，腌制4小时以上；',
    },
    {
      stepText: '配菜全部切成块，调入盐、白糖、辣椒粉、胡椒粉、孜然粉等调味品翻拌均匀；',
    },
    {
      stepText:
        '苹果切块，塞入鸡肚子里，用牙签封口，刷上一层黄油蜂蜜酱，四肢裹上锡纸，放在铺有锡纸的烤盘上；',
    },
    {
      stepText:
        '将烤盘放入机器内腔底层，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '烤至30分钟时，打开炉门，取出烤盘，在烤鸡四周放上配菜，继续烤至程序结束，表面金黄上色即可取出享用。',
    },
  ],
};
// 孜然烤羊排	3D热风	190°C	30分钟
const menu49 = {
  titleImg: Images.menuTitleImg49,
  titleText: Strings.getLang('dsc_recip_title_49', 'name'),
  foods: [
    {
      foodname: '小羊排',
      weightValue: '6个',
    },
    {
      foodname: '孜然粉',
      weightValue: '15克',
    },
    {
      foodname: '辣椒粉',
      weightValue: '5克',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '老抽',
      weightValue: '1勺',
    },
    {
      foodname: '蚝油',
      weightValue: '少许',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
    {
      foodname: '白砂糖',
      weightValue: '少许',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '少许',
    },
  ],
  cookStep: [
    {
      stepText:
        '羊排洗净，控干水分，加入盐、白砂糖、生抽、老抽、白胡椒粉、蚝油，按摩拌匀后，用保鲜袋密封，放冰箱冷藏腌制2个小时以上；',
    },
    {
      stepText:
        '铺在铺有油纸的烤盘上，羊排表面刷点油，撒上孜然粉、辣椒粉，将烤盘放入机器内腔中层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；预热结束，打开炉门，将烤盘放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '中途可以翻个面撒孜然粉，程序结束烤制金黄上色取出享用。',
    },
  ],
};
// 花胶羊肉汤	养生炖	110°C	90分钟
const menu50 = {
  titleImg: Images.menuTitleImg50,
  titleText: Strings.getLang('dsc_recip_title_50', 'name'),
  foods: [
    {
      foodname: '羊肉',
      weightValue: '500克',
    },
    {
      foodname: '花胶',
      weightValue: '2-3片',
    },
    {
      foodname: '胡萝卜',
      weightValue: '1根',
    },
    {
      foodname: '玉米',
      weightValue: '1根',
    },
    {
      foodname: '当归',
      weightValue: '几颗',
    },
    {
      foodname: '桂圆',
      weightValue: '10颗',
    },
    {
      foodname: '陈皮',
      weightValue: '1片',
    },
    {
      foodname: '红枣',
      weightValue: '5-6颗',
    },
    {
      foodname: '葱结',
      weightValue: '适量',
    },
    {
      foodname: '姜片',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '花胶提前用清水泡开后，放入姜片一起蒸制10分钟，待用；',
    },
    {
      stepText: '羊肉块冷水下锅，放入葱结、姜片，焯水捞出洗净；',
    },
    {
      stepText:
        '放入炖锅里，加入姜片、花胶、桂圆、当归、陈皮、红枣、1000克清水，放在机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 油封慢烤鸭腿	立体烧烤	120°C	3.5小时
const menu51 = {
  titleImg: Images.menuTitleImg51,
  titleText: Strings.getLang('dsc_recip_title_51', 'name'),
  foods: [
    {
      foodname: '鸭腿',
      weightValue: '5个（1500克）',
    },
    {
      foodname: '鸭油',
      weightValue: '1000克',
    },
    {
      foodname: '粗盐',
      weightValue: '15克',
    },
    {
      foodname: '黑胡椒粒',
      weightValue: '5克',
    },
    {
      foodname: '香叶',
      weightValue: '6片',
    },
    {
      foodname: '百里香',
      weightValue: '6根',
    },
    {
      foodname: '大蒜',
      weightValue: '10瓣',
    },
  ],
  cookStep: [
    {
      stepText: '鸭腿洗净控干水分，黑胡椒粒香叶、百里香碾碎加入粗盐、蒜末拌均匀；',
    },
    {
      stepText: '涂抹在鸭腿上，冷藏腌制6小时以上；',
    },
    {
      stepText:
        '腌制好的鸭腿擦掉表面腌料，放进珐琅锅里，倒入鸭油能完全淹没鸭腿，再加入几瓣大蒜、百里香和香叶，将珐琅锅放入机器底层网架；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '烹饪结束取出放凉，装入保鲜袋冷冻随吃随取，后面准备一个不粘锅，放入冷却的鸭腿，小火煎制两面金黄即可摆盘。',
    },
  ],
};
// 冬瓜薏米老鸭汤	养生炖	110°C	90分钟
const menu52 = {
  titleImg: Images.menuTitleImg52,
  titleText: Strings.getLang('dsc_recip_title_52', 'name'),
  foods: [
    {
      foodname: '鸭肉',
      weightValue: '半只',
    },
    {
      foodname: '冬瓜',
      weightValue: '600克',
    },
    {
      foodname: '芡实',
      weightValue: '15克',
    },
    {
      foodname: '薏米',
      weightValue: '20克',
    },
    {
      foodname: '陈皮',
      weightValue: '1块',
    },
    {
      foodname: '姜片',
      weightValue: '3片',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '薏米、芡实洗净，加入清水浸泡30分钟；',
    },
    {
      stepText: '鸭肉冷水下锅，加入姜片、料酒煮至沸腾撇去浮沫，将鸭肉捞出冲洗干净；',
    },
    {
      stepText: '冬瓜去籽切大块，不用去皮；',
    },
    {
      stepText:
        '把所有食材放入汤锅里，加入没过食材的清水，放在机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出，放盐调味即可享用。',
    },
  ],
};
// 啤酒炖大鹅	养生炖	140°C	50分钟
const menu53 = {
  titleImg: Images.menuTitleImg53,
  titleText: Strings.getLang('dsc_recip_title_53', 'name'),
  foods: [
    {
      foodname: '鹅肉',
      weightValue: '500克',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '生姜',
      weightValue: '适量',
    },
    {
      foodname: '大蒜',
      weightValue: '适量',
    },
    {
      title: '香料',
    },
    {
      foodname: '干辣椒',
      weightValue: '5-6个',
    },
    {
      foodname: '桂皮',
      weightValue: '1块',
    },
    {
      foodname: '白芷',
      weightValue: '少量',
    },
    {
      foodname: '草果',
      weightValue: '少量',
    },
    {
      foodname: '八角',
      weightValue: '少量',
    },
    {
      foodname: '小茴香',
      weightValue: '少量',
    },
    {
      foodname: '花椒',
      weightValue: '少量',
    },
    {
      foodname: '黄豆酱',
      weightValue: '2勺',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '老抽',
      weightValue: '1勺',
    },
    {
      foodname: '啤酒',
      weightValue: '500毫升',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '鹅肉洗净冷水下锅，加入葱结、姜片和料酒焯熟后，捞出洗净备用；',
    },
    {
      stepText:
        '热锅热油加入葱段、蒜片爆香后，加入鹅肉炒干水分，加入上述香料继续煸炒，炒出油脂后，加入所有调料，拌匀煮开，倒入砂锅，放入机器中层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 黑松露鹅肝	立体烧烤	180°C	2分钟
const menu54 = {
  titleImg: Images.menuTitleImg54,
  titleText: Strings.getLang('dsc_recip_title_54', 'name'),
  foods: [
    {
      foodname: '鹅肝',
      weightValue: '2块（150克）',
    },
    {
      foodname: '黑松露酱',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '鹅肝冷藏解冻，切1厘米厚片；',
    },
    {
      stepText: '两面抹上盐、黑胡椒碎铺在烤盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText:
        '烹饪结束后取出，准备摆盘，烤好的吐司片垫底，抹上一层黑松露酱，交错摆上鹅肝，最后点缀上苹果等装饰即可。',
    },
  ],
};
// 香烤大羊腿
const menu55 = {
  titleImg: Images.menuTitleImg55,
  titleText: Strings.getLang('dsc_recip_title_55', 'name'),
  foods: [
    {
      foodname: '羊腿',
      weightValue: '1.5千克',
    },
    {
      foodname: '花椒',
      weightValue: '2勺',
    },
    {
      foodname: '八角',
      weightValue: '2颗',
    },
    {
      foodname: '香菜头',
      weightValue: '若干颗',
    },
    {
      foodname: '洋葱',
      weightValue: '半颗',
    },
    {
      foodname: '葱白段',
      weightValue: '若干',
    },
    {
      foodname: '生姜丝',
      weightValue: '适量',
    },
    { title: '腌料:' },
    { foodname: '孜然粒', weightValue: '5g' },
    { foodname: '孜然粉', weightValue: '5g' },
    { foodname: '辣椒粉', weightValue: '5g' },
    { foodname: '姜黄粉', weightValue: '5g' },
    { foodname: '盐', weightValue: '5g' },
    { foodname: '十三香', weightValue: '5g' },
    { foodname: '五香粉', weightValue: '5g' },
    { foodname: '鸡精', weightValue: '5g' },
  ],
  cookStep: [
    {
      stepText: '清水加入一把花椒、两颗八角，煮开焖5分钟，放凉待用；',
    },
    {
      stepText: '羊腿去皮洗净控干水分，划上花刀，其他部位可扎孔；',
    },
    {
      stepText: '加入所有料头、腌料，花椒水，揉搓入味，腌制4小时以上；',
    },
    {
      stepText:
        '第一次烘烤：腌制好的羊腿，包上锡纸，放入烤箱，放入蒸烤箱中层，选择对应的智能菜谱，点按一键烹饪，烹饪结束取出；',
    },
    {
      stepText:
        '第二次烘烤：去掉锡纸，刷上一层食用油，撒上盐、孜然粉和辣椒粉、白芝麻，放入蒸烤箱继续烘烤，烹饪结束取出。',
    },
  ],
};
// 南乳脆皮五花肉
const menu56 = {
  titleImg: Images.menuTitleImg56,
  titleText: Strings.getLang('dsc_recip_title_56', 'name'),
  foods: [
    {
      foodname: '条状五花肉',
      weightValue: '500克',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '姜蒜片',
      weightValue: '适量',
    },
    {
      foodname: '南乳',
      weightValue: '20克',
    },
    {
      foodname: '红薯淀粉',
      weightValue: '15克',
    },
    {
      foodname: '料酒',
      weightValue: '5克',
    },
    {
      foodname: '蚝油',
      weightValue: '5克',
    },
    {
      foodname: '生抽',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '准备条状的五花肉，洗净控干水分；',
    },
    {
      stepText:
        '加入以上所有调料（淀粉除外），葱段、姜片蒜片，抓拌均匀，腌制2小时以上（或者冰箱冷藏腌制一晚）；',
    },
    {
      stepText: '腌制好的五花肉，倒入红薯淀粉，均匀裹上即可，放入铺有锡纸的烤盘；',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层，烹饪结束取出。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    { promptText: '烤制期间可翻面和刷多次腌制的酱料，增加上色和风味。' },
  ],
};
// 美式烤肉拼盘
const menu57 = {
  titleImg: Images.menuTitleImg57,
  titleText: Strings.getLang('dsc_recip_title_57', 'name'),
  foods: [
    {
      foodname: '猪肋排',
      weightValue: '500克',
    },
    {
      foodname: '厚切牛排',
      weightValue: '厚切牛排',
    },
    {
      foodname: '香肠',
      weightValue: '4根',
    },
    {
      foodname: '大虾',
      weightValue: '150克',
    },
    {
      foodname: '凤梨',
      weightValue: '1个',
    },
    {
      foodname: '黄油块',
      weightValue: '几颗',
    },
    {
      foodname: '迷迭香、百里香',
      weightValue: '少量',
    },
    { title: '干料：' },
    {
      foodname: '盐',
      weightValue: '20克',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '15克',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '4克',
    },
    {
      foodname: '烟熏辣椒粉',
      weightValue: '2克',
    },
    {
      foodname: '红糖',
      weightValue: '4克',
    },
    {
      foodname: '大蒜粉',
      weightValue: '2克',
    },
    {
      title: '湿料：',
    },
    {
      foodname: '红糖',
      weightValue: '80克',
    },
    {
      foodname: '酱油',
      weightValue: '30克',
    },
    {
      foodname: '番茄酱',
      weightValue: '100克',
    },
    {
      foodname: '苹果醋',
      weightValue: '35克',
    },
    {
      foodname: '黑啤酒',
      weightValue: '45克',
    },
    {
      foodname: '橙汁',
      weightValue: '90克',
    },
    {
      foodname: '蒜末',
      weightValue: '15克',
    },
    {
      foodname: '洋葱末',
      weightValue: '10克',
    },
    {
      foodname: '辣椒粉',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText:
        '猪肋排撕去筋膜，加入腌制的干料，涂抹均匀，裹上一层锡纸，放入蒸烤箱3D热风模式120度烤制90分钟；',
    },
    {
      stepText: '牛排加入黑胡椒粉、迷迭香、百里香腌制30分钟；',
    },
    {
      stepText:
        '烧烤酱制作：蒜末、洋葱末炒香、加入红糖、酱油、番茄酱、苹果醋、黑啤酒、橙汁、辣椒粉，拌制均匀小火熬制浓稠，待用；',
    },
    {
      stepText:
        '烤熟的猪肋排去掉锡纸，刷上一层酱，再平铺放上牛排、香肠、大虾、凤梨块，放上黄油粒，挤点黑胡椒碎、迷迭香',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层，烹饪结束取出。',
    },
  ],
};
// 香茅焗乳鸽
const menu58 = {
  titleImg: Images.menuTitleImg58,
  titleText: Strings.getLang('dsc_recip_title_58', 'name'),
  foods: [
    {
      foodname: '鸽子',
      weightValue: '2只',
    },
    {
      foodname: '香茅',
      weightValue: '100克',
    },
    {
      foodname: '沙姜',
      weightValue: '80克',
    },
    {
      foodname: '红葱头',
      weightValue: '80克',
    },
    {
      foodname: '大蒜',
      weightValue: '5-6瓣',
    },

    { title: '腌料：' },
    {
      foodname: '盐、蚝油、生抽、老抽、胡椒粉',
      weightValue: '各1勺',
    },
    { title: '酱汁：' },
    {
      foodname: '黑胡椒碎',
      weightValue: '5克',
    },
    {
      foodname: '生抽、蚝油',
      weightValue: '各1勺',
    },
    {
      foodname: '清水',
      weightValue: '50克',
    },
  ],
  cookStep: [
    {
      stepText: '鸽子切小块，加入盐、蚝油、生抽、老抽、胡椒粉，抓拌均匀腌制30分钟；',
    },
    {
      stepText: '红葱头、沙姜、切块状，香茅切段；酱汁调制均匀；',
    },
    {
      stepText: '乳鸽摆入网架或烤盘放入预热好的蒸烤箱200度烤制10分钟，微微上色取出；',
    },
    {
      stepText: '砂锅放上红葱头、沙姜、香茅段打底，放入乳鸽，淋上酱汁和食用油；',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层（搭配网架使用），烹饪结束取出。',
    },
  ],
};
const menu59 = {
  titleImg: Images.menuTitleImg59,
  titleText: Strings.getLang('dsc_recip_title_59', 'name'),
  foods: [
    {
      foodname: '整鸡',
      weightValue: '1.5kg',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '姜片',
      weightValue: '几片',
    },
    { title: '调味：' },
    {
      foodname: '八角',
      weightValue: '1颗',
    },
    {
      foodname: '香叶',
      weightValue: '4-5片',
    },
    {
      foodname: '桂皮',
      weightValue: '1块',
    },
    {
      foodname: '盐焗鸡粉',
      weightValue: '15克',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '粗盐',
      weightValue: '1-2千克',
    },
    {
      foodname: '花椒粒',
      weightValue: '1把',
    },
  ],
  cookStep: [
    {
      stepText:
        '将整鸡洗净加入葱段、姜片、八角、香叶、桂皮，粗盐、盐焗鸡粉、生抽，涂抹均匀，腌制30分钟；',
    },
    {
      stepText: '腌制结束，取出料头，擦干水分（或者用吹风机吹干）；',
    },
    {
      stepText:
        '铺开一层黄色竹笋纸，一层白色隔油纸，包住整鸡；选择对应的智能菜谱，点按一键烹饪开始预热；',
    },
    {
      stepText:
        '把整鸡埋入粗盐里，放入预热好的蒸烤箱底层（搭配网架使用），烹饪结束，焖10-20分钟，撕掉包装纸，切块或者手撕即可享用。',
    },
  ],
};
// 麻辣烤鱼	立体烧烤	190­°C	30分钟
const menu60 = {
  titleImg: Images.menuTitleImg60,
  titleText: Strings.getLang('dsc_recip_title_60', 'name'),
  foods: [
    {
      foodname: '草鱼',
      weightValue: '1.5千克',
    },
    {
      foodname: '豆芽',
      weightValue: '100克',
    },
    {
      foodname: '豆皮',
      weightValue: '100克',
    },
    {
      foodname: '金针菇',
      weightValue: '100克',
    },
    {
      foodname: '玉米',
      weightValue: '100克',
    },
    {
      foodname: '洋葱',
      weightValue: '100克',
    },
    {
      foodname: '大葱',
      weightValue: '1根',
    },
    {
      foodname: '葱姜蒜末',
      weightValue: '适量',
    },
    {
      foodname: '啤酒',
      weightValue: '500毫升',
    },
    {
      foodname: '麻辣牛油火锅底料',
      weightValue: '150克',
    },
    {
      foodname: '花椒',
      weightValue: '适量',
    },
    {
      foodname: '料酒',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
    {
      foodname: '白糖',
      weightValue: '适量',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '草鱼对半切展开，背部进行改刀，加入盐、料酒、葱姜片、白胡椒粉水浸泡20分钟；',
    },
    {
      stepText: '腌好的鱼用厨房纸巾擦干水（可刷层油），直接平铺在网架上放入机器中层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序，烹饪结束取出；',
    },
    {
      stepText:
        '烤鱼的时候，锅烧热倒油，放入葱姜蒜、一小把花椒、火锅底料，炒化炒出红油，继续加入600ml啤酒，盐适量、香醋1勺，白糖2勺，煮开；',
    },
    {
      stepText:
        '找一个深烤盘，配菜铺底，再铺上烤好的鱼，倒入煮开的汤底，撒上青红椒段、花生米、白芝麻和大葱段，淋上热油，煮开即可享用。',
    },
  ],
};
// 柠香多宝鱼	健康蒸	100°C	15分钟
const menu61 = {
  titleImg: Images.menuTitleImg61,
  titleText: Strings.getLang('dsc_recip_title_61', 'name'),
  foods: [
    {
      foodname: '多宝鱼',
      weightValue: '1条（500克）',
    },
    {
      foodname: '柠檬',
      weightValue: '1 - 2个',
    },
    {
      foodname: '生姜',
      weightValue: '适量',
    },
    {
      foodname: '葱段',
      weightValue: '适量',
    },
    {
      foodname: '辣椒丝',
      weightValue: '少量',
    },
    {
      foodname: '葱丝',
      weightValue: '少量',
    },
    {
      foodname: '食用油',
      weightValue: '10克',
    },
    {
      foodname: '蒸鱼豉油',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText: '准备一盘水，加入姜丝、葱段和盐，调成葱姜水；',
    },
    {
      stepText: '多宝鱼洗净，两面改上十字花刀，放入葱姜水里腌制10分钟；',
    },
    {
      stepText:
        '准备一个碟子，姜片、柠檬片垫底，放入多宝鱼，表面再铺上几片柠檬片，将碟子放在机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序，烹饪结束取出；',
    },
    {
      stepText: '烹饪结束取出倒掉多余的蒸鱼水，放上辣椒丝和葱丝，浇上热油，淋入蒸鱼豉油即可。',
    },
  ],
};
// 鲫鱼豆腐汤	高温蒸	130°C	20分钟
const menu62 = {
  titleImg: Images.menuTitleImg62,
  titleText: Strings.getLang('dsc_recip_title_62', 'name'),
  foods: [
    {
      foodname: '鲫鱼',
      weightValue: '1条（250-300克）',
    },
    {
      foodname: '嫩豆腐',
      weightValue: '1块',
    },
    {
      foodname: '生姜',
      weightValue: '适量',
    },
    {
      foodname: '香葱',
      weightValue: '适量',
    },
    {
      foodname: '枸杞',
      weightValue: '几颗',
    },
    {
      foodname: '猪油',
      weightValue: '10克',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '少许',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
  ],
  cookStep: [
    {
      stepText:
        '将鲫鱼腹部黑膜、贴骨血清洗干净、剪掉鱼鳍后，用厨房纸巾控干水分；生姜切片，香葱切葱花，豆腐切小块焯水待用；',
    },
    {
      stepText: '热锅放入猪油烧热后放入鲫鱼，大火煎1分钟再翻面，将两面煎至微黄上色；',
    },
    {
      stepText:
        '准备一个汤锅，放入豆腐块、鲫鱼、生姜片和枸杞，加入500毫升开水，放入机器底层的网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出放上胡椒粉和盐调味，撒上葱花即可享用。',
    },
  ],
};
// 椒盐烤虾	空气炸	220°C	6分钟
const menu63 = {
  titleImg: Images.menuTitleImg63,
  titleText: Strings.getLang('dsc_recip_title_63', 'name'),
  foods: [
    {
      foodname: '基围虾',
      weightValue: '250克',
    },
    {
      foodname: '葱姜',
      weightValue: '适量',
    },
    {
      foodname: '食用盐',
      weightValue: '5克',
    },
    {
      foodname: '料酒',
      weightValue: '5克',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '10克',
    },
    {
      foodname: '食用油',
      weightValue: '10克',
    },
    {
      foodname: '白芝麻',
      weightValue: '10克',
    },
  ],
  cookStep: [
    {
      stepText: '基围虾用牙签挑出虾线洗净，加入料酒、盐、葱姜，腌制10分钟；',
    },
    {
      stepText: '腌制好的虾摆入烤盘，刷上一层食用油，撒上黑胡椒粉和盐，以及白芝麻增香；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入机器层架中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出食用。',
    },
  ],
};
// 波士顿龙虾	上强烤	220°C	12分钟
const menu64 = {
  titleImg: Images.menuTitleImg64,
  titleText: Strings.getLang('dsc_recip_title_64', 'name'),
  foods: [
    {
      foodname: '波士顿龙虾',
      weightValue: '1只（500克）',
    },
    {
      foodname: '马苏里拉芝士碎',
      weightValue: '100克',
    },
    {
      foodname: '大蒜',
      weightValue: '25克',
    },
    {
      foodname: '黄油',
      weightValue: '10克',
    },
    {
      foodname: '海盐',
      weightValue: '5克',
    },
    {
      foodname: '柠檬',
      weightValue: '半个',
    },
    {
      foodname: '胡椒粉',
      weightValue: '5克',
    },
    {
      foodname: '橄榄油',
      weightValue: '5克',
    },
    {
      foodname: '迷迭香',
      weightValue: '适量',
    },
    {
      foodname: '手指胡萝卜',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText:
        '龙虾刷洗干净，用筷子从尾部穿进去放尿，然后去脚，从背部破开，去掉虾线和内脏，冲洗干净，刷上一层橄榄油，挤上柠檬汁，撒海盐和胡椒粉，腌制10分钟；',
    },
    {
      stepText: '黄油加热融化，加入蒜末，小火炒至金黄，待用；',
    },
    {
      stepText: '腌制好的龙虾放入烤盘，铺上一层黄油蒜蓉，再撒上一层芝士碎；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束后，打开炉门，将烤盘放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 香草三文鱼	健康蒸	60°C	40分钟
const menu65 = {
  titleImg: Images.menuTitleImg65,
  titleText: Strings.getLang('dsc_recip_title_65', 'name'),
  foods: [
    {
      foodname: '三文鱼',
      weightValue: '250克（1段）',
    },
    {
      foodname: '海盐',
      weightValue: '2克',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '1克',
    },
    {
      foodname: '橄榄油',
      weightValue: '20克',
    },
    {
      foodname: '蛋黄酱',
      weightValue: '30克',
    },
    {
      foodname: '青柠檬汁',
      weightValue: '10克',
    },
    {
      foodname: '蜂蜜',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText:
        '三文鱼片表面擦干水分，均匀撒上海盐、黑胡椒粉涂抹均匀，装入真空袋中，再加入橄榄油，抽真空后备用；',
    },
    {
      stepText:
        '放入机器中层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出三文鱼，吸干表面水分备用；',
    },
    {
      stepText: '调汁：碗中加入蛋黄酱、青柠檬汁、蜂蜜拌匀后装在盘内备用；',
    },
    {
      stepText: '用平底锅加入橄榄油，将三文鱼煎至两面金黄，装盘后蘸取酱汁即可享用。',
    },
  ],
};
// 花雕醉蟹	健康蒸	100°C	20分钟
const menu66 = {
  titleImg: Images.menuTitleImg66,
  titleText: Strings.getLang('dsc_recip_title_66', 'name'),
  foods: [
    {
      foodname: '大闸蟹',
      weightValue: '6只',
    },
    {
      foodname: '花雕酒',
      weightValue: '1升',
    },
    {
      foodname: '生抽',
      weightValue: '400毫升',
    },
    {
      foodname: '老抽',
      weightValue: '30毫升',
    },
    {
      foodname: '冰糖',
      weightValue: '320克',
    },
    {
      foodname: '八角',
      weightValue: '5个',
    },
    {
      foodname: '花椒',
      weightValue: '1把',
    },
    {
      foodname: '桂皮',
      weightValue: '1块',
    },
    {
      foodname: '香叶',
      weightValue: '3 - 4片',
    },
    {
      foodname: '陈皮',
      weightValue: '2 - 3片',
    },
    {
      foodname: '干辣椒',
      weightValue: '3 - 4个',
    },
    {
      foodname: '生姜片',
      weightValue: '若干',
    },
    {
      foodname: '柠檬片',
      weightValue: '若干',
    },
  ],
  cookStep: [
    {
      stepText: '大闸蟹用刷子洗净，肚子朝上放上姜片摆入蒸笼，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序，程序后结束取出；',
    },
    {
      stepText:
        '干料炒香，加入生抽、老抽、冰糖煮开至冰糖融化，倒入花雕酒、柠檬片，继续煮开，关火冷却；',
    },
    {
      stepText: '蒸好的螃蟹浸泡进卤酒汁，盖上保鲜膜冷藏腌制24小时即可享用。',
    },
  ],
};
// 盐焗帝王蟹	风扇烤	220°C	15分钟
const menu67 = {
  titleImg: Images.menuTitleImg67,
  titleText: Strings.getLang('dsc_recip_title_67', 'name'),
  foods: [
    {
      foodname: '帝王蟹',
      weightValue: '1只（2500克）',
    },
    {
      foodname: '粗盐',
      weightValue: '5000克',
    },
    {
      foodname: '料酒',
      weightValue: '50克',
    },
    {
      foodname: '干辣椒',
      weightValue: '100克',
    },
    {
      foodname: '八角',
      weightValue: '100克',
    },
    {
      foodname: '桂皮',
      weightValue: '100克',
    },
    {
      foodname: '香叶',
      weightValue: '100克',
    },
    {
      foodname: '花椒',
      weightValue: '100克',
    },
  ],
  cookStep: [
    {
      stepText: '帝王蟹洗净擦干备用；',
    },
    {
      stepText: '锅内放5千克粗盐炒热后，加入大料炒香；',
    },
    {
      stepText: '先倒一部分粗盐在烤盘上放上帝王蟹，继续撒粗盐裹满帝王蟹，再淋适量料酒去腥提鲜；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 银丝蒸鲍鱼	健康蒸	100°C	8分钟
const menu68 = {
  titleImg: Images.menuTitleImg68,
  titleText: Strings.getLang('dsc_recip_title_68', 'name'),
  foods: [
    {
      foodname: '鲍鱼',
      weightValue: '6只',
    },
    {
      foodname: '龙口粉丝',
      weightValue: '80克',
    },
    {
      foodname: '小葱葱花',
      weightValue: '25克',
    },
    {
      foodname: '金针菇',
      weightValue: '75克',
    },
    {
      foodname: '蒸鱼豉油',
      weightValue: '10克',
    },
    {
      foodname: '鲜蒜蓉',
      weightValue: '300克',
    },
    {
      foodname: '红尖椒粒',
      weightValue: '15克',
    },
    {
      foodname: '食用油',
      weightValue: '100克',
    },
    {
      foodname: '盐',
      weightValue: '3克',
    },
    {
      foodname: '味精',
      weightValue: '14克',
    },
    {
      foodname: '鸡粉',
      weightValue: '8克',
    },
    {
      foodname: '糖',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText:
        '制作金银蒜酱：锅中加入食用油烧至150°C，下入一半鲜蒜蓉，小火炸至金黄捞出，再将油继续加热至180°C，放入剩下的蒜蓉，小火炸1分钟左右关火。加入红尖椒粒、味精、鸡粉、糖、盐和第一次炸好的蒜蓉，拌匀即可盛出；',
    },
    {
      stepText: '粉丝泡温水，剪成小段，处理干净的鲍鱼表面划上十字花刀；',
    },
    {
      stepText:
        '在粉丝和烫过的金针菇中加入适量金银蒜酱拌匀，垫入鲍鱼壳中，鲍鱼加入蒜蓉酱拌匀，摆放在鲍鱼壳上，放在机器中层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束，取出食材，撒上葱花淋热油和蒸鱼豉油即可享用。',
    },
  ],
};
// 芝士焗扇贝	风扇烤	200°C	8分钟
const menu69 = {
  titleImg: Images.menuTitleImg69,
  titleText: Strings.getLang('dsc_recip_title_69', 'name'),
  foods: [
    {
      foodname: '扇贝',
      weightValue: '6只',
    },
    {
      foodname: '大蒜',
      weightValue: '1瓣',
    },
    {
      foodname: '黄油',
      weightValue: '13克',
    },
    {
      foodname: '盐',
      weightValue: '0.5克',
    },
    {
      foodname: '黑胡椒粉',
      weightValue: '少许',
    },
    {
      foodname: '马苏里拉芝士碎',
      weightValue: '60克',
    },
  ],
  cookStep: [
    {
      stepText: '将扇贝外壳刷洗干净，轻轻撬开，剔下扇贝肉，去除内脏和腮，冲洗干净放入贝壳中备用；',
    },
    {
      stepText:
        '大蒜切末，将黄油放入锅中加热融化，倒入大蒜，炒出香味，放入盐和黑胡椒粉，翻拌均匀；',
    },
    {
      stepText: '将扇贝放在铺有锡纸的烤盘上，贝壳内加入少量黄油蒜末，再均匀的撒满芝士；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；预热结束，打开炉门，烤盘放入内腔中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 盐焗大虾
const menu70 = {
  titleImg: Images.menuTitleImg70,
  titleText: Strings.getLang('dsc_recip_title_70', 'name'),
  foods: [
    {
      foodname: '黑虎虾',
      weightValue: '250克',
    },
    {
      foodname: '粗盐',
      weightValue: '1千克',
    },
    {
      foodname: '八角',
      weightValue: '3-4颗',
    },
    {
      foodname: '香叶',
      weightValue: '3-4片',
    },
    {
      foodname: '花椒',
      weightValue: '3克',
    },
    {
      foodname: '姜丝',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '鲜虾洗净，去掉虾线，用签子串起来；',
    },
    {
      stepText: '准备一个烤盘铺上油纸，铺满一层盐，放入少许八角、香叶、花椒和姜丝；',
    },
    {
      stepText: '整齐摆放一层大虾，最后倒入剩余的粗盐覆盖住；',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层（搭配网架使用），烹饪结束焖2分钟取出。',
    },
  ],
};
// 照烧鳗鱼
const menu71 = {
  titleImg: Images.menuTitleImg71,
  titleText: Strings.getLang('dsc_recip_title_71', 'name'),
  foods: [
    {
      foodname: '鳗鱼',
      weightValue: '2条',
    },
    {
      foodname: '姜丝、葱段',
      weightValue: '适量',
    },
    { title: '调味：' },
    {
      foodname: '照烧酱',
      weightValue: '2大勺',
    },
    {
      foodname: '食用盐、白糖、五香粉、老抽',
      weightValue: '各1/2勺',
    },
    {
      foodname: '酱油',
      weightValue: '1勺',
    },
    {
      foodname: '蜂蜜',
      weightValue: '适量',
    },
    {
      foodname: '海苔、白芝麻、葱花',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '鳗鱼去骨，冲洗干净，控干水分，对半切成合适的条状；',
    },
    {
      stepText: '加入葱段、姜丝、盐、糖、五香粉、酱油，老抽，照烧酱抓匀，腌制10分钟；',
    },
    {
      stepText: '平铺在铺有锡纸的网架或烤盘上，刷上一层蜂蜜；',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层，期间可翻面和刷多次照烧酱，增加上色和风味；',
    },
    {
      stepText: '烤制结束取出，切成小块，撒点海苔、葱花和白芝麻即可。',
    },
  ],
};
// 蒸卤面	健康蒸	100°C	15分钟
const menu72 = {
  titleImg: Images.menuTitleImg72,
  titleText: Strings.getLang('dsc_recip_title_72', 'name'),
  foods: [
    {
      foodname: '鲜面条',
      weightValue: '200克',
    },
    {
      foodname: '五花肉',
      weightValue: '30克',
    },
    {
      foodname: '长豆角',
      weightValue: '20克',
    },
    {
      foodname: '生姜',
      weightValue: '一小块',
    },
    {
      foodname: '八角',
      weightValue: '2克',
    },
    {
      foodname: '老抽',
      weightValue: '5毫升',
    },
    {
      foodname: '香油',
      weightValue: '5毫升',
    },
  ],
  cookStep: [
    {
      stepText: '豆角切段、肉和姜切小片备用；',
    },
    {
      stepText: '先蒸面条，放入机器底层蒸盘，启动健康蒸模式100°C蒸15分钟；',
    },
    {
      stepText: '热锅起油，姜炒香后放肉、老抽，炒熟后放入豆角、八角、盐，炒至半生时加水；',
    },
    {
      stepText:
        '菜汤分次加入面条中，连碗一起放入蒸烤箱底层蒸盘，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出，拌上香油即可享用。',
    },
  ],
};
// 炸酱面	猛火/	1100w转300w	3.5分钟转3分钟
const menu73 = {
  titleImg: Images.menuTitleImg73,
  titleText: Strings.getLang('dsc_recip_title_73', 'name'),
  foods: [
    {
      foodname: '鲜面条',
      weightValue: '200克',
    },
    {
      foodname: '大葱',
      weightValue: '5克',
    },
    {
      foodname: '香葱',
      weightValue: '5克',
    },
    {
      foodname: '生姜',
      weightValue: '3克',
    },
    {
      foodname: '五花肉',
      weightValue: '100克',
    },
    {
      foodname: '色拉油',
      weightValue: '15克',
    },
    {
      foodname: '黄豆酱',
      weightValue: '100克',
    },
  ],
  cookStep: [
    {
      stepText:
        '五花肉洗净沥干，切成0.5厘米见方的肉丁，香葱洗净，切成葱花，生姜、大葱切末，面条煮熟；',
    },
    {
      stepText:
        '取一个适用于微波炉的较深器皿，倒入色拉油，加入切好的肉丁、姜末、葱末搅拌均匀，盖上盖子，放入机器底层网架中心位置；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '3分钟程序自动暂停，打开炉门，取出器皿；',
    },
    {
      stepText:
        '倒入黄豆酱搅拌均匀，将器皿重新放回机器网架上，关上炉门继续烹饪3分钟，程序结束后将器皿取出；',
    },
    {
      stepText: '再将煮好的面条挑入碗中，拌上炸好的酱，撒上葱花即可享用。',
    },
  ],
};
// 立夏饭	健康蒸	100°C	30分钟
const menu74 = {
  titleImg: Images.menuTitleImg74,
  titleText: Strings.getLang('dsc_recip_title_74', 'name'),
  foods: [
    {
      foodname: '大米',
      weightValue: '200克',
    },
    {
      foodname: '腊肠',
      weightValue: '50克',
    },
    {
      foodname: '咸肉',
      weightValue: '40克',
    },
    {
      foodname: '胡萝卜',
      weightValue: '20克',
    },
    {
      foodname: '竹笋',
      weightValue: '25克',
    },
    {
      foodname: '干香菇',
      weightValue: '5朵',
    },
    {
      foodname: '豌豆',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '干香菇提前泡发，将所有食材处理成小丁，再将腊肠和肉丁煸炒出油；',
    },
    {
      stepText: '倒入剩下的菜丁轻轻翻炒；',
    },
    {
      stepText: '将炒好的肉菜丁和大米倒入碗中混合，倒入适量的水，放在机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 腊味煲仔饭	高温蒸	120°C	30分钟+15分钟
const menu75 = {
  titleImg: Images.menuTitleImg75,
  titleText: Strings.getLang('dsc_recip_title_75', 'name'),
  foods: [
    {
      foodname: '大米',
      weightValue: '200克',
    },
    {
      foodname: '腊肠',
      weightValue: '100克',
    },
    {
      foodname: '腊肉',
      weightValue: '50克',
    },
    {
      foodname: '小油菜',
      weightValue: '3根',
    },
    {
      foodname: '料酒',
      weightValue: '15毫升',
    },
    {
      foodname: '生抽',
      weightValue: '30毫升',
    },
    {
      foodname: '白砂糖',
      weightValue: '5克',
    },
    {
      foodname: '芝麻香油',
      weightValue: '10毫升',
    },
    {
      foodname: '老姜',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '大米淘洗干净，倒入砂锅中，加入适量水，浸泡10分钟；',
    },
    {
      stepText: '广式腊肠切片，腊肉切薄片，将切好的腊肠和腊肉片放入水中浸泡5分钟，捞出备用；',
    },
    {
      stepText: '大米中调入油，搅拌均匀，盖上砂锅盖，留出气口，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '第一段程序结束蜂鸣声提示，打开炉门，取出砂锅，铺上腊肠和腊肉，盖好盖子重新放回机器，关上炉门继续烹饪；',
    },
    {
      stepText: '程序结束后取出砂锅，淋上生抽、老抽、芝麻香油、白砂糖和混合调味汁，拌匀即可享用。',
    },
  ],
};
// 香菇鸡肉饭	健康蒸	100°C	35分钟
const menu76 = {
  titleImg: Images.menuTitleImg76,
  titleText: Strings.getLang('dsc_recip_title_76', 'name'),
  foods: [
    {
      foodname: '大米',
      weightValue: '300克',
    },
    {
      foodname: '鸡肉',
      weightValue: '250克',
    },
    {
      foodname: '香葱',
      weightValue: '10克',
    },
    {
      foodname: '姜',
      weightValue: '10克',
    },
    {
      foodname: '干香菇',
      weightValue: '40克',
    },
    {
      foodname: '水',
      weightValue: '400克',
    },
    {
      foodname: '生抽',
      weightValue: '15克',
    },
    {
      foodname: '盐',
      weightValue: '3克',
    },
  ],
  cookStep: [
    {
      stepText:
        '姜切丝备用，干香菇泡发后切片，鸡块洗净后，加入香菇、盐、生抽、姜丝拌匀腌制入味。香葱切段备用；',
    },
    {
      stepText:
        '大米淘洗好，放入砂煲或者大碗中，加水，将腌制入味的鸡块平铺在大米表面，砂煲放入机器内腔中层网架；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后，焖5分钟拿出，撒上葱花即可享用。',
    },
  ],
};
// 莲枣猪肝粥	高温蒸	110°C	40分钟
const menu77 = {
  titleImg: Images.menuTitleImg77,
  titleText: Strings.getLang('dsc_recip_title_77', 'name'),
  foods: [
    {
      foodname: '粥米',
      weightValue: '100克',
    },
    {
      foodname: '猪肝',
      weightValue: '50克',
    },
    {
      foodname: '莲子',
      weightValue: '10克',
    },
    {
      foodname: '红枣',
      weightValue: '几颗',
    },
    {
      foodname: '清水',
      weightValue: '900克',
    },
    {
      foodname: '姜丝',
      weightValue: '少量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
    {
      foodname: '葱花',
      weightValue: '适量',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '莲子提前用清水泡开，粥米清洗干净浸泡30分钟；',
    },
    {
      stepText:
        '粥米、莲子、红枣和姜丝倒入砂锅，放入一勺食用油搅拌均匀，加入清水，放在机器底层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '猪肝切片，把血水冲洗干净，加入盐、玉米淀粉、白胡椒粉、抓匀备用；',
    },
    {
      stepText:
        '烹饪结束前10分钟，打开炉门，取出砂锅，将猪肝和姜丝加入粥里，关门继续运行至程序结束取出，放入盐、白胡椒粉调味，最后撒上葱花即可享用。',
    },
  ],
};
// 干贝滑鸡粥	养生炖	110°C	40分钟
const menu78 = {
  titleImg: Images.menuTitleImg78,
  titleText: Strings.getLang('dsc_recip_title_78', 'name'),
  foods: [
    {
      foodname: '粥米',
      weightValue: '100克',
    },
    {
      foodname: '鸡肉',
      weightValue: '100克',
    },
    {
      foodname: '干贝',
      weightValue: '几颗',
    },
    {
      foodname: '干香菇',
      weightValue: '几朵',
    },
    {
      foodname: '清水',
      weightValue: '900克',
    },
    {
      foodname: '姜片',
      weightValue: '2片',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
    {
      foodname: '葱花',
      weightValue: '适量',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '生抽',
      weightValue: '1勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
    {
      foodname: '白胡椒粉',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '瑶柱、干香菇提前用清水泡开，粥米清洗干净浸泡30分钟；',
    },
    {
      stepText: '粥米、瑶柱倒入砂锅，放入一勺食用油搅拌均匀，加入清水，放入机器底层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '鸡块洗净加入料酒、生抽、蚝油、白胡椒粉拌匀后，加入玉米淀粉、食用油拌匀，腌制30分钟，香菇切片待用；',
    },
    {
      stepText:
        '烹饪结束前10分钟加入鸡块、香菇片和姜片，继续运行至烹饪结束取出，放入白胡椒粉调味，最后撒上葱花即可享用。',
    },
  ],
};
// 荠菜排骨粥	高温蒸	110°C	40分钟
const menu79 = {
  titleImg: Images.menuTitleImg79,
  titleText: Strings.getLang('dsc_recip_title_79', 'name'),
  foods: [
    {
      foodname: '粥米',
      weightValue: '100克',
    },
    {
      foodname: '排骨',
      weightValue: '200克',
    },
    {
      foodname: '芥菜',
      weightValue: '50克',
    },
    {
      foodname: '生姜',
      weightValue: '少量',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '清水',
      weightValue: '900克',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '少量',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
  ],
  cookStep: [
    {
      stepText: '粥米清洗干净浸泡30分钟；',
    },
    {
      stepText: '芥菜切成丝状，姜切片切丝待用；',
    },
    {
      stepText:
        '排骨泡干净血水冲洗干净，冷水下锅，加入葱结、姜片和料酒，焯水捞出控干水分，放入锅里煎至金黄上色，待用；',
    },
    {
      stepText:
        '粥米、排骨、姜丝倒入砂锅，放入一勺食用油搅拌均匀，加入清水，将砂锅放在机器底层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束前10分钟加入芥菜，继续运行至程序结束，取出放盐调味即可享用。',
    },
  ],
};
// 白菜猪肉饺	健康蒸	100°C	15分钟
const menu80 = {
  titleImg: Images.menuTitleImg80,
  titleText: Strings.getLang('dsc_recip_title_80', 'name'),
  foods: [
    {
      foodname: '饺子皮',
      weightValue: '300克',
    },
    {
      foodname: '猪肉',
      weightValue: '300克',
    },
    {
      foodname: '白菜',
      weightValue: '400克',
    },
    {
      foodname: '生抽',
      weightValue: '15克',
    },
    {
      foodname: '蚝油',
      weightValue: '10克',
    },
    {
      foodname: '料酒',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '11克',
    },
    {
      foodname: '鸡精',
      weightValue: '3克',
    },
  ],
  cookStep: [
    {
      stepText: '猪肉去除猪皮，剁成馅，白菜切小丁；',
    },
    {
      stepText:
        '白菜加入盐拌匀，5分钟后挤去水分，加入猪肉糜，再加入料酒、生抽、蚝油、盐、鸡精，顺着一个方向搅拌上劲；',
    },
    {
      stepText: '拿一张饺子皮放少许肉馅，包好备用；',
    },
    {
      stepText:
        '蒸盘铺蒸笼布，整齐的摆上饺子，放入机器底层，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出，盛入盘中即可享用。',
    },
  ],
};
// 桂花汤圆	大火+中火	900w转300w	1分钟转3分钟
const menu81 = {
  titleImg: Images.menuTitleImg81,
  titleText: Strings.getLang('dsc_recip_title_81', 'name'),
  foods: [
    {
      foodname: '水磨糯米粉',
      weightValue: '200克',
    },
    {
      foodname: '温水',
      weightValue: '175克',
    },
    {
      foodname: '熟黑芝麻碎',
      weightValue: '50克',
    },
    {
      foodname: '猪油',
      weightValue: '80克',
    },
    {
      foodname: '白砂糖',
      weightValue: '90克',
    },
    {
      foodname: '糖桂花',
      weightValue: '15克',
    },
    {
      foodname: '干桂花',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText: '准备一个玻璃碗，加入猪油、白砂糖和黑芝麻碎拌透；',
    },
    {
      stepText: '搓成圆馅心，5克左右一个的小粒，放入冰箱冷藏；',
    },
    {
      stepText: '糯米粉加温水，揉成光滑的糯米粉团，面团湿润有光泽，且能做到手、盆、面团三不沾；',
    },
    {
      stepText:
        '面团搓成粗长条，分成每个约15-17克的小剂子，捏成四周薄中间厚的包入黑芝麻馅，收口后搓圆；冷冻保存，食用时加热；',
    },
    {
      stepText:
        '陶瓷容器中加入汤圆和没过汤圆的热水，放入机器底层网架中心位置，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出汤圆，勺入糖桂花，撒上干桂花即可享用。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    {
      promptText: '该程序适用于加热冷冻汤圆食品；适合1-2人份，5-10个左右；如果加量需要适当增加时间',
    },
  ],
};
// 定胜糕	健康蒸	100°C	15分钟
const menu82 = {
  titleImg: Images.menuTitleImg82,
  titleText: Strings.getLang('dsc_recip_title_82', 'name'),
  foods: [
    {
      foodname: '粘米粉',
      weightValue: '150克',
    },
    {
      foodname: '水磨糯米粉',
      weightValue: '100克',
    },
    {
      foodname: '干桂花',
      weightValue: '15克',
    },
    {
      foodname: '清水',
      weightValue: '150克',
    },
    {
      foodname: '红曲粉',
      weightValue: '2克',
    },
    {
      foodname: '抹茶粉',
      weightValue: '2克',
    },
    {
      foodname: '红豆沙',
      weightValue: '100克',
    },
  ],
  cookStep: [
    {
      stepText: '干桂花加入150克热水泡开，过滤掉桂花取水待用；',
    },
    {
      stepText:
        '粘米粉和糯米粉混合均匀，过筛一遍，少量多次加入桂花水，拌制均匀用手搓成小颗粒，搓到用手可捏成团，一碰即散的状态即可；',
    },
    {
      stepText: '再次过筛一遍，分成均等的两份，一份加入红曲粉，一份加入抹茶粉，拌制均匀；',
    },
    {
      stepText:
        '准备一个定胜糕模具，先加入一半的粉，压实挖洞，包入10g豆沙馅，再放入了另一半的粉，压实压满，定型脱模在油纸上，放入蒸盘里；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将蒸盘放入机器底层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束取出晾凉开吃。',
    },
  ],
};
// 咸蛋黄鲜肉粽	健康蒸	100°C	120分钟
const menu83 = {
  titleImg: Images.menuTitleImg83,
  titleText: Strings.getLang('dsc_recip_title_83', 'name'),
  foods: [
    {
      foodname: '糯米',
      weightValue: '500克',
    },
    {
      foodname: '绿豆',
      weightValue: '150克',
    },
    {
      foodname: '五花肉',
      weightValue: '250克',
    },
    {
      foodname: '咸蛋黄',
      weightValue: '8个',
    },
    {
      foodname: '粽叶',
      weightValue: '多片',
    },
    {
      foodname: '葱段',
      weightValue: '适量',
    },
    {
      foodname: '姜片',
      weightValue: '适量',
    },
    {
      foodname: '生抽',
      weightValue: '4勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '老抽',
      weightValue: '2勺',
    },
    {
      foodname: '盐',
      weightValue: '少量',
    },
    {
      foodname: '白糖',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText:
        '糯米、绿豆放入清水浸泡3小时以上，粽叶刷洗干净，放入水里煮制20分钟煮软后泡入冷水，待用；',
    },
    {
      stepText:
        '五花肉切成块，放入生抽、蚝油、盐和白糖，料酒和老抽，葱段和姜片等进行调味上色去腥，盖上保鲜膜腌制2小时；',
    },
    {
      stepText:
        '新鲜咸蛋黄放入油里泡制30分钟，沥干油脂，放入机器中层烤盘，启动上下焙烤180°C烤6分钟烤熟，泡好的糯米沥干水分，加入适量盐和3勺生抽、1勺老抽拌制均匀进行调味；',
    },
    {
      stepText:
        '取两片粽叶，首尾重叠在一起，放入糯米和猪肉咸蛋黄然后把上面的粽叶压下去，包好缠上棉线即可；',
    },
    {
      stepText:
        '放入机器底层蒸盘，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 陕西凉皮	健康蒸	100°C	7分钟
const menu84 = {
  titleImg: Images.menuTitleImg84,
  titleText: Strings.getLang('dsc_recip_title_84', 'name'),
  foods: [
    {
      foodname: '中筋面粉',
      weightValue: '200克',
    },
    {
      foodname: '水',
      weightValue: '900克',
    },
    {
      foodname: '盐',
      weightValue: '3克',
    },
    {
      foodname: '生抽',
      weightValue: '10克',
    },
    {
      foodname: '醋',
      weightValue: '5克',
    },
    {
      foodname: '蒜水',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '3小勺',
    },
    {
      foodname: '油泼辣子',
      weightValue: '10克',
    },
    {
      foodname: '黄瓜丝',
      weightValue: '50克',
    },
  ],
  cookStep: [
    {
      stepText: '干面粉加适量的水和一点盐和成面团，然后盖湿布醒上十几分钟；',
    },
    {
      stepText:
        '再找一个稍大的盆加入凉水，把面团放进去像洗衣服一样揉抓，水会越洗越白，把洗到最后留在手心的一小块面筋取出；',
    },
    {
      stepText: '将面粉水过筛一遍，放进冰箱冷藏静置4小时，只保留最后沉底的面糊备用；',
    },
    {
      stepText:
        '找一个平底的容器，抹上一层薄油，舀一勺面糊到盘中，转动盘子让面糊挂在整个盘子中（大约2 - 3毫米），放入机器中层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束后取出晾凉，将晾凉的凉皮切成条，加入调料和黄瓜丝拌匀即可享用。',
    },
  ],
};
// 广式肠粉	健康蒸	100°C	7分钟
const menu85 = {
  titleImg: Images.menuTitleImg85,
  titleText: Strings.getLang('dsc_recip_title_85', 'name'),
  foods: [
    {
      foodname: '玉米淀粉',
      weightValue: '12克',
    },
    {
      foodname: '粘米粉',
      weightValue: '100克',
    },
    {
      foodname: '澄粉',
      weightValue: '130克',
    },
    {
      foodname: '植物油',
      weightValue: '20克',
    },
    {
      foodname: '清水',
      weightValue: '600克',
    },
    {
      foodname: '猪肉糜',
      weightValue: '100克',
    },
    {
      foodname: '生菜',
      weightValue: '100克',
    },
    {
      foodname: '葱花',
      weightValue: '少许',
    },
    {
      foodname: '蒜',
      weightValue: '50克',
    },
    {
      foodname: '香菇',
      weightValue: '2个',
    },
    {
      foodname: '老抽',
      weightValue: '5克',
    },
    {
      foodname: '生抽',
      weightValue: '10克',
    },
    {
      foodname: '蚝油',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
    {
      foodname: '料酒',
      weightValue: '少许',
    },
  ],
  cookStep: [
    {
      stepText: '将全部粉类混合在碗中，将清水慢慢倒入粉中，用筷子搅拌均匀，过筛一遍；',
    },
    {
      stepText:
        '蒜切末，准备酱汁：老抽、生抽、蚝油拌匀。起锅热油，倒入蒜末爆香，倒入香菇丁炒香，再倒入酱汁继续翻炒，翻炒均匀后加一碗清水，熬煮浓稠就可以了；',
    },
    {
      stepText:
        '找一个平底不锈钢烤盘，表面薄薄刷一层油，将静置好的粉浆重新搅拌均匀，舀两勺倒入盘中，让粉浆均匀铺满整个烤盘，撒上肉末，再撒少许葱花和生菜，将烤盘放入机器中层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束后取出，用刮板轻轻刮起肠粉，淋上酱汁即可享用。',
    },
  ],
};
// 豆沙青团	健康蒸	100°C	15分钟
const menu86 = {
  titleImg: Images.menuTitleImg86,
  titleText: Strings.getLang('dsc_recip_title_86', 'name'),
  foods: [
    {
      title: '青团',
    },
    {
      foodname: '水磨糯米粉',
      weightValue: '200克',
    },
    {
      foodname: '粘米粉',
      weightValue: '80克',
    },
    {
      foodname: '麦青粉',
      weightValue: '16克',
    },
    {
      foodname: '细砂糖',
      weightValue: '40克',
    },
    {
      foodname: '玉米油',
      weightValue: '20克',
    },
    {
      foodname: '热水',
      weightValue: '200克（70 - 80度）',
    },
    {
      foodname: '红豆沙',
      weightValue: '400克',
    },
    {
      foodname: '熟油',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '将食材中的粉类和白糖混均匀，再加入玉米油和热水拌制均匀，揉搓成团；',
    },
    {
      stepText: '分成35g一个的剂子搓圆，中间按个窝包入25g的红豆沙，用虎口收口搓圆；',
    },
    {
      stepText: '青团底下垫蒸纸，放入蒸盘里，放入机器底层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出，刷上一层熟油，一个个包上保鲜膜，常温放置尽快食用。',
    },
  ],
};
// 手工馒头	健康蒸	100°C	18分钟
const menu87 = {
  titleImg: Images.menuTitleImg87,
  titleText: Strings.getLang('dsc_recip_title_87', 'name'),
  foods: [
    {
      foodname: '中筋面粉',
      weightValue: '500克',
    },
    {
      foodname: '泡打粉',
      weightValue: '5克',
    },
    {
      foodname: '白糖',
      weightValue: '80克',
    },
    {
      foodname: '酵母',
      weightValue: '5克',
    },
    {
      foodname: '温水',
      weightValue: '260克',
    },
    {
      foodname: '猪油',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText: '40°C左右的温水倒入大碗里，加入酵母，静置5分钟；',
    },
    {
      stepText:
        '加入面粉、泡打粉和白糖、猪油，先用筷子搅拌成絮状，再用手揉成不粘手光滑的面团，静置10分钟；',
    },
    {
      stepText:
        '排气搓成均等的长条，（揉好的面团切开来的切口是平整没有大气孔的）用刮板分成50 - 60g一个的剂子，滚圆排气揉至光滑，放在蒸盘上（每个馒头底下需垫蒸笼纸）；',
    },
    {
      stepText:
        '将蒸盘放入机器底层，选择发酵模式35°C、30分钟，发酵至1.5倍大小（发好的面团是轻按表皮，能缓慢回弹）；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后焖5分钟再取出享用。',
    },
  ],
};
// 葱油花卷	健康蒸	100°C	18分钟
const menu88 = {
  titleImg: Images.menuTitleImg88,
  titleText: Strings.getLang('dsc_recip_title_88', 'name'),
  foods: [
    {
      foodname: '温水',
      weightValue: '160克',
    },
    {
      foodname: '干酵母',
      weightValue: '3克',
    },
    {
      foodname: '白砂糖',
      weightValue: '5克',
    },
    {
      foodname: '中筋面粉',
      weightValue: '300克',
    },
    {
      foodname: '小苏打',
      weightValue: '1克',
    },
    {
      foodname: '小葱',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
    {
      foodname: '胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '葱切成葱花，加入少量小苏打搅拌均匀（蒸后的葱花不会变黄）；',
    },
    {
      stepText: '先将酵母、白糖和温水搅拌，让酵母化开，提高活性；',
    },
    {
      stepText: '中筋面粉倒入搅面桶，加入液体，启动厨师机搅打成光滑的面团；',
    },
    {
      stepText: '松弛10分钟，擀成长方形大面片，抹上一层食用油，撒上盐、胡椒粉和葱花；',
    },
    {
      stepText:
        '将1 / 3的面片对折排出空气，再把剩下的面片折过来，轻压排出空气，再抹一层油，切成1.5 - 2cm长的长条，窄一个宽一个相继切完，窄条放在宽条上面，取一根筷子在中间压下去，双手拉长一点反过来，用筷子绕一圈，收口朝下压下去，依次做完；',
    },
    {
      stepText:
        '放入机器底层蒸盘，启动发酵35°C、30 - 40分钟至两倍大小后，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束再焖5分钟即可取出享用。',
    },
  ],
};
// 糯米烧麦	健康蒸	100°C	第一段40分钟，第二段18分钟
const menu89 = {
  titleImg: Images.menuTitleImg89,
  titleText: Strings.getLang('dsc_recip_title_89', 'name'),
  foods: [
    {
      foodname: '糯米',
      weightValue: '200克',
    },
    {
      foodname: '饺子皮',
      weightValue: '100克',
    },
    {
      foodname: '干香菇',
      weightValue: '8朵',
    },
    {
      foodname: '腊肠',
      weightValue: '2根',
    },
    {
      foodname: '什锦粒',
      weightValue: '150克',
    },
  ],
  cookStep: [
    {
      stepText: '将糯米和干香菇提前2小时用清水泡开；',
    },
    {
      stepText:
        '泡好的糯米放入蒸笼里（不用加水），放入机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '运行第一段程序结束取出待用；',
    },
    {
      stepText:
        '热锅热油下入腊肠炒至变色后，加入香菇、什锦粒炒熟，再放入糯米饭，加入生抽、盐调味翻炒均匀上色，盛出待用；',
    },
    {
      stepText: '擀大饺子皮，中间放入烧麦馅，将四周收起来，用虎口收紧，装入蒸笼里；',
    },
    {
      stepText: '放回机器蒸盘上，继续运行第二段程序，烹饪结束焖2分钟再取出享用。',
    },
  ],
};
// 水晶虾饺	健康蒸	100°C	18分钟
const menu90 = {
  titleImg: Images.menuTitleImg90,
  titleText: Strings.getLang('dsc_recip_title_90', 'name'),
  foods: [
    {
      title: '饺皮',
    },
    {
      foodname: '澄粉',
      weightValue: '200克',
    },
    {
      foodname: '生粉',
      weightValue: '50克',
    },
    {
      title: '內馅',
    },
    {
      foodname: '鲜虾',
      weightValue: '500克',
    },
    {
      foodname: '胡萝卜',
      weightValue: '1根',
    },
    {
      foodname: '猪肉',
      weightValue: '180克',
    },
    {
      foodname: '猪油',
      weightValue: '20克',
    },
    {
      foodname: '盐',
      weightValue: '7克',
    },
    {
      foodname: '白砂糖',
      weightValue: '5克',
    },
    {
      foodname: '姜汁',
      weightValue: '5毫升',
    },
  ],
  cookStep: [
    {
      stepText:
        '鲜虾洗净去壳，挑去虾线，剁成小段，再将猪肉剁成丁和虾段混合，调入盐、细砂糖和姜汁，顺时针方向搅拌起胶成馅料；',
    },
    {
      stepText:
        '澄粉、生粉、和盐混合均匀，慢慢注入煮沸的开水，边倒变用筷子快速搅拌成雪花状。带面团降温，加入猪油搓揉均匀，盖上保鲜膜醒10分钟；',
    },
    {
      stepText:
        '面团搓成长条，分成20克1个的小剂子，擀成中间略厚，四周略薄的圆饼形，包入馅料，整形收口，笼屉里垫上蒸笼纸，摆上虾饺；',
    },
    {
      stepText:
        '放入机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 玉米面发糕	1、发酵；2、健康蒸	1、发酵35°C；2、健康蒸100°C	1、发酵40分钟；2、健康蒸40分钟
const menu91 = {
  titleImg: Images.menuTitleImg91,
  titleText: Strings.getLang('dsc_recip_title_91', 'name'),
  foods: [
    {
      foodname: '中筋面粉',
      weightValue: '250克',
    },
    {
      foodname: '玉米面',
      weightValue: '50克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '190克',
    },
    {
      foodname: '细砂糖',
      weightValue: '20克',
    },
    {
      foodname: '酵母',
      weightValue: '3克',
    },
    {
      foodname: '葡萄干',
      weightValue: '25克',
    },
  ],
  cookStep: [
    {
      stepText: '葡萄干提前用水泡发，牛奶微温状态下加入酵母，静置3分钟，搅拌均匀；',
    },
    {
      stepText: '将酵母液加入玉米面中混合均匀，加入细砂糖和面粉揉成团；',
    },
    {
      stepText:
        '收圆放入模具里，盖上保鲜膜，放入机器底层网架，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '发酵结束，面团发至2倍大时取出，表面撒少许葡萄干，盖上保鲜膜扎孔；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 神仙粥
const menu92 = {
  titleImg: Images.menuTitleImg92,
  titleText: Strings.getLang('dsc_recip_title_92', 'name'),
  foods: [
    {
      foodname: '圆糯米',
      weightValue: '50克',
    },
    {
      foodname: '生姜（不用去皮）',
      weightValue: '3-5片',
    },
    {
      foodname: '小葱段',
      weightValue: '7根',
    },
    {
      foodname: '清水',
      weightValue: '450毫升',
    },
    {
      foodname: '陈醋',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText: '糯米提前用清水浸泡30分钟，沥干水分；',
    },
    {
      stepText: '倒入炖碗，加入450ml清水，生姜片，葱段；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪30分钟加入陈醋，继续烹饪至结束取出。',
    },
  ],
};
// 盐蒸橙子	健康蒸	100°C	25分钟
const menu93 = {
  titleImg: Images.menuTitleImg93,
  titleText: Strings.getLang('dsc_recip_title_93', 'name'),
  foods: [
    {
      foodname: '橙子',
      weightValue: '2个',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '用盐将橙子的表皮搓洗干净；',
    },
    {
      stepText: '橙子头切开，将盐洒在橙子切面处；',
    },
    {
      stepText: '用叉子戳捣橙子肉，再盖上橙子盖，放入机器中层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出橙子即可享用。',
    },
  ],
};
// 风干柠檬片	干果	70°C	120分钟
const menu94 = {
  titleImg: Images.menuTitleImg94,
  titleText: Strings.getLang('dsc_recip_title_94', 'name'),
  foods: [
    {
      foodname: '柠檬',
      weightValue: '3-4个',
    },
  ],
  cookStep: [
    {
      stepText: '用适量的盐搓洗干净柠檬外皮；',
    },
    {
      stepText: '切成2 - 3mm的薄片（越薄越好），铺在网架上，将网架放入机器中层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出即可享用。',
    },
  ],
};
// 红烧冬瓜	高火	900w	7分钟30s
const menu95 = {
  titleImg: Images.menuTitleImg95,
  titleText: Strings.getLang('dsc_recip_title_95', 'name'),
  foods: [
    {
      foodname: '冬瓜',
      weightValue: '500克',
    },
    {
      foodname: '青红尖椒粒',
      weightValue: '20克',
    },
    {
      foodname: '蒜蓉',
      weightValue: '10克',
    },
    {
      foodname: '葱花',
      weightValue: '5克',
    },
    {
      foodname: '食用油',
      weightValue: '5克',
    },
    {
      foodname: '生抽',
      weightValue: '10克',
    },
    {
      foodname: '蚝油',
      weightValue: '10克',
    },
    {
      foodname: '鸡汁',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText: '冬瓜切片加入生抽、食用油、蚝油、鸡汁、青红椒粒、蒜蓉，搅拌均匀，倒入陶瓷砂锅内；',
    },
    {
      stepText:
        '盖上盖子，留一出气孔，放入机器底层网架中心位置，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束，取出撒葱花粒点缀即可享用。',
    },
  ],
};
// 椒盐金针菇	3D热风	180°C	15分钟
const menu96 = {
  titleImg: Images.menuTitleImg96,
  titleText: Strings.getLang('dsc_recip_title_96', 'name'),
  foods: [
    {
      foodname: '金针菇',
      weightValue: '150克',
    },
    {
      foodname: '葱花',
      weightValue: '少量',
    },
    {
      foodname: '椒盐',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
    {
      foodname: '烧烤酱',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '金针菇去掉根部，洗净控干水分，撕成条状；',
    },
    {
      stepText: '烤盘铺上锡纸，刷上一层食用油，放上金针菇，刷上一层油，一层烧烤酱，撒上椒盐；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束取出，撒上少许葱花即可享用。',
    },
  ],
};
// 手撕杏鲍菇	健康蒸	100°C	10分钟
const menu97 = {
  titleImg: Images.menuTitleImg97,
  titleText: Strings.getLang('dsc_recip_title_97', 'name'),
  foods: [
    {
      foodname: '杏鲍菇',
      weightValue: '300克',
    },
    {
      foodname: '蒜头',
      weightValue: '15克',
    },
    {
      foodname: '香葱',
      weightValue: '10克',
    },
    {
      foodname: '辣椒油',
      weightValue: '15克',
    },
    {
      foodname: '花椒油',
      weightValue: '5克',
    },
    {
      foodname: '香醋',
      weightValue: '15克',
    },
    {
      foodname: '生抽',
      weightValue: '30克',
    },
    {
      foodname: '白糖',
      weightValue: '5克',
    },
    {
      foodname: '盐',
      weightValue: '2克',
    },
  ],
  cookStep: [
    {
      stepText: '大蒜切碎，辣椒切段，香葱切碎；',
    },
    {
      stepText: '杏鲍菇洗净，对半切开，放在碟子上，碟子放入蒸盘上，将蒸盘放入机器中层；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后取出杏鲍菇，稍微晾凉后用手撕成条状；',
    },
    {
      stepText: '所有调味料拌入杏鲍菇中拌匀，即可享用。',
    },
  ],
};
// 蒜蓉烤茄子	3D热风	200°C	25+10分钟
const menu98 = {
  titleImg: Images.menuTitleImg98,
  titleText: Strings.getLang('dsc_recip_title_98', 'name'),
  foods: [
    {
      foodname: '茄子',
      weightValue: '2个',
    },
    {
      foodname: '去皮大蒜',
      weightValue: '适量',
    },
    {
      foodname: '小米椒',
      weightValue: '适量',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '蚝油',
      weightValue: '1勺',
    },
    {
      foodname: '白砂糖',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '茄子洗净去蒂；表面刷一层食用油，放在铺有锡纸的烤盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束放进机器底层，关上炉门继续运行；',
    },
    {
      stepText: '接下来做一个万能蒜蓉酱：把大蒜小米椒搅成碎末；',
    },
    {
      stepText: '热锅热油，加入蒜末、小米椒、洋葱碎炒香；加入生抽、蚝油、白糖、盐翻炒均匀；',
    },
    {
      stepText:
        '第一段程序结束，将烤好的茄子取出来用刀把中间划开；均匀铺上蒜蓉酱，再放入机器烤至结束取出来撒上葱花就可以开吃啦。',
    },
  ],
};
// 黄金炸薯条	空气炸	200°C	22分钟
const menu99 = {
  titleImg: Images.menuTitleImg99,
  titleText: Strings.getLang('dsc_recip_title_99', 'name'),
  foods: [
    {
      foodname: '土豆',
      weightValue: '2个',
    },
    {
      foodname: '盐',
      weightValue: '1勺',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '适量',
    },
    {
      foodname: '食用油',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '土豆去皮，切成手指粗细的形状，用水冲洗掉表面的淀粉；',
    },
    {
      stepText: '煮一锅水，下入土豆条和盐，煮3分钟捞出；',
    },
    {
      stepText: '沥干水分，裹上薄薄的一层玉米淀粉，放入冰箱冷冻1小时；',
    },
    {
      stepText: '烤盘铺上油纸刷一层食用油，均匀地铺入土豆条，表面再刷一层油；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将食物放入内腔中层烤盘，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 紫薯苦瓜圈	健康蒸	100°C	15分钟
const menu100 = {
  titleImg: Images.menuTitleImg100,
  titleText: Strings.getLang('dsc_recip_title_100', 'name'),
  foods: [
    {
      foodname: '苦瓜',
      weightValue: '1个',
    },
    {
      foodname: '紫薯',
      weightValue: '2个',
    },
    {
      foodname: '蜂蜜',
      weightValue: '少许',
    },
    {
      foodname: '糖浆',
      weightValue: '少许',
    },
  ],
  cookStep: [
    {
      stepText: '紫薯去皮切小块，苦瓜去头去尾，去掉苦瓜瓤撒少许盐；',
    },
    {
      stepText:
        '放入机器底层蒸盘上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '程序结束后取出，取出紫薯淋入蜂蜜，用勺子按碎，搅拌均匀成泥；',
    },
    {
      stepText: '蒸熟的苦瓜过冷水凉却后，填满紫薯泥，压紧实，切成小块，装盘淋上糖浆即可享用。',
    },
  ],
};
// 四季菌菇汤	高火	1100w10min转300w30min
const menu101 = {
  titleImg: Images.menuTitleImg101,
  titleText: Strings.getLang('dsc_recip_title_101', 'name'),
  foods: [
    {
      foodname: '姬松茸',
      weightValue: '20克',
    },
    {
      foodname: '羊肚菌',
      weightValue: '4-5个',
    },
    {
      foodname: '虫草花',
      weightValue: '10克',
    },
    {
      foodname: '干香菇',
      weightValue: '3-4个',
    },
    {
      foodname: '竹荪',
      weightValue: '6-8根',
    },
    {
      foodname: '腰果',
      weightValue: '30克',
    },
    {
      foodname: '红枣',
      weightValue: '4颗',
    },
    {
      foodname: '枸杞',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
    {
      foodname: '白醋',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '姬松茸、羊肚菌、虫草花、干香菇洗净，加入温水浸泡20分钟',
    },
    {
      stepText: '竹荪放入清水里加盐和白醋，浸泡20分钟，去伞柄和根部，洗净切段备用',
    },
    {
      stepText:
        '除竹荪、枸杞外的所有食材（连同泡制的菌菇水）放入陶瓷炖锅，加入800毫升清水，盖上盖子',
    },
    {
      stepText:
        '放入机器底层网架中心位置，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束前10分钟放入竹荪、枸杞和盐调味，程序结束取出。',
    },
  ],
};
// 丝瓜豆腐煲	高温蒸	120°C	15分钟
const menu102 = {
  titleImg: Images.menuTitleImg102,
  titleText: Strings.getLang('dsc_recip_title_102', 'name'),
  foods: [
    {
      foodname: '嫩豆腐',
      weightValue: '250克',
    },
    {
      foodname: '丝瓜',
      weightValue: '400克',
    },
    {
      foodname: '蒜瓣',
      weightValue: '5克（1瓣）',
    },
    {
      foodname: '姜',
      weightValue: '4克（2片）',
    },
    {
      foodname: '虾皮',
      weightValue: '10克',
    },
    {
      foodname: '开水',
      weightValue: '30克',
    },
    {
      foodname: '食用油',
      weightValue: '15克',
    },
    {
      foodname: '豆瓣酱',
      weightValue: '5克',
    },
    {
      foodname: '料酒',
      weightValue: '15克',
    },
    {
      foodname: '花椒',
      weightValue: '2克',
    },
    {
      foodname: '盐',
      weightValue: '5克',
    },
  ],
  cookStep: [
    {
      stepText:
        '丝瓜削皮，洗净后切小段，虾皮洗净沥干水分，豆腐切成小块；丝瓜和豆腐开水烫1分钟后捞出沥干水分备用；',
    },
    {
      stepText: '将豆瓣酱、盐、料酒、开水混合成调味汁，蒜瓣、姜片、花椒粒混合香料备用；',
    },
    {
      stepText: '将丝瓜、豆腐、虾皮放入砂锅中，加入混合调味汁拌匀；',
    },
    {
      stepText:
        '热锅下食用油，加入混合香料炒香后倒入砂锅拌匀，盖上盖子，放入机器底层网架上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 葱花水蒸蛋	健康蒸	100°C	15分钟
const menu103 = {
  titleImg: Images.menuTitleImg103,
  titleText: Strings.getLang('dsc_recip_title_103', 'name'),
  foods: [
    {
      foodname: '鸡蛋',
      weightValue: '2个',
    },
    {
      foodname: '温开水：鸡蛋液',
      weightValue: '1.5: 1',
    },
    {
      foodname: '盐',
      weightValue: '少许',
    },
    {
      foodname: '生抽',
      weightValue: '少许',
    },
    {
      foodname: '香油',
      weightValue: '少许',
    },
    {
      foodname: '葱花',
      weightValue: '少许',
    },
  ],
  cookStep: [
    {
      stepText:
        '鸡蛋打散成蛋液，加入少许盐和1.5倍量的温开水，混合均匀，用网筛过筛一遍到蒸碗里，过滤掉泡沫；',
    },
    {
      stepText: '蒸碗包上保鲜膜，用牙签扎若干小孔，放入机器底层网架上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束取出，淋上少许生抽和香油，撒上葱花即可享用。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    { promptText: '蛋液高度超过碗壁1.5cm需要加长时间，避免出现不成熟现象。' },
  ],
};
// 芝士烤红薯	3D热风	180°C	15分钟
const menu104 = {
  titleImg: Images.menuTitleImg104,
  titleText: Strings.getLang('dsc_recip_title_104', 'name'),
  foods: [
    {
      foodname: '红薯（中薯）',
      weightValue: '3个',
    },
    {
      foodname: '纯牛奶',
      weightValue: '30克',
    },
    {
      foodname: '炼乳',
      weightValue: '5克',
    },
    {
      foodname: '芝士碎',
      weightValue: '100克',
    },
  ],
  cookStep: [
    {
      stepText: '红薯洗净对半切开，放入机器中层的蒸盘里选择高温蒸模式110°C蒸制20分钟蒸熟取出；',
    },
    {
      stepText: '给每块红薯底部用锡纸包裹起来，用勺子将里面的红薯挖出来；',
    },
    {
      stepText:
        '加入纯牛奶、炼乳和少量芝士碎，拌制均匀，再将红薯泥填回红薯皮中，铺上一层满满的芝士碎；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，放入机器中层烤盘，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 咖喱烤玉米	风扇烤	200°C	25分钟
const menu105 = {
  titleImg: Images.menuTitleImg105,
  titleText: Strings.getLang('dsc_recip_title_105', 'name'),
  foods: [
    {
      foodname: '甜玉米',
      weightValue: '200克',
    },
    {
      foodname: '咖喱粉',
      weightValue: '30克',
    },
    {
      foodname: '辣椒粉',
      weightValue: '10克',
    },
    {
      foodname: '盐',
      weightValue: '5克',
    },
    {
      foodname: '橄榄油',
      weightValue: '10毫升',
    },
  ],
  cookStep: [
    {
      stepText: '甜玉米洗净擦干，切断备用；',
    },
    {
      stepText: '将全部调料混合均匀，调制成烧烤酱，将玉米放在铺有锡纸的烤盘上，刷上一层烧烤酱；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门，将烤盘放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 香烤牛奶块	空气炸	200°C	15分钟
const menu106 = {
  titleImg: Images.menuTitleImg106,
  titleText: Strings.getLang('dsc_recip_title_106', 'name'),
  foods: [
    {
      foodname: '蛋黄',
      weightValue: '2个',
    },
    {
      foodname: '细砂糖',
      weightValue: '35克',
    },
    {
      foodname: '玉米淀粉',
      weightValue: '50克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '500克',
    },
    {
      foodname: '芝士片',
      weightValue: '1片',
    },
    {
      foodname: '装饰蛋黄',
      weightValue: '1个',
    },
  ],
  cookStep: [
    {
      stepText:
        '两颗蛋黄、细砂糖、玉米淀粉和纯牛奶混合均匀，过筛一遍，倒入奶锅里开小火加热，加入芝士片，边加热边搅拌至浓稠状态关火；',
    },
    {
      stepText: '倒入圆碗里抹平表面，放凉盖上保鲜膜，放入冰箱冷藏3小时以上；',
    },
    {
      stepText:
        '冷藏好的牛奶布丁，脱模在砧板上，均等分切成8小块，摆入铺有油纸的烤盘，表面刷一层蛋黄液；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '预热结束，打开炉门将烤盘放入机器中层，关上炉门继续烹饪；',
    },
    {
      stepText: '烤制表面有焦糖上色即可取出享用。',
    },
  ],
};
// 蒜香烤薯角
const menu107 = {
  titleImg: Images.menuTitleImg107,
  titleText: Strings.getLang('dsc_recip_title_107', 'name'),
  foods: [
    {
      foodname: '土豆',
      weightValue: '3个',
    },
    {
      foodname: '大蒜',
      weightValue: '1颗',
    },
    {
      foodname: '食用油',
      weightValue: '20克',
    },
    {
      foodname: '辣椒粉',
      weightValue: '5克',
    },
    {
      foodname: '孜然粉',
      weightValue: '5克',
    },
    {
      foodname: '海盐碎、黑胡椒粉',
      weightValue: '适量',
    },
    {
      foodname: '欧芹碎、番茄酱',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '土豆去皮切成小块，用清水清洗2次，洗掉淀粉，控干水分；',
    },
    {
      stepText:
        '加入蒜末、食用油、辣椒粉、孜然粉、海盐碎、黑胡椒碎，拌制均匀，腌制入味，平铺在带有油纸的烤盘上；',
    },
    {
      stepText:
        '选择对应的智能菜谱，点按一键烹饪开始预热，预热结束将食材放入蒸烤箱中层，中途翻面一次；',
    },
    {
      stepText: '烹饪结束取出，撒上欧芹碎，沾上番茄酱即可。',
    },
  ],
};
// 花椒炖梨
const menu108 = {
  titleImg: Images.menuTitleImg108,
  titleText: Strings.getLang('dsc_recip_title_108', 'name'),
  foods: [
    {
      foodname: '雪梨',
      weightValue: '2个',
    },
    {
      foodname: '冰糖',
      weightValue: '10克',
    },
    {
      foodname: '花椒',
      weightValue: '20克',
    },
  ],
  cookStep: [
    {
      stepText: '雪梨顶部切1/5，去掉盖子；用勺子挖出梨核和果肉；',
    },
    {
      stepText: '梨中放入冰糖、花椒、凉白开，盖上盖子，放入炖碗固定；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出。',
    },
  ],
};
// 宝宝蝴蝶面	立体烧烤	70°C	120分钟
const menu109 = {
  titleImg: Images.menuTitleImg109,
  titleText: Strings.getLang('dsc_recip_title_109', 'name'),
  foods: [
    {
      foodname: '中筋面粉',
      weightValue: '210克',
    },
    {
      foodname: '紫甘蓝',
      weightValue: '适量',
    },
    {
      foodname: '菠菜',
      weightValue: '适量',
    },
    {
      foodname: '净南瓜肉',
      weightValue: '30克',
    },
  ],
  cookStep: [
    {
      stepText:
        '将紫甘蓝、菠菜洗净切碎后用料理机榨出菜汁，取25克菜汁分别与70克面粉混合，面团较干，最好使用揉面机；',
    },
    {
      stepText: '使用压面机反复碾压后，压制出厚度为1毫米的面片，期间不断撒干粉防干；',
    },
    {
      stepText: '将南瓜肉蒸熟，加70克面粉混合，参照上述方法处理成面片；',
    },
    {
      stepText: '使用饼干压模将三种面片压型，中心三折后用筷子或叉子在中间位置压紧；',
    },
    {
      stepText:
        '将蝴蝶面均匀铺在网架上，放入蒸烤箱中层，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束后，取出蝴蝶面，室温冷却后即可装入保鲜袋保存。',
    },
  ],
};
// 奶油蘑菇浓汤	中高火	700W	2分钟+2分钟30秒
const menu110 = {
  titleImg: Images.menuTitleImg110,
  titleText: Strings.getLang('dsc_recip_title_110', 'name'),
  foods: [
    {
      foodname: '口蘑',
      weightValue: '80克',
    },
    {
      foodname: '洋葱',
      weightValue: '60克',
    },
    {
      foodname: '面粉',
      weightValue: '10克',
    },
    {
      foodname: '淡奶油',
      weightValue: '100克',
    },
    {
      foodname: '纯牛奶',
      weightValue: '100克',
    },
    {
      foodname: '黄油',
      weightValue: '5克',
    },
    {
      foodname: '盐',
      weightValue: '2.5克',
    },
    {
      foodname: '黑胡椒碎',
      weightValue: '1克',
    },
  ],
  cookStep: [
    {
      stepText: '洋葱切碎、口蘑切片待用；',
    },
    {
      stepText: '准备一个陶瓷碗，放入一小块黄油、洋葱碎、口蘑片，加入盐，盖上盖子；',
    },
    {
      stepText:
        '放进机器底层的网架上，进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '第一段程序结束取出，加入淡奶油、纯牛奶，筛入面粉搅拌均匀，盖上盖子；',
    },
    {
      stepText: '再放入机器内继续运行至程序结束取出，撒上黑胡椒碎即可享用。',
    },
  ],
};
// 南瓜元贝蛋羹	健康蒸	100°C	15分钟
const menu111 = {
  titleImg: Images.menuTitleImg111,
  titleText: Strings.getLang('dsc_recip_title_111', 'name'),
  foods: [
    {
      foodname: '贝贝南瓜',
      weightValue: '1个（400克）',
    },
    {
      foodname: '干贝',
      weightValue: '2-3个',
    },
    {
      foodname: '鸡蛋',
      weightValue: '2个',
    },
    {
      foodname: '泡干贝的清水',
      weightValue: '50克',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '干贝提前泡开，切碎；',
    },
    {
      stepText:
        '贝贝南瓜1/3出切开，挖出瓜瓤，盖上盖子，放入机器底层蒸盘，启动健康蒸100°C、15分钟；',
    },
    {
      stepText: '鸡蛋液打散加入盐、泡瑶柱的清水，搅拌均匀过筛一遍；',
    },
    {
      stepText: '倒入南瓜盅里，放入瑶柱碎，盖上盖子，再放入机器底层蒸盘；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 红豆马蹄糕	健康蒸	100°C	45分钟
const menu112 = {
  titleImg: Images.menuTitleImg112,
  titleText: Strings.getLang('dsc_recip_title_112', 'name'),
  foods: [
    {
      foodname: '马蹄粉',
      weightValue: '250克',
    },
    {
      foodname: '椰浆',
      weightValue: '400克',
    },
    {
      foodname: '细砂糖',
      weightValue: '20克',
    },
    {
      foodname: '黄片糖',
      weightValue: '120克',
    },
    {
      foodname: '清水',
      weightValue: '950克',
    },
    {
      foodname: '红豆粒',
      weightValue: '150克',
    },
  ],
  cookStep: [
    {
      stepText:
        '前期准备：\n 小黄生浆制作：150克马蹄粉加入500克清水，搅拌均匀过筛一遍；\n小黄熟浆制作：锅中放入120克黄片糖，倒入200克清水，煮开关火，舀一勺小黄生浆倒入黄片糖水中，边倒边搅拌至浓稠；\n红豆熟浆制作：再将锅中调好的小黄熟浆倒入剩余的小黄生浆中，加入红豆粒，搅拌均匀即可；\n小白生浆制作：100克马蹄粉加入400克椰浆，搅拌均匀过筛一遍；',
    },
    {
      stepText:
        '奶锅中放入20克细砂糖，倒入250克清水，煮开关火，舀一勺小白生浆倒入细砂糖水中，边倒边搅拌至浓稠，再将锅里的熟浆倒入剩余的小白生浆中，搅拌均匀即可；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText:
        '蒸汽上来后，准备一个方形玻璃碗，先舀一勺红豆熟浆作底，放入机器底层蒸盘上，蒸制表面无水分后，取出舀一勺小白熟浆蒸熟后取出，依次类推蒸制到最后一层需要加长时间，凝固后取出放凉后切块享用。',
    },
  ],
  prompt: [
    { title: '小贴士：' },
    { promptText: '每次舀浆之前，搅拌均匀；' },
    { promptText: '蒸好的红豆马蹄糕需要凉透再脱模切块，冷藏口感更佳。' },
  ],
};
// 雪耳炖燕窝	养生炖	110­°C	40分钟
const menu113 = {
  titleImg: Images.menuTitleImg113,
  titleText: Strings.getLang('dsc_recip_title_113', 'name'),
  foods: [
    {
      foodname: '西洋参片',
      weightValue: '5克',
    },
    {
      foodname: '雪耳',
      weightValue: '5克',
    },
    {
      foodname: '燕窝',
      weightValue: '5克',
    },
    {
      foodname: '冰糖',
      weightValue: '15克',
    },
  ],
  cookStep: [
    {
      stepText: '燕窝提前放入碗中用清水浸泡24小时；',
    },
    {
      stepText: '西洋参洗净加水浸泡10分钟，雪耳泡开后洗净，摘小朵；',
    },
    {
      stepText: '将西洋参片、雪耳、燕窝和冰糖，适量的水倒入炖盅，放入机器底层蒸盘上；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束即可取出享用。',
    },
  ],
};
// 虫草花花胶汤	养生炖	110°C	40分钟
const menu114 = {
  titleImg: Images.menuTitleImg114,
  titleText: Strings.getLang('dsc_recip_title_114', 'name'),
  foods: [
    {
      foodname: '花胶',
      weightValue: '2头',
    },
    {
      foodname: '虫草花',
      weightValue: '15克',
    },
    {
      foodname: '鸡肉',
      weightValue: '300克',
    },
    {
      foodname: '枸杞',
      weightValue: '10克',
    },
    {
      foodname: '红枣',
      weightValue: '5-6颗',
    },
    {
      foodname: '姜片',
      weightValue: '若干片',
    },
    {
      foodname: '小葱',
      weightValue: '1颗',
    },
    {
      foodname: '料酒',
      weightValue: '1勺',
    },
    {
      foodname: '盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '花胶提前用清水泡开后，加姜片蒸制10分钟，待用；',
    },
    {
      stepText: '鸡肉冷水下锅，放入料酒、葱结和姜片，焯水后捞出洗净；',
    },
    {
      stepText:
        '准备一个炖锅，加入鸡块、花胶、虫草花、红枣、姜片、1000毫升清水，放入机器底层网架；',
    },
    {
      stepText:
        '进入机器本菜谱页面，点按“开始”键（或进入App对应菜谱页面，点按一键启动），启动程序；',
    },
    {
      stepText: '烹饪结束前10分钟放入枸杞和盐调味，烹饪结束即可取出享用。',
    },
  ],
};
// 四物猪肚汤
const menu115 = {
  titleImg: Images.menuTitleImg115,
  titleText: Strings.getLang('dsc_recip_title_115', 'name'),
  foods: [
    {
      foodname: '猪肚',
      weightValue: '500克',
    },
    {
      foodname: '铁棍山药',
      weightValue: '200克',
    },
    {
      foodname: '莲子',
      weightValue: '15克',
    },
    {
      foodname: '茯苓',
      weightValue: '10克',
    },
    {
      foodname: '生姜',
      weightValue: '1块',
    },
    {
      foodname: '开水',
      weightValue: '1000毫升',
    },
    {
      foodname: '食用盐',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '猪肚加入一把面粉干搓，冲洗干净；',
    },
    {
      stepText: '加入清水焯水5分钟后，冲去除干净血水和内里的油脂刮掉白色的内膜；',
    },
    {
      stepText: '猪肚切成小块，山药去皮切成块状，生姜切片；',
    },
    {
      stepText: '准备一个炖锅，加入猪肚、芡实、莲子、茯苓、姜片，加入开水；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，结束前30分钟放入山药，烹饪结束加入适量盐调味即可。',
    },
  ],
};
// 山药冬瓜蒸肉末
const menu116 = {
  titleImg: Images.menuTitleImg116,
  titleText: Strings.getLang('dsc_recip_title_116', 'name'),
  foods: [
    {
      foodname: '肉末',
      weightValue: '200克',
    },
    {
      foodname: '冬瓜',
      weightValue: '100克',
    },
    {
      foodname: '山药',
      weightValue: '100克',
    },
    {
      foodname: '葱姜',
      weightValue: '适量',
    },
    {
      foodname: '生抽',
      weightValue: '2勺',
    },
    {
      foodname: '淀粉/食用油',
      weightValue: '各1勺',
    },
  ],
  cookStep: [
    {
      stepText: '猪肉和山药切碎；',
    },
    {
      stepText: '加入生抽、一勺食用油，一勺淀粉，少许姜末，拌制均匀；',
    },
    {
      stepText: '冬瓜切片铺入盘底，放入山药肉末；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出撒上葱花。',
    },
  ],
};
// 黑豆乌梅饮
const menu117 = {
  titleImg: Images.menuTitleImg117,
  titleText: Strings.getLang('dsc_recip_title_117', 'name'),
  foods: [
    {
      foodname: '黑豆',
      weightValue: '50克',
    },
    {
      foodname: '乌梅',
      weightValue: '4-5颗',
    },
    {
      foodname: '清水',
      weightValue: '250毫升',
    },
  ],
  cookStep: [
    {
      stepText: '食材洗净；',
    },
    {
      stepText: '放入炖盅，加入清水；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出。',
    },
  ],
};
// 小米莲子粥
const menu118 = {
  titleImg: Images.menuTitleImg118,
  titleText: Strings.getLang('dsc_recip_title_118', 'name'),
  foods: [
    {
      foodname: '小米',
      weightValue: '100克',
    },
    {
      foodname: '莲子',
      weightValue: '30克',
    },
    {
      foodname: '枸杞',
      weightValue: '10克',
    },
    {
      foodname: '清水',
      weightValue: '600克',
    },
    {
      foodname: '白糖',
      weightValue: '适量',
    },
  ],
  cookStep: [
    {
      stepText: '提前将莲子加清水浸泡1个小时以上，去除莲子芯；',
    },
    {
      stepText: '准备一个炖锅，放入小米、莲子、枸杞，倒入清水；',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束加入白糖搅拌均匀即可。',
    },
  ],
};
// 海带黄豆猪骨汤
const menu119 = {
  titleImg: Images.menuTitleImg119,
  titleText: Strings.getLang('dsc_recip_title_119', 'name'),
  foods: [
    {
      foodname: '猪骨头',
      weightValue: '500克',
    },
    {
      foodname: '黄豆',
      weightValue: '50克',
    },
    {
      foodname: '海带',
      weightValue: '100克',
    },
    {
      foodname: '生姜',
      weightValue: '几片',
    },
    {
      foodname: '食用盐',
      weightValue: '少量',
    },
  ],
  cookStep: [
    {
      stepText: '黄豆提前浸泡2小时、海带洗净；',
    },
    {
      stepText: '猪骨冷水下锅，焯水捞出；',
    },
    {
      stepText:
        '炖锅加入猪骨、黄豆和海带，生姜片，放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出，加入少许盐调味即可。',
    },
  ],
};
// 青梅桂圆蒸鸡蛋
const menu120 = {
  titleImg: Images.menuTitleImg120,
  titleText: Strings.getLang('dsc_recip_title_120', 'name'),
  foods: [
    {
      foodname: '桂圆',
      weightValue: '5颗',
    },
    {
      foodname: '鸡蛋',
      weightValue: '2个',
    },
    {
      foodname: '枸杞',
      weightValue: '8粒',
    },
    {
      foodname: '生姜',
      weightValue: '2片',
    },
    {
      foodname: '红枣',
      weightValue: '4颗',
    },
    {
      foodname: '红糖',
      weightValue: '10克',
    },
    {
      foodname: '青梅酒',
      weightValue: '80毫升',
    },
  ],
  cookStep: [
    {
      stepText: '红糖和青梅酒，搅拌均匀；',
    },
    {
      stepText: '倒入蒸碗，放入桂圆、姜片、红枣、枸杞，打入两个鸡蛋',
    },
    {
      stepText:
        '放入蒸烤箱底层（搭配网架或者蒸盘使用），关上炉门，选择对应的智能菜谱，烹饪结束取出，蒸熟即可食用。',
    },
  ],
  prompt: [{ title: '小贴士：' }, { promptText: '如果觉得酒味太浓的，可适量加点开水稀释' }],
};
export default {
  menu1,
  menu2,
  menu3,
  menu4,
  menu5,
  menu6,
  menu7,
  menu8,
  menu9,
  menu10,
  menu11,
  menu12,
  menu13,
  menu14,
  menu15,
  menu16,
  menu17,
  menu18,
  menu19,
  menu20,
  menu21,
  menu22,
  menu23,
  menu24,
  menu25,
  menu26,
  menu27,
  menu28,
  menu29,
  menu30,
  menu31,
  menu32,
  menu33,
  menu34,
  menu35,
  menu36,
  menu37,
  menu38,
  menu39,
  menu40,
  menu41,
  menu42,
  menu43,
  menu44,
  menu45,
  menu46,
  menu47,
  menu48,
  menu49,
  menu50,
  menu51,
  menu52,
  menu53,
  menu54,
  menu55,
  menu56,
  menu57,
  menu58,
  menu59,
  menu60,
  menu61,
  menu62,
  menu63,
  menu64,
  menu65,
  menu66,
  menu67,
  menu68,
  menu69,
  menu70,
  menu71,
  menu72,
  menu73,
  menu74,
  menu75,
  menu76,
  menu77,
  menu78,
  menu79,
  menu80,
  menu81,
  menu82,
  menu83,
  menu84,
  menu85,
  menu86,
  menu87,
  menu88,
  menu89,
  menu90,
  menu91,
  menu92,
  menu93,
  menu94,
  menu95,
  menu96,
  menu97,
  menu98,
  menu99,
  menu100,
  menu101,
  menu102,
  menu103,
  menu104,
  menu105,
  menu106,
  menu107,
  menu108,
  menu109,
  menu110,
  menu111,
  menu112,
  menu113,
  menu114,
  menu115,
  menu116,
  menu117,
  menu118,
  menu119,
  menu120,
};
