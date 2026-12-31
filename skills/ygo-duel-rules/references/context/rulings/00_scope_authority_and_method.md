---
context_kind: yugioh_ruling_method
region: OCG-JP
last_verified: 2026-08-23
---

# 范围、权威与采样方法

## 范围

本轮不是抓取全部卡片数据库，而是建立 Agent 能复用的裁定模式层。样本优先选择能够区分两种相似文本却产生不同可执行结果的卡片，例如：

- 「使用」与「卡片发动」的次数限制；
- 「対象として」与处理时「選んで」；
- “直接连锁”与结算后另开诱发连锁；
- “发动无效”与“效果无效”；
- 伤害步骤可发动与不可发动；
- 旧卡文本格式化勘误与实质性改订。

## 证据记录

每条裁定至少记录：

```yaml
region: OCG-JP
checked_at: 2026-08-23
cid: 12950
fid: null
current_text_excerpt_ja: "このカード名の効果は１ターンに１度しか使用できない。"
proposition_zh: "同一玩家的所有该卡名副本共享一次效果使用额度。"
scope: general_pattern | card_specific
confidence: official_explicit | inferred_from_official_samples
```

## 泛化门槛

**Q-METHOD-001** 规则书或规则改订明确说明的内容可以进入 `context/rules/`。

**Q-METHOD-002** 多张当前卡片文本和补足信息一致支持的稳定语法模式可以进入本目录的“模式”文件，但必须保留反例和覆盖优先级。

**Q-METHOD-003** 单张卡补足信息给出的伤害步骤许可、发动位置、对象关系或失败分支，默认只绑定该效果，不自动推广为所有相似文字。

**Q-METHOD-004** 旧印刷文本只用于说明为何不能依赖旧字面。执行时始终读取当前数据库文本和当前 Q&A。

**Q-METHOD-005** 社区 Wiki、论坛和视频可以提供检索线索，但不进入规范证据字段。

## 版本与更新

卡片数据库会更新补足信息和 Q&A。抓取记录必须保存 `checked_at`；回归样本需要保存 CID、FID 和当前文本摘要。相同 FID 的页面内容变化时，应生成新快照，不能静默覆盖旧训练证据。

