const defaultData = {
  authors: [
    {
      id: "author-1",
      name: "林予安",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&w=160&h=160",
      bio: "专注于习惯养成与自我管理，倡导温柔而坚定的成长方式。",
    },
    {
      id: "author-2",
      name: "周以辰",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&w=160&h=160",
      bio: "前产品经理，关注学习系统和知识管理方法。",
    },
    {
      id: "author-3",
      name: "韩思颖",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=160&h=160",
      bio: "心理学硕士，研究情绪韧性与自我关怀。",
    },
  ],
  articles: [
    {
      id: "article-1",
      title: "30 天专注力训练计划",
      authorId: "author-2",
      domains: ["效率", "学习"],
      createdAt: "2024-07-18",
      content: "建立专注力的关键在于明确目标、减少干扰和及时复盘。\n\n第 1 周：清理环境、建立固定的专注时段。\n第 2 周：引入番茄工作法，记录能量曲线。\n第 3 周：训练深度工作时长，减少上下文切换。\n第 4 周：复盘成果并固化流程。",
    },
    {
      id: "article-2",
      title: "用复盘日记打造高效成长闭环",
      authorId: "author-1",
      domains: ["习惯", "效率"],
      createdAt: "2024-07-14",
      content: "复盘日记建议包含三段：事实、感受、洞察。\n\n每天记录一次，把小的改进点沉淀下来，一个月后会看到清晰的成长轨迹。",
    },
    {
      id: "article-3",
      title: "如何建立稳定的学习节奏",
      authorId: "author-2",
      domains: ["学习", "方法论"],
      createdAt: "2024-07-10",
      content: "稳定的学习节奏来自于仪式感和可视化。\n\n建议固定时间段学习，使用“目标 + 行动 + 反馈”三件套监控进度。",
    },
    {
      id: "article-4",
      title: "面对焦虑的三步自我关怀",
      authorId: "author-3",
      domains: ["心态", "心理"],
      createdAt: "2024-06-30",
      content: "1. 识别情绪：给焦虑命名。\n2. 允许存在：把注意力放回当下的身体感受。\n3. 温柔行动：制定一个小小可执行的下一步。",
    },
    {
      id: "article-5",
      title: "职场新人如何搭建影响力",
      authorId: "author-1",
      domains: ["职场", "沟通"],
      createdAt: "2024-06-20",
      content: "影响力来自可靠度与协作感。\n\n新人建议优先建立交付节奏，持续同步进度，让团队知道你“可预期”。",
    },
    {
      id: "article-6",
      title: "用清单化管理你的能量",
      authorId: "author-2",
      domains: ["效率", "生活方式"],
      createdAt: "2024-06-15",
      content: "将一周拆成四类清单：必须、应该、想要、补给。\n\n帮助你更平衡地安排工作与休息。",
    },
    {
      id: "article-7",
      title: "建立自己的成长主题月",
      authorId: "author-1",
      domains: ["习惯", "成长"],
      createdAt: "2024-06-01",
      content: "为每个月设置一个主题，例如“沟通月”或“健康月”。\n\n把注意力集中在一个方向上，更容易看到持续反馈。",
    },
  ],
};

const STORAGE_KEY = "secondWikiData";

const loadData = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      console.warn("无法解析存储数据，已重置为默认内容", error);
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  return JSON.parse(JSON.stringify(defaultData));
};

const saveData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

window.kbStore = {
  loadData,
  saveData,
};
