---
context_kind: yugioh_ruling_patterns
topics: [copy, gain_effect, copied_name, effect_identity, copied_limit, copied_history]
source_ids: [S-JP-DB-FAQ-23314, S-JP-DB-FAQ-7032, S-JP-DB-FAQ-12682, S-JP-DB-FAQ-15326, S-COMMUNITY-OCG-RULE-DOC]
last_verified: 2026-08-23
---

# 复制卡名、获得效果与效果身份

## 复制模式必须分型

**Q-COPY-001** “获得对象怪兽的原本卡名与效果”“把某张卡记述的一个效果作为自身效果发动”“效果变成某魔法/陷阱发动时的效果”“把那张卡直接放置并使用”是不同机制。解析器不得统一标为 `copy=true`。

**Q-COPY-002** 获得完整效果文本时，可把相应文本附加到当前实例；发动获得的效果仍必须满足其条件、支付成本、选择对象并遵守伤害步骤与次数限制。

**Q-COPY-003** 复制对象当前又获得的其他卡效果时，通常读取被复制卡本身的原始效果身份，不递归复制它临时获得的第二层效果，除非当前文本或补足明确允许。

## 次数键与来源身份

**Q-COPY-004** 具名次数限制绑定被获得效果的原始效果身份，而不是只绑定当前显示卡名。官方 `fid=23314` 表明，原卡与获得其效果的其他怪兽可能共享同一具名效果额度。

**Q-COPY-005** 当前怪兽自身原有的编号效果与从另一张卡获得的编号相同，不表示二者共用预算；是否共享取决于限制文本引用的原始卡名与效果身份。

**Q-COPY-006** 复制效果再次获得另一个复制效果时，不能由 Agent 生成无限新效果或无限刷新次数。官方 `fid=7032` 一类边界必须按 `origin_effect_id` 去重并限制递归深度。

## 卡种能力与历史

**Q-COPY-007** 获得怪兽效果不自动改变当前卡的卡种、召唤法、等级/阶级、连接标记或素材容器能力。非超量怪兽即使获得超量怪兽效果，也不能因此持有或取除超量素材。

**Q-COPY-008** 获得效果引用“作为素材使用的怪兽”“用某方法召唤”“本回合召唤/特殊召唤后的某阶段”等历史时，读取获得者真实记录；不得把原卡通常拥有的历史补给获得者。官方 `fid=15326` 表明部分“召唤回合的特定阶段”效果不能仅因获得者本回合曾召唤就自动取得发动资格。

**Q-COPY-009** 获得卡名不改写实体的原始卡片身份；离开怪兽区域或变为里侧后，临时获得的卡名与效果通常消失。卡名级次数键仍引用原始效果身份。

## 已经适用的结果

**Q-COPY-010** 失去获得的效果不必然撤销该效果已经完成的一次性处理。持续结果是否继续，取决于它是否依赖来源持续表侧、是否持续取对象、是否明确写有期限和当前官方补足。

**Q-COPY-011** 复制得到的暂时除外自身、装备自身、回额外牌组、放置指示物或附加超量素材等效果，可能依赖获得者并不具备的卡种能力或返回计划。没有对应 CID/FID 时返回 `requires_ruling`。

**Q-COPY-012** 每个获得效果实例至少保存：

```yaml
copied_effect:
  copy_mode: gain_name_and_text | activate_written_effect | apply_spell_trap_effect | use_card
  origin_card_id:
  origin_effect_id:
  current_holder_instance_id:
  copied_name: false
  copied_text: true
  usage_key:
  acquired_at:
  expires_at:
  recursion_depth: 0
```

## 不能追溯补建的快照

**Q-COPY-013** “获得效果后读取获得者真实历史”不等于可以追溯创建该效果原本在召唤时初始化的专用快照。若召唤成功事件、素材确定或其他条件早于获得效果，先判断该效果是否要求在那个时点存在并建立自身数据；要求时点快照而未建立的效果不能事后补发或补算。

**Q-COPY-014** 2019 OCG 规则检定给出的已知边界是：「E・HERO ゴッド・ネオス」在融合召唤后才获得「E・HERO グランドマン」①时，不能据ゴッド・ネオス过去使用的融合素材重新适用该攻守上升。实现上把 `fusion_material_history` 与 `effect_initialized_material_snapshot` 分开；后者不得在复制时从前者自动生成。

**Q-COPY-015** 对复制来的效果逐项判断：`condition_event_already_missed`、`source_zone_or_card_type_capability`、`snapshot_required_at_event`、`holder_history_readable_now`。只有最后一种允许直接读取获得者已有历史；无法从通则判断属于哪一类时返回 `requires_ruling`。
