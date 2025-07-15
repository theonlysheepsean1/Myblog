const blogPosts = [
    {
      title: "活动日志",
      file: "2024-activity-log.md",
      date: "2024-09-20",
      description: "给那些蹉跎满志与混吃等死的日子一个交代…",
      tags: ["流水账"]
    },
    {
      title: "Vue 源码 - 响应式系统",
      file: "2023-vue-reactivity.md",
      date: "2023-10-13",
      description: "《Vue.js设计与实现》第二篇“响应系统”的阅读记录",
      tags: ["Vue", "响应式"]
    },
    {
      title: "TypeScript 速救必丸",
      file: "2023-ts-booster.md",
      date: "2023-10-04",
      description: "从零开始的 TypeScript 生活。记录基本语法帮助快速掌握",
      tags: ["TypeScript", "手册"]
    }
  ];
  
  // 卡片挂载的容器（页面中 <div id="blog-container">）
  const blogContainer = document.getElementById("blog-container");
  // 用于显示文章内容的容器（点击后加载的内容区域）
  const postContent = document.getElementById("post-content");
  
  // 格式化日期
  function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }
  
  // 加载 Markdown 并渲染
  function loadMarkdown(url) {
    fetch(url)
      .then(res => res.text())
      .then(text => {
        postContent.innerHTML = marked.parse(text);
        // 滚动到内容区域
        postContent.scrollIntoView({ behavior: "smooth" });
      })
      .catch(err => {
        postContent.innerHTML = "<p>加载失败了 🥺</p>";
      });
  }
  
  // 渲染卡片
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
  
    card.onclick = () => loadMarkdown(`blog-posts/${post.file}`);
    blogContainer.appendChild(card);
  });
  