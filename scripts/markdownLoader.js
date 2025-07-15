const blogPosts = [
    "2025-hello.md",
    "ai-and-poetry.md",
    // 想加更多文章就直接加文件名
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
