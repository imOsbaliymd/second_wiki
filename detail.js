const getQueryParam = (name) => {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
};

const renderDetail = () => {
  const data = window.kbStore.loadData();
  const id = getQueryParam("id");
  const container = document.getElementById("article-detail");
  const article = data.articles.find((item) => item.id === id);

  if (!article) {
    container.innerHTML = "<p>未找到该内容。</p>";
    return;
  }

  const author = data.authors.find((item) => item.id === article.authorId);

  container.innerHTML = `
    <h2>${article.title}</h2>
    <div class="meta">
      <span>作者：${author?.name ?? "未知"}</span>
      <span>领域：${article.domains.join(" / ")}</span>
      <span>发布时间：${article.createdAt}</span>
    </div>
    <div class="content">${article.content}</div>
  `;
};

renderDetail();
