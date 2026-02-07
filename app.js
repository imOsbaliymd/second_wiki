const state = {
  selectedDomains: new Set(),
  selectedAuthor: "all",
};

const getAuthorById = (data, id) => data.authors.find((author) => author.id === id);

const buildDomainFilters = (domains) => {
  const container = document.getElementById("domain-filters");
  container.innerHTML = "";

  domains.forEach((domain) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = domain;
    checkbox.addEventListener("change", (event) => {
      if (event.target.checked) {
        state.selectedDomains.add(domain);
      } else {
        state.selectedDomains.delete(domain);
      }
      renderLatest();
    });

    const span = document.createElement("span");
    span.textContent = domain;
    label.appendChild(checkbox);
    label.appendChild(span);
    container.appendChild(label);
  });
};

const buildAuthorFilter = (authors) => {
  const select = document.getElementById("author-filter");
  select.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "全部作者";
  select.appendChild(allOption);

  authors.forEach((author) => {
    const option = document.createElement("option");
    option.value = author.id;
    option.textContent = author.name;
    select.appendChild(option);
  });

  select.addEventListener("change", (event) => {
    state.selectedAuthor = event.target.value;
    renderLatest();
  });
};

const renderLatest = () => {
  const data = window.kbStore.loadData();
  const list = document.getElementById("latest-list");
  list.innerHTML = "";

  const sortedArticles = [...data.articles].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const filtered = sortedArticles.filter((article) => {
    const matchesAuthor =
      state.selectedAuthor === "all" || article.authorId === state.selectedAuthor;
    const matchesDomain =
      state.selectedDomains.size === 0 ||
      article.domains.some((domain) => state.selectedDomains.has(domain));
    return matchesAuthor && matchesDomain;
  });

  const latest = filtered.slice(0, 6);

  if (latest.length === 0) {
    list.innerHTML = "<p class=\"empty\">暂无符合条件的内容</p>";
    return;
  }

  latest.forEach((article, index) => {
    const author = getAuthorById(data, article.authorId);
    const card = document.createElement("article");
    card.className = "card";

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `作者：${author?.name ?? "未知"} · 领域：${article.domains.join(" / ")}`;

    const title = document.createElement("h3");
    title.textContent = article.title;

    const date = document.createElement("p");
    date.textContent = `发布时间：${article.createdAt}`;

    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(date);

    if (index < 3) {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "NEW";
      card.appendChild(badge);
    }

    const link = document.createElement("a");
    link.href = `detail.html?id=${article.id}`;
    link.textContent = "查看详情 →";
    card.appendChild(link);

    list.appendChild(card);
  });
};

const initialize = () => {
  const data = window.kbStore.loadData();
  const allDomains = Array.from(
    new Set(data.articles.flatMap((article) => article.domains))
  );
  buildDomainFilters(allDomains);
  buildAuthorFilter(data.authors);
  renderLatest();
};

initialize();
