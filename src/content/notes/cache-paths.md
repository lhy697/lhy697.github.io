---
title: Mini LLaMA 的两种 KV Cache 路径
description: 一份实现备忘，记录动态追加、预分配写入和验证顺序。
date: 2026-12-03
category: LLM & Transformer
tags: [KV Cache, Transformer]
related: mini-gpt
---

## 张量与位置

每层缓存保存已经处理位置的 Key 和 Value。动态路径沿序列维追加。预分配路径提前分配容量，再按位置切片写入。对分块 Prefill，需要让后一个分块从正确的位置继续写入。

```text
prefill → 保存已有位置的 K/V → decode → 写入新位置并读取已有 K/V
```

## 对照顺序

用同一份模型权重，先核对缓存与完整前向的 logits，再比较贪心生成 token，最后单独测量 Prefill 和 Decode 指标。
