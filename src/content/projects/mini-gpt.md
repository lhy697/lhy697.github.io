---
title: "Mini-GPT from Scratch"
description: "用 PyTorch 从零实现可训练的 Mini GPT 和 Mini LLaMA，加入两种 KV Cache，并用独立的 C 程序逐层核对推理结果。"
meta: "个人项目 · 2026 年 11 月 · Python / PyTorch / C"
tags: ["PyTorch", "KV Cache", "C"]
---

我从 Token Embedding 和一个注意力头开始，逐步实现了带绝对位置编码的 Mini GPT，以及带 RoPE、RMSNorm 和 SwiGLU 的 Mini LLaMA。两个模型都能完成训练、验证、Checkpoint 恢复和自回归生成。

## 模型实现与验证

- 用 UTF-8 字节作为 token，构建 256 项词表，并通过滑动窗口生成下一 token 的训练标签。
- 在 Mini LLaMA 中实现动态与预分配 KV Cache，支持整段和分块 Prefill，以及单 token Decode。用已训练权重对照完整前向与带缓存前向，短序列测试中的最大 logits 绝对误差约为 7.15 × 10⁻⁷。
- 对相同权重执行 45 组单线程 CPU 基准。三种缓存路径的贪心输出一致。在 batch 为 4、输入 96 token、生成 32 token 的一组测量中，动态缓存的 Decode 吞吐约为无缓存的 2.87 倍。
- 导出 21 个权重张量和逐层参考数据，用独立的 C 前向程序核对 PyTorch。35 个浮点张量通过逐元素检查，全程最大绝对误差约为 9.54 × 10⁻⁷。
- 在小模型上探索 GQA/MQA、FP16 KV 存储、局部缓存恢复和 SLO 调度。调度实验基于实测服务时间回放。

## 下一步

这个项目让我可以把公式、张量形状、模型输出和耗时对到同一份代码上。下一步希望以现有权重和逐层参考数据为基准，继续完善 C 端推理链路。

[Mini-GPT 项目仓库](https://github.com/lhy697/Mini-GPT)
