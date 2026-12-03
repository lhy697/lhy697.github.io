---
title: Linux 驱动异常观察与验证
description: 记录 openKylin 项目中用到的三类观察工具及其在验证链路中的位置。
date: 2026-12-03
category: Linux & Systems
tags: [Linux, QEMU, journalctl]
related: openkylin
---

## 观察入口

用 QEMU 构建可重复的验证环境，用 journalctl 查看现有的系统事件。需要进一步定位时，再选择适合的 kprobe 观测点或 Sanitizer 检查。

```bash
journalctl --boot --kernel
```

## 验证恢复

把观察到的故障、触发条件和恢复后应出现的行为放在同一份记录里。按设备和服务场景选择恢复措施，并检查机制触发后目标功能是否恢复。
