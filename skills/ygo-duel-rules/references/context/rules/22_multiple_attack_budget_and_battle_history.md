---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [multiple_attack, attack_budget, direct_attack, monster_attack, continue_attack, attack_history]
source_ids: [S-JP-RULEBOOK-2020, S-JP-DB-FAQ-19912, S-JP-DB-FAQ-12530, S-JP-DB-FAQ-22111, S-JP-DB-FAQ-16012, S-JP-DB-FAQ-14692, S-JP-DB-FAQ-13366, S-COMMUNITY-OCG-RULE-DOC]
last_verified: 2026-08-23
---

# 多次攻击预算与战斗历史

## 攻击历史不是一个布尔值

**R-ATTACK-BUDGET-001** 怪兽至少分别记录：已作攻击宣言次数、已进入伤害步骤次数、已完成伤害计算次数、已对怪兽战斗次数、已完成直接攻击次数与当前攻击是否仍进行中。

**R-ATTACK-BUDGET-002** 攻击被无效会消耗该次攻击宣言，通常不能无条件重新攻击；但没有进行伤害计算时，不算已经完成直接攻击或已经战斗。依赖“攻击过”“直接攻击过”“作出攻击宣言”的效果读取不同字段。

**R-ATTACK-BUDGET-003** 战斗卷回不是新攻击宣言。改变攻击对象或放弃攻击会更新本次攻击结果，但不增加宣言次数；是否占用“攻击某对象”的预算读取最终战斗对象与逐卡规则。

## 四类攻击能力

**R-ATTACK-BUDGET-004** `total_attack_cap` 表示本战斗阶段最多攻击 N 次；多个同类上限不相加，不同 N 通常取可选的最大上限。

**R-ATTACK-BUDGET-005** `monster_only_attack_cap` 只允许额外次数用于攻击怪兽。选择直接攻击或已经直接攻击后，通常不能再切换到该额外怪兽攻击路线；已经向怪兽攻击后也不能再改为直接攻击，具体以当前效果补足为准。

**R-ATTACK-BUDGET-006** `attack_each_target_once` 允许向符合条件的每只怪兽各攻击一次，是按对象集合的能力，不与固定 N 次能力相加；玩家选择使用其中一种攻击模式。

**R-ATTACK-BUDGET-007** `continue_attack` 是由某次战斗结果产生的追加预算。写明“继续”时通常要求该怪兽的下一次攻击保持连续；若先用其他怪兽攻击，追加机会可能失效。

## 叠加与中途失效

**R-ATTACK-BUDGET-008** 相同“可以攻击两次”效果不叠加为更多次数；三次与两次同时存在通常提供最大三次，而不是五次。已经具有两次预算时，再获得“只再一次”不自动产生第三次。

**R-ATTACK-BUDGET-009** 可重复触发且仅写“可以继续攻击”的效果，可能每次满足条件都新增下一次连续攻击；写明“只再一次”的效果不能重复累计。必须按文本类型建预算来源。

**R-ATTACK-BUDGET-010** 怪兽在第二次或以后攻击的战斗步骤中失去提供该次攻击的效果，且尚未进入伤害步骤时，本次攻击终止；进入伤害步骤后才失去能力，通常继续当前伤害计算。

**R-ATTACK-BUDGET-011** “向全部怪兽各一次”遇到攻击对象转移时，标记实际成为战斗对象的怪兽；最初被选中但未实际战斗的怪兽可能仍可再次被攻击。强制转移并立即伤害计算等个别效果读取当前 Q&A。

**R-ATTACK-BUDGET-012** 攻击被无效时，`declared_attack_count` 与“已经作过攻击宣言”仍然成立，但依赖“这张卡进行了攻击／攻击过的回合”的后续效果不应只据宣言记录成立。至少要分开 `attack_declared`、`attack_negated`、`battle_reached` 与逐卡要求的 `attacked_this_turn`；旧规则检定中“攻击被无效后，结束阶段发动‘这张卡攻击过的回合’效果”按不能发动处理。

**R-ATTACK-BUDGET-013** “攻击宣言被无效仍消耗攻击次数”不能反推为所有“攻击过”条件均满足。前者是攻击预算，后者是效果条件事件；Agent 不得用一个 `has_attacked=true` 同时回答二者。

```yaml
attack_budget:
  mode: total_cap | monster_only_cap | each_target_once | continue_once | repeatable_continue
  cap:
  source_effect_id:
  requires_consecutive_use: false
  valid_target_filter:
  consumed_declarations: 0
  completed_battles: 0
  actual_targets_battled: []
  attack_negated: false
  attacked_this_turn_profile:
```
