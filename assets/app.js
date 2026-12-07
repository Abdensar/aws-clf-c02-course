(function () {
  "use strict";

  var PROGRESS_KEY = "awsCourseProgress";
  var THEME_KEY = "awsCourseTheme";

  var ICONS = {
    menu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    chevron: '<svg class="nav-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>'
  };

  var COURSE = {
    groups: [
      {
        id: "aws-01", code: "AWS-01", title: "Cloud Computing Fundamentals",
        domain: "Domain 1 · 24%", status: "ready",
        desc: "Cloud concepts, service and deployment models, benefits, global infrastructure, Well-Architected Framework and CAF.",
        items: [
          { label: "What is Cloud Computing?", href: "modules/aws-01/index.html#what-is-cloud", page: "aws-01", anchor: "what-is-cloud" },
          { label: "Cloud Service Models", href: "modules/aws-01/index.html#cloud-models", page: "aws-01", anchor: "cloud-models" },
          { label: "Benefits & Economics", href: "modules/aws-01/index.html#benefits", page: "aws-01", anchor: "benefits" },
          { label: "AWS Global Infrastructure", href: "modules/aws-01/index.html#global-infrastructure", page: "aws-01", anchor: "global-infrastructure" },
          { label: "Well-Architected & CAF", href: "modules/aws-01/index.html#well-architected", page: "aws-01", anchor: "well-architected" },
          { label: "Exam Tips & Recap", href: "modules/aws-01/index.html#exam-tips", page: "aws-01", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-01/quiz.html", page: "aws-01-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-02", code: "AWS-02", title: "Amazon EC2", domain: "Domain 3 · 34%", status: "ready",
        desc: "Virtual servers, instance families, purchasing options, EBS storage and access.",
        items: [
          { label: "EC2 Basics", href: "modules/aws-02/index.html#ec2-basics", page: "aws-02", anchor: "ec2-basics" },
          { label: "Instance Types", href: "modules/aws-02/index.html#instance-types", page: "aws-02", anchor: "instance-types" },
          { label: "Purchasing Options", href: "modules/aws-02/index.html#purchasing", page: "aws-02", anchor: "purchasing" },
          { label: "EBS & Storage", href: "modules/aws-02/index.html#ebs", page: "aws-02", anchor: "ebs" },
          { label: "Exam Tips & Recap", href: "modules/aws-02/index.html#exam-tips", page: "aws-02", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-02/quiz.html", page: "aws-02-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-03", code: "AWS-03", title: "Virtual Private Cloud (VPC)", domain: "Domain 3 · 34%", status: "ready",
        desc: "Isolated networks, subnets, gateways, security groups, NACLs and connectivity.",
        items: [
          { label: "VPC Basics", href: "modules/aws-03/index.html#vpc-basics", page: "aws-03", anchor: "vpc-basics" },
          { label: "Subnets & Gateways", href: "modules/aws-03/index.html#subnets-gateways", page: "aws-03", anchor: "subnets-gateways" },
          { label: "Security Groups vs NACLs", href: "modules/aws-03/index.html#security-groups-nacls", page: "aws-03", anchor: "security-groups-nacls" },
          { label: "Connectivity", href: "modules/aws-03/index.html#connectivity", page: "aws-03", anchor: "connectivity" },
          { label: "Exam Tips & Recap", href: "modules/aws-03/index.html#exam-tips", page: "aws-03", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-03/quiz.html", page: "aws-03-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-04", code: "AWS-04", title: "Elastic Load Balancing & Auto Scaling", domain: "Domain 3 · 34%", status: "ready",
        desc: "Distribute traffic, scale automatically and design highly available architectures.",
        items: [
          { label: "Elastic Load Balancing", href: "modules/aws-04/index.html#elastic-load-balancing", page: "aws-04", anchor: "elastic-load-balancing" },
          { label: "Auto Scaling Groups", href: "modules/aws-04/index.html#auto-scaling-groups", page: "aws-04", anchor: "auto-scaling-groups" },
          { label: "High Availability", href: "modules/aws-04/index.html#high-availability", page: "aws-04", anchor: "high-availability" },
          { label: "Exam Tips & Recap", href: "modules/aws-04/index.html#exam-tips", page: "aws-04", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-04/quiz.html", page: "aws-04-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-05", code: "AWS-05", title: "Amazon S3 & Storage", domain: "Domain 3 · 34%", status: "ready",
        desc: "Object storage, storage classes, lifecycle, replication, encryption and other storage services.",
        items: [
          { label: "S3 Basics", href: "modules/aws-05/index.html#s3-basics", page: "aws-05", anchor: "s3-basics" },
          { label: "Storage Classes", href: "modules/aws-05/index.html#storage-classes", page: "aws-05", anchor: "storage-classes" },
          { label: "Security & Encryption", href: "modules/aws-05/index.html#security-encryption", page: "aws-05", anchor: "security-encryption" },
          { label: "Other Storage Services", href: "modules/aws-05/index.html#other-storage", page: "aws-05", anchor: "other-storage" },
          { label: "Exam Tips & Recap", href: "modules/aws-05/index.html#exam-tips", page: "aws-05", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-05/quiz.html", page: "aws-05-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-06", code: "AWS-06", title: "Database Fundamentals", domain: "Domain 3 · 34%", status: "ready",
        desc: "Relational and NoSQL databases, RDS, Aurora, DynamoDB, Redshift and caching.",
        items: [
          { label: "Database Basics", href: "modules/aws-06/index.html#database-basics", page: "aws-06", anchor: "database-basics" },
          { label: "RDS & Aurora", href: "modules/aws-06/index.html#rds-aurora", page: "aws-06", anchor: "rds-aurora" },
          { label: "DynamoDB", href: "modules/aws-06/index.html#dynamodb", page: "aws-06", anchor: "dynamodb" },
          { label: "Other Databases", href: "modules/aws-06/index.html#other-databases", page: "aws-06", anchor: "other-databases" },
          { label: "Exam Tips & Recap", href: "modules/aws-06/index.html#exam-tips", page: "aws-06", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-06/quiz.html", page: "aws-06-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-07", code: "AWS-07", title: "Security & Compliance", domain: "Domain 2 · 30%", status: "ready",
        desc: "Shared responsibility, IAM, encryption, threat detection, compliance and auditing.",
        items: [
          { label: "Shared Responsibility", href: "modules/aws-07/index.html#shared-responsibility", page: "aws-07", anchor: "shared-responsibility" },
          { label: "IAM", href: "modules/aws-07/index.html#iam", page: "aws-07", anchor: "iam" },
          { label: "Security Services", href: "modules/aws-07/index.html#security-services", page: "aws-07", anchor: "security-services" },
          { label: "Compliance", href: "modules/aws-07/index.html#compliance", page: "aws-07", anchor: "compliance" },
          { label: "Exam Tips & Recap", href: "modules/aws-07/index.html#exam-tips", page: "aws-07", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-07/quiz.html", page: "aws-07-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-08", code: "AWS-08", title: "Cloud Technology & Services", domain: "Domains 1 + 3", status: "ready",
        desc: "Serverless, containers, networking, CDN, messaging, management, AI/ML and analytics.",
        items: [
          { label: "Compute & Serverless", href: "modules/aws-08/index.html#compute-serverless", page: "aws-08", anchor: "compute-serverless" },
          { label: "Networking & CDN", href: "modules/aws-08/index.html#networking-cdn", page: "aws-08", anchor: "networking-cdn" },
          { label: "Management & Monitoring", href: "modules/aws-08/index.html#management-monitoring", page: "aws-08", anchor: "management-monitoring" },
          { label: "AI/ML & Analytics", href: "modules/aws-08/index.html#ai-ml-analytics", page: "aws-08", anchor: "ai-ml-analytics" },
          { label: "Exam Tips & Recap", href: "modules/aws-08/index.html#exam-tips", page: "aws-08", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-08/quiz.html", page: "aws-08-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-09", code: "AWS-09", title: "Billing, Pricing & Support", domain: "Domain 4 · 12%", status: "ready",
        desc: "Pricing models, free tier, cost tools, consolidated billing, Organizations and support plans.",
        items: [
          { label: "Pricing Models", href: "modules/aws-09/index.html#pricing-models", page: "aws-09", anchor: "pricing-models" },
          { label: "Cost Tools", href: "modules/aws-09/index.html#cost-tools", page: "aws-09", anchor: "cost-tools" },
          { label: "Organizations & Billing", href: "modules/aws-09/index.html#organizations-billing", page: "aws-09", anchor: "organizations-billing" },
          { label: "Support Plans", href: "modules/aws-09/index.html#support-plans", page: "aws-09", anchor: "support-plans" },
          { label: "Exam Tips & Recap", href: "modules/aws-09/index.html#exam-tips", page: "aws-09", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-09/quiz.html", page: "aws-09-quiz", type: "quiz" }
        ]
      },
      {
        id: "aws-10", code: "AWS-10", title: "Further AWS Services", domain: "Cross-domain", status: "ready",
        desc: "Migration, developer tools, end-user computing, IoT, blockchain, game tech and sustainability.",
        items: [
          { label: "Migration & Transfer", href: "modules/aws-10/index.html#migration-transfer", page: "aws-10", anchor: "migration-transfer" },
          { label: "Developer Tools", href: "modules/aws-10/index.html#developer-tools", page: "aws-10", anchor: "developer-tools" },
          { label: "End-User & IoT", href: "modules/aws-10/index.html#end-user-iot", page: "aws-10", anchor: "end-user-iot" },
          { label: "Sustainability", href: "modules/aws-10/index.html#sustainability", page: "aws-10", anchor: "sustainability" },
          { label: "Exam Tips & Recap", href: "modules/aws-10/index.html#exam-tips", page: "aws-10", anchor: "exam-tips" },
          { label: "Quiz · 15 questions", href: "modules/aws-10/quiz.html", page: "aws-10-quiz", type: "quiz" }
        ]
      }
    ],
    extras: [
      { label: "Glossary", href: "glossary.html", page: "glossary", status: "ready" },
      { label: "Flashcards", href: "flashcards.html", page: "flashcards", status: "ready" },
      { label: "Cheat Sheet", href: "cheatsheet.html", page: "cheatsheet", status: "ready" },
      { label: "Mock Exam", href: "mock-exam.html", page: "mock-exam", status: "ready" }
    ]
  };

  var root = document.body.dataset.root || "";
  var currentPage = document.body.dataset.page || "";
  var currentType = document.body.dataset.type || "";

  function link(href) { return root + href; }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function readProgress() {
    try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function writeProgress(data) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "light";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  function currentInfo() {
    var i, j;
    for (i = 0; i < COURSE.groups.length; i++) {
      for (j = 0; j < COURSE.groups[i].items.length; j++) {
        if (COURSE.groups[i].items[j].page === currentPage) {
          return { group: COURSE.groups[i], item: COURSE.groups[i].items[j] };
        }
      }
    }
    for (i = 0; i < COURSE.extras.length; i++) {
      if (COURSE.extras[i].page === currentPage) return { extra: COURSE.extras[i] };
    }
    return null;
  }

  function hasActiveGroup() {
    return COURSE.groups.some(function (g) {
      return g.items.some(function (it) { return it.page === currentPage; });
    });
  }

  function lessonPageList() {
    var seen = {};
    var list = [];
    COURSE.groups.forEach(function (g) {
      if (g.status !== "ready") return;
      g.items.forEach(function (it) {
        if (it.type === "quiz" || !it.page || seen[it.page]) return;
        seen[it.page] = true;
        list.push({ page: it.page, group: g, item: it });
      });
    });
    return list;
  }

  function overallStats(progress) {
    var pages = lessonPageList();
    var done = pages.filter(function (p) { return !!progress[p.page]; }).length;
    var total = pages.length;
    return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
  }

  function groupStats(group, progress) {
    var seen = {};
    var pages = [];
    group.items.forEach(function (it) {
      if (it.type === "quiz" || !it.page || seen[it.page]) return;
      seen[it.page] = true;
      pages.push(it.page);
    });
    var done = pages.filter(function (p) { return !!progress[p]; }).length;
    return { done: done, total: pages.length, pct: pages.length ? Math.round(done / pages.length * 100) : 0 };
  }

  function renderSidebar() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
    var progress = readProgress();
    var stats = overallStats(progress);
    var activeGroupExists = hasActiveGroup();
    var html = "";

    html += '<div class="brand"><div class="brand-mark">AWS</div><div class="brand-text"><strong>CLF-C02 Course</strong><span>Cloud Practitioner</span></div></div>';
    html += '<nav class="nav">';
    html += '<a class="nav-home' + (currentPage === "home" ? " active" : "") + '" href="' + link("index.html") + '">' + ICONS.home + '<span>Dashboard</span></a>';

    COURSE.groups.forEach(function (g) {
      var active = g.items.some(function (it) { return it.page === currentPage; });
      var open = active || (!activeGroupExists && g.id === "aws-01");
      var soon = g.status !== "ready";
      html += '<div class="nav-group' + (open ? " open" : "") + (soon ? " soon" : "") + '">';
      html += '<button class="nav-group-toggle" type="button" aria-expanded="' + open + '">';
      html += '<span class="nav-group-code">' + g.code + '</span>';
      html += '<span class="nav-group-title">' + esc(g.title) + '</span>';
      html += ICONS.chevron;
      html += '</button><div class="nav-items">';
      g.items.forEach(function (it) {
        if (soon) {
          html += '<span class="nav-item disabled"><span class="dot"></span>' + esc(it.label) + '</span>';
        } else if (it.type === "quiz") {
          html += '<a class="nav-item' + (it.page === currentPage ? " active" : "") + '" href="' + link(it.href) + '" data-page="' + it.page + '"><span class="dot"></span>' + esc(it.label) + '</a>';
        } else {
          html += '<a class="nav-item' + (it.page === currentPage ? " active" : "") + '" href="' + link(it.href) + '" data-page="' + it.page + '" data-anchor="' + (it.anchor || "") + '"><span class="dot"></span>' + esc(it.label) + '</a>';
        }
      });
      html += '</div></div>';
    });

    html += '<div class="nav-section-label">Resources</div>';
    COURSE.extras.forEach(function (ex) {
      if (ex.status === "ready") {
        html += '<a class="nav-home' + (ex.page === currentPage ? " active" : "") + '" href="' + link(ex.href) + '" style="font-size:13px;padding:7px 12px">' + esc(ex.label) + '</a>';
      } else {
        html += '<span class="nav-home" style="font-size:13px;padding:7px 12px;opacity:.5;pointer-events:none">' + esc(ex.label) + '<span class="badge soon" style="margin-left:auto;font-size:10px">Soon</span></span>';
      }
    });

    html += '</nav>';
    html += '<div class="sidebar-footer"><div><strong style="color:#e6edf5">' + stats.done + " / " + stats.total + '</strong> lessons complete</div><div class="mini-progress"><span style="width:' + stats.pct + '%"></span></div></div>';
    sidebar.innerHTML = html;
  }

  function renderTopbar() {
    var main = $(".main");
    if (!main || $(".topbar", main)) return;
    var info = currentInfo();
    var crumb = '<a href="' + link("index.html") + '">Dashboard</a>';
    if (info && info.group) {
      crumb += ' <span class="muted">/</span> <strong>' + esc(info.group.code + " · " + info.group.title) + '</strong>';
      if (info.item && info.item.type === "quiz") crumb += ' <span class="muted">/</span> Quiz';
    } else if (info && info.extra) {
      crumb += ' <span class="muted">/</span> <strong>' + esc(info.extra.label) + '</strong>';
    }
    var bar = document.createElement("div");
    bar.className = "topbar";
    bar.innerHTML = '<button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false">' + ICONS.menu + '</button>' +
      '<div class="crumb">' + crumb + '</div>' +
      '<div class="topbar-actions"><button class="icon-btn" id="themeBtn" type="button"></button></div>';
    main.insertBefore(bar, main.firstChild);
  }

  function applyThemeIcon() {
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    var dark = currentTheme() === "dark";
    btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
    btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
    btn.setAttribute("aria-label", btn.title);
  }

  function initTheme() {
    var forced = null;
    try { forced = new URLSearchParams(window.location.search).get("theme"); } catch (e) {}
    if (forced === "light" || forced === "dark") {
      document.documentElement.setAttribute("data-theme", forced);
      return;
    }
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    var dark = saved ? saved === "dark" : !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }

  function initThemeToggle() {
    var btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
      applyThemeIcon();
    });
  }

  function initSidebarInteractions() {
    document.addEventListener("click", function (e) {
      var toggle = e.target.closest(".nav-group-toggle");
      if (toggle) {
        var group = toggle.closest(".nav-group");
        var open = group.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
    });
  }

  function initMobileNav() {
    var sidebar = document.getElementById("sidebar");
    var overlay = document.getElementById("overlay");
    var menu = document.getElementById("menuBtn");
    if (!sidebar || !menu) return;

    function close() {
      sidebar.classList.remove("open");
      if (overlay) overlay.classList.remove("show");
      menu.setAttribute("aria-expanded", "false");
    }
    function open() {
      sidebar.classList.add("open");
      if (overlay) overlay.classList.add("show");
      menu.setAttribute("aria-expanded", "true");
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest("#menuBtn")) {
        sidebar.classList.contains("open") ? close() : open();
        return;
      }
      if (e.target.id === "overlay") { close(); return; }
      if (e.target.closest("#sidebar a")) { close(); }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  function initLessonFooter() {
    if (currentType !== "lesson") return;
    var content = $(".content");
    if (!content || document.getElementById("lessonFooter")) return;

    var progress = readProgress();
    var pages = lessonPageList();
    var index = -1;
    pages.forEach(function (p, i) { if (p.page === currentPage) index = i; });
    var prev = index > 0 ? pages[index - 1] : null;
    var next = index >= 0 && index < pages.length - 1 ? pages[index + 1] : null;
    var group = null;
    COURSE.groups.forEach(function (g) {
      if (g.items.some(function (it) { return it.page === currentPage; })) group = g;
    });
    var quiz = null;
    if (group) {
      quiz = group.items.find(function (it) { return it.type === "quiz" && it.href; }) || null;
    }

    var left = '<div class="pager"><a class="btn btn-sm" href="' + link("index.html") + '">Dashboard</a>';
    if (prev) left += '<a class="btn btn-sm" href="' + link(prev.item.href) + '">Previous</a>';
    if (quiz) left += '<a class="btn btn-sm btn-primary" href="' + link(quiz.href) + '">Take the quiz</a>';
    if (next) left += '<a class="btn btn-sm" href="' + link(next.item.href) + '">Next</a>';
    left += "</div>";

    var done = !!progress[currentPage];
    var right = '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
      '<span class="complete-state ' + (done ? "" : "pending") + '" id="completeState">' + (done ? "Completed" : "Not completed yet") + '</span>' +
      '<button class="btn btn-sm ' + (done ? "btn-ghost" : "btn-primary") + '" id="markComplete" type="button">' + (done ? "Mark as not complete" : "Mark lesson complete") + '</button>' +
      "</div>";

    var footer = document.createElement("div");
    footer.className = "lesson-footer";
    footer.id = "lessonFooter";
    footer.innerHTML = left + right;
    content.appendChild(footer);

    document.getElementById("markComplete").addEventListener("click", function () {
      var data = readProgress();
      if (data[currentPage]) delete data[currentPage];
      else data[currentPage] = true;
      writeProgress(data);
      var isDone = !!data[currentPage];
      var state = document.getElementById("completeState");
      state.textContent = isDone ? "Completed" : "Not completed yet";
      state.className = "complete-state " + (isDone ? "" : "pending");
      this.textContent = isDone ? "Mark as not complete" : "Mark lesson complete";
      this.className = "btn btn-sm " + (isDone ? "btn-ghost" : "btn-primary");
      renderSidebar();
    });
  }

  function initDashboard() {
    var grid = document.getElementById("groupGrid");
    if (!grid) return;
    var progress = readProgress();
    var stats = overallStats(progress);

    var bar = document.getElementById("overallBar");
    var text = document.getElementById("overallText");
    var pctEl = document.getElementById("overallPct");
    if (bar) bar.style.width = stats.pct + "%";
    if (text) text.textContent = stats.done + " of " + stats.total + " lessons complete";
    if (pctEl) pctEl.textContent = stats.pct + "%";

    var html = "";
    COURSE.groups.forEach(function (g) {
      var gs = groupStats(g, progress);
      var soon = g.status !== "ready";
      var first = g.items.find(function (it) { return it.href && it.type !== "quiz"; });
      var quizItem = g.items.find(function (it) { return it.type === "quiz" && it.page; });
      var quizRec = quizItem ? progress[quizItem.page] : null;
      var quizTag = quizRec && typeof quizRec.best === "number" ? '<span class="badge green">Quiz ' + quizRec.best + '%</span>' : '';
      var tag = soon ? '<span class="badge soon">Soon</span>' : '<span class="badge blue">' + esc(g.domain) + '</span>';
      var action = soon ? "—" : (gs.total > 0 && gs.done >= gs.total ? "Review &rarr;" : "Start &rarr;");
      var body = '<div class="group-card-top"><span class="group-card-code">' + g.code + '</span>' + tag + quizTag + '</div>' +
        '<h3>' + esc(g.title) + '</h3><p>' + esc(g.desc) + '</p>' +
        '<div class="mini-progress"><span style="width:' + (soon ? 0 : gs.pct) + '%"></span></div>' +
        '<div class="card-foot"><span>' + (soon ? "Planned" : gs.done + " of " + gs.total + " lessons") + '</span><span>' + action + '</span></div>';
      if (soon || !first) html += '<div class="group-card soon">' + body + '</div>';
      else html += '<a class="group-card" href="' + link(first.href) + '">' + body + '</a>';
    });
    grid.innerHTML = html;

    renderQuizScores(progress);
    renderNextUp(progress);
  }

  function renderQuizScores(progress) {
    var box = document.getElementById("quizScores");
    if (!box) return;
    var rows = [];
    COURSE.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        if (it.type !== "quiz" || !it.page || !it.href) return;
        var rec = progress[it.page];
        if (!rec || typeof rec !== "object" || typeof rec.best !== "number") return;
        var passed = rec.best >= 70;
        rows.push('<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-bottom:1px dashed var(--border)">' +
          '<span><strong>' + esc(g.code) + '</strong> · ' + esc(g.title) + ' quiz</span>' +
          '<span><span class="badge ' + (passed ? "green" : "red") + '">Best ' + rec.best + '%</span> <span class="small muted">last ' + rec.last + '%</span></span></div>');
      });
    });
    if (!rows.length) {
      box.innerHTML = '<p class="small muted mb-0">No quiz attempts yet. Finish AWS-01 and take the quiz to see your score here.</p>';
      return;
    }
    box.innerHTML = rows.join("");
  }

  function renderNextUp(progress) {
    var box = document.getElementById("nextUp");
    if (!box) return;
    var pages = lessonPageList();
    var next = pages.find(function (p) { return !progress[p.page]; });
    if (!next) {
      box.innerHTML = '<div class="card"><h3 class="mt-0">All current lessons complete</h3><p class="mb-0">More modules are being built. Use the roadmap below to see what is next.</p></div>';
      return;
    }
    var item = next.group.items.find(function (it) { return it.page === next.page && it.href; });
    box.innerHTML = '<div class="card" style="display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
      '<div><div class="eyebrow" style="margin-bottom:4px">Continue where you left off</div>' +
      '<h3 style="margin:0">' + esc(next.group.code + " · " + next.group.title) + '</h3>' +
      '<p class="mb-0 small muted">' + esc(next.group.desc) + '</p></div>' +
      '<a class="btn btn-primary" href="' + link(item.href) + '">Open lesson</a></div>';
  }

  function initQuiz() {
    var container = document.getElementById("quiz");
    var data = window.QUIZ_DATA;
    if (!container || !data || !data.questions) return;

    var total = data.questions.length;
    var pass = data.pass || 70;
    var submitted = false;
    var timerId = null;

    var html = '<div class="quiz-top"><div><strong>' + esc(data.title || "Quiz") + '</strong><div class="score-pill">' + total + ' questions · pass mark ' + pass + '%</div></div>' +
      '<div class="score-pill"><span id="quizAnswered">0 of ' + total + ' answered</span>' +
      (data.timeLimit ? ' · <span id="quizTimer">--:--</span>' : '') + '</div></div>';
    html += '<form id="quizForm" novalidate>';

    data.questions.forEach(function (q, i) {
      var multi = q.answer.length > 1;
      html += '<div class="question" data-q="' + i + '">';
      html += '<div class="q-head"><span class="q-num">Q' + (i + 1) + '</span><span class="q-text">' + esc(q.q) + '</span>' + (multi ? '<span class="q-hint">Select all that apply</span>' : '') + '</div>';
      html += '<div class="options">';
      q.options.forEach(function (opt, j) {
        html += '<label class="option"><input type="' + (multi ? "checkbox" : "radio") + '" name="q' + i + '" value="' + j + '">' +
          '<span><strong style="color:var(--muted);font-weight:700;margin-right:6px">' + String.fromCharCode(65 + j) + '.</strong>' + esc(opt) + '</span></label>';
      });
      html += '</div>';
      html += '<div class="explain" id="explain' + i + '"><strong>Why:</strong> ' + esc(q.explain || "") + '</div>';
      html += '</div>';
    });

    html += '<div class="result" id="quizResult"></div>';
    html += '<div class="btn-row" id="quizActions"><button class="btn btn-primary" type="submit">Submit answers</button>' +
      '<button class="btn btn-ghost" type="button" id="quizClear">Clear answers</button></div>';
    html += '</form>';
    container.innerHTML = html;

    var form = document.getElementById("quizForm");
    var answeredEl = document.getElementById("quizAnswered");
    var resultEl = document.getElementById("quizResult");
    var actions = document.getElementById("quizActions");

    function updateAnswered() {
      var count = 0;
      data.questions.forEach(function (q, i) {
        if (form.querySelectorAll('input[name="q' + i + '"]:checked').length) count++;
      });
      answeredEl.textContent = count + " of " + total + " answered";
    }

    form.addEventListener("change", function (e) {
      if (submitted || e.target.type === "submit") return;
      var inputs = form.querySelectorAll('input[name="' + e.target.name + '"]');
      inputs.forEach(function (inp) {
        inp.closest(".option").classList.toggle("selected", inp.checked);
      });
      updateAnswered();
    });

    if (data.timeLimit) {
      var remaining = data.timeLimit;
      var timerEl = document.getElementById("quizTimer");
      function paint() {
        var m = Math.floor(remaining / 60);
        var s = remaining % 60;
        timerEl.textContent = m + ":" + (s < 10 ? "0" : "") + s;
      }
      paint();
      timerId = setInterval(function () {
        remaining--;
        paint();
        if (remaining <= 0) {
          clearInterval(timerId);
          if (!submitted) form.requestSubmit();
        }
      }, 1000);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (submitted) return;
      submitted = true;
      if (timerId) clearInterval(timerId);

      var correctCount = 0;
      data.questions.forEach(function (q, i) {
        var inputs = $all('input[name="q' + i + '"]', form);
        var selected = inputs.filter(function (inp) { return inp.checked; })
          .map(function (inp) { return Number(inp.value); })
          .sort(function (a, b) { return a - b; });
        var answer = q.answer.slice().sort(function (a, b) { return a - b; });
        var isCorrect = selected.length === answer.length && selected.every(function (v, k) { return v === answer[k]; });
        if (isCorrect) correctCount++;

        var qEl = form.querySelector('.question[data-q="' + i + '"]');
        qEl.classList.add(isCorrect ? "correct" : "wrong");

        inputs.forEach(function (inp) {
          var opt = inp.closest(".option");
          var value = Number(inp.value);
          opt.classList.add("locked");
          opt.classList.remove("selected");
          if (answer.indexOf(value) !== -1) opt.classList.add("correct");
          if (inp.checked && answer.indexOf(value) === -1) opt.classList.add("wrong");
          inp.disabled = true;
        });

        document.getElementById("explain" + i).classList.add("show");
      });

      var pct = Math.round(correctCount / total * 100);
      var passed = pct >= pass;
      var key = data.id || currentPage || "quiz";
      var progress = readProgress();
      var previous = progress[key] && typeof progress[key] === "object" ? progress[key] : {};
      var best = Math.max(previous.best || 0, pct);
      progress[key] = { best: best, last: pct, total: total, date: new Date().toISOString().slice(0, 10) };
      writeProgress(progress);

      resultEl.innerHTML = '<div class="big ' + (passed ? "pass" : "fail") + '">' + pct + '%</div>' +
        '<p><strong>' + (passed ? "Pass" : "Keep going") + '</strong> — you got ' + correctCount + ' of ' + total + ' correct.</p>' +
        '<div class="bar"><div class="progress"><span style="width:' + pct + '%"></span></div></div>' +
        '<p class="small muted">Best score: ' + best + '% · Pass mark: ' + pass + '%</p>' +
        '<div class="btn-row" style="justify-content:center"><button class="btn" type="button" id="quizRetake">Retake quiz</button>' +
        '<a class="btn btn-ghost" href="index.html">Back to lesson</a></div>';
      resultEl.classList.add("show");
      actions.style.display = "none";
      resultEl.scrollIntoView({ behavior: "smooth", block: "center" });
      document.getElementById("quizRetake").addEventListener("click", function () { location.reload(); });
    });

    document.getElementById("quizClear").addEventListener("click", function () {
      if (submitted) return;
      form.reset();
      $all(".option", form).forEach(function (o) { o.classList.remove("selected"); });
      updateAnswered();
    });
  }

  function initGlossary() {
    var search = document.getElementById("glossarySearch");
    var grid = document.getElementById("glossaryGrid");
    if (!search || !grid) return;

    var items = $all(".glossary-item", grid);
    items.sort(function (a, b) {
      return a.querySelector("h3").textContent.trim().localeCompare(b.querySelector("h3").textContent.trim(), undefined, { sensitivity: "base" });
    });
    items.forEach(function (item) { grid.appendChild(item); });
    var count = document.getElementById("glossaryCount");
    var empty = document.getElementById("glossaryEmpty");
    var letters = $all(".letter-nav button");
    var activeLetter = "all";

    function apply() {
      var query = search.value.trim().toLowerCase();
      var visible = 0;
      items.forEach(function (item) {
        var title = item.querySelector("h3").textContent.trim();
        var letterOk = activeLetter === "all" || title.charAt(0).toUpperCase() === activeLetter;
        var queryOk = !query || item.textContent.toLowerCase().indexOf(query) !== -1;
        var show = letterOk && queryOk;
        item.classList.toggle("hidden", !show);
        if (show) visible++;
      });
      if (count) count.textContent = visible + " term" + (visible === 1 ? "" : "s");
      if (empty) empty.classList.toggle("show", visible === 0);
    }

    search.addEventListener("input", apply);
    letters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeLetter = btn.dataset.letter || "all";
        letters.forEach(function (b) { b.classList.toggle("active", b === btn); });
        apply();
      });
    });
    apply();
  }

  function initFlashcards() {
    $all(".flashcard").forEach(function (card) {
      function flip() { card.classList.toggle("flipped"); }
      card.addEventListener("click", flip);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      });
    });
  }

  function initTermTooltips() {
    var terms = $all(".term");
    if (!terms.length) return;
    function place(el) {
      el.classList.remove("tip-left");
      var rect = el.getBoundingClientRect();
      var width = Math.min(300, window.innerWidth - 32);
      if (rect.left + width + 16 > window.innerWidth && rect.right - width - 16 >= 0) {
        el.classList.add("tip-left");
      }
    }
    terms.forEach(function (el) {
      el.addEventListener("mouseenter", function () { place(el); });
      el.addEventListener("focus", function () { place(el); });
    });
  }

  function initScrollSpy() {
    if (currentType !== "lesson") return;
    var sections = $all(".content section[id]");
    if (!sections.length) return;
    var ticking = false;

    function update() {
      var items = $all('.nav-item[data-anchor]');
      if (!items.length) return;
      var y = window.scrollY + 130;
      var active = sections[0];
      sections.forEach(function (section) {
        if (section.offsetTop <= y) active = section;
      });
      items.forEach(function (item) {
        item.classList.toggle("active", item.dataset.anchor === active.id);
      });
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  function init() {
    initTheme();
    renderSidebar();
    renderTopbar();
    applyThemeIcon();
    initThemeToggle();
    initSidebarInteractions();
    initMobileNav();
    initLessonFooter();
    initDashboard();
    initQuiz();
    initGlossary();
    initFlashcards();
    initTermTooltips();
    initScrollSpy();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
