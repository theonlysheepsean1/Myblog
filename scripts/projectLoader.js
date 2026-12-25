// ============================================================
// 项目详情数据 + 渲染逻辑
// 详情页通过 URL 参数 ?id=xxx 定位项目，例如 project-detail.html?id=stm32-hw1
// ============================================================

const projectData = {
  "stm32-hw1": {
    title: "STM32 基础外设",
    desc: "GPIO 入门实验：LED 流水灯、按键输出控制蜂鸣器、以及 USART 串口收发，掌握 STM32 最基础的输入、输出与串口通信。",
    tags: ["GPIO", "LED", "蜂鸣器", "USART"],
    videos: [
      { t: "1-1 LED 流水灯", src: "assets/videos/stm32-hw1-01.mp4" },
      { t: "1-2 按键输出控制蜂鸣器", src: "assets/videos/stm32-hw1-02.mp4" },
      { t: "1-3 串口实验", src: "assets/videos/stm32-hw1-03.mp4" }
    ],
    knowledge: [
      "GPIO 输出模式：推挽 / 开漏输出的区别，用 HAL 库 GPIO_InitTypeDef 配置引脚与输出速度",
      "LED 流水灯：对引脚进行按位赋值与循环移位，实现多个 LED 依次点亮",
      "按键输入：上拉 / 下拉电阻的配置，配合软件延时做按键消抖",
      "蜂鸣器驱动：有源（通电即响）与无源（需方波驱动）蜂鸣器的区别",
      "USART 串口：波特率、数据位配置，以及 printf 重定向到串口输出"
    ]
  },

  "stm32-hw2": {
    title: "STM32 中断与定时器",
    desc: "中断与定时器专题：外部中断（EXTI）、定时器中断、PWM 输出与输入捕获，理解中断机制以及定时器在测量与输出上的应用。",
    tags: ["EXTI", "定时器", "PWM", "输入捕获"],
    videos: [
      { t: "2-1 外部中断", src: "assets/videos/stm32-hw2-01.mp4" },
      { t: "2-2 定时器中断", src: "assets/videos/stm32-hw2-02.mp4" },
      { t: "2-3 PWM 输出", src: "assets/videos/stm32-hw2-03.mp4" },
      { t: "2-4 输入捕获", src: "assets/videos/stm32-hw2-04.mp4" }
    ],
    knowledge: [
      "外部中断 EXTI：触发方式（上升沿 / 下降沿 / 双边沿）与 NVIC 中断优先级分组",
      "定时器时基：预分频 PSC 与自动重装值 ARR，推导定时周期公式",
      "定时器中断：溢出中断服务函数，实现周期性任务的调度",
      "PWM 输出：频率与占空比的概念，通过改变 CCR 比较值调节占空比",
      "输入捕获：测量外部信号的脉冲宽度与频率"
    ]
  },

  "stm32-hw3": {
    title: "STM32 显示与数据采集",
    desc: "显示与模拟外设：TFTLCD 彩屏显示、ADC 模数转换、DAC 数模转换与 DMA 传输，打通「采集 → 处理 → 显示」的完整链路。",
    tags: ["TFTLCD", "ADC", "DAC", "DMA"],
    videos: [
      { t: "3-1 TFTLCD 显示", src: "assets/videos/stm32-hw3-01.mp4" },
      { t: "3-2 ADC 模数转换", src: "assets/videos/stm32-hw3-02.mp4" },
      { t: "3-3 DAC 数模转换", src: "assets/videos/stm32-hw3-03.mp4" },
      { t: "3-4 DMA 传输", src: "assets/videos/stm32-hw3-04.mp4" }
    ],
    knowledge: [
      "TFTLCD：初始化时序、坐标系统，以及字符 / 图形 / 颜色显示",
      "ADC 模数转换：12 位分辨率、参考电压与采样，单次 / 连续转换模式",
      "DAC 数模转换：输出模拟电压，生成三角波、正弦波等波形",
      "DMA 直接存储器访问：外设与内存间的自动搬运，释放 CPU 负担"
    ]
  },

  "stm32-hw4": {
    title: "STM32 通信协议",
    desc: "常用串行总线：I2C、SPI 以及红外遥控解码，掌握不同通信协议的外设读写与协议解析，熟悉时序与寄存器操作。",
    tags: ["I2C", "SPI", "红外遥控"],
    videos: [
      { t: "4-1 I2C 实验", src: "assets/videos/stm32-hw4-01.mp4" },
      { t: "4-2 SPI 实验", src: "assets/videos/stm32-hw4-02.mp4" },
      { t: "4-3 红外遥控", src: "assets/videos/stm32-hw4-03.mp4" }
    ],
    knowledge: [
      "I2C 总线：起始 / 停止条件、7 位器件地址、ACK 应答与读写时序",
      "SPI 总线：四线制（SCK / MOSI / MISO / CS），时钟极性 CPOL 与相位 CPHA",
      "红外遥控：NEC 协议的引导码、地址码、数据码结构与解码方法"
    ]
  },

  "stm32-hw5": {
    title: "STM32 传感器应用",
    desc: "传感器与图形显示：读取 MPU6050 三轴加速度/陀螺仪数据，并在 TFTLCD 上完成汉字字库显示，综合传感器与显示外设。",
    tags: ["MPU6050", "加速度计", "汉字显示", "TFTLCD"],
    videos: [
      { t: "5-1 MPU6050 三轴加速度传感器", src: "assets/videos/stm32-hw5-01.mp4" },
      { t: "5-2 汉字显示实验", src: "assets/videos/stm32-hw5-02.mp4" }
    ],
    knowledge: [
      "MPU6050：三轴加速度计 + 三轴陀螺仪，通过 I2C 读取原始数据",
      "加速度 / 角速度数据的物理含义，量程与灵敏度的换算",
      "TFTLCD 汉字显示：汉字点阵字库、取模方式与 GB2312 编码"
    ]
  },

  "stm32-brushless": {
    title: "无刷电机驱动",
    desc: "使用 STM32 定时器输出 PWM 驱动无刷电机（BLDC），配合电子换相逻辑控制转速，实现电机的平稳起转与调速。",
    tags: ["STM32", "BLDC", "PWM", "定时器"],
    videos: [
      { t: "无刷电机驱动演示", src: "assets/videos/stm32-brushless-01.mp4" }
    ],
    knowledge: [
      "无刷直流电机 BLDC：定子 / 转子结构，与有刷电机的区别",
      "电子换相：根据转子位置切换通电相序的换相原理",
      "定时器 PWM：输出 PWM 控制电机转速，三相桥驱动电路"
    ]
  },

  "51-car": {
    title: "红外寻迹小车",
    desc: "基于 51 单片机的红外寻迹小车：左右两路红外传感器检测黑线，配合 L298N 电机驱动与 PWM 调速自动纠偏，沿轨迹循迹行驶。",
    tags: ["51单片机", "红外寻迹", "L298N", "PWM"],
    videos: [
      { t: "红外寻迹小车演示", src: "assets/videos/51-car-01.mp4" }
    ],
    knowledge: [
      "红外寻迹：红外对管检测黑线与白底反射差异，输出高低电平判断是否在线上",
      "L298N 电机驱动：使能与输入逻辑，实现正转 / 反转 / 停止",
      "PWM 调速：定时器中断产生 PWM，通过左右轮速差实现转向",
      "循迹算法：左右两路传感器判断偏移方向，自动纠偏保持沿线行驶"
    ]
  },

  "oled-display": {
    title: "OLED 汉字显示",
    desc: "驱动 OLED 屏幕显示汉字：通过 I2C 控制 SSD1306 控制器，结合字库取模把汉字转成点阵数据，在屏幕上显示中文内容。",
    tags: ["OLED", "I2C", "SSD1306", "汉字显示"],
    videos: [
      { t: "OLED 汉字显示演示", src: "assets/videos/oled-display-01.mp4" }
    ],
    knowledge: [
      "OLED 驱动：SSD1306 控制器，通过 I2C / SPI 总线写入命令与显示数据",
      "点阵显示：把汉字 / 字符转换成点阵字节数据（取模），写入显存",
      "显存与页寻址：按页写入 8 行像素，实现字符定位与滚动显示",
      "字库取模：用取模软件生成汉字点阵，供程序调用显示"
    ]
  },

  "pid-sailboard": {
    title: "PID 算法控制帆板",
    desc: "基于 PID 控制算法对帆板进行姿态控制：实时采集角度反馈，经过比例-积分-微分运算输出 PWM 驱动执行机构，使帆板稳定在目标状态。",
    tags: ["PID", "控制算法", "传感器", "PWM"],
    videos: [
      { t: "PID 算法控制帆板演示", src: "assets/videos/pid-sailboard-01.mp4" }
    ],
    knowledge: [
      "PID 控制原理：比例 P、积分 I、微分 D 三项的作用与误差计算",
      "反馈测量：通过传感器实时采集角度 / 位置，计算与目标值的偏差",
      "PWM 输出：把 PID 计算结果转换为 PWM 占空比，驱动电机 / 舵机执行",
      "参数整定：调节 Kp / Ki / Kd，兼顾响应速度与稳定性，避免超调震荡"
    ]
  },

  "51-hw1": {
    title: "51 单片机基础 I/O",
    desc: "入门练习：LED 闪烁、8 位流水灯、循环移位灯、按键控制 LED 与蜂鸣器发声，熟悉 51 的位操作与软件延时。",
    tags: ["51单片机", "LED", "按键", "蜂鸣器"],
    videos: [
      { t: "实例4 LED 闪烁", src: "assets/videos/51-hw1-01.mp4" },
      { t: "实例6 流水灯", src: "assets/videos/51-hw1-02.mp4" },
      { t: "实例18 循环移位灯", src: "assets/videos/51-hw1-03.mp4" },
      { t: "实例20 按键控制 LED", src: "assets/videos/51-hw1-04.mp4" },
      { t: "实例21 蜂鸣器发声", src: "assets/videos/51-hw1-05.mp4" }
    ],
    knowledge: [
      "IO 端口位操作：用 sbit 定义单个引脚，对端口按位读写",
      "LED 流水灯：循环移位与取反，产生跑马灯 / 流水灯效果",
      "按键输入：检测引脚电平，配合软件延时做消抖",
      "蜂鸣器发声：用不同频率的方波产生不同音调"
    ]
  },

  "51-hw2": {
    title: "51 单片机定时器与中断",
    desc: "定时器/计数器与中断：使用 Timer0 / Timer1 产生定时与计数，驱动 LED 与蜂鸣器，理解中断优先级与溢出标志。",
    tags: ["51单片机", "定时器", "中断"],
    videos: [
      { t: "ex42 定时器", src: "assets/videos/51-hw2-01.mp4" },
      { t: "ex43 定时器中断", src: "assets/videos/51-hw2-02.mp4" },
      { t: "ex45 定时器蜂鸣器", src: "assets/videos/51-hw2-03.mp4" },
      { t: "ex46 LED 控制", src: "assets/videos/51-hw2-04.mp4" }
    ],
    knowledge: [
      "定时器 / 计数器：用 TMOD 配置工作模式（模式 1、模式 2 等）",
      "溢出标志 TF0 / TF1：查询方式等待定时器计数完成",
      "定时器中断：interrupt 关键字定义中断服务函数，理解中断优先级"
    ]
  },

  "51-hw3": {
    title: "51 单片机串口通信",
    desc: "串口专题：SBUF 数据收发、串口调试助手联调、频率测量与方波产生，掌握 51 的串行通信与定时器测频。",
    tags: ["51单片机", "串口", "频率测量", "方波"],
    videos: [
      { t: "ex50 串口收发", src: "assets/videos/51-hw3-01.mp4" },
      { t: "ex53 串口通信", src: "assets/videos/51-hw3-02.mp4" }
    ],
    knowledge: [
      "串口初始化：SCON 配置工作方式，用定时器 T1 产生波特率",
      "SBUF 收发：查询 RI / TI 标志完成数据的发送与接收",
      "频率测量：定时器门控计数，测量外部信号的频率",
      "方波产生：定时器中断翻转引脚电平，输出方波"
    ]
  },

  "51-hw4": {
    title: "51 单片机 LCD1602 显示",
    desc: "LCD1602 液晶显示：驱动 1602 显示字符，配合按键交互与 LED 状态展示，掌握并口液晶的时序控制与字符显示。",
    tags: ["51单片机", "LCD1602", "按键"],
    videos: [
      { t: "ex55 LCD1602 显示", src: "assets/videos/51-hw4-01.mp4" },
      { t: "ex60 按键与 LED", src: "assets/videos/51-hw4-02.mp4" }
    ],
    knowledge: [
      "LCD1602 并口：RS / RW / E 控制引脚，命令与数据写入时序",
      "字符显示：写地址与 ASCII 字符码，控制光标与清屏",
      "按键 + LED 综合：按键扫描配合显示状态更新"
    ]
  },

  "51-hw5": {
    title: "51 单片机 I2C / SPI 总线",
    desc: "串行总线与应用：I2C 读写 AT24C02 EEPROM、单总线读取 DS18B20 温度、SPI 操作 X5045，掌握三大常用总线协议。",
    tags: ["51单片机", "I2C", "SPI", "DS18B20", "AT24C02"],
    videos: [
      { t: "ex69 I2C 通信", src: "assets/videos/51-hw5-01.mp4" },
      { t: "ex71 AT24C02 EEPROM", src: "assets/videos/51-hw5-02.mp4" },
      { t: "ex72 DS18B20 温度", src: "assets/videos/51-hw5-03.mp4" },
      { t: "ex75 SPI（X5045）", src: "assets/videos/51-hw5-04.mp4" }
    ],
    knowledge: [
      "I2C 协议：软件模拟 SDA / SCL 时序，读写 AT24C02 EEPROM",
      "单总线 1-Wire：DS18B20 温度传感器的时序与温度数据解析",
      "SPI 协议：X5045 的读写操作与时序",
      "温度显示：把传感器读取的数据送到 LCD 上显示"
    ]
  },

  "51-hw6": {
    title: "51 单片机综合应用",
    desc: "综合外设：ADC0832 模数转换、DAC0832 数模转换、红外遥控驱动继电器，以及 DS1302 实时时钟在 LCD 上的时间显示。",
    tags: ["51单片机", "ADC", "DAC", "红外", "DS1302"],
    videos: [
      { t: "ex76 ADC0832 模数转换", src: "assets/videos/51-hw6-01.mp4" },
      { t: "ex77 DAC0832 数模转换", src: "assets/videos/51-hw6-02.mp4" },
      { t: "ex79 红外遥控继电器", src: "assets/videos/51-hw6-03.mp4" },
      { t: "ex80 DS1302 时钟显示", src: "assets/videos/51-hw6-04.mp4" }
    ],
    knowledge: [
      "ADC0832：串行模数转换，读取模拟量并转换",
      "DAC0832：数模转换，输出对应的模拟电压",
      "红外遥控 + 继电器：解码遥控指令，控制继电器的通断",
      "DS1302 实时时钟：读写时间寄存器，在 LCD 上显示年月日时分秒"
    ]
  },

  "solidworks-modeling": {
    title: "SolidWorks 建模设计实践",
    desc: "使用 SolidWorks 完成三维建模与设计实践：从零件草图、实体建模到装配体设计，并对龙门架结构进行实体建模与运动仿真。",
    tags: ["SolidWorks", "三维建模", "零件设计", "装配体", "龙门架"],
    imageStack: true,
    images: [
      { t: "建模设计实践 1", src: "assets/projects/solidworks-modeling-1.png" },
      { t: "建模设计实践 2", src: "assets/projects/solidworks-modeling-2.png" }
    ],
    videos: [
      { t: "龙门架建模演示", src: "assets/videos/solidworks-gantry.mp4" }
    ],
    knowledge: [
      "草图绘制：基准面选择、草图约束与尺寸标注，为三维建模奠定基础",
      "零件建模：拉伸、旋转、扫描、放样等特征工具生成三维实体",
      "装配体设计：零件之间的配合关系（重合 / 平行 / 同心）与约束",
      "龙门架结构：门式框架的立柱、横梁与连接件的实体建模",
      "工程图出图：由三维模型生成二维工程图并完成尺寸标注"
    ]
  },

  "diansai": {
    title: "电子设计竞赛（电赛）",
    desc: "参加电子设计竞赛（校赛、省赛）的参赛经历：围绕赛题完成硬件电路设计、嵌入式程序编写与系统联调，最终完成作品并参赛。",
    tags: ["电子设计竞赛", "校赛", "省赛", "硬件设计", "嵌入式"],
    images: [
      { t: "校赛", src: "assets/projects/diansai-school.jpg" },
      { t: "省赛", src: "assets/projects/diansai-province.jpg" }
    ],
    knowledge: [
      "赛题分析：拆解赛题要求，确定系统方案与模块划分",
      "硬件电路设计：电源、主控、传感器与驱动电路的设计与调试",
      "嵌入式编程：主控程序的编写与各模块驱动的集成",
      "系统联调：软硬件联合调试，解决信号干扰与稳定性问题"
    ]
  }
};

// ============================================================
// 渲染详情页
// ============================================================
(function renderProjectDetail() {
  const container = document.getElementById("project-content");
  if (!container) return; // 不在详情页时直接返回

  const id = new URLSearchParams(window.location.search).get("id");
  const p = projectData[id];

  if (!p) {
    container.innerHTML =
      '<div class="page-hero">' +
      '<h1 class="title">未找到该项目</h1>' +
      '<p class="page-subtitle">链接可能有误，返回项目列表看看吧。</p>' +
      "</div>";
    return;
  }

  document.title = p.title + " - theonlysheepsean";

  const tags = p.tags
    .map((t) => "<span>" + t + "</span>")
    .join("");

  let videosHtml = "";
  if (p.videos && p.videos.length) {
    const items = p.videos
      .map(
        (v) =>
          '<figure class="video-item">' +
          '<video controls preload="metadata" playsinline>' +
          '<source src="' + encodeURI(v.src) + '" type="video/mp4">' +
          "您的浏览器不支持视频播放" +
          "</video>" +
          "<figcaption>" + v.t + "</figcaption>" +
          "</figure>"
      )
      .join("");
    videosHtml =
      '<section class="project-block">' +
      '<h2 class="project-block-title"><i class="fa-solid fa-clapperboard"></i> 视频演示</h2>' +
      '<div class="video-grid">' + items + "</div>" +
      "</section>";
  }

  let imagesHtml = "";
  if (p.images && p.images.length) {
    const items = p.images
      .map(
        (img) =>
          '<figure class="image-item">' +
          '<img src="' + encodeURI(img.src) + '" alt="' + img.t + '" loading="lazy">' +
          "<figcaption>" + img.t + "</figcaption>" +
          "</figure>"
      )
      .join("");
    imagesHtml =
      '<section class="project-block">' +
      '<h2 class="project-block-title"><i class="fa-solid fa-images"></i> 图片展示</h2>' +
      '<div class="image-grid' + (p.imageStack ? " image-grid-stack" : "") + '">' + items + "</div>" +
      "</section>";
  }

  const knowledgeItems = p.knowledge
    .map((k) => "<li>" + k + "</li>")
    .join("");

  container.innerHTML =
    '<div class="page-hero project-detail-hero">' +
    '<h1 class="title">' + p.title + "</h1>" +
    '<p class="page-subtitle">' + p.desc + "</p>" +
    '<div class="project-tags project-detail-tags">' + tags + "</div>" +
    "</div>" +
    imagesHtml +
    videosHtml +
    '<section class="project-block">' +
    '<h2 class="project-block-title"><i class="fa-solid fa-lightbulb"></i> 重点知识</h2>' +
    '<ul class="knowledge-list">' + knowledgeItems + "</ul>" +
    "</section>";
})();
