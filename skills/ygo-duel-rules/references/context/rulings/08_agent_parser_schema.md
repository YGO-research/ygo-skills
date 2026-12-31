---
context_kind: yugioh_ruling_schema
schema_version: 0.1
last_verified: 2026-08-23
---

# Agent 文本解析与裁定覆盖结构

```yaml
card:
  cid: 12950
  name_ja: 灰流うらら
  current_text_ja: "..."
  retrieved_at: 2026-08-23
  region: OCG-JP

effects:
  - effect_id: cid12950-e1
    printed_index: null
    effect_type: quick
    activation_location: hand
    condition: null
    direct_chain_to:
      - add_from_deck_to_hand
      - special_summon_from_deck
      - send_from_deck_to_gy
    cost:
      actions:
        - discard_self
      destination_required: false
    target_mode: none
    declared_mode: null
    resolution:
      - negate_chain_link_effect
    usage_limit:
      subject: PLAYER_NAMED_EFFECT
      operation: USE_EFFECT
      window: TURN
      limit: 1
      consume_on: ATTEMPT
    damage_step_policy:
      kind: forbidden
      authority: card_supplement

ruling_overrides:
  - fid: 24163
    checked_at: 2026-08-23
    proposition: response_legality_uses_declared_mode
```

## 必需字段

**Q-SCHEMA-001** `activation_location` 与 `trigger_event_location` 分开。某事件在墓地发生，不代表效果一定在墓地发动。

**Q-SCHEMA-002** `target_mode` 至少区分 `target_at_activation`、`choose_at_resolution`、`none`、`legacy_requires_ruling`。

**Q-SCHEMA-003** 次数限制不能只保存 `once_per_turn`。必须保存主体、动作、窗口、共享组、上限和发动无效后的消耗语义。

**Q-SCHEMA-004** `damage_step_policy` 是逐效果字段，不是卡片字段。一张卡的不同编号效果可以具有不同许可。

**Q-SCHEMA-005** 结算保存有向步骤图，而不是单一脚本文本。每条边表达 `then`、`and_if_success`、`independent` 或逐卡 Q&A 条件。

**Q-SCHEMA-006** `ruling_overrides` 参与合法动作计算。它不是只给人看的注释。

## 保守失败

当任一必要字段为未知且会影响合法性时：

```yaml
legality: requires_ruling
missing:
  - damage_step_policy
evidence_needed:
  - current_card_supplement
  - official_faq
```

