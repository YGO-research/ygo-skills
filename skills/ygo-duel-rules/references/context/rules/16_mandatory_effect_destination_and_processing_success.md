---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [mandatory_effect, empty_resolution, requested_destination, actual_destination, processing_success]
source_ids: [S-JP-DB-CARD-8974, S-JP-DB-FAQ-22043, S-JP-RULEBOOK-2020]
last_verified: 2026-08-23
---

# 强制效果、实际去向与处理成功

## 强制效果不能套用可选效果的空发过滤

**R-MANDATORY-001** `R-LEGAL-001` 与 `R-LEGAL-002` 对“必须存在合法对象或可执行结果”的过滤主要用于玩家选择发动的效果。当前卡片补足明确分类为强制发动的效果，在条件满足时必须建立诱发候选；不能因为预计结算为空就直接删除候选。

**R-MANDATORY-002** 强制效果的当前补足信息可能明确规定：即使没有可特殊召唤的怪兽或没有可影响的卡，也仍然发动并建立连锁。废铁龙②就是官方样本。此时目标列表可以为空，结算时不进行相应处理。

**R-MANDATORY-003** 强制不等于无视一切规则。卡片必须在当前规则允许的发动位置，事件必须满足，且不能违反不能发动效果等玩家级禁止；仅“没有可得到的结果”这一点不阻止官方明确的强制发动。

**R-MANDATORY-004** 解析器必须保存 `activation_obligation: mandatory | optional`。对强制效果先创建候选，再按当前补足决定目标可否为空；不得先复用可选效果的 `has_legal_result` 过滤器。

## 请求动作与实际去向

**R-DESTINATION-SUCCESS-001** 效果请求的动作、卡片实际移动到的位置、以及该动作是否算成功是三个字段。替代规则或卡种规则改变实际去向时，不能只看卡片已经离开原区域就把请求动作标为成功。

**R-DESTINATION-SUCCESS-002** 融合、同调、超量或连接怪兽受到“回到手牌”的处理时，实际回到额外牌组。该移动不算成功完成“回到手牌”。

**R-DESTINATION-SUCCESS-003** 后续处理依赖“回到手牌”成功时，上述额外牌组怪兽虽然已经离场，后续仍不执行。官方 `fid=22043` 中，转生炎兽猎鹰可以合法以连接怪兽为对象；连接怪兽回额外牌组后，猎鹰不能从墓地特殊召唤。

**R-DESTINATION-SUCCESS-004** Token 受到回手、回牌组或除外等离场处理时消失；若后续明确依赖请求去向成功，不能把“Token 已消失”自动视为已回到对应区域。

**R-DESTINATION-SUCCESS-005** 不在持有者控制下的卡离场时，进入持有者的手牌、牌组、额外牌组、墓地或除外状态。对象属于当前控制者仍可满足发动对象条件，但实际接收区域按持有者计算。

**R-DESTINATION-SUCCESS-006** 多张卡同批移动时，对每张分别记录 `requested_operation`、`actual_destination` 与 `operation_succeeded`；后续“那些卡”“全部”“其中有”之类条件再读取成功集合，不能用整批单一布尔值。

## 同时处理与内部顺序

**R-PROCESS-ORDER-001** 两段处理“视为同时”表示它们产生同一事件时点，不表示内部没有先后依赖。文本先写数值变化、后写无效时，计算器仍先固定数值再移除效果层。

**R-PROCESS-ORDER-002** 日志同时保存 `event_time_group` 与 `processing_index`。前者用于诱发时点和错过时点，后者用于后段读取前段结果、成功标记和数值层。

```yaml
operation_result:
  requested_operation: return_to_hand
  actual_destination: extra_deck
  operation_succeeded: false
  card_left_previous_zone: true
  event_time_group: resolution_42
  processing_index: 1
```
