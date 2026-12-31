---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [continuous_effect, non_chain_effect, ordering, immunity, negation, prohibition, dependency_graph]
source_ids: [S-JP-RULEBOOK-2020, S-JP-DB-FAQ-7468, S-JP-DB-FAQ-7460, S-JP-DB-FAQ-14636, S-JP-DB-FAQ-24009, S-JP-DB-FAQ-16069]
last_verified: 2026-08-23
---

# 不入连锁效果的顺序与依赖

## 同类效果的常见合成

**R-CONTINUOUS-ORDER-001** 数值增减和追加成本等可累计量通常叠加；改变卡名、属性、种族、表示形式等“变成某状态”的同类设定通常由最后成功适用者决定。不能把二者都实现成简单覆盖或简单相加。

**R-CONTINUOUS-ORDER-002** 多个“只有一次不被破坏”“只有一次继续攻击”等一次性保护同时强制适用时，可能在第一次事件同时消耗而只产生一次保护结果；不能自动变成多层护盾。

**R-CONTINUOUS-ORDER-003** 持续“不能”通常不会因之后出现普通允许效果而消失；明确覆盖限制的特殊文字或官方补足除外。行动生成器应先应用禁止过滤，再应用明确例外。

## 不同层之间的先后

**R-CONTINUOUS-ORDER-004** 常见依赖顺序为：效果无效与不受影响资格；卡名/属性/种族/数值/表示等状态变更；破坏、送墓和规则清理。前层结果可以阻止后层来源或改变后层筛选集合。

**R-CONTINUOUS-ORDER-005** “不受效果影响”已经适用后，后来出现的效果无效通常不能使其无效；效果无效已经适用后，后来才出现的不受影响效果可能先被无效而无法生效。该关系是适用依赖，不是永远由某一词绝对优先。

**R-CONTINUOUS-ORDER-006** 多个同类型不入连锁效果在同一时点开始适用时，常见 OCG 处理是回合玩家的先、非回合玩家的后；同一玩家的多个效果由该玩家决定顺序。逐卡补足或规则处理可以指定例外。

**R-CONTINUOUS-ORDER-007** 回合结束后的无回合玩家边界、循环依赖或官方仍未统一的组合不得由引擎随意选顺序；返回 `requires_ruling` 并保存所有候选状态。

## 依赖图与稳定状态

**R-CONTINUOUS-ORDER-008** 每个不入连锁效果声明读取字段、写入字段、来源存活条件、筛选范围和优先类别。状态引擎按依赖拓扑反复计算至稳定，而不是永久写入第一次结果。

**R-CONTINUOUS-ORDER-009** 某效果变得无效或不再受影响后，必须重新激活或移除所有依赖它的状态层，并再次执行唯一存在、区域容量、装备与玩家级场面清理。

**R-CONTINUOUS-ORDER-010** 若依赖图形成循环，先应用明确的官方优先关系；仍有多个固定点时不应依靠对象遍历顺序。将组合提升到 CID/FID 回归或 `requires_ruling`。

```yaml
continuous_node:
  source_effect_id:
  category: negate | immunity | prohibit | set_state | additive | cleanup
  reads: []
  writes: []
  depends_on: []
  activation_epoch:
  controller_order:
  active: true
```
