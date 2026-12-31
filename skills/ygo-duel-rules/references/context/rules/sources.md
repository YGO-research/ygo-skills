---
context_kind: yugioh_rule_sources
last_verified: 2026-08-23
---

# 官方来源与版本

## 核心 OCG 来源

### S-JP-RULEBOOK-2020

- 名称：遊戯王 OCG 公式ルールブック - Master Rule（2020-04-01 修订版）对应版
- 官方入口：https://www.yugioh-card.com/japan/howto/
- PDF：https://www.yugioh-card.com/japan/howto/data/rulebook_masterrule20200401_ver1.0.pdf
- 本地源：`work/rule_sources/ocg_jp_rulebook_masterrule20200401_v1.0.pdf`
- SHA-256：`d8fd0165bc5aa92880f934993de8b472b426dcb07b3588f3bbf2ddceaae0e8d6`
- 页数：47 个 PDF 页面（每页通常为双页展开）
- 用途：当前 OCG 基础规则主基线。

### S-JP-MR2020

- 名称：Master Rule（2020-04-01 修订版）概要与 Q&A
- URL：https://www.yugioh-card.com/japan/howto/masterrule2020/
- 用途：额外牌组召唤区域的现行规则。

### S-JP-NEWMASTER2017

- 名称：新 Master Rule 概要
- URL：https://www.yugioh-card.com/japan/howto/new_master_rule/
- 用途：连接怪兽、连接召唤、额外怪兽区域和灵摆区域并入。

### S-JP-MR3

- 名称：Master Rule 3 概要
- URL：https://www.yugioh-card.com/japan/howto/masterrule3/
- 用途：灵摆召唤、先攻首回合不抽卡、双方场地魔法、伤害步骤五时点。

### S-JP-REVISION

- 名称：规则修订伴随的处理变化
- URL：https://www.yugioh-card.com/japan/notice/revision/
- 用途：2020 年诱发效果位置、召唤成功计数、陷阱怪兽占区等处理变更。

### S-ASIA-RULEBOOK-2024

- 名称：Yu-Gi-Oh! OCG Rulebook - Asia English
- 入口：https://www.yugioh-card.com/asia/play/ocg-rulebook/
- PDF：https://www.yugioh-card.com/asia/wp-content/uploads/2025/01/Rulebook_AE_20241126.pdf
- 标示版本：2024-11-26
- 用途：校对亚洲 OCG 的较新英文术语。2026-08-23 下载时官方文件服务器持续超时，未保存本地副本。

## 官方 TCG 交叉验证来源

### S-TCG-RULEBOOK-V9

- 名称：Yu-Gi-Oh! TCG Official Rulebook Version 9
- URL：https://www.yugioh-card.com/eu/wp-content/uploads/2022/07/Rulebook_v9_en.pdf
- 本地源：`work/rule_sources/tcg_rulebook_v9_en.pdf`
- 本地抽取：`work/rule_extracts/tcg_rulebook_v9_en.txt`
- SHA-256：`6253f46ba6a40c88a99344231b22a09b24702434e33127cd156ea95fc5756951`
- 用途：基础规则的可搜索英文文本。其灵摆区域、连接和额外区域内容已过时，必须由 2017/2020 修订覆盖。

### S-TCG-RULES-2021

- 名称：2021 Rules Update
- URL：https://www.yugioh-card.com/en/play/2021_rules_update/
- 用途：交叉验证 2020 OCG 处理变化。

### S-FAST-EFFECT

- 名称：Fast Effect Timing
- URL：https://www.yugioh-card.com/eu/play/fast-effect-timing/
- 用途：开放状态、动作后窗口、回合玩家与非回合玩家的快速效果机会。

### S-DAMAGE-STEP

- 名称：Damage Step Rules
- URL：https://www.yugioh-card.com/eu/play/damage-step-rules/
- 用途：伤害步骤五个子时点及可发动效果类别。

### S-PSCT-PART3

- 名称：Problem-Solving Card Text Part 3 - Conditions, Activations, and Effects
- URL：https://www.yugioh-card.com/eu/play/understanding-card-text/part-3-conditions-activations-and-effects/
- 用途：冒号、分号、条件、成本、对象和结算。

### S-PSCT-PART4

- 名称：Problem-Solving Card Text Part 4 - The Clues on Your Cards
- URL：https://www.yugioh-card.com/eu/play/understanding-card-text/part-4-the-clues-on-your-cards/
- 用途：成本、对象持续合法性和文本线索。

### S-PSCT-PART7

- 名称：Problem-Solving Card Text Part 7 - Conjunction Functions
- URL：https://www.yugioh-card.com/eu/play/understanding-card-text/part-7-conjunction-functions/
- 用途：then、also、and if you do、and 的时间与因果语义。

## 官方卡片数据库

- OCG 卡片数据库与 Q&A：https://www.db.yugioh-card.com/yugiohdb/
- 用途：当前卡片文本、勘误和个别卡片裁定。主规则语料不尝试复制全部数据库 Q&A。

### 主线高级规则所用 Q&A 锚点

以下 Q&A 用于把规则书概念落实为可执行状态机；单卡样本全集另见 `context/rulings/sources.md`。

#### S-JP-DB-FAQ-23995

- 主题：无视召唤条件与正规出场资格
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23995&ope=5&request_locale=ja&tag=-1
- 用途：区分怪兽自身召唤条件、玩家级限制和规则上的正规出场要求。

#### S-JP-DB-FAQ-24341

- 主题：同一处理特殊召唤多只怪兽时的额外牌组区域判定
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24341&keyword=-1&ope=5&request_locale=ja
- 用途：确认同一同时召唤组不能利用组内先出场连接怪兽新开放的连接区域。

#### S-JP-DB-FAQ-14540 与 S-JP-DB-FAQ-23815

- 主题：送墓成本与舍弃成本在除外替代适用时的差异
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=14540&keyword=&ope=5&request_locale=ja&tag=-1
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23815&ope=5&request_locale=ja
- 用途：成本目的地是可支付性的一部分；只要求舍弃时不应擅自补上“必须送墓”。

#### S-JP-DB-FAQ-23574 与 S-JP-DB-FAQ-24353

- 主题：卡片发动无效后的离场事件；多种无效状态的判定时点
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23574&ope=5&request_locale=ja&tag=-1
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24353&ope=5&request_locale=ja
- 用途：区分发动无效、已发动效果无效和场上卡效果持续无效。

#### S-JP-DB-FAQ-17476 与 S-JP-DB-FAQ-20771

- 主题：暂时除外后的控制权；控制权归还时没有区域
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=17476&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=20771&keyword=&ope=5&request_locale=ja&tag=-1
- 用途：控制关系与场上实例、离场重入和区域清理的边界。

#### S-JP-DB-FAQ-11533 与 S-JP-DB-FAQ-22996

- 主题：准备/结束阶段多个事项的处理顺序；手牌调整送墓后的诱发
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=11533&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22996&ope=5&request_locale=ja
- 用途：阶段事项调度器和手牌调整后的事件检查。

#### S-JP-DB-FAQ-11354

- 主题：效果处理中暂时集齐特殊胜利组件
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=11354&ope=5&request_locale=ja
- 用途：确认一个连锁环节的效果必须完成全部处理后才检查手牌特殊胜利。

#### S-JP-DB-FAQ-23896 与 S-JP-DB-FAQ-23930

- 主题：「发动该效果的回合」玩家条件；群雄割据类玩家级场面限制
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23896&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23930&ope=5&request_locale=ja
- 用途：区分玩家级条件、效果无效与怪兽效果免疫。

#### S-JP-DB-FAQ-20500

- 主题：一次攻击宣言后的响应窗口
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=20500&ope=5&request_locale=ja
- 用途：确认该攻击宣言时建立的连锁处理完毕后，不能再为同一次宣言另开新的“攻击宣言时”连锁。

#### S-JP-DB-FAQ-24288、S-JP-DB-FAQ-18129 与 S-JP-DB-FAQ-10929

- 主题：通常召唤总次数上限、追加召唤方法与预算声明
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24288&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=18129&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=10929&ope=5&request_locale=ja
- 用途：区分回合总上限、只能选择一个实际使用的「通常召唤之外」方法，以及执行召唤时必须声明消耗的来源。

#### S-JP-DB-FAQ-23807

- 主题：诱发事件发生与实际发动条件复查
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23807&ope=5&request_locale=ja
- 用途：确认事件在连锁处理中发生后，文本另要求的表侧场面条件必须在真正发动诱发效果时仍满足。

#### S-JP-DB-FAQ-21607

- 主题：破坏替代与送墓去向替代同时适用
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=21607&ope=5&request_locale=ja
- 用途：确认「代替送墓」可以在宏观除外适用时使用；替代卡最终除外，但原卡仍免于破坏。

#### S-JP-DB-FAQ-23993、S-JP-DB-FAQ-10103、S-JP-DB-FAQ-11167 与 S-JP-DB-FAQ-17980

- 主题：直接攻击、攻击对象限制、强制攻击与攻击对象转移
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23993&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=10103&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=11167&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=17980&ope=5&request_locale=ja
- 用途：建立攻击约束优先级，区分只限制其他怪兽与限制整个攻击对象选择，并处理多个必须攻击来源。

#### S-JP-DB-FAQ-19200

- 主题：效果作用于怪兽还是玩家
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=19200&ope=5&request_locale=ja
- 用途：确认「对方怪兽不能直接攻击」是怪兽受到的效果，具有相应抗性的怪兽可以不受限制。

#### S-JP-DB-CARD-8974 与 S-JP-DB-FAQ-22043

- 主题：强制诱发在无可特殊召唤对象时仍发动；请求回手但实际回额外牌组时的后续处理。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=8974&ope=4&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22043&ope=5&request_locale=ja
- 用途：区分可选效果的空发过滤、强制效果的入链义务，以及请求动作与实际去向是否算成功。

#### S-JP-DB-FAQ-24029、S-JP-DB-FAQ-13177 与 S-JP-DB-FAQ-23452

- 主题：暂时除外卡返回时区域不足；无效时不同指示物的去留；效果适用前后行动次数的计数。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24029&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=13177&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23452&ope=5&request_locale=ja
- 用途：建立返回批次、`placed_in_gy`、指示物能力与玩家级历史计数的状态字段。

#### S-JP-DB-FAQ-17229 与 S-JP-DB-FAQ-10828

- 主题：多张“只能表侧存在一张”的卡同时出现时的规则清理；已有唯一装备卡时再次装备的合法性。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=17229&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=10828&ope=5&request_locale=ja
- 用途：建立唯一存在限制的声明过滤、同时出现时的保留选择，以及装备动作的候选过滤。

#### S-JP-DB-FAQ-23126 与 S-JP-DB-FAQ-23789

- 主题：同一时点处理中事件观察者必须预先存在；同一时点特殊召唤多只只计一次召唤事件。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23126&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23789&ope=5&request_locale=ja
- 用途：建立内部处理顺序、事件组与动作次数的分离模型。

#### S-JP-DB-FAQ-116、S-JP-DB-FAQ-8000 与 S-JP-DB-FAQ-23575

- 主题：「全部/尽可能」的成功阈值；固定组合对象与后续处理。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=116&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=8000&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=23575&ope=5&request_locale=ja
- 用途：区分逐卡处理、整组处理与“全部成功才执行后段”。

#### S-JP-DB-FAQ-18108、S-JP-DB-FAQ-10593 与 S-JP-DB-FAQ-12727

- 主题：额外牌组怪兽回牌组/回手时的成功判定；Token 回手失败。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=18108&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=10593&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=12727&ope=5&request_locale=ja
- 用途：补齐请求去向、实际去向和成功集合的卡种差异。

#### S-JP-DB-FAQ-24176、S-JP-DB-FAQ-18503、S-JP-DB-FAQ-20642 与 S-JP-DB-FAQ-12830

- 主题：展示同一张手牌支付多个成本；展示信息快照；已经公开时不能再次展示；表侧额外牌组卡可被展示。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24176&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=18503&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=20642&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=12830&ope=5&request_locale=ja
- 用途：建立非公开信息的临时展示与快照引用。

#### S-JP-DB-FAQ-22979、S-JP-DB-FAQ-20805、S-JP-DB-FAQ-24018 与 S-JP-DB-FAQ-22889

- 主题：一组连锁中多次满足诱发条件时的多候选与单候选差异。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22979&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=20805&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24018&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22889&ope=5&request_locale=ja
- 用途：建立每次事件的独立候选、文本聚合与逐卡次数配置。

#### S-JP-DB-FAQ-19912、S-JP-DB-FAQ-12530、S-JP-DB-FAQ-22111、S-JP-DB-FAQ-16012、S-JP-DB-FAQ-14692 与 S-JP-DB-FAQ-13366

- 主题：只向怪兽多次攻击、必须连续攻击、攻击次数上限叠加与追加攻击边界。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=19912&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=12530&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22111&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=16012&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=14692&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=13366&ope=5&request_locale=ja
- 用途：把多次攻击表达为不同预算类型，而不是简单累计整数。

#### S-JP-DB-FAQ-7468、S-JP-DB-FAQ-7460、S-JP-DB-FAQ-14636、S-JP-DB-FAQ-24009 与 S-JP-DB-FAQ-16069

- 主题：多个不入连锁效果的先后、禁止优先、无效与不受影响的先适用关系、一次保护不叠加。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=7468&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=7460&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=14636&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24009&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=16069&ope=5&request_locale=ja
- 用途：建立持续效果依赖图和同一时点仲裁顺序。

#### S-JP-DB-FAQ-22537

- 主题：连接召唤被无效时，手续中送去墓地的怪兽不满足“作为连接素材送去墓地”的延迟诱发条件。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=22537&ope=5&request_locale=ja
- 用途：分离召唤尝试的素材候选与召唤成功后确认的素材事件。

#### S-JP-DB-FAQ-15243、S-JP-DB-FAQ-12417 与 S-JP-DB-FAQ-15983

- 主题：陷阱怪兽盖回魔陷区后的对象连续性；素材赋予效果在里侧化后的身份；“表示形式不能变更”的规则含义。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=15243&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=12417&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=15983&ope=5&request_locale=ja
- 用途：补足状态变化不等于目标失联、效果无效不等于失去效果，以及手动表示形式限制的边界。

#### S-JP-DB-FAQ-15104 与 S-JP-DB-FAQ-9450

- 主题：攻击被无效后，“直接攻击完成”与“攻击宣言次数”的不同记录。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=15104&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=9450&ope=5&request_locale=ja
- 用途：把攻击预算、攻击宣言、直接攻击和完成战斗拆成独立历史字段。

#### S-JP-DB-FAQ-6902

- 主题：里侧守备怪兽被暂时除外时保持里侧除外，并以里侧守备表示返回。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=6902&ope=5&request_locale=ja
- 用途：区分表侧除外、里侧除外与暂时返回计划中的信息状态。

#### S-JP-DB-FAQ-13409、S-JP-DB-CARD-12628 与 S-JP-DB-FAQ-24054

- 主题：已结算的跨怪兽攻守变化遇效果无效；融合召唤履历跨里侧/暂时除外；由效果办理召唤手续后的召唤无效窗口。
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=13409&ope=5&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?cid=12628&ope=4&request_locale=ja
- URL：https://www.db.yugioh-card.com/yugiohdb/faq_search.action?fid=24054&ope=5&request_locale=ja
- 用途：防止把“自身数值层”“场上实例历史”和“效果特殊召唤”各自错误合并成单一规则。

## 来源使用原则

1. 规则文件必须列出 `source_ids`。
2. 不得把旧版 TCG Rulebook 的区域规则覆盖到 2020 OCG。
3. 新增个别裁定时，应单独保存卡片数据库 URL、查询日期和适用地区。
4. 任何无法找到官方来源的断言应标记为未证实，不进入基础规则层。
