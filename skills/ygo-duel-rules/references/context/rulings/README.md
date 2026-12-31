---
context_kind: yugioh_rulings_index
ruleset: OCG_Master_Rule_2020
language: zh-CN_with_ja_card_text
last_verified: 2026-08-23
status: curated_official_samples
---

# 游戏王 OCG Agent 规则书：卡文与裁定

本目录连接 `context/rules/` 的通用规则与逐卡可执行语义。正文用中文解释，卡片文本以当前日本官方数据库的日文为准；每个结论都应能回到官方卡片 CID、Q&A FID、规则改订页或规则书。本目录按需加载，不应替代通用规则层。

## 权威顺序

1. 当前生效的全局规则处理改订；
2. 当前日本官方数据库卡片文本；
3. 当前该卡「補足情報」与 Q&A；
4. 官方规则书和高级规则说明；
5. 历史印刷文本只用于追溯，不能驱动现行执行器。

## 推荐加载顺序

1. `00_scope_authority_and_method.md`
2. `01_current_japanese_text_grammar.md`
3. `02_frequency_limits.md`
4. `03_cost_target_selection_and_modes.md`
5. `04_trigger_timing_chain_and_location.md`
6. `05_negation_and_resolution.md`
7. `06_damage_step_matrix.md`
8. `07_legacy_text_errata.md`
9. `08_agent_parser_schema.md`
10. `09_trap_monster_state_transitions.md`
11. `10_stat_and_damage_calculation.md`
12. `11_player_floodgate_legality.md`
13. `12_private_trigger_and_atomic_event_order.md`
14. `13_effect_copy_and_gained_text.md`
15. `card_samples.md`
16. `sources.md`

## 最低约束

- 不把「一回合一次」压缩为一个布尔值。
- 不把所有「無効」压缩为同一种无效。
- 不用“速攻魔法”“诱发即时效果”或“事件发生在伤害步骤”单独推出可发动。
- 不用旧文本中的「選択」单独推出取对象或不取对象。
- 不把卡片补足信息当注释；它是逐效果可执行语义的一部分。
- 无官方依据时返回 `requires_ruling`。
