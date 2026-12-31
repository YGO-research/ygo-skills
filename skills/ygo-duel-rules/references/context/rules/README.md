---
context_kind: yugioh_rules_index
ruleset: OCG_Master_Rule_2020
language: zh-CN
last_verified: 2026-08-23
status: maintained_paraphrase
---

# 游戏王 OCG Agent 规则书：通用规则

本目录面向游戏 Agent、规则引擎、合法动作生成器和评测工具。它以日本 OCG 官网当前列出的“Master Rule（2020-04-01 修订版）对应官方规则书”为主基线，并用 2017 新 Master Rule、2020 修订说明、2020 处理变更、官方 Fast Effect Timing、Damage Step 与卡片文本说明补足高级规则。

本目录是规则 ID 索引层。开始解题前必须先读取相邻的 `../handbook/`；本目录中的原子条目用于精确引用与程序实现，不能把一句条目当成完整解释，也不能省略手册要求的事实、历史、程序和处理四层推理。

## 版权与准确性声明

这些文件不是 Konami 官方规则书的逐字翻刻。官方规则书受版权保护；正文采用尽量保留原意、术语和条件边界的中文完整转述，只在必要处保留很短的术语性原句。需要核对原文时，应根据每个文件底部的来源定位回到官方页面或本地 PDF。

规则准确性的最终依据仍是当前卡片文本、官方卡片数据库 Q&A、最新规则处理变更和适用的产品实现。这里的目标是给 Agent 一个稳定、可检索、可测试的系统规则层。

## 推荐加载顺序

1. `00_scope_authority_and_conventions.md`
2. `01_duel_setup_decks_and_victory.md`
3. `02_cards_effect_types_and_spell_traps.md`
4. `03_field_zones_locations_and_information.md`
5. `04_turn_structure_and_action_windows.md`
6. `05_summons_and_extra_deck_mechanics.md`
7. `06_chains_spell_speed_and_fast_effect_timing.md`
8. `07_battle_phase_and_damage_step.md`
9. `08_effect_text_cost_target_and_resolution.md`
10. `09_advanced_state_and_rule_interactions.md`
11. `10_master_rule_revision_deltas.md`
12. `11_glossary.md`
13. `12_action_legality_and_state_transitions.md`
14. `13_special_summon_and_material_edge_rules.md`
15. `14_identity_continuous_effects_and_control.md`
16. `15_phase_terminal_restriction_and_identity_semantics.md`
17. `16_mandatory_effect_destination_and_processing_success.md`
18. `17_temporary_absence_memory_and_return.md`
19. `18_unique_faceup_and_equip_lifecycle.md`
20. `19_multi_step_batch_and_quantifier_semantics.md`
21. `20_hidden_information_reveal_and_confirmation.md`
22. `21_event_multiplicity_and_trigger_snapshots.md`
23. `22_multiple_attack_budget_and_battle_history.md`
24. `23_continuous_effect_order_and_dependency.md`

日文卡片文本规律、伤害步骤逐效果权限、旧卡勘误和单卡 Q&A 位于相邻的 `context/rulings/`。默认先加载本目录；只有遇到卡文解析、伤害步骤权限、数值重算或逐卡边界时，再加载对应裁定章节。

## Agent 最低行为约束

- 不得仅凭自然语言猜测合法动作；必须结合当前阶段、开放状态、连锁状态、区域容量、召唤次数、卡片文本和已适用限制。
- 不得读取玩家视角之外的隐藏信息。规则引擎内部即使持有完整状态，也必须先生成玩家可见观察。
- 卡片写明的特殊处理可以覆盖一般规则；但不能把卡片没有写出的能力补进去。
- 发动合法性在发动时检查，效果处理在逆序结算时重新检查文本要求；二者不可混为一谈。
- 旧规则书与新修订冲突时，使用日期更新且适用于当前规则体系的官方材料。
- 当前日文卡片文本仍不足以覆盖全部可执行语义；补足信息或 Q&A 明确覆盖时，必须读取裁定层。
- 遇到通则不能唯一判断的个别卡边界，返回 `requires_ruling`，不得用语言模型猜测。

## 规则 ID

每个原子规则使用 `R-主题-序号`。这些 ID 是本项目内部稳定标识，不是官方编号。测试用例、状态转换、错误信息和论文附录应引用 ID，而不是复制整段规则。

## 当前不包含

- 每一张卡的全部个别 Q&A。
- 赛事时间限制、处罚、套牌登记和远程决斗流程。
- Rush Duel、Speed Duel、Tag Duel、Genesys 等替代赛制。
- Master Duel 的禁限卡表、卡池和客户端交互细节。

上述内容应作为独立语料层添加，不能反向污染基础 Master Rule。
