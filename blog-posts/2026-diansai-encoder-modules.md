# 编码器、电机驱动与常用模块速查

> 最后一篇把剩下的模块收个尾：编码器、电机驱动芯片、OLED、MPU6050、灰度、串口屏、蓝牙，外加一句 PID。

## 编码器

反馈信息的传感器，用来测转速/位置。正转反转会影响计数方向。

### 定时器编码器模式

| 模式 | 计数方式 |
| ---- | -------- |
| Encoder Mode TI1 | 只对 A 相的上升沿计数 |
| Encoder Mode TI2 | 只对 B 相的上升沿计数 |
| Encoder Mode TI1 and TI2 | 对 A、B 相的上升沿都计数 |

```c
HAL_TIM_Encoder_Start(&htim1, TIM_CHANNEL_ALL);

// encoder.c
int Read_Speed(TIM_HandleTypeDef *htim)
{
    int temp;
    temp = (short)__HAL_TIM_GetCounter(htim); // 读取计数器
    __HAL_TIM_SetCounter(htim, 0);            // 清零
    return temp;
}

// encoder.h
#ifndef __ENCODER_H__
#define __ENCODER_H__
#include "stm32f1xx_hal.h"
int Read_Speed(TIM_HandleTypeDef *htim);
#endif
```

## 降压模块

输出稳定的 5V 电压，给单片机、传感器供电。

## OLED

显示汉字需要用软件生成字模。SPI 接口：拉低 DC 引脚读数据，拉高 DC 写数据。

## MPU6050

六轴姿态传感器，测量 XYZ 轴的加速度、角速度参数。

## 灰度模块（LM339）

红外/可见光检测模块，常用于循迹。LM339 是电压比较器。

## 串口屏

单片机通过串口发送数据控制屏幕，常用「陶晶驰」上位机软件：

- 设置屏幕显示内容，可放置图片、文字、按键
- 让屏幕做对应的事，也能把数据发回单片机
- 单片机读取数据后可控制引脚（比如让小灯泡闪烁）

## 电机驱动模块

| 芯片 | 说明 |
| ---- | ---- |
| L298N | 经典双 H 桥，驱动直流电机或步进电机，相当于「电流放大器」 |
| TB6612 | 体积小、效率高，常用的小型驱动 |
| DRV8701 | TI 的栅极驱动方案 |

L298N 接收单片机（如 Arduino）的微小控制信号，驱动需要大电流的电机，实现正反转和调速。

## 蓝牙模块（HC05）

- AT 模式下默认波特率 38400
- 电脑串口发送 AT 指令，命令蓝牙模块完成任务，串口接收信息
- 主要用 AT 指令让两个蓝牙模块绑定在一起

## PID 控制算法

TI MSPM03507 芯片（步进电机闭环）：

- **page1**：实时位置角度、误差角度、输入脉冲数
- **page2**：总线电压、相电流、实时转速
- **page3**：驱动器温度、相电阻、相电感

> 电机闭环控制的关键：编码器提供反馈，PID 根据误差调整输出，让电机转到目标位置。
