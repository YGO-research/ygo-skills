# 规则与卡文按需检索索引 v2

动态 `card_reference` 与引擎合法动作优先。仅在解释或计划存在歧义时读取下列本地来源。

| 问题 | 首选来源 |
|---|---|
| 回合、阶段、开放状态、自由时点 | `context/rules/04_turn_structure_and_action_windows.md` |
| 连锁、咒文速度、快速效果 | `context/rules/06_chains_spell_speed_and_fast_effect_timing.md` |
| 伤害步骤、可发动范围、战斗处理 | `context/rules/07_battle_phase_and_damage_step.md`；`context/rulings/06_damage_step_matrix.md` |
| 成本、对象、选项、结算 | `context/rules/08_effect_text_cost_target_and_resolution.md`；`context/rulings/03_cost_target_selection_and_modes.md` |
| 无效发动、无效效果、限制是否保留 | `context/rulings/05_negation_and_resolution.md`；`context/rules/15_phase_terminal_restriction_and_identity_semantics.md` |
| 融合/同调/超量/连接与素材 | `context/rules/05_summons_and_extra_deck_mechanics.md`；`context/handbook/03_summon_material_and_zone_procedures.md` |
| 正规出场、特殊召唤边界 | `context/rules/13_special_summon_and_material_edge_rules.md` |
| 卡片身份、离场后新对象、历史状态 | `context/handbook/01_card_state_identity_and_history.md`；`context/rules/14_identity_continuous_effects_and_control.md` |
| 延迟触发、错过时点、事件快照 | `context/handbook/02_activation_chain_and_trigger_timing.md`；`context/rules/21_event_multiplicity_and_trigger_snapshots.md` |
| 持续效果、数值、效果复制 | `context/handbook/05_continuous_negation_stats_and_copy.md`；`context/rulings/13_effect_copy_and_gained_text.md` |
| 隐藏信息、展示、确认 | `context/rules/20_hidden_information_reveal_and_confirmation.md` |
| 冻结己方完整卡文 | `context/decks/branded_mobileex_mdm_2026_08_16/cards.md` |
| 冻结牌表与总体思路 | `context/decks/branded_mobileex_mdm_2026_08_16/README.md`；`playbook.md`；`route_graph_v2.md` |

若首选来源仍不足，再查 `context/rules/coverage_matrix.md`。不要为了确认已由引擎合法动作证明的基础合法性而读取整章规则。
