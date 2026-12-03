/* ==========================================================================
   SITE DATA — edit this file to update skills, projects and extra sections.
   The page renders from these arrays (see render code at the bottom).

   Skill levels:  "hands" = Hands-on | "familiar" = Familiar | "learning" = Currently Learning
   Project status: "Completed" | "In Progress"
   Add `github` / `demo` only after you have checked the link works.
   ========================================================================== */

const SKILL_LEVELS = {
  hands:    "Hands-on",
  familiar: "Familiar",
  learning: "Currently Learning"
};

const SKILLS = [
  { category: "Programming & Data", items: [
    ["Python", "hands"], ["SQL", "familiar"], ["PostgreSQL", "familiar"],
    ["NumPy", "hands"], ["Pandas", "hands"], ["Matplotlib", "hands"], ["Seaborn", "hands"]
  ]},
  { category: "Machine Learning", items: [
    ["Scikit-learn", "hands"], ["Data Preprocessing", "hands"], ["EDA", "hands"],
    ["Feature Engineering", "hands"], ["Regression", "hands"], ["Classification", "hands"],
    ["Clustering", "familiar"], ["Model Evaluation", "hands"], ["Cross-validation", "hands"],
    ["Hyperparameter Tuning", "familiar"]
  ]},
  { category: "Deep Learning", items: [
    ["ANN", "familiar"], ["Perceptron", "familiar"], ["Forward Propagation", "familiar"],
    ["Backpropagation", "familiar"], ["Activation Functions", "familiar"],
    ["Loss Functions", "familiar"], ["Optimizers", "familiar"],
    ["CNN", "learning"], ["Image Classification", "learning"], ["PyTorch", "learning"]
  ]},
  { category: "NLP & Generative AI", items: [
    ["Tokenization", "familiar"], ["Embeddings", "hands"], ["Transformers", "familiar"],
    ["GPT Architecture", "familiar"], ["Prompt Engineering", "hands"], ["LLM APIs", "hands"],
    ["Groq API", "hands"], ["RAG", "hands"], ["Vector Search", "hands"],
    ["Hybrid Search", "learning"], ["Reranking", "learning"], ["LangChain", "hands"],
    ["LangGraph", "hands"], ["AI Agents", "hands"]
  ]},
  { category: "Development & Tools", items: [
    ["FastAPI", "hands"], ["Streamlit", "hands"], ["Git", "hands"], ["GitHub", "hands"],
    ["Jupyter Notebook", "hands"], ["Google Colab", "hands"], ["React", "hands"],
    ["MySQL", "familiar"], ["Docker", "learning"]
  ]}
];

const PROJECTS = [
  {
    id: "email-agent",
    title: "AI Email Agent",
    featured: true,
    status: "Completed",
    icon: "fa-envelope-open-text",
    summary: "An AI-powered email assistant that classifies emails, retrieves relevant information from a knowledge base, and assists in drafting or sending responses with user approval.",
    details: [
      "Classifies incoming emails.",
      "Retrieves relevant information from a knowledge base using RAG (ChromaDB).",
      "Helps draft or send replies, always with user approval."
    ],
    tech: ["Python", "LangGraph", "RAG", "ChromaDB", "Groq", "Gmail API", "Streamlit"],
    github: "https://github.com/Adeela-saleem/E-mail_Agent"
  },
  {
    id: "youtube-rag",
    title: "YouTube RAG Chatbot",
    status: "Completed",
    icon: "fa-brands fa-youtube",
    summary: "Processes YouTube transcripts and answers questions using retrieved context, with timestamp-based references.",
    details: [
      "Processes YouTube video transcripts.",
      "Answers questions using retrieved contextual information (embeddings + FAISS).",
      "Gives timestamp-based references to the source in the video."
    ],
    tech: ["Python", "RAG", "Embeddings", "FAISS", "Gemini", "FastAPI", "React"],
    github: "https://github.com/Adeela-saleem/youtube-rag",
    demo: "https://youtube-rag-jade.vercel.app/"
  },
  {
    id: "qna-chatbot",
    title: "Q&A Chatbot",
    status: "Completed",
    icon: "fa-comments",
    summary: "A conversational chatbot supporting chat history, memory, and LLM-powered responses.",
    details: [
      "Keeps chat history and conversational memory.",
      "Generates answers with an LLM served through Groq."
    ],
    tech: ["Python", "LangChain", "Groq", "Streamlit"],
    github: "https://github.com/Adeela-saleem/QnA_Chatbot"
  },
  {
    id: "groq-cli",
    title: "Groq LLM CLI Chatbot",
    status: "Completed",
    icon: "fa-terminal",
    summary: "A command-line chatbot with streaming responses, system prompts, JSON mode, token usage tracking, and estimated API cost calculation.",
    details: [
      "Streams responses in the terminal.",
      "Supports custom system prompts and a JSON output mode.",
      "Tracks token usage and estimates API cost per message."
    ],
    tech: ["Python", "Groq API", "GPT-OSS-20B"],
    github: "https://github.com/Adeela-saleem/llm-cli-chatbot"
  },
  {
    id: "medpredict",
    title: "MedPredict AI",
    status: "Completed",
    icon: "fa-stethoscope",
    summary: "A medical prediction project supporting four disease prediction workflows and symptom-based input with probability-oriented results.",
    details: [
      "Four disease prediction workflows.",
      "Symptom-based input with probability-oriented results.",
      "Educational portfolio project. It is not clinically validated and must not be used for medical decisions."
    ],
    tech: ["Python", "FastAPI", "Machine Learning", "NLP"]
    // github: add the repository link here once confirmed
  },
  {
    id: "laptop-price",
    title: "Laptop Price Prediction",
    status: "Completed",
    icon: "fa-laptop",
    summary: "A machine learning project covering EDA, data preprocessing, feature engineering, regression models, and model evaluation.",
    details: [
      "Exploratory data analysis and data preprocessing.",
      "Feature engineering and regression models.",
      "Model evaluation and comparison."
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn"]
    // github: add the repository link here once confirmed
  },
  {
    id: "sessionhub",
    title: "SessionHub",
    status: "Completed",
    icon: "fa-chalkboard-user",
    summary: "A university session management platform with administrator, teacher, and student workflows.",
    details: [
      "Separate workflows for administrators, teachers, and students.",
      "JWT-based authentication and an OpenAI API integration."
    ],
    tech: ["React", "PHP", "MySQL", "JWT", "OpenAI API"]
    // github: add the repository link here once confirmed
  },
  {
    id: "truckkhata",
    title: "TruckKhata",
    status: "In Progress",
    icon: "fa-truck",
    summary: "A logistics and transportation management application.",
    details: [
      "Management app for a transport (trucking) business.",
      "Still under active development."
    ],
    tech: ["React", "TypeScript", "Vite", "Zustand"],
    github: "https://github.com/Adeela-saleem/TruckKhata"
  }
];

/* Optional section. Leave empty to hide it; add only verified items,
   e.g. { title: "...", detail: "...", date: "2026" } */
const ACHIEVEMENTS = [];

/* ==========================================================================
   RENDERING (no need to edit below this line)
   ========================================================================== */
(function () {
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function icon(cls) { var i = el("i", cls.indexOf("fa-brands") === 0 ? cls : "fa-solid " + cls); i.setAttribute("aria-hidden", "true"); return i; }
  function link(href, cls, iconCls, label) {
    var a = el("a", cls);
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.appendChild(icon(iconCls)); a.appendChild(document.createTextNode(" " + label));
    return a;
  }

  /* ---- Skills ---- */
  var skillsRoot = document.getElementById("skills-root");
  if (skillsRoot) {
    var legend = el("p", "skill-legend");
    Object.keys(SKILL_LEVELS).forEach(function (k) {
      var s = el("span", "lvl lvl-" + k, SKILL_LEVELS[k]);
      legend.appendChild(s);
    });
    skillsRoot.appendChild(legend);
    SKILLS.forEach(function (group) {
      skillsRoot.appendChild(el("p", "skill-category-label", group.category));
      var grid = el("div", "skills-pill-grid");
      group.items.forEach(function (it) {
        var pill = el("div", "skill-pill", it[0]);
        var lvl = el("span", "lvl lvl-" + it[1], SKILL_LEVELS[it[1]]);
        pill.appendChild(lvl);
        grid.appendChild(pill);
      });
      skillsRoot.appendChild(grid);
    });
  }

  /* ---- Projects ---- */
  var projRoot = document.getElementById("projects-root");
  var dialog = document.getElementById("project-dialog");

  function openDetails(p, opener) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    var box = dialog.querySelector(".pd-body");
    box.textContent = "";
    var head = el("div", "pd-head");
    var ic = el("div", "pd-icon"); ic.appendChild(icon(p.icon)); head.appendChild(ic);
    var h = el("h2", "", p.title); h.id = "pd-title"; head.appendChild(h);
    box.appendChild(head);
    var st = el("span", "status " + (p.status === "Completed" ? "done" : "wip"), p.status);
    box.appendChild(st);
    box.appendChild(el("p", "pd-summary", p.summary));
    var ul = el("ul", "pd-list");
    p.details.forEach(function (d) { ul.appendChild(el("li", "", d)); });
    box.appendChild(ul);
    var tags = el("div", "card-tags");
    p.tech.forEach(function (t) { tags.appendChild(el("span", "tag", t)); });
    box.appendChild(tags);
    var acts = el("div", "pd-actions");
    if (p.github) acts.appendChild(link(p.github, "view-github-btn", "fa-brands fa-github", "GitHub"));
    if (p.demo) acts.appendChild(link(p.demo, "view-github-btn", "fa-arrow-up-right-from-square", "Live Demo"));
    if (acts.children.length) box.appendChild(acts);
    dialog.showModal();
  }

  if (projRoot) {
    PROJECTS.forEach(function (p) {
      var card = el("article", "github-card" + (p.featured ? " featured" : ""));
      var row = el("div", "card-header-row");
      var h3 = el("h3");
      var btn = el("button", "card-title-btn", p.title);
      btn.type = "button";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.addEventListener("click", function () { openDetails(p, btn); });
      h3.appendChild(btn);
      row.appendChild(h3);
      var ic = icon(p.icon); ic.classList.add("repo-icon"); row.appendChild(ic);
      card.appendChild(row);

      var meta = el("div", "card-meta");
      meta.appendChild(el("span", "status " + (p.status === "Completed" ? "done" : "wip"), p.status));
      if (p.featured) meta.appendChild(el("span", "status featured-badge", "Featured"));
      card.appendChild(meta);

      card.appendChild(el("p", "", p.summary));
      var tags = el("div", "card-tags");
      p.tech.forEach(function (t) { tags.appendChild(el("span", "tag", t)); });
      card.appendChild(tags);

      var acts = el("div", "card-actions");
      var more = el("button", "card-link", "Details");
      more.type = "button";
      more.addEventListener("click", function () { openDetails(p, more); });
      acts.appendChild(more);
      if (p.github) acts.appendChild(link(p.github, "card-link", "fa-brands fa-github", "GitHub"));
      if (p.demo) acts.appendChild(link(p.demo, "card-link", "fa-arrow-up-right-from-square", "Live Demo"));
      card.appendChild(acts);
      projRoot.appendChild(card);
    });
  }

  if (dialog) {
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    var x = dialog.querySelector(".pd-close");
    if (x) x.addEventListener("click", function () { dialog.close(); });
  }

  /* ---- Achievements (hidden when empty) ---- */
  var achRoot = document.getElementById("achievements-root");
  var achSection = document.getElementById("achievements");
  if (achRoot && ACHIEVEMENTS.length) {
    ACHIEVEMENTS.forEach(function (a) {
      var item = el("div", "item");
      if (a.date) item.appendChild(el("span", "date", a.date));
      item.appendChild(el("h2", "", a.title));
      if (a.detail) item.appendChild(el("h6", "", a.detail));
      achRoot.appendChild(item);
    });
  } else if (achSection) {
    achSection.remove();
  }
})();
