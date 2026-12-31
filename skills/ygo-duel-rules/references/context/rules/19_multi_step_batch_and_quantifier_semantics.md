---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [multi_step, simultaneous_processing, event_group, quantifier, success_set, actual_destination]
source_ids: [S-JP-RULEBOOK-2020, S-JP-DB-FAQ-23126, S-JP-DB-FAQ-23789, S-JP-DB-FAQ-116, S-JP-DB-FAQ-8000, S-JP-DB-FAQ-23575, S-JP-DB-FAQ-18108, S-JP-DB-FAQ-10593, S-JP-DB-FAQ-12727]
last_verified: 2026-08-23
---

# 多步处理、批次量词与成功集合

## 同一时点不等于没有处理顺序

**R-BATCH-001** 一个连锁环节可以包含多个内部步骤。每一步都有 `processing_index`，若若干步骤在规则上视为同时，则共享 `event_time_group`。文本顺序仍用于决定后一步读取到的状态。

**R-BATCH-002** 同一时点处理不会在内部开放响应窗口，也不会因内部先后导致“当……时”可选诱发错过时点；但永续、不分类效果和规则清理可以在内部状态变化后立即影响后续步骤。

**R-BATCH-003** 公开区域的卡要观察另一事件，通常必须在该事件发生前已存在于其发动位置。若卡与事件在同一时点进入该位置，不能倒过来观察同组事件；官方 `fid=23126` 是这一边界的样本。手牌、卡组等非公开位置诱发另按地区化规则与补足。

**R-BATCH-004** 同一时点特殊召唤多只怪兽是一个召唤组与一次特殊召唤行动；仍为每只怪兽生成独立的 `card_special_summoned` 记录。行动次数限制读取组级事件，逐卡诱发读取卡级成员。

**R-BATCH-005** 融合、仪式、同调、连接召唤以及部分特殊召唤手续，即使文本没有“那之后”，素材移动与怪兽出场也可能不是同一时点。引擎必须由召唤程序模板决定，不能只用标点推断。

## 多步连接

**R-JPSTEP-001** 日文当前文本中用逗号连接的 `A，B` 常表示同一事件时点的有向依赖：A 不成功则 B 不执行；B 不能执行通常不撤销已经完成的 A。具体卡补足可覆盖。

**R-JPSTEP-002** `A。その後／再B` 表示不同事件时点。A 不成功则 B 不执行；A 完成后发生的诱发事件把 A 的时点与 B 的时点分开。

**R-JPSTEP-003** 同一时点与因果依赖是两个维度。`and if you do` 可以在同一时点产生事件，但仍要求 A 成功；`also` 可以让两边独立处理。解析器至少保存 `same_event_time` 与 `requires_prior_success`。

**R-JPSTEP-004** 第九期以后文本也不能只凭句号或逗号保证同时性。逐卡补足已给出不同处理时，使用补足；没有稳定映射时标记 `requires_ruling`。

## 固定组、全部与尽可能

**R-QUANT-001** “全部”或“尽可能”通常建立逐成员尝试集合。若至少一张/一只成功处理，该步骤通常算有成功成员；没有任何成功成员时步骤失败。文本明确要求“全部成功的场合”时，后段读取 `all_succeeded`，不能只看 `success_count > 0`。

**R-QUANT-002** “那 N 张卡”“A 和 B”可能建立固定成员组。成员在结算前消失、变得不能执行或不受效果影响时，是整组失败、仅处理其余成员还是处理其余但后段失败，取决于组的操作类型与补足；解析器不得统一成“尽可能”。

**R-QUANT-003** “A 以及 B”或动态集合常按仍存在且能受影响的成员分别处理；但依赖“全部处理成功”的后段仍需比较 `required_set` 与 `success_set`。

**R-QUANT-004** 牌组要求从顶部处理固定张数时，发动合法性与结算不足可能不同。必发效果或已经合法发动的效果可能对剩余牌全部处理；玩家选择发动的固定数量效果可能要求发动时数量充足。没有通用结论时读取补足。

## 实际去向与成功集合

**R-DESTINATION-SUCCESS-007** 额外牌组怪兽受到“回到牌组”处理而进入额外牌组时，当前官方样本通常算成功完成回牌组，后段可继续；受到“回到手牌”处理而进入额外牌组时则不算成功回手。两者不能共用一个 `returned_from_field` 标志。

**R-DESTINATION-SUCCESS-008** Token 受到回手或回牌组处理而消失，不进入对应成功集合。具有“离场改为除外”等替代去向的卡也按实际结果判断请求动作是否成功。

**R-DESTINATION-SUCCESS-009** 依赖“回去数量”与明确依赖“回到手牌/牌组的数量”不是同一个计数器。前者可能计入回额外牌组的成员，后者只计入指定操作成功集合；必须保留文本量词身份。

```yaml
processing_step:
  index: 1
  event_time_group: link_3_group_a
  required_set: []
  attempted_set: []
  success_set: []
  success_count: 0
  all_succeeded: false
  same_event_time_as_next: true
  next_requires_success: true
```
