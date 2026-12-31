---
context_kind: yugioh_ruling_patterns
topics: [negate_activation, negate_effect, continuous_negation, destroy, resolution]
source_ids: [S-COMMUNITY-OCG-RULE-DOC]
last_verified: 2026-08-23
---

# 发动无效、效果无效与结算关系

## 五类状态

```yaml
negation_kind:
  CARD_ACTIVATION_NEGATED
  EFFECT_ACTIVATION_NEGATED
  CHAIN_LINK_EFFECT_NEGATED
  FIELD_CARD_EFFECTS_NEGATED
  ACTIVATED_EFFECT_RESOLVES_NEGATED
```

**Q-NEGATE-001** 「その発動を無効にする」针对发动；「その効果を無効にする」承认发动已经发生，只使该效果不适用。破坏不是无效的同义词。

**Q-NEGATE-002** 烙印失落相关 `fid=23472` 显示“发动不能被无效”会阻止鲜花女男爵这类发动无效，但不阻止灰流丽这类效果无效。

**Q-NEGATE-003** 当前官方 `fid=24353` 进一步区分：连锁环节中无效发动、连锁环节中无效已发动效果、场上卡当前持续处于效果无效。引擎必须保存无效对象和检查时点。

## 次数与事件

**Q-NEGATE-004** 卡名级「使用」在发动被无效后仍计数；卡片「发动一次」在卡片发动本身被无效后通常可再尝试。详见 `02_frequency_limits.md`。

**Q-NEGATE-005** 魔法/陷阱的卡片发动被无效时，该卡不按“表侧从魔法与陷阱区域离开”处理。永遠の魂相关 `fid=23574` 显示因此不会满足其表侧离场诱发。

**Q-NEGATE-006** 已支付成本和发动时选择不因无效而回滚。来源已离开发动位置时，后续“并破坏/回牌组”的位置处理可能失败。

## 场上效果无效

**Q-NEGATE-007** 使目标怪兽效果无效通常要求目标在结算时仍满足补足信息规定的表侧位置。Effect Veiler `cid=8933` 的补足说明目标翻为里侧会结束相应无效适用。

**Q-NEGATE-008** 目标怪兽为支付自身效果成本而离场时，它在场上发动的效果是否仍被无效，不能只看来源结算时已经离场。Effect Veiler 的补足明确其已发动效果仍被无效。

**Q-NEGATE-009** 同一连锁环节包含多个独立处理时，某一段因当前无效状态不能适用，不自动抹去其他段。连接词和补足信息决定处理图。

## Agent 判定

**Q-NEGATE-010** 每个连锁环节记录 `activation_valid`、`effect_resolution_valid`、`source_currently_negated`、`destroy_attempted`、`destroy_succeeded`，不要只记录一个 `negated`。

**Q-NEGATE-011** “本回合在此纵列发动的魔法·陷阱效果无效”在卡片发动时记录其发动纵列。卡片之后为成本送墓、离场或不再处于该纵列，不会删除这个发动位置事实；这种无效不是持续取对象关系。

**Q-NEGATE-012** 对列无效等范围效果，连锁环节至少记录 `activation_zone`、`activation_column` 与 `matched_area_negation`. 结算时不能只用来源卡当前位置重新匹配，否则会错误地让送墓为成本的魔陷逃脱无效。
