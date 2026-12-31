---
context_kind: yugioh_rules
ruleset: OCG_Master_Rule_2020
topics: [unique_faceup, action_legality, rule_cleanup, equip, relation_lifecycle]
source_ids: [S-JP-RULEBOOK-2020, S-JP-DB-CARD-14496, S-JP-DB-FAQ-17229, S-JP-DB-FAQ-10828]
last_verified: 2026-08-23
---

# 单卡表侧唯一存在与装备关系生命周期

## “只能有一张/一只表侧存在”

**R-UNIQUE-001** 卡片写明某卡名、系列或条件的卡在指定场上只能有一张/一只表侧存在时，解析器建立 `unique_faceup_constraint`。它不是普通的“出现后再破坏”效果，而会参与召唤、反转、卡片发动、放置和装备的动作合法性检查。

**R-UNIQUE-002** 该限制可能属于不分类效果或规则条件，效果无效不一定解除。阿波罗萨当前补足明确：即使其该文字无效，也不能再特殊召唤另一只表侧阿波罗萨。必须以当前补足给限制标记 `disabled_by_effect_negation`，不能默认跟随怪兽效果无效。

**R-UNIQUE-003** 限制范围必须解析控制方、双方场上、卡片种类、卡名/系列和表侧要求。己方仅一张与双方合计一张不是同一唯一键。

**R-UNIQUE-004** 已有一张符合条件的表侧卡时，玩家不能主动执行必然使第二张符合条件卡表侧出现的动作。若效果存在多个不确定结果，只按当前真实候选和补足信息判断能否发动。

**R-UNIQUE-005** 多张符合条件的卡因同一原子处理同时表侧出现时，不能按实体翻开顺序决定。当前官方样本为玩家选择保留一张，其余由规则破坏；该破坏不视为卡片效果破坏。

**R-UNIQUE-006** 若不是同时出现，后出现并造成冲突的卡由规则清理。日志记录 `destroyed_by_rule_unique_constraint`，不能触发只要求“被卡片效果破坏”的效果。

**R-UNIQUE-007** 背面卡、作为超量素材的卡和不在该限制指定卡种状态的卡通常不计入表侧存在数量。怪兽作为装备卡或永续魔法存在时是否计入，读取文字限制的是“怪兽”还是“卡”及当前补足，不能仅凭原始卡种决定。

## 装备卡与对象关系

**R-EQUIP-LIFE-001** 装备魔法或因效果成为装备卡的卡必须建立一条装备关系：装备卡实例、装备对象实例、允许的对象条件、提供的效果与失效条件。关系本身不等于控制权关系。

**R-EQUIP-LIFE-002** 怪兽或陷阱因效果在魔法与陷阱区域作为装备卡存在时，占用实际魔法与陷阱区域；除非文本另有规定，其怪兽区域效果或陷阱卡身份不能自动继续适用。

**R-EQUIP-LIFE-003** 装备对象离场、变为背面或不再满足装备条件时，装备关系终止，失去对象的装备卡通常由规则送去墓地。该移动不是破坏，也不是装备对象的离场效果造成。

**R-EQUIP-LIFE-004** 装备卡离开魔法与陷阱区域、变为其他卡种或被盖放时，装备关系立即终止；之后即使同一实体重新表侧出现，也不复活旧关系。

**R-EQUIP-LIFE-005** 装备对象改变控制者但仍表侧并满足条件时，关系是否继续不应由“双方不一致”自动终止。按装备文本与补足判断；装备卡本身仍占其当前控制者的区域。

**R-EQUIP-LIFE-006** 一个效果把卡作为装备放置时，发动合法性和结算分别检查可用魔法与陷阱区域、对象状态以及唯一存在限制。没有空位或目标失效时的最终去向可能因卡片文本不同，无法由通则确定则返回 `requires_ruling`。

**R-EQUIP-LIFE-007** 装备卡作为成本离场后，装备关系先终止，再建立成本移动事件；装备怪兽不会仅因装备卡作为成本离场而离场，除非另有持续规则或效果。

```yaml
unique_faceup_constraint:
  scope: controller_field | both_fields
  identity_key:
  card_state_filter: face_up_monster | face_up_card
  disabled_by_effect_negation: false
  simultaneous_conflict_policy: choose_one_then_rule_destroy

equip_relation:
  equip_card_instance_id:
  equipped_instance_id:
  occupies_spell_trap_zone: true
  valid_while_target_face_up: true
  on_relation_loss: send_equip_to_gy_by_rule
```
