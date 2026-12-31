---
context_kind: yugioh_ruling_patterns
topics: [ocg_trigger_order, hand_trigger, revealed_hand, simultaneous_event, atomic_draw, name]
source_ids: [S-JP-DB-FAQ-23948, S-JP-RULEBOOK-2020]
last_verified: 2026-08-23
---

# 私有位置诱发与原子事件顺序

## OCG 私有位置诱发

**Q-PRIVATE-TRIGGER-001** OCG 中，已经公开在手牌的诱发效果可以与场上等公开位置的诱发一起构筑先行诱发连锁。官方 `fid=23948` 中，已公开的「天獄の王」能够在对方灰流丽取得快速响应机会前加入诱发连锁。

**Q-PRIVATE-TRIGGER-002** 未公开手牌中的诱发效果不能仅凭通用四段 SEGOC 口诀决定顺序。其相对公开诱发和快速效果的机会应由地区化规则配置及逐卡回归测试决定。

**Q-PRIVATE-TRIGGER-003** TCG 规则书和公开资料没有给出与 OCG `fid=23948` 完全等价的通用表述。本项目不得把 OCG 的公开手牌规则静默应用到 KDE-US/KDE-E 回放。

**Q-PRIVATE-TRIGGER-004** OCG 中未公开手牌可选诱发通常进入公开诱发后的后续组，并按普通优先权与速度 2 效果共同处理。它可能连锁在先发动的手牌快速效果之后；但事件若发生在伤害步骤，还必须独立通过伤害步骤发动权限。

**Q-PRIVATE-TRIGGER-005** 公开墓地诱发先组成连锁后，不保证同一玩家可立刻把手牌诱发接为下一环节：每加入一个环节，响应机会先交给另一玩家。Agent 必须输出实际优先权交替，不能只按“同一玩家两个候选”自排。

**Q-PRIVATE-TRIGGER-006** 非公开手牌诱发可能在条件事件发生时尚不存在于手牌，但在诱发检查前因同一处理抽到/加入手牌后仍可发动。公开区域“观察者必须在事件发生时已存在”的规则不能无条件推广到非公开手牌。

**Q-PRIVATE-TRIGGER-007** 上述是 OCG 非公开信息机制，不是“任何后来抽到的手坑都能追溯触发”。必须同时满足当前效果自己的事件条件、检查窗口、发动位置和伤害步骤权限；无法由通则分类时读取逐卡补足。

```yaml
trigger_order_profile:
  region: OCG_JP
  public_field_and_public_locations: segoc_group
  revealed_hand_trigger: segoc_group
  unrevealed_private_trigger: region_specific_late_group
  authority: current_official_faq
```

## 同时移动与整批状态

**Q-ATOMIC-001** 效果一次抽多张、一次舍弃多张或双方同时移动多张卡时，整个批次是一个原子处理。实体操作中谁先拿起卡片或先放入墓地，不产生游戏事件的先后。

**Q-ATOMIC-002** 诱发条件和公开状态在原子处理结束后读取。不能在一次“抽两张”的第一张与第二张之间开放窗口，也不能依据中间手牌状态发动效果。

**Q-ATOMIC-003** 双方同时选择时可以为了实体操作让回合玩家先作出选择，但选择结果在效果时间上仍视为同时；引擎日志要分开 `physical_selection_order` 与 `event_time_group`。

## 卡名比较

**Q-NAME-001** 一般文本写“同名”时比较被引用区域中当前适用的卡名；写“原本卡名”时比较原始身份。具名次数限制继续按 `Q-LIMIT-017` 的原始效果身份计数，不与选择条件共用键。

**Q-NAME-002** 卡名改变可能只在特定区域或状态适用。判断墓地、除外、素材或装备状态中的“同名”前，解析器必须确认改名效果是否覆盖该位置。
