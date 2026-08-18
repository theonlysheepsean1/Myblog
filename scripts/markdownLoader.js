const blogPosts = [
    {
      title: "电赛入门与备战规划",
      file: "2026-diansai-overview.md",
      date: "2026-08-18",
      description: "电赛规则、评分与备战分工的总纲，控制类赛题的准备地图",
      tags: ["电赛", "规划", "入门"]
    },
    {
      title: "嵌入式 C 语言基础：结构体、指针与位运算",
      file: "2026-diansai-c-basics.md",
      date: "2026-08-18",
      description: "电赛前补的 C 语言硬功夫：结构体、指针、位运算",
      tags: ["C语言", "嵌入式", "基础"]
    },
    {
      title: "STM32 GPIO 输出模式：推挽、开漏与复用",
      file: "2026-diansai-gpio-output.md",
      date: "2026-08-18",
      description: "引脚内部两个开关的组合方式，决定能带什么负载、能不能做通信",
      tags: ["STM32", "GPIO", "硬件"]
    },
    {
      title: "STM32 GPIO 输入模式与外部中断 EXTI",
      file: "2026-diansai-input-interrupt.md",
      date: "2026-08-18",
      description: "浮空/上拉/下拉/模拟四种输入模式，以及轮询与中断的区别",
      tags: ["STM32", "中断", "GPIO"]
    },
    {
      title: "STM32 定时器中断与 PWM 输出",
      file: "2026-diansai-timer-pwm.md",
      date: "2026-08-18",
      description: "一条公式搞定定时器：ARR/PSC 计算、中断、PWM 占空比",
      tags: ["STM32", "定时器", "PWM"]
    },
    {
      title: "STM32 串口通信（UART）",
      file: "2026-diansai-uart.md",
      date: "2026-08-18",
      description: "串口收发、printf 重定向、中断接收，以及 I2C/SPI 简述",
      tags: ["STM32", "通信", "UART"]
    },
    {
      title: "舵机与步进电机驱动",
      file: "2026-diansai-servo-stepper.md",
      date: "2026-08-18",
      description: "舵机 20ms PWM 角度控制，步进电机的步距角、细分与驱动器",
      tags: ["电机", "舵机", "步进电机", "模块"]
    },
    {
      title: "编码器、电机驱动与常用模块速查",
      file: "2026-diansai-encoder-modules.md",
      date: "2026-08-18",
      description: "编码器测速、L298N/TB6612 驱动、OLED/MPU6050/蓝牙等模块，外加 PID",
      tags: ["模块", "编码器", "PID", "嵌入式"]
    }
];

// 卡片挂载容器（博客列表页）
const blogContainer = document.getElementById("blog-container");
// 文章正文容器（文章详情页）
const postContent = document.getElementById("post-content");

// 格式化日期
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

// 渲染文章卡片（博客列表页）
if (blogContainer) {
  blogPosts.forEach(post => {
    const card = document.createElement("div");
    card.className = "blog-card";

    card.innerHTML = `
      <h3 class="blog-title">${post.title}</h3>
      <p class="blog-date">📅 ${formatDate(post.date)}</p>
      <p class="blog-description">${post.description}</p>
      <div class="tag-row">
        ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
      </div>
    `;

    card.onclick = () => {
      location.href = `post.html?file=${encodeURIComponent(post.file)}`;
    };
    blogContainer.appendChild(card);
  });
}

// 加载单篇文章（文章详情页）
if (postContent) {
  const params = new URLSearchParams(window.location.search);
  const file = params.get("file");
  const post = blogPosts.find(p => p.file === file);

  if (!post) {
    postContent.innerHTML = "<p>没有找到这篇文章 🥺</p>";
  } else {
    document.title = `${post.title} - theonlysheepsean`;
    fetch(`blog-posts/${post.file}`)
      .then(res => {
        if (!res.ok) throw new Error("加载失败");
        return res.text();
      })
      .then(text => {
        postContent.innerHTML = marked.parse(text);
      })
      .catch(() => {
        postContent.innerHTML = "<p>加载失败了 🥺</p>";
      });
  }
}
