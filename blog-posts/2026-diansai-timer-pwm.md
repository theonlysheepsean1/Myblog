# STM32 定时器中断与 PWM 输出

> 定时器是电赛里最忙的外设之一：精确延时、产生中断、输出 PWM 控制电机舵机，全靠它。核心公式就一条。

## 核心公式

```
T_out = (ARR + 1) × (PSC + 1) / T_clk
```

- **ARR**：自动重装载寄存器，决定计数多少个脉冲
- **PSC**：预分频器，对时钟进行分频
- **T_clk**：定时器输入时钟频率（F1 芯片为 72MHz）

实际应用里，我们只要设置 ARR 和 PSC，就能决定定时器时间。

## 计时 10ms

设置 PSC 为 71：

```
计数时钟频率 = 72MHz / (71 + 1) = 72MHz / 72 = 1MHz
计数时钟周期 = 1 / 1MHz = 1 微秒（1us）
```

设置 ARR 为 9999，一共计数 10000 次：

```
10000us = 10ms = 0.01s
```

## 计时 1s

设置 PSC 为 7199：

```
计数时钟频率 = 72MHz / (7199 + 1) = 72MHz / 7200 = 10000Hz
计数时钟周期 = 1 / 10000Hz = 0.0001s = 0.1ms
```

设置 ARR 为 9999，一共计数 10000 次：

```
1000ms = 1s
```

## 配置流程

1. 时钟使能
2. 初始化定时器参数（设置中断时间）
3. 设置中断触发方式
4. 配置 NVIC 中断优先级
5. 使能定时器
6. 编写中断服务函数

```c
// 开启基础定时器中断
HAL_TIM_Base_Start_IT(&htim2);

// 定时器中断回调函数
void HAL_TIM_PeriodElapsedCallback(TIM_HandleTypeDef *htim)
{
    if (htim->Instance == TIM2) {
        HAL_GPIO_TogglePin(LED_GPIO_Port, LED_Pin);
    }
}
```

## PWM 波

```
占空比 = CCR / (ARR + 1)
```

### 配置流程

```c
htim1.Init.CounterMode = TIM_COUNTERMODE_UP; // 向上计数

// PWM 与定时器的映射
HAL_TIM_PWM_Init(&htim1);

// 配置 PWM 波
sConfigOC.OCMode = TIM_OCMODE_PWM1;
// 向上计数情况下：
// PWM 模式 1：cnt < CCR 时输出有效电平
// PWM 模式 2：cnt > CCR 时输出有效电平
sConfigOC.Pulse = 1500;                          // 比较值设置
sConfigOC.OCPolarity = TIM_OCPOLARITY_HIGH;      // 有效电平为高

// 使能 PWM
HAL_TIM_PWM_Start(&htim1, TIM_CHANNEL_1);
__HAL_TIM_SET_COMPARE(&htim1, TIM_CHANNEL_1, crr); // 设置 CCR
```

> 记住「72MHz / (PSC+1) = 计数频率，再乘 (ARR+1) 就是周期」，设置定时器基本就搞定了。
