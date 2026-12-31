# SleepTight
大睡时代：我们睡觉，世界开花。一款深度挖掘用户晚睡心理、引导用户实现早睡的app


## 晚安花园 V1.2 · 月夜新芽

[在线体验](https://sleeptight.followyourheartzzx.com/) · [下载单文件演示](https://github.com/214notfound/SleepTight/raw/refs/heads/main/SleepTight-V1.2.html) · [V1.1 存档](https://github.com/214notfound/SleepTight/tree/v1.1)

点击模拟桌面的 SleepTight 图标，或等待睡前通知。电脑端可在手机版与网页版之间切换。

- 「还不想睡」直达四个场景，同时轻声播放背景音乐。点右上角音符可以静音。语音输入时音乐暂停，入睡时淡出。「呼呼大睡」直接进入睡眠画面。
- 「事情没做完，还想继续」直接进入记录页。用语音、文字或示例输入，直接在星星页核对、增删和修改事项，点「安心入睡」即可休息。限时专注功能保留在 studio/night.js 中，默认关闭。
- 「临时恢复使用」→「已经起床，恢复使用」可看花和星笺。「设为手机壁纸」只演示成功提示。到心田后可以勾选便签和撤销。
- 「重播开场」重新进入时开始新的一晚，保留花园和设置，每晚清单单独计算。刷新可恢复当晚的记录草稿、清单或晨起页。
- 网站和单文件版使用本地示例对话。语音识别由浏览器提供，可能使用系统在线服务。静态托管时给 app.html 的 html 元素添加 data-local-dialogue，并允许同源音频。

## 本地运行

使用 Node.js 24。执行 `npm ci` 和 `npm start` 后打开 http://127.0.0.1:4173/ 。单文件版直接打开即可。

## 目录

| 位置 | 用途 |
| --- | --- |
| [studio/](studio/) | 页面模板、花园、睡前流程、样式与原图 |
| [studio/preview.html](studio/preview.html) | 电脑端手机预览外框，交互在 preview.js |
| [src/](src/) | 对话场景、策略、状态机、风险判断与 Gemini 接口 |
| [server.ts](server.ts) | 网页服务与模型代理 |
| build/ | npm run build 自动生成的页面与资源，修改源码后重新构建 |
| [test/](test/) | 对话测试与浏览器测试 |
| [assets/audio/](assets/audio/) | 音乐素材 |
| [archive/](archive/) | v0.2、v0.2.1、上一版 Night Landing 前端和 v0.3 原始交付件 |

## 模型配置

默认使用 Gemini 原生 generateContent。首次运行将 .env.example 复制成 .env，在 GEMINI_API_KEY 等号后填入 Google AI Studio 的 Gemini API 密钥。保存后发一条新消息即可，回复下方会显示「Gemini 回应」。GEMINI_MODEL 可换成账号可用且支持结构化输出的模型，默认 gemini-3.8-flash。端口与监听地址修改后需重启。

无 Gemini 密钥时，如果同时填了 LLM_URL、LLM_MODEL 和 LLM_API_KEY，使用已有 Chat Completions 兼容接口，否则显示「本地演示」。模型调用或校验失败显示「离线回应」。密钥只填在服务端 .env 里。

只向浏览器提供 build 和 /api/dialogue。不要把 .env 放到 build。默认仅监听本机。若要在同一可信局域网测试手机，可在 .env 加 HOST=0.0.0.0，用电脑的局域网地址和端口访问。代理没有登录和限流，仅适合本地开发和受控演示。

## 验证与边界

- npm test 检查类型和对话、风险、模型契约。服务启动后另开终端分别运行 node test/mobile.mjs 和 node test/stars.mjs，使用已安装的 Chrome 验证手机布局与交互。
- 对话和确认后的便签仅在当前页面内存保留，刷新即清除。实时模式向模型发送最近六轮、当前输入及场景摘要。星笺、花园、设置与准备清单沿用本地存储。
- 对话由 src/controller.ts 控制。风险关键词优先，模型也可报告风险。关键词可能误报或漏报，页面无法呼救。无效输出重试一次，请求失败显示本地文案。
- 离屏仅为页面提示。花园演示时间、快进收获、模拟赠种和原有清单不验证真实睡眠，也不会拦截其他应用。
