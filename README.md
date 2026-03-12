# 此模板使用 redux 作为数据管理工具

### 开发过程中遇到问题

- 模式选择弹框中，底部操作栏显示不全的问题修复

### 项目信息

- 项目名:凯度微蒸烤箱 ZRPro_2
- 产品参考：SRPro+ZRPro+TRPro
- 开发 PID: 24b5m4vs38lxyahk
- 打包 PID: 24b5m4vs38lxyahk
- UId:
- 描述:

### 修改记录

1. 2021-09-07 模式弹框中，底部栏显示不全的问题

   ```javascript
   // 获取安全距离
   import { initialWindowMetrics } from 'react-native-safe-area-context';
   const insets = initialWindowMetrics?.insets;

   // 例如顶部和底部安全区高度
   const topSafeArea = insets?.top ?? 44;
   const bottomSafeArea = insets?.bottom ?? 32;
   ```

#### 2025-04-22

1. 初始化包含文件[解冻可定义和预约]

## 目录结构描述

│ .babel &emsp; &emsp;&emsp;&emsp; babel 转码配置`<br />` │ .eslintignore &emsp; &emsp;&emsp;&emsp; eslint 忽略文件`<br />` │ .eslintrc.js &emsp; &emsp;&emsp;&emsp; eslint 配置`<br />` │ .gitignore &emsp; &emsp;&emsp;&emsp; git 忽略配置`<br />` │ .npmrc &emsp; &emsp;&emsp;&emsp; npm 配置`<br />` │ .prettierignore &emsp; &emsp;&emsp;&emsp; prettier 忽略`<br />` │ .prettierrc &emsp; &emsp;&emsp;&emsp; prettier 配置`<br />` │ index.android.js &emsp; &emsp;&emsp;&emsp; native 加载 ReactNative 的主入口`<br />` │ index.ios.js &emsp; &emsp;&emsp;&emsp; native 加载 ReactNative 的主入口`<br />` │ index.js &emsp; &emsp;&emsp;&emsp; native 加载 ReactNative 的主入口`<br />` │ package.json &emsp; &emsp;&emsp;&emsp; 项目库文件`<br />` │ README.md &emsp; &emsp;&emsp;&emsp; 帮助说明文档`<br />` │ rn-cli.config.js &emsp; &emsp;&emsp;&emsp; RN 配置`<br />` │ tsconfig.json &emsp; &emsp;&emsp;&emsp; TS 配置`<br />` ├─.vsc │ settings.json &emsp; &emsp;&emsp;&emsp; 解决项目 Eslint 不生效问题`<br />` ├─docs &emsp; &emsp;&emsp;&emsp; 项目相关文档存储`<br />` ├─src `<br />` │ │ composeLayout.tsx &emsp; &emsp;&emsp;&emsp; 涂鸦容器封装类`<br />` │ │ main.tsx &emsp; &emsp;&emsp;&emsp; 面板加载入口`<br />` │ ├─api &emsp; &emsp;&emsp;&emsp; 云端接口相关`<br />` │ ├─asset &emsp; &emsp;&emsp;&emsp; 静态资源的引用文件`<br />` │ ├─components &emsp; &emsp;&emsp;&emsp; 项目组件`<br />` │ ├─config &emsp; &emsp;&emsp;&emsp; 项目配置，涂鸦 2.0 引入主题，里面放入了主题配置`<br />` │ ├─containers &emsp; &emsp;&emsp;&emsp; 面板页面`<br />` │ ├─data &emsp; &emsp;&emsp;&emsp; 项目所有数据处理相关。如:数据解析与反解析，常见于 raw 或字符型 dp 点 │ ├─dp &emsp; &emsp;&emsp;&emsp; dp 点配置相关。配置 dp 点的 code 或 value，由开发者根据自身项目自行决定。`<br />` │ ├─i18n &emsp; &emsp;&emsp;&emsp; 文案相关`<br />` │ ├─interface &emsp; &emsp;&emsp;&emsp; 整体项目级别公共类型接口定义`<br />` │ ├─redux &emsp; &emsp;&emsp;&emsp; redux 相关`<br />` │ │ │ combine.ts &emsp; &emsp;&emsp;&emsp; reducer 的合并`<br />` │ │ │ configureStore.ts &emsp; &emsp;&emsp;&emsp; redux store 的配置`<br />` │ │ └─modules &emsp; &emsp;&emsp;&emsp; reducer 的定义`<br />` │ ├─res &emsp; &emsp;&emsp;&emsp; 静态资源源文件`<br />` │ ├─router &emsp; &emsp;&emsp;&emsp; 路由配置`<br />` │ └─utils &emsp; &emsp;&emsp;&emsp; 工具类、屏幕适配类`<br />` └─types &emsp; &emsp;&emsp;&emsp; `<br />` index.d.ts &emsp; &emsp;&emsp;&emsp; 三方库声明文件`<br />`

## 其他

尽量将 interface 声明文件单独拎出来，和原代码同级。保持颗粒化 @/router = "src/router/"], @/containers = "src/containers/_"], @/_ = "src/_"], @/interface = "src/interface/_", @/ratio = "src/utils/ratio",

初始化 gitlab 仓库命令

sh pushGitlab.sh F3E

1.把 package.json 中的 @types/react-native-snap-carousel@3.8.11 types/react-native-video 以上两个库删除

2.把 package.json 中的加入脚本 "resolutions": { "\*\*/react-native": "0.59.10" }
