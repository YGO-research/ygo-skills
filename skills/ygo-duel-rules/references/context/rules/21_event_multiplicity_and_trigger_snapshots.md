---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [event_instance, repeated_trigger, each_time, chain_end, trigger_snapshot, region_order]
source_ids: [S-JP-DB-FAQ-22979, S-JP-DB-FAQ-20805, S-JP-DB-FAQ-24018, S-JP-DB-FAQ-22889, S-JP-DB-FAQ-23948, S-JP-REVISION]
last_verified: 2026-08-23
---

# 事件次数与诱发快照

## 事件必须实例化

**R-EVENT-MULTI-001** 每次破坏、解放、伤害、抽卡、特殊召唤或除外都生成 `event_instance_id`。同一事件时点可以包含多个卡片成员；同一组连锁也可以在不同连锁环节产生多个同类型事件。

**R-EVENT-MULTI-002** 连锁处理中只收集诱发候选，不立即发动。连锁全部结算后，候选必须保留其对应的事件实例、当时公开信息与来源位置，再进行实际发动检查和排序。

**R-EVENT-MULTI-003** 同一时点特殊召唤多只通常是一件组级特殊召唤事件；两个不同连锁环节分别特殊召唤则是两个事件实例。不能仅按“本链发生过特殊召唤”压缩为布尔值。

## 一张卡可以产生几个候选

**R-EVENT-MULTI-004** 文本明确写“每次……”且没有更严次数限制时，同一组连锁中满足几次就可为同一效果建立几个候选。官方 `fid=22979` 中，同链两次解放使同一效果在链后发动两次。

**R-EVENT-MULTI-005** 文本仅写“……的场合”不能自动推出每个事件都发动一次。官方样本同时存在可多次与只能一次的处理；未配置当前 CID/FID 时，聚合策略返回 `requires_ruling`。

**R-EVENT-MULTI-006** 卡名级一回合一次、同一连锁一次、实例一次和补足规定的单次聚合，在候选生成后分别应用。不得因存在次数上限而丢失底层事件记录。

**R-EVENT-MULTI-007** 只能发动一次但有多个合格事件/成员时，效果可能允许在发动时或结算时选择其中一个。选择对象、事件来源与数值快照按当前文本与补足保存。

## 候选排序与合法性复查

**R-EVENT-MULTI-008** 多个候选进入同一诱发窗口后，先按 `R-TRIGGER-ORDER-*` 的 OCG 分组排序；同一效果产生的多个候选仍是多个连锁环节，可由其控制者在所属组内排列。

**R-EVENT-MULTI-009** 每个候选在实际发动前独立检查发动位置、公开状态、对象、次数额度和额外场面条件。一个候选失败不自动删除其他事件产生的候选。

**R-EVENT-MULTI-010** 手牌等非公开位置诱发使用 `Q-PRIVATE-TRIGGER-*` 的地区化晚组；公开手牌可能进入公开诱发组。事件次数模型与地区排序模型必须解耦。

**R-EVENT-MULTI-011** OCG 的公开诱发四组完成后，若存在必须发动的诱发即时类效果，通常按回合玩家、非回合玩家顺序加入，再转入普通快速响应。实现时把它们作为独立 `mandatory_fast_trigger_group`，不能混进任意咒文速度 2 响应。

**R-EVENT-MULTI-012** 墓地魔法/陷阱、场上已表侧魔法/陷阱和手牌诱发的排序可能随卡种、公开性、强制性与特定阶段文字变化。只有当前规则书或补足已经配置的类别才能自动排链；其他组合返回 `requires_ruling`。

```yaml
trigger_candidate:
  candidate_id:
  origin_effect_id:
  event_instance_id:
  event_time_group:
  event_snapshot:
  aggregation_policy: per_event | once_per_chain_window | card_specific
  activation_location_required:
  legal_at_activation_check:
```
