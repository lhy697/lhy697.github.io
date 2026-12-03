---
title: 大模型推理服务指标速查
description: 用一个请求说明 TTFT、TPOT、端到端延迟和系统吞吐各自量的是什么。
date: 2026-12-03
category: AI Infrastructure
tags: [LLM Serving, TTFT, TPOT]
related: sglang
---

## 请求侧指标

设请求送达时间为 $t_0$，第一个输出 token 到达时间为 $t_1$，最后一个输出 token 到达时间为 $t_n$。

- **TTFT**（Time to First Token）为 $t_1 - t_0$。它反映用户等待首个输出的时间。
- **TPOT**（Time per Output Token）衡量首 token 之后的平均间隔。在输出至少两个 token 时，按 $(t_n - t_1)/(n-1)$ 计算。
- **端到端延迟**以客户端确认请求完成的时刻为终点。

## 服务侧指标

按完整测量窗口计算请求吞吐与输出 token 吞吐。比较配置时，同时记录请求长度、并发上限和统计窗口。报告 P95 一类分位数，给读者留出观察尾部表现的入口。
