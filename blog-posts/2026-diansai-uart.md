# STM32 串口通信（UART）

> 单片机最常用的通信方式之一：蓝牙模块、超声波、串口屏、单片机之间通信，几乎都走串口。这一篇把收发和 printf 重定向都记下来。

## 三种常用通信方式

| 通信方式 | 特点 |
| -------- | ---- |
| 串口（UART） | 应用最广：蓝牙、超声波、串口屏、单片机互连 |
| I2C | 两根线（SDA/SCL），OLED、MPU6050 常用 |
| SPI | 速度快，OLED 等外设常用 |

## 波特率

波特率就是**一秒之内能传输的 bit 数**。

判断传输数据是否完成，有两种思路：

- **特殊字符判断**：约定一个结束字符
- **时间判断**：比如 1 / 115200 的间隔

## 串口发送

```c
#include <stdio.h>
#include <string.h>

// 发送字符串
HAL_UART_Transmit(&huart1, (uint8_t *)msg, strlen(msg), HAL_MAX_DELAY);

// 发送单个字符
HAL_UART_Transmit(&huart1, &ch, 1, HAL_MAX_DELAY);
```

### printf 重定向

```c
int fputc(int ch, FILE *f)
{
    HAL_UART_Transmit(&huart1, (uint8_t *)&ch, 1, HAL_MAX_DELAY);
    return ch;
}
```

> 用 printf 打印，**一定要勾选 microlib**。

## 串口接收

**阻塞式接收**：只有串口助手发送的信息达到设定的 size 时才会完成接收，否则一直阻塞。

```c
HAL_UART_Receive(&huart1, recvBuf, 5, HAL_MAX_DELAY);
HAL_Delay(1000);
HAL_UART_Transmit(&huart1, recvBuf, 5, HAL_MAX_DELAY);
```

**中断接收**：

```c
HAL_UART_Receive_IT(&huart1, recvBuf, LENGTH);

// 中断回调函数
void HAL_UART_RxCpltCallback(UART_HandleTypeDef *huart)
{
    if (huart->Instance == USART1) {
        HAL_UART_Transmit_IT(&huart1, recvBuf, LENGTH);
    }
}
```

## I2C 简述

- 应用场景：OLED、MPU6050
- **SDA** 数据线、**SCL** 时钟线，**必须接入开漏输出**（配合外部上拉电阻）

## SPI 简述

- 初始化 SPI，读写数据
- OLED 等外设常用

> 串口三件套：`Transmit` 发送、`Receive` 接收、`fputc` 重定向 printf，配好这三样，调试就方便多了。
