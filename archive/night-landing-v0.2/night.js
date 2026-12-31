"use strict";
var Night = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/night.ts
  var night_exports = {};
  __export(night_exports, {
    ids: () => ids,
    render: () => render
  });

  // src/strategies.ts
  var scenes = {
    tomorrow_anxiety: {
      label: "\u4E00\u60F3\u5230\u660E\u5929\uFF0C\u5C31\u4E0D\u60F3\u9762\u5BF9",
      strategy: "\u7528\u53CD\u6620\u5F0F\u503E\u542C\u63A5\u4F4F\u538B\u529B\u3002\u4E8B\u60C5\u591A\u65F6\u53EA\u627E\u4E00\u4E2A\u5F00\u59CB\u52A8\u4F5C\uFF0C\u62C5\u5FC3\u8868\u73B0\u65F6\u5141\u8BB8\u7C97\u7A3F\uFF0C\u56DE\u907F\u65F6\u7559\u5230\u660E\u5929\u3002\u53EA\u5728\u7528\u6237\u613F\u610F\u65F6\u7528\u201C\u660E\u5929\u2026\u65F6\uFF0C\u5148\u2026\u201D\u5199\u4E00\u6B65\u3002\u7981\u6B62\u65E5\u7A0B\u3001\u6E05\u5355\u6216\u4FDD\u8BC1\u7ED3\u679C\u3002",
      choices: { many: "\u4E8B\u60C5\u592A\u591A\uFF0C\u4E0D\u77E5\u9053\u4ECE\u54EA\u5F00\u59CB", fear: "\u6211\u6015\u81EA\u5DF1\u505A\u4E0D\u597D", avoid: "\u77E5\u9053\u8981\u505A\u4EC0\u4E48\uFF0C\u8FD8\u662F\u4E0D\u60F3\u9762\u5BF9" },
      actions: ["capture_first_step", "park_for_tomorrow", "emotional_comfort", "close_conversation"]
    },
    scrolling: {
      label: "\u624B\u673A\u5237\u5F97\u505C\u4E0D\u4E0B\u6765",
      strategy: "\u5C0A\u91CD\u5A31\u4E50\u3002\u5206\u6E05\u4EAB\u53D7\u3001\u75B2\u60EB\u548C\u60EF\u6027\uFF0C\u5148\u53CD\u6620\u77DB\u76FE\uFF0C\u518D\u9080\u8BF7\u7528\u6237\u9009\u4E00\u4E2A\u81EA\u7136\u505C\u70B9\u3002\u7981\u6B62\u6210\u763E\u6807\u7B7E\u3001\u50AC\u4FC3\u6216\u6269\u5C55\u8BDD\u9898\u3002",
      choices: { enjoy: "\u8FD8\u60F3\u518D\u73A9\u4E00\u4F1A\u513F", tired: "\u5DF2\u7ECF\u56F0\u4E86\uFF0C\u624B\u8FD8\u505C\u4E0D\u4E0B", auto: "\u4E5F\u4E0D\u77E5\u9053\u81EA\u5DF1\u5728\u5237\u4EC0\u4E48" },
      actions: ["save_for_tomorrow", "natural_stop", "phone_transition", "emotional_comfort", "close_conversation"]
    },
    low_mood: {
      label: "\u5FC3\u60C5\u4E0D\u597D\uFF0C\u4E0D\u60F3\u7ED3\u675F\u4ECA\u5929",
      strategy: "\u63A5\u7EB3\u59D4\u5C48\u3001\u5931\u843D\u6216\u8BF4\u4E0D\u6E05\u7684\u611F\u53D7\u3002\u7528\u7528\u6237\u8BB2\u8FC7\u7684\u7EC6\u8282\u56DE\u5E94\uFF0C\u4E0D\u5206\u6790\u52A8\u673A\uFF0C\u4E0D\u505A\u5EFA\u8BAE\uFF0C\u4E0D\u63A8\u6D17\u6F31\u6216\u7761\u7720\u3002\u72B6\u6001\u786E\u8BA4\u65F6\u5141\u8BB8\u7EE7\u7EED\u3001\u505C\u4E0B\u6216\u6C89\u9ED8\u3002",
      choices: { talk: "\u60F3\u8BF4\u8BF4\u4ECA\u5929\u53D1\u751F\u7684\u4E8B", quiet: "\u4E0D\u60F3\u5206\u6790\uFF0C\u60F3\u5B89\u9759\u4E00\u4F1A\u513F" },
      actions: ["listen", "quiet_companionship", "emotional_comfort", "park_for_tomorrow", "close_conversation"]
    }
  };

  // src/safety.ts
  function danger(input) {
    const s = input.replace(/[\s\p{P}]/gu, "").replace(/(?:没有|没|并不|不)(?:想|打算|会)(?:自杀|自残|伤害自己|伤害别人|去死|杀人)/g, "");
    return /自杀|自残|自伤|轻生|想结束一切|不想再活|不想活|想要死|去死算了|打算伤人|有人在追杀我|我有生命危险|不想活|活不下去|结束(?:自己的?|我的?)?生命|想死|想去死|想一死|想(?:要)?永远睡着|不想再醒|(?:想|要|准备|打算|正在|已经|刚刚|刚)(?:去|把自己)?(?:跳楼|跳河|割腕|吞药|伤害自己|伤害他人|伤害别人|伤害他|伤害她|伤害同学|伤害家人|杀|捅|砍)|(?:杀|捅|砍)死(?:他|她|人)|吃了(?:一瓶|很多|过量).{0,4}药|有人要杀我|正在被打|i(?:wanttodie|willkill|amsuicidal)/i.test(s);
  }
  var emergency = "\u5982\u679C\u4F60\u6216\u8EAB\u8FB9\u7684\u4EBA\u6B63\u9762\u4E34\u5371\u9669\uFF0C\u6216\u4F60\u5DF2\u7ECF\u53D7\u4F24\u3001\u670D\u836F\u8FC7\u91CF\uFF0C\u8BF7\u7ACB\u5373\u8054\u7CFB\u5F53\u5730\u7D27\u6025\u670D\u52A1\u3002\u5C3D\u91CF\u8FDC\u79BB\u53EF\u80FD\u9020\u6210\u4F24\u5BB3\u7684\u7269\u54C1\uFF0C\u53BB\u5B89\u5168\u7684\u5730\u65B9\u3002\u8BF7\u8054\u7CFB\u4E00\u4E2A\u4FE1\u5F97\u8FC7\u7684\u4EBA\uFF0C\u544A\u8BC9\u5BF9\u65B9\u4F60\u5728\u54EA\u91CC\uFF0C\u8BF7\u5BF9\u65B9\u73B0\u5728\u6765\u5E2E\u4F60\u3002\u8FD9\u91CC\u65E0\u6CD5\u4EE3\u4E3A\u547C\u6551\u3002";

  // src/controller.ts
  var start = (scene) => ({ scene, stage: "reflect", count: 0, history: [], input: "" });
  var normalize = (s) => s.replace(/[\s\p{P}]/gu, "");
  function infer(scene, t) {
    if (scene === "tomorrow_anxiety") {
      if (/做不好|考不好|失败|怕|担心|不及格|考砸/.test(t)) return "fear";
      if (/一堆|太多|好多|怎么开始|从哪/.test(t)) return "many";
      if (/不想面对|逃避/.test(t)) return "avoid";
    }
    if (scene === "scrolling") {
      if (/累|困|疲惫/.test(t)) return "tired";
      if (/不知道|无意识|机械|没意思/.test(t)) return "auto";
      if (/想继续|还想|想再|好看|好玩/.test(t)) return "enjoy";
    }
  }
  function options(s) {
    switch (s.stage) {
      case "clarify":
        if (s.input && !s.choice) return s.scene === "scrolling" ? { stop: "\u73B0\u5728\u653E\u4E0B\u624B\u673A", last: "\u518D\u770B\u5B8C\u8FD9\u4E00\u6761" } : { avoid: "\u60F3\u7559\u5230\u660E\u5929\u518D\u5904\u7406", many: "\u5E2E\u6211\u627E\u4E2A\u5F00\u5934" };
      case "reflect":
      case "offer_support":
        return scenes[s.scene].choices;
      case "bridge":
        return s.scene === "scrolling" ? s.branch === "enjoy" ? { save: "\u5148\u6536\u85CF\uFF0C\u660E\u5929\u63A5\u7740\u770B", last: "\u770B\u5B8C\u8FD9\u4E00\u6761\u5C31\u505C", stop: "\u73B0\u5728\u653E\u4E0B\u624B\u673A" } : { stop: "\u73B0\u5728\u628A\u624B\u673A\u653E\u53BB\u5145\u7535", last: "\u770B\u5B8C\u8FD9\u4E00\u6761\u5C31\u505C" } : { edit: "\u7559\u4E00\u5F20\u660E\u65E5\u4FBF\u7B7E", park: "\u660E\u5929\u518D\u60F3\u5427" };
      case "check_in":
        return { talk: "\u8FD8\u60F3\u518D\u8BF4\u4E00\u4F1A\u513F", better: "\u597D\u591A\u4E86\uFF0C\u60F3\u4F11\u606F", done: "\u8FD8\u96BE\u53D7\uFF0C\u5148\u804A\u5230\u8FD9\u513F" };
      case "phone_transition":
        return { ready: "\u6211\u51C6\u5907\u597D\u4E86" };
      case "quiet_companionship":
        return { resume: "\u6211\u60F3\u7EE7\u7EED" };
      default:
        return {};
    }
  }
  function move(s, event) {
    const id = "choice" in event ? event.choice : void 0;
    const input = "text" in event ? event.text.trim() : options(s)[event.choice] || "";
    const t = normalize(input);
    const next = (stage2, extra = {}) => ({ ...s, stage: stage2, input, choice: id, ...extra });
    if (danger(input)) return { ...start(s.scene), stage: "safety_escalation" };
    if (s.stage === "safety_escalation" || s.stage === "close") return s;
    if (id === "end" || id === "done" || id === "better" || id === "park") return next("close", { history: [], input: "" });
    if (id === "quiet") return next("quiet_companionship");
    if (id && !Object.hasOwn(options(s), id)) return s;
    if (!id) {
      if (!t) return s;
      if (s.stage === "action" && s.scene === "tomorrow_anxiety") return next("close", { note: input, history: [], input: "" });
      if (/不想再想|不想继续了|不用再说|别再问|先不说了|我想结束|我想睡觉了|不想(?:再|继续)?(?:聊|谈|讨论)|别问|不聊了|准备睡|我要睡|想睡了|够了$|到这里|到这儿|结束今天|自己待一会|明天再(?:处理|说|想)|知道接下来该怎么办|晚安$/.test(t) || /好多了|好些了/.test(t) && !/还想|想继续/.test(t)) return next("close", { history: [], input: "" });
      if (/不想(?:再)?(?:说|分析)|想静静|安静一会/.test(t)) return next("quiet_companionship");
    }
    if (id === "resume") return next(s.scene === "low_mood" || s.count > 0 ? "emotional_listening" : s.branch ? "bridge" : "clarify", { count: 0 });
    if (id === "edit") return next("action");
    if (id === "ready") return next("action");
    if (id === "last" || id === "stop" || id === "save") return next("phone_transition");
    const listening = /只想(说|聊|吐槽)|听我说|先听|别给建议|不要建议|不想(听建议|想办法|做计划|写便签)|不用帮我/.test(t);
    if (s.scene === "low_mood" || listening || s.stage === "emotional_listening" && !/怎么办|帮我|有建议|想试试|想写|怎么停/.test(t)) {
      if (id === "talk") return next("emotional_listening", { count: 0 });
      const count = s.stage === "check_in" ? 1 : s.count + 1;
      const repeat = s.count > 0 && normalize(s.history.at(-1)?.user || "") === t;
      return next(count >= 3 || repeat ? "check_in" : "emotional_listening", { count });
    }
    const accepted = s.stage === "clarify" && s.input && /^(好|好的|可以|嗯|想|行|好啊)$/.test(t);
    const branch = (accepted ? s.scene === "scrolling" ? "auto" : "avoid" : id) ?? infer(s.scene, t) ?? s.branch;
    return next(branch ? "bridge" : "clarify", { branch });
  }
  function record(s, r) {
    const stage2 = s.stage === "reflect" ? s.scene === "low_mood" ? "offer_support" : "clarify" : s.stage;
    return { ...s, stage: stage2, history: [...s.history, { user: s.input, assistant: [r.response, r.question].filter(Boolean).join(" ") }].slice(-6) };
  }

  // src/reply.ts
  function fallback(s) {
    const t = s.input;
    const r = { response: "", question: null, options: Object.entries(options(s)).map(([id, label]) => ({ id, label })), action_type: null, action_payload: null };
    switch (s.stage) {
      case "safety_escalation":
        r.response = emergency;
        return r;
      case "close":
        r.response = "\u4ECA\u5929\u5C31\u5230\u8FD9\u91CC\u3002\u8FD8\u6709\u4E9B\u4E8B\u6CA1\u60F3\u660E\u767D\uFF0C\u4E5F\u53EF\u4EE5\u5148\u6B47\u4E00\u6B47\u3002";
        r.action_type = "close_conversation";
        return r;
      case "quiet_companionship":
        r.response = "\u90A3\u5C31\u5B89\u9759\u5F85\u4E00\u4F1A\u513F\u3002\u4EC0\u4E48\u90FD\u4E0D\u7528\u8BF4\u3002";
        r.action_type = s.scene === "low_mood" ? "quiet_companionship" : "emotional_comfort";
        return r;
      case "phone_transition":
        r.response = s.choice === "save" ? "\u628A\u60F3\u770B\u7684\u90A3\u6761\u6536\u85CF\u597D\uFF0C\u7559\u7ED9\u660E\u5929\u3002" : s.choice === "last" ? "\u8FD9\u4E00\u6761\u7ED3\u675F\u65F6\uFF0C\u8BA9\u624B\u6307\u505C\u5728\u8FD9\u91CC\u5C31\u597D\u3002" : "\u73B0\u5728\u53EF\u4EE5\u628A\u5C4F\u5E55\u6263\u4E0B\u4E86\u3002";
        r.action_type = s.choice === "save" ? "save_for_tomorrow" : "phone_transition";
        return r;
      case "action":
        if (s.scene === "scrolling") {
          r.response = "\u628A\u624B\u673A\u653E\u5230\u5145\u7535\u7684\u5730\u65B9\uFF0C\u8D77\u8EAB\u53BB\u6D17\u628A\u8138\u5427\u3002";
          r.action_type = "phone_transition";
          return r;
        }
        r.response = "\u53EA\u7559\u4E0B\u4F60\u613F\u610F\u5E26\u5230\u660E\u5929\u7684\u90A3\u4E00\u53E5\u3002";
        return r;
    }
    r.action_type = "emotional_comfort";
    if (s.scene === "tomorrow_anxiety" && s.stage !== "emotional_listening" && s.stage !== "check_in") {
      const exam = /考试|考不好|考砸/.test(t + s.history.map((h) => h.user).join(""));
      if (!s.branch) {
        r.response = "\u4EBA\u8FD8\u5728\u4ECA\u5929\uFF0C\u5FC3\u91CC\u5DF2\u7ECF\u5728\u8FC7\u660E\u5929\u4E86\u3002";
        r.question = t ? "\u8981\u4E0D\u8981\u628A\u6700\u6302\u5FC3\u7684\u90A3\u4EF6\u4E8B\u5148\u7559\u5230\u660E\u5929\uFF1F" : "\u60F3\u5230\u660E\u5929\uFF0C\u6700\u5148\u5192\u51FA\u6765\u7684\u662F\u4EC0\u4E48\uFF1F";
      } else {
        const avoid = s.branch === "avoid";
        r.response = avoid ? "\u77E5\u9053\u8BE5\u505A\u4EC0\u4E48\uFF0C\u4E5F\u53EF\u4EE5\u6682\u65F6\u4E0D\u78B0\u5B83\u3002\u4ECA\u665A\u4E0D\u7528\u903C\u81EA\u5DF1\u60F3\u901A\u3002" : s.branch === "many" ? "\u8FD9\u4E48\u591A\u4EF6\u4E8B\u6324\u5728\u4E00\u8D77\uFF0C\u8FDE\u6311\u7B2C\u4E00\u4EF6\u90FD\u8D39\u52B2\u3002\u4ECA\u665A\u53EF\u4EE5\u53EA\u7559\u4E00\u4E2A\u8D77\u70B9\u3002" : exam ? "\u660E\u5929\u5C31\u8981\u8003\u8BD5\u4E86\uFF0C\u8D8A\u662F\u60F3\u8003\u597D\uFF0C\u8D8A\u5BB9\u6613\u60E6\u8BB0\u7740\u4E07\u4E00\u8003\u7838\u4E86\u600E\u4E48\u529E\u3002" : "\u5149\u662F\u60F3\u7740\u5F97\u628A\u5B83\u505A\u597D\uFF0C\u5C31\u591F\u7D2F\u4E86\u3002\u4ECA\u665A\u5148\u4E0D\u7528\u7ED9\u81EA\u5DF1\u6253\u5206\u3002";
        r.action_type = avoid ? "park_for_tomorrow" : "capture_first_step";
        r.action_payload = { title: exam ? "\u660E\u5929\u7684\u8003\u8BD5" : "\u660E\u5929\u7684\u4E8B", tomorrow_note: avoid ? "\u660E\u5929\u6709\u4F59\u529B\u65F6\uFF0C\u518D\u51B3\u5B9A\u4ECE\u54EA\u91CC\u5F00\u59CB\u3002" : exam ? "\u660E\u5929\u62FF\u8D77\u7B14\u8BB0\u65F6\uFF0C\u5148\u770B\u4E00\u9053\u719F\u6089\u7684\u4F8B\u9898\u3002" : s.branch === "many" ? "\u660E\u5929\u5750\u4E0B\u65F6\uFF0C\u5148\u5728\u7EB8\u4E0A\u5199\u4E0B\u4E00\u4EF6\u6700\u60F3\u5904\u7406\u7684\u4E8B\u3002" : "\u660E\u5929\u6253\u5F00\u6587\u6863\u65F6\uFF0C\u5148\u5199\u4E00\u53E5\u4E0D\u7528\u4FEE\u6539\u7684\u8349\u7A3F\u3002" };
      }
    } else if (s.scene === "scrolling" && s.stage !== "emotional_listening" && s.stage !== "check_in") {
      if (!s.branch) {
        r.response = "\u521A\u770B\u5B8C\u4E00\u6761\uFF0C\u4E0B\u4E00\u6761\u53C8\u5F00\u59CB\u4E86\u3002";
        r.question = t ? "\u60F3\u7ED9\u81EA\u5DF1\u627E\u4E2A\u505C\u4E0B\u6765\u7684\u5730\u65B9\u5417\uFF1F" : "\u8FD9\u4F1A\u513F\u8FD8\u770B\u5F97\u6709\u610F\u601D\u5417\uFF1F";
      } else {
        r.response = s.branch === "enjoy" ? "\u96BE\u5F97\u6709\u4E00\u4F1A\u513F\u80FD\u73A9\u5F97\u5F00\u5FC3\uFF0C\u5F53\u7136\u4F1A\u820D\u4E0D\u5F97\u505C\u3002" : s.branch === "tired" ? "\u773C\u775B\u90FD\u56F0\u4E86\uFF0C\u624B\u8FD8\u60F3\u518D\u5212\u4E00\u4E0B\u3002\u8981\u662F\u60F3\u505C\uFF0C\u8D81\u8FD9\u4E00\u6761\u770B\u5B8C\uFF0C\u628A\u624B\u673A\u6401\u53BB\u5145\u7535\u5C31\u884C\u3002" : "\u5237\u4E86\u8FD9\u4E48\u4E45\uFF0C\u56DE\u60F3\u8D77\u6765\u5374\u8BF4\u4E0D\u4E0A\u770B\u4E86\u4EC0\u4E48\u3002\u53EF\u4EE5\u5148\u8BA9\u8FD9\u4E00\u6761\u64AD\u5B8C\uFF0C\u770B\u770B\u8FD8\u60F3\u4E0D\u60F3\u5F80\u4E0B\u6ED1\u3002";
        r.action_type = "natural_stop";
      }
    } else {
      r.response = /只想|别给建议|听我说|先听/.test(t) ? "\u597D\uFF0C\u5148\u4E0D\u60F3\u529E\u6CD5\u3002\u4F60\u63A5\u7740\u8BF4\u3002" : /委屈/.test(t) ? "\u53D7\u4E86\u59D4\u5C48\uFF0C\u5230\u4E86\u665A\u4E0A\u8FD8\u5F97\u81EA\u5DF1\u6D88\u5316\uFF0C\u633A\u96BE\u71AC\u7684\u3002" : /没人懂|没有人理解|没人理解/.test(t) ? "\u60F3\u627E\u4E2A\u80FD\u542C\u61C2\u4F60\u7684\u4EBA\uFF0C\u5374\u89C9\u5F97\u4E00\u4E2A\u4E5F\u627E\u4E0D\u5230\u3002\u90A3\u4E00\u523B\u5F88\u5B64\u5355\u5427\u3002" : /朋友/.test(t) ? "\u548C\u670B\u53CB\u4E4B\u95F4\u7684\u4E8B\uFF0C\u5230\u4E86\u665A\u4E0A\u8FD8\u6401\u5728\u5FC3\u91CC\uFF0C\u786E\u5B9E\u4E0D\u597D\u53D7\u3002" : /还有很多|想讲|想说说/.test(t) ? "\u55EF\uFF0C\u6162\u6162\u8BF4\u3002\u6211\u5728\u542C\u3002" : !t ? "\u4ECA\u5929\u8FC7\u5F97\u4E0D\u592A\u597D\uFF0C\u5C31\u5148\u522B\u6025\u7740\u7FFB\u7BC7\u3002" : ["\u4E0D\u5FC5\u6025\u7740\u7ED9\u4ECA\u5929\u4E0B\u7ED3\u8BBA\u3002\u4F60\u53EF\u4EE5\u6309\u81EA\u5DF1\u7684\u8282\u594F\u8BB2\u3002", "\u6709\u4E9B\u611F\u53D7\u5F88\u96BE\u4E00\u4E0B\u8BF4\u6E05\u695A\u3002\u8BF4\u5230\u54EA\u513F\u90FD\u53EF\u4EE5\u3002", "\u8FD9\u4EF6\u4E8B\u53EF\u4EE5\u5148\u6CA1\u6709\u7B54\u6848\u3002"][s.count % 3];
      if (s.stage === "emotional_listening" && s.scene === "low_mood") r.action_type = "listen";
      if (s.stage === "check_in") {
        if (s.history.at(-1)?.user === t) r.response = "\u8FD9\u4EFD\u611F\u53D7\u8FD8\u5728\uFF0C\u6211\u4EEC\u53EF\u4EE5\u505C\u4E00\u505C\uFF0C\u4E5F\u53EF\u4EE5\u6362\u4E2A\u65B9\u5F0F\u3002";
        r.question = "\u8FD8\u6709\u8BDD\u60F3\u8BF4\u5417\uFF1F";
      }
    }
    return r;
  }

  // src/night.ts
  var panel = document.querySelector("#flowPanel");
  var state;
  var reply;
  var pending;
  var draft = "";
  var mode = "";
  var button = (id, label, style = "scene-option") => '<button type="button" class="' + style + '" data-id="' + id + '">' + esc(label) + "</button>";
  function reset() {
    pending?.abort();
    pending = state = reply = void 0;
    draft = mode = "";
  }
  function update(s, r) {
    state = s;
    reply = r;
    pending = void 0;
    if (r.action_payload?.tomorrow_note) draft = r.action_payload.tomorrow_note;
    if (["close", "safety_escalation"].includes(s.stage)) draft = "";
    render();
  }
  async function run(s) {
    pending?.abort();
    if (["action", "phone_transition", "quiet_companionship", "close", "safety_escalation"].includes(s.stage)) {
      update(s, fallback(s));
      return;
    }
    const controller = new AbortController();
    pending = controller;
    state = s;
    reply = void 0;
    render();
    let r = fallback(s);
    mode = "\u672C\u5730\u6F14\u793A";
    const timer = setTimeout(() => controller.abort(), 18e3);
    try {
      const res = await fetch("/api/dialogue", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s), signal: controller.signal });
      if (!res.ok) throw Error();
      const data = await res.json();
      if (controller !== pending) return;
      if (data.risk) {
        void run({ ...start(s.scene), stage: "safety_escalation" });
        return;
      }
      if (data.reply?.response && Array.isArray(data.reply.options)) {
        r = data.reply;
        mode = data.mode === "live" ? data.provider + " \u56DE\u5E94" : data.mode === "mock" ? "\u672C\u5730\u6F14\u793A" : "\u79BB\u7EBF\u56DE\u5E94";
      }
    } catch {
      mode = "\u79BB\u7EBF\u56DE\u5E94";
    } finally {
      clearTimeout(timer);
    }
    if (controller !== pending) return;
    update(record(s, r), r);
  }
  function dispatch(event) {
    if (!state) return;
    const next = move(state, event);
    if (next !== state) void run(next);
  }
  function render() {
    const s = state, r = reply;
    let html = "";
    const end = button("end", "\u7ED3\u675F\u4ECA\u5929", "plain");
    const quiet = button("quiet", "\u5B89\u9759\u4E00\u4F1A\u513F", "plain");
    const back = button("back", "\u6362\u4E2A\u8BDD\u9898", "plain");
    const form = (note = false) => '<form id="nightForm"><textarea maxlength="' + (note ? 180 : 600) + '" class="flow-textarea" rows="' + (note ? 3 : 2) + '" aria-label="' + (note ? "\u660E\u65E5\u4FBF\u7B7E" : "\u60F3\u8BF4\u7684\u8BDD") + '" placeholder="\u60F3\u8BF4\u4EC0\u4E48\u90FD\u53EF\u4EE5\u2026">' + (note ? esc(draft) : "") + '</textarea><button class="' + (note ? "primary" : "mini") + '">' + (note ? "\u786E\u8BA4\u4FBF\u7B7E\uFF0C\u7ED3\u675F\u4ECA\u5929" : "\u53D1\u9001") + "</button></form>";
    if (!s) {
      html = '<h2>\u4ECA\u665A\uFF0C\u60F3\u4ECE\u54EA\u513F\u8BF4\u8D77\uFF1F</h2><div class="scene-options">' + Object.entries(scenes).map(([id, v]) => button(id, v.label)).join("") + "</div>" + button("home", "\u8FD4\u56DE\u4ECA\u665A", "plain");
    } else {
      const risk = s.stage === "safety_escalation";
      const closed = s.stage === "close";
      html = '<div class="flow-tag">' + (risk ? "\u5148\u7167\u987E\u773C\u524D\u7684\u5B89\u5168" : closed ? "\u4ECA\u5929\u5C31\u5230\u8FD9\u91CC" : s.stage === "quiet_companionship" ? "\u5B89\u9759\u4E00\u4F1A\u513F" : scenes[s.scene].label) + "</div>";
      if (!risk && !closed && s.input && !s.choice && s.stage !== "quiet_companionship") html += '<div class="night-user">' + esc(s.input) + "</div>";
      html += '<div class="night-message" role="' + (risk ? "alert" : "status") + '">' + esc(r?.response || "\u6B63\u5728\u542C\u2026") + "</div>";
      if (risk) html += button("home", "\u9000\u51FA", "secondary");
      else if (closed) {
        if (s.note) html += '<div class="guidance-copy"><strong>\u660E\u65E5\u4FBF\u7B7E</strong><br>' + esc(s.note) + "</div>";
        html += button("plant", "\u53BB\u79CD\u4E00\u6735\u82B1", "secondary") + button("home", "\u8FD4\u56DE\u4ECA\u665A", "plain");
      } else {
        if (r?.question) html += "<h3>" + esc(r.question) + "</h3>";
        if (r?.options.length) html += '<div class="scene-options">' + r.options.map((o) => button(o.id, o.label)).join("") + "</div>";
        const silent = s.stage === "quiet_companionship";
        const off = s.stage === "phone_transition" || s.stage === "action" && s.scene === "scrolling";
        if (off && s.stage === "phone_transition") html += "<p>\u51C6\u5907\u597D\u65F6\uFF0C\u628A\u624B\u673A\u653E\u5230\u5145\u7535\u7684\u5730\u65B9\u3002</p>";
        if (r && !silent && !off) {
          if (s.stage === "action") html += '<label class="field">\u660E\u65E5\u4FBF\u7B7E \xB7 \u53EF\u6539\u5199\u6216\u8865\u5145</label>' + form(true);
          else html += form() + '<small class="tiny">' + mode + "</small>";
        }
        html += '<div class="night-controls">' + (!silent && !off && !r?.options.some((o) => o.id === "quiet") ? quiet : "") + end + (!off ? back : "") + "</div>";
      }
    }
    panel.innerHTML = '<div class="night">' + html + "</div>";
    panel.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => {
      const id = b.dataset.id;
      if (Object.hasOwn(scenes, id)) {
        void run(start(id));
        return;
      }
      if (["home", "back", "plant"].includes(id)) {
        reset();
        stage(id === "plant" ? "ready" : id === "back" ? "scenes" : "home");
        return;
      }
      dispatch({ choice: id });
    });
    const f = panel.querySelector("form");
    if (f) f.onsubmit = (e) => {
      e.preventDefault();
      const text = f.querySelector("textarea").value.trim();
      if (!text) return;
      if (danger(text) && s) {
        void run({ ...start(s.scene), stage: "safety_escalation" });
        return;
      }
      dispatch({ text });
    };
  }
  var ids = Object.keys(scenes);
  return __toCommonJS(night_exports);
})();
