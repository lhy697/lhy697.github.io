---
title: "从全量重算到 KV Cache"
description: "用自己实现的 Mini LLaMA 对比无缓存、动态缓存和预分配缓存，看看生成时省掉了哪些计算。"
date: "2026-12-03"
category: "LLM & Transformer"
tags: ["KV Cache", "Mini LLaMA"]
related: "mini-gpt"
---

## 从全前缀重新计算到增量生成

在最初的实现里，每生成一个 token，我都把整个前缀重新送进模型。引入 KV Cache 后，Prefill 保存每一层已有位置的 K 和 V。Decode 只算新位置的投影，再让新位置的 Query 读取已经保存的 K 和 V。

## 同权重对照

我让三条路径使用同一份权重，并逐步检查 logits 和输出 token，再比较耗时。动态缓存沿序列维追加，预分配缓存提前留出容量、按位置写入。我的单线程 CPU 测试里，两种缓存都加快了较长序列的生成。具体到 batch 为 4、输入 96 token、生成 32 token 的一组，动态缓存约为无缓存的 2.87 倍。这个数字对应一组明确的小模型配置，运行时分配和模型规模变化后需要重新测量。
