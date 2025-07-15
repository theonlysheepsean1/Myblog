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
  

const blogList = document.getElementById("blog-list");
const postContent = document.getElementById("post-content");

blogPosts.forEach(file => {
    const btn = document.createElement("button");
    btn.innerText = file.replace(".md", "").replaceAll("-", " ");
    btn.onclick = () => loadMarkdown(`blog-posts/${file}`);
    blogList.appendChild(btn);
});

function loadMarkdown(url) {
    fetch(url)
        .then(res => res.text())
        .then(text => {
            postContent.innerHTML = marked.parse(text);
        })
        .catch(err => {
            postContent.innerHTML = "<p>加载失败了 🥺</p>";
        });
}
