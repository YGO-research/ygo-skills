---
context_kind: yugioh_agent_handbook_index
ruleset: OCG_Master_Rule_2020
language: zh-CN_with_ja_card_text
last_verified: 2026-08-23
---

# Agent 详细规则手册

`rules/` 中的 `R-*` 条目是稳定索引，不是完整解释。本目录是 Agent 在解题或生成合法动作前应通读的知识层。每章都说明规则解决什么问题、判断顺序、不能从该规则推出什么，并给出正反例。

## 读取顺序

1. `01_card_state_identity_and_history.md`
2. `02_activation_chain_and_trigger_timing.md`
3. `03_summon_material_and_zone_procedures.md`
4. `04_battle_attack_and_damage_procedure.md`
5. `05_continuous_negation_stats_and_copy.md`
6. `06_agent_reasoning_worked_examples.md`

基础牌组构成、胜负、阶段名称、区域和召唤法定义仍读取 `rules/00` 至 `rules/11`。遇到细节时，先用本手册形成完整推理，再用 `R-*`、`Q-*` ID 标注依据。

## 每道题必须分四层

1. **事实层**：卡片当前在哪个区域、表里侧、控制者、持有者、卡种和可见信息是什么。
2. **历史层**：本回合实际发生过哪些召唤、宣言、战斗、素材确认、控制转移和效果使用事件。
3. **程序层**：当前处于哪个窗口；候选是诱发、诱发类魔陷、快速效果、卡片发动还是不入连锁动作。
4. **处理层**：发动时支付什么、选择什么；结算时重新检查什么；实际去向和文字要求去向是否一致。

只给出“结论相似”的规则 ID 而没有完成这四层，不算规则判定完成。
