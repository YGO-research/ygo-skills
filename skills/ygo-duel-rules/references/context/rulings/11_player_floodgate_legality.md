---
context_kind: yugioh_ruling_patterns
topics: [rivalry, gozen, floodgate, summon_legality, player_constraint, unaffected]
source_ids: [S-JP-DB-CARD-5622, S-JP-DB-FAQ-8773, S-JP-DB-FAQ-11326, S-JP-DB-FAQ-23930, S-TCG-CARD-FAQ-RIVALRY]
last_verified: 2026-08-23
---

# 玩家级场面封锁与召唤合法性

本文件以「群雄割拠」「御前試合」为锚点。它们不是简单地在怪兽出场后再删除，而是在动作声明、效果发动、结算和规则清理四个阶段约束玩家。

**Q-FLOODGATE-001** 群雄割据适用且玩家已有表侧怪兽时，该玩家不能召唤、反转召唤或表侧特殊召唤不同种族的怪兽；御前试合以属性做同样检查。

**Q-FLOODGATE-002** 当前真实状态下，一个效果只可能特殊召唤不合法种族/属性的怪兽时，该效果不能发动。合法动作生成必须检查实际候选集合，不得先发动再等待结算清理。

**Q-FLOODGATE-003** 以送走封锁卡本身为手续或成本的召唤，仍在动作声明时受到当前正在适用的封锁。不能假设“成本支付后封锁消失”来跳过发动前合法性。

**Q-FLOODGATE-004** 玩家没有表侧怪兽时，一次同时特殊召唤可以包含多个种族/属性；全部出场后由玩家选择保留一种，其余按该玩家级条件送墓。已有表侧怪兽时，本次同时召唤只能包含当前合法种族/属性。

**Q-FLOODGATE-005** 背面守备表示通常召唤或特殊召唤可以绕开表侧种族/属性检查；但该怪兽之后被攻击翻开或因效果翻开，导致出现第二种种族/属性时，后出现的怪兽按玩家级条件送墓。反转效果仍可能在规定时点发动，具体读取官方 Q&A。

**Q-FLOODGATE-006** 控制权变化导致一方出现第二种种族/属性时，新取得的怪兽在取得控制权后立即由规则清理送墓；该清理不建立连锁。

**Q-FLOODGATE-007** 群雄割据等对玩家和场面施加条件，不是对怪兽适用的效果。因此即使怪兽不受陷阱或其他卡片效果影响，仍须遵守场面限制并可能被规则清理送墓；该送墓不视为陷阱效果送墓。

**Q-FLOODGATE-008** 非取对象、随机选择或同时召唤的效果，发动合法性可能只要求真实候选中至少存在一个合法结果；结算时只特殊召唤合法对象，或按逐卡 Q&A 处理。不能从“选择发生在结算”推导无条件可发动。

```yaml
player_constraint:
  kind: one_faceup_type | one_faceup_attribute
  declaration_filter: true
  activation_candidate_filter: true
  resolution_filter: true
  cleanup_on_violation: send_to_gy_by_player_constraint
  ignores_card_immunity: true
```

