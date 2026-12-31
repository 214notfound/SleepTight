# SleepTight
大睡时代：我们睡觉，世界开花。一款深度挖掘用户晚睡心理、引导用户实现早睡的app


## 启动 Night Landing

在 SleepTight 目录使用 Node.js 24。首次运行执行 `npm ci` 安装依赖，之后执行 `npm start`，打开 http://127.0.0.1:4173 ，点击「今晚」里的「还不想睡，聊一会儿」。

## 文件放在哪里

| 目录或文件 | 用途 |
| --- | --- |
| [src/](src/) | 当前对话界面、策略、状态机、风险判断与 Gemini 接口 |
| [dist/](dist/) | 当前服务使用的页面、花园脚本、样式和图片。这里含手写源码，请保留。只有 night.js 由构建生成 |
| [server.ts](server.ts) | 网页服务与模型代理 |
| [test/](test/) | 对话测试和手机端浏览器测试 |
| [assets/audio/](assets/audio/) | 项目音乐素材 |
| [archive/v0.2/](archive/v0.2/) | 花园独立演示和原始 ZIP |
| [archive/v0.2.1/](archive/v0.2.1/) | 沉浸式原型的独立 HTML 及分文件源码 |

直接双击根目录的 [index.html](index.html) 会打开 v0.2.1 原型。使用 AI 对话请通过 `npm start` 进入当前版本。修改 src 后重新启动即可构建。单独托管构建后的 dist 只能使用本地回退。

## 模型配置

默认使用 Gemini 原生 generateContent。首次运行将 .env.example 复制成 .env，在 GEMINI_API_KEY 等号后填入 Google AI Studio 的 Gemini API 密钥。保存后发一条新消息即可，回复下方会显示「Gemini 回应」。GEMINI_MODEL 可换成账号可用且支持结构化输出的模型，默认 gemini-3.8-flash。端口与监听地址修改后需重启。

无 Gemini 密钥时，如果同时填了 LLM_URL、LLM_MODEL 和 LLM_API_KEY，使用已有 Chat Completions 兼容接口，否则显示「本地演示」。模型调用或校验失败显示「离线回应」。密钥只填在服务端 .env 里。

只向浏览器提供 dist 和 /api/dialogue。不要把 .env 放到 dist。默认仅监听本机。若要在同一可信局域网测试手机，可在 .env 加 HOST=0.0.0.0，用电脑的局域网地址和端口访问。代理没有登录和限流，仅适合本地开发和受控演示。

## 验证与边界

- npm test 检查类型和对话、风险、模型契约。服务启动后另开终端运行 node test/mobile.mjs，使用已安装的 Chrome 验证手机布局与交互。
- 对话和确认后的便签仅在当前页面内存保留，刷新即清除。实时模式向模型发送最近六轮、当前输入及场景摘要。原有花园、设置与准备清单沿用本地存储。
- 三个场景由 src/controller.ts 控制。风险关键词优先，模型也可报告风险。关键词可能误报或漏报，页面无法呼救。无效输出重试一次，请求失败显示本地文案。
- 离屏仅为页面提示。花园演示时间、快进收获、模拟赠种和原有清单不验证真实睡眠，也不会拦截其他应用。
