const articleForm = document.getElementById("article-form");
const articleReset = document.getElementById("article-reset");
const articleList = document.getElementById("article-list");
const articleAuthorSelect = document.getElementById("article-author");

const authorForm = document.getElementById("author-form");
const authorReset = document.getElementById("author-reset");
const authorList = document.getElementById("author-list");

const getFormValue = (id) => document.getElementById(id).value.trim();
const setFormValue = (id, value) => {
  document.getElementById(id).value = value;
};

const refreshAuthorOptions = (authors) => {
  articleAuthorSelect.innerHTML = "";
  authors.forEach((author) => {
    const option = document.createElement("option");
    option.value = author.id;
    option.textContent = author.name;
    articleAuthorSelect.appendChild(option);
  });
};

const renderArticles = () => {
  const data = window.kbStore.loadData();
  refreshAuthorOptions(data.authors);

  articleList.innerHTML = "";
  data.articles
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((article) => {
      const wrapper = document.createElement("div");
      wrapper.className = "list-item";

      const info = document.createElement("div");
      const author = data.authors.find((item) => item.id === article.authorId);
      info.innerHTML = `
        <h4>${article.title}</h4>
        <p>作者：${author?.name ?? "未知"}</p>
        <p>领域：${article.domains.join(" / ")}</p>
        <p>发布时间：${article.createdAt}</p>
      `;

      const actions = document.createElement("div");
      actions.className = "actions";

      const editButton = document.createElement("button");
      editButton.textContent = "编辑";
      editButton.addEventListener("click", () => {
        setFormValue("article-id", article.id);
        setFormValue("article-title", article.title);
        setFormValue("article-domains", article.domains.join(", "));
        setFormValue("article-date", article.createdAt);
        setFormValue("article-content", article.content);
        articleAuthorSelect.value = article.authorId;
      });

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "删除";
      deleteButton.addEventListener("click", () => {
        const next = {
          ...data,
          articles: data.articles.filter((item) => item.id !== article.id),
        };
        window.kbStore.saveData(next);
        renderArticles();
      });

      actions.appendChild(editButton);
      actions.appendChild(deleteButton);
      wrapper.appendChild(info);
      wrapper.appendChild(actions);
      articleList.appendChild(wrapper);
    });
};

const renderAuthors = () => {
  const data = window.kbStore.loadData();
  authorList.innerHTML = "";

  data.authors.forEach((author) => {
    const wrapper = document.createElement("div");
    wrapper.className = "list-item";

    const info = document.createElement("div");
    info.className = "author-card";
    info.innerHTML = `
      <img src="${author.avatar}" alt="${author.name}" />
      <div>
        <h4>${author.name}</h4>
        <p>${author.bio}</p>
      </div>
    `;

    const actions = document.createElement("div");
    actions.className = "actions";

    const editButton = document.createElement("button");
    editButton.textContent = "编辑";
    editButton.addEventListener("click", () => {
      setFormValue("author-id", author.id);
      setFormValue("author-name", author.name);
      setFormValue("author-avatar", author.avatar);
      setFormValue("author-bio", author.bio);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "删除";
    deleteButton.addEventListener("click", () => {
      const dataNow = window.kbStore.loadData();
      const articlesUsingAuthor = dataNow.articles.some(
        (article) => article.authorId === author.id
      );

      if (articlesUsingAuthor) {
        alert("该作者仍有内容关联，请先调整相关文章作者。");
        return;
      }

      const next = {
        ...dataNow,
        authors: dataNow.authors.filter((item) => item.id !== author.id),
      };
      window.kbStore.saveData(next);
      renderAuthors();
      renderArticles();
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    wrapper.appendChild(info);
    wrapper.appendChild(actions);
    authorList.appendChild(wrapper);
  });
};

articleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = window.kbStore.loadData();
  const id = getFormValue("article-id");
  const payload = {
    id: id || `article-${Date.now()}`,
    title: getFormValue("article-title"),
    authorId: articleAuthorSelect.value,
    domains: getFormValue("article-domains")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
    createdAt: getFormValue("article-date"),
    content: getFormValue("article-content"),
  };

  const next = {
    ...data,
    articles: id
      ? data.articles.map((article) =>
          article.id === id ? payload : article
        )
      : [payload, ...data.articles],
  };

  window.kbStore.saveData(next);
  articleForm.reset();
  setFormValue("article-id", "");
  renderArticles();
});

articleReset.addEventListener("click", () => {
  articleForm.reset();
  setFormValue("article-id", "");
});

authorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = window.kbStore.loadData();
  const id = getFormValue("author-id");
  const payload = {
    id: id || `author-${Date.now()}`,
    name: getFormValue("author-name"),
    avatar: getFormValue("author-avatar"),
    bio: getFormValue("author-bio"),
  };

  const next = {
    ...data,
    authors: id
      ? data.authors.map((author) =>
          author.id === id ? payload : author
        )
      : [...data.authors, payload],
  };

  window.kbStore.saveData(next);
  authorForm.reset();
  setFormValue("author-id", "");
  renderAuthors();
  renderArticles();
});

authorReset.addEventListener("click", () => {
  authorForm.reset();
  setFormValue("author-id", "");
});

renderArticles();
renderAuthors();
