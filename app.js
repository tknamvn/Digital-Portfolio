// ==========================================================================
// PORTFOLIO APPLICATION CORE LOGIC
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Student Info & Intro Section
  initializeIntro();

  // 2. Render Week Selector Nav & Panels
  initializeProjectsHub();

  // 3. Setup Typewriter Animation
  startTypewriter();

  // 4. Setup Global Event Listeners
  setupKeyboardCloseLightbox();
});

// ==========================================================================
// 1. INTRO SECTION INITIALIZATION
// ==========================================================================
function initializeIntro() {
  const info = portfolioData.studentInfo;
  
  // Set Goals text
  document.getElementById("learning-goal-text").textContent = info.goals.academic;
  document.getElementById("career-goal-text").textContent = info.goals.personal + " " + info.goals.career;
  
  // Populate Portfolio Goals list
  const goalsContainer = document.getElementById("portfolio-goals-list");
  goalsContainer.innerHTML = "";
  
  info.portfolioGoals.forEach((goal) => {
    const card = document.createElement("div");
    card.className = "goal-card";
    card.style.padding = "1rem";
    card.style.marginBottom = "0";
    card.innerHTML = `
      <p style="margin-bottom:0; display:flex; align-items:flex-start; gap:0.75rem;">
        <i class="fa-solid fa-circle-check" style="color:var(--primary); margin-top:0.25rem;"></i>
        <span>${goal}</span>
      </p>
    `;
    goalsContainer.appendChild(card);
  });
  
  renderSkillsAndContact(info);
}


// ==========================================================================
// 2. PROJECT HUB / WEEK SELECTOR
// ==========================================================================
let activeWeekId = "week1";

function initializeProjectsHub() {
  const navContainer = document.getElementById("week-tabs-nav");
  navContainer.innerHTML = "";
  
  portfolioData.weeks.forEach((week) => {
    // Generate navigation button
    const btn = document.createElement("button");
    btn.className = `week-selector-btn ${week.id === activeWeekId ? "active" : ""}`;
    btn.id = `btn-tab-${week.id}`;
    btn.setAttribute("onclick", `switchWeekTab('${week.id}')`);
    
    btn.innerHTML = `
      <span class="wk-num">${week.title}</span>
      <span class="wk-title">${week.subtitle}</span>
    `;
    navContainer.appendChild(btn);
    
    // Hydrate static text content for each week
    hydrateWeekContent(week);
  });
}

function switchWeekTab(weekId) {
  activeWeekId = weekId;
  
  // Update nav buttons
  const buttons = document.querySelectorAll(".week-selector-btn");
  buttons.forEach(btn => {
    if (btn.id === `btn-tab-${weekId}`) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Update content panels
  const panels = document.querySelectorAll(".week-panel");
  panels.forEach(panel => {
    if (panel.id === `panel-${weekId}`) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });
}

// ==========================================================================
// 3. DOM HYDRATION FOR WEEKS (1-7)
// ==========================================================================
function hydrateWeekContent(week) {
  // Set summaries
  const sumElem = document.getElementById(`w${week.id.replace('week', '')}-summary`);
  if (sumElem) {
    sumElem.innerHTML = `<strong>Mục tiêu:</strong> ${week.goal}<br><br><strong>Quá trình thực hiện:</strong> ${week.process}`;
  }
  
  if (week.id === "week1") {
    // Populate Stepper for Week 1
    const stepper = document.getElementById("w1-stepper");
    stepper.innerHTML = "";
    week.steps.forEach((step, index) => {
      const stepRow = document.createElement("div");
      stepRow.className = "step-row";
      stepRow.setAttribute("onclick", `openLightbox('assets/images/${step.img}', '${step.name}: ${step.desc}')`);
      stepRow.innerHTML = `
        <div class="step-info">
          <div class="step-num-badge">${index + 1}</div>
          <div class="step-desc"><strong>${step.name}:</strong> ${step.desc}</div>
        </div>
        <i class="fa-solid fa-expand step-action-icon"></i>
      `;
      stepper.appendChild(stepRow);
    });
  }
  
  else if (week.id === "week2") {
    // Populate search query cards
    const queryList = document.getElementById("w2-search-queries");
    queryList.innerHTML = "";
    week.searchStrings.forEach(q => {
      const card = document.createElement("div");
      card.className = "search-string-card";
      card.innerHTML = `
        <code>${q.query}</code>
        <p>${q.desc}</p>
      `;
      queryList.appendChild(card);
    });
    
    // Populate table rows for 10 sources
    const tbody = document.getElementById("w2-sources-tbody");
    tbody.innerHTML = "";
    week.sources.forEach(src => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${src.no}</td>
        <td><span class="badge ${src.type === 'Báo khoa học' ? 'badge-primary' : 'badge-secondary'}">${src.type}</span></td>
        <td><strong>${src.title}</strong><br><span style="font-size:0.75rem; color:var(--text-dim);">${src.author}</span></td>
        <td>${src.publisher}</td>
        <td>${src.method}</td>
        <td>${src.citation}</td>
        <td><span class="rating-pill">${src.rating}</span><br><span style="font-size:0.7rem; color:var(--text-dim); display:block; margin-top:0.25rem;">${src.reason}</span></td>
      `;
      tbody.appendChild(tr);
    });
  }
  
  else if (week.id === "week3") {
    // Populate rules grid
    const rulesGrid = document.getElementById("w3-rules-grid");
    rulesGrid.innerHTML = "";
    const icons = ["fa-user-tie", "fa-users-viewfinder", "fa-stairs", "fa-table-cells-large", "fa-wand-magic-sparkles"];
    week.principles.forEach((p, idx) => {
      const miniCard = document.createElement("div");
      miniCard.className = "rule-mini-card";
      miniCard.innerHTML = `
        <i class="fa-solid ${icons[idx]}"></i>
        <h5>${p.title}</h5>
        <p>${p.desc}</p>
      `;
      rulesGrid.appendChild(miniCard);
    });
    
    // Populate Task tabs
    const tabNav = document.getElementById("w3-prompt-tabs");
    tabNav.innerHTML = "";
    week.tasks.forEach((task, index) => {
      const btn = document.createElement("button");
      btn.className = `prompt-tab-btn ${index === 0 ? "active" : ""}`;
      btn.id = `w3-task-btn-${index}`;
      btn.setAttribute("onclick", `switchPromptTask(${index})`);
      btn.textContent = `Tác vụ ${index + 1}`;
      tabNav.appendChild(btn);
    });
    
    // Initial load task content
    switchPromptTask(0);
  }
  
  else if (week.id === "week4") {
    // Populate Screenshots
    const container = document.getElementById("w4-screenshot-container");
    container.innerHTML = "";
    week.images.forEach(img => {
      const card = document.createElement("div");
      card.className = "screenshot-card";
      card.setAttribute("onclick", `openLightbox('assets/images/${img.path}', '${img.caption}')`);
      card.innerHTML = `
        <img src="assets/images/${img.path}" alt="${img.caption}">
        <p class="screenshot-caption">${img.caption}</p>
      `;
      container.appendChild(card);
    });
    
    // Populate Challenges
    const challengesContainer = document.getElementById("w4-challenges-list");
    challengesContainer.innerHTML = "";
    week.challenges.forEach(ch => {
      const item = document.createElement("div");
      item.className = "challenge-item";
      item.innerHTML = `
        <h4><i class="fa-solid fa-circle-exclamation"></i> Thách thức: ${ch.problem}</h4>
        <div class="solution"><strong>Giải pháp khắc phục:</strong> ${ch.solution}</div>
      `;
      challengesContainer.appendChild(item);
    });
  }
  
  else if (week.id === "week5") {
    // Hydrate blog post
    document.getElementById("w5-blog-title").textContent = week.blogArticle.title;
    document.getElementById("w5-blog-content").textContent = week.blogArticle.content;
    
    // Hydrate Midjourney image
    const card1 = document.getElementById("w5-img-card-1");
    card1.setAttribute("onclick", `openLightbox('assets/images/${week.infographics[0].path}', '${week.infographics[0].caption}')`);
    card1.innerHTML = `
      <img src="assets/images/${week.infographics[0].path}" alt="${week.infographics[0].caption}" style="height:150px;">
      <p class="screenshot-caption"><strong>Concept Art (Midjourney):</strong> ${week.infographics[0].caption}</p>
    `;
    
    // Hydrate Canva Infographic
    const card2 = document.getElementById("w5-img-card-2");
    card2.setAttribute("onclick", `openLightbox('assets/images/${week.infographics[1].path}', '${week.infographics[1].caption}')`);
    card2.innerHTML = `
      <img src="assets/images/${week.infographics[1].path}" alt="${week.infographics[1].caption}" style="height:150px;">
      <p class="screenshot-caption"><strong>Infographic thiết kế:</strong> ${week.infographics[1].caption}</p>
    `;
    
    // Populate comparison table
    const tbody = document.getElementById("w5-ai-tbody");
    tbody.innerHTML = "";
    week.comparison.forEach(row => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${row.tool}</strong></td>
        <td>${row.speed}</td>
        <td><span class="rating-pill">${row.accuracy}</span></td>
        <td>${row.creativity}</td>
      `;
      tbody.appendChild(tr);
    });
  }
  
  else if (week.id === "week6") {
    // Hydrate Signed Certificate principles
    const certList = document.getElementById("w6-cert-list");
    certList.innerHTML = "";
    week.codeOfConduct.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cert-item";
      div.innerHTML = `
        <i class="fa-solid fa-square-check"></i>
        <div class="cert-item-text">
          <strong>Nguyên tắc ${index + 1}: ${item.rule}</strong>
          <p>${item.desc}</p>
        </div>
      `;
      certList.appendChild(div);
    });
    
    // Hydrate AI policies of school
    const policyList = document.getElementById("w6-policy-list");
    policyList.innerHTML = "";
    week.universityPolicy.rules.forEach(rule => {
      const li = document.createElement("li");
      li.innerHTML = rule;
      policyList.appendChild(li);
    });
    
    // Hydrate Infographic Card
    const infoCard = document.getElementById("w6-infographic-card");
    infoCard.className = "screenshot-card";
    infoCard.setAttribute("onclick", `openLightbox('assets/images/${week.infographics[0].path}', '${week.infographics[0].caption}')`);
    infoCard.innerHTML = `
      <img src="assets/images/${week.infographics[0].path}" alt="${week.infographics[0].caption}" style="height:220px;">
      <p class="screenshot-caption">${week.infographics[0].caption}</p>
    `;
    
    // Hydrate Essay outline
    document.getElementById("w6-essay-title").innerHTML = `<i class="fa-solid fa-feather-pointed"></i> Đề tài: ${week.essayDraft.title}`;
    
    const outlineList = document.getElementById("w6-essay-outline");
    outlineList.innerHTML = "";
    week.essayDraft.outline.forEach(o => {
      const li = document.createElement("li");
      li.textContent = o;
      outlineList.appendChild(li);
    });
    
    document.getElementById("w6-essay-disclosure").innerHTML = `<i class="fa-solid fa-quote-left"></i> ${week.essayDraft.disclosure}`;
  }
  
  else if (week.id === "week7") {
    // Populate Graphene Battery literature table
    const tbody = document.getElementById("w7-papers-tbody");
    tbody.innerHTML = "";
    week.literatureReview.forEach(paper => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${paper.study}</strong></td>
        <td>${paper.method}</td>
        <td><code>${paper.conditions}</code></td>
        <td style="color:var(--text-main); font-weight:500;"><i class="fa-solid fa-circle-nodes" style="color:var(--primary); font-size:0.75rem;"></i> ${paper.result}</td>
      `;
      tbody.appendChild(tr);
    });
    
    // Populate insights
    const insightsList = document.getElementById("w7-insights-list");
    insightsList.innerHTML = "";
    week.insights.forEach(ins => {
      const li = document.createElement("li");
      li.innerHTML = ins;
      insightsList.appendChild(li);
    });
  }
}

// ==========================================================================
// 4. WEEK 3: SUB-TAB PROMPT SWITCHING
// ==========================================================================
function switchPromptTask(taskIndex) {
  const week = portfolioData.weeks.find(w => w.id === "week3");
  const task = week.tasks[taskIndex];
  
  // Update sub-tab buttons
  const buttons = document.querySelectorAll(".prompt-tab-btn");
  buttons.forEach((btn, idx) => {
    if (idx === taskIndex) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Render prompt box content
  const box = document.getElementById("w3-prompt-content-box");
  box.innerHTML = `
    <!-- Level 1 -->
    <div class="prompt-card level-1">
      <div class="prompt-card-hdr">
        <h4>Prompt Cơ bản</h4>
        <span class="badge badge-secondary" style="font-size:0.6rem;">Cấp độ 1</span>
      </div>
      <div class="prompt-content">${task.basic}</div>
    </div>
    
    <!-- Level 2 -->
    <div class="prompt-card level-2">
      <div class="prompt-card-hdr">
        <h4>Prompt Cải tiến</h4>
        <span class="badge badge-secondary" style="background:hsla(180, 70%, 45%, 0.2); font-size:0.6rem;">Cấp độ 2</span>
      </div>
      <div class="prompt-content">${task.improved}</div>
    </div>
    
    <!-- Level 3 -->
    <div class="prompt-card level-3">
      <div class="prompt-card-hdr">
        <h4>Prompt Nâng cao</h4>
        <span class="badge badge-primary" style="font-size:0.6rem;">Xuất sắc</span>
      </div>
      <div class="prompt-content">${task.advanced}</div>
    </div>
  `;
}

// ==========================================================================
// 5. MAIN NAV TAB SWITCHING (Giới thiệu, Bài tập, Tổng kết)
// ==========================================================================
function switchMainTab(tabId) {
  // Update sidebar buttons (desktop)
  const desktopBtns = document.querySelectorAll(".nav-link-btn");
  desktopBtns.forEach(btn => {
    if (btn.id === `nav-btn-${tabId}`) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Update bottom nav buttons (mobile)
  const mobileBtns = document.querySelectorAll(".mobile-nav-btn");
  mobileBtns.forEach(btn => {
    if (btn.id === `m-nav-btn-${tabId}`) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Update panels
  const sections = document.querySelectorAll(".content-section");
  sections.forEach(sec => {
    if (sec.id === `sec-${tabId}`) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================================
// 6. TYPEWRITER ANIMATION
// ==========================================================================
function startTypewriter() {
  const textArray = [
    "Trần Khánh Nam",
    "Sinh viên K70 - UET",
    "Cử nhân Khoa học Máy tính tương lai",
    "Người sáng tạo nội dung số"
  ];
  let textIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;
  const typewriterElement = document.getElementById("typewriter");
  
  function type() {
    const currentText = textArray[textIndex];
    if (isDeleting) {
      // Deleting characters
      typewriterElement.textContent = currentText.substring(0, characterIndex - 1);
      characterIndex--;
    } else {
      // Adding characters
      typewriterElement.textContent = currentText.substring(0, characterIndex + 1);
      characterIndex++;
    }
    
    // Typing speed control
    let typeSpeed = isDeleting ? 40 : 100;
    
    if (!isDeleting && characterIndex === currentText.length) {
      // Pause at full word
      typeSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
      typeSpeed = 300;
    }
    
    setTimeout(type, typeSpeed);
  }
  
  type();
}

// ==========================================================================
// 7. LIGHTBOX IMAGE VIEWER MODAL
// ==========================================================================
function openLightbox(imagePath, captionText) {
  const overlay = document.getElementById("image-lightbox-viewer");
  const imgElem = document.getElementById("lightbox-zoomed-img");
  const captionElem = document.getElementById("lightbox-img-caption");
  
  imgElem.src = imagePath;
  captionElem.textContent = captionText;
  
  overlay.classList.add("active");
  document.body.style.overflow = "hidden"; // disable background scrolling
}

function closeLightbox() {
  const overlay = document.getElementById("image-lightbox-viewer");
  overlay.classList.remove("active");
  document.body.style.overflow = ""; // restore background scrolling
}

function setupKeyboardCloseLightbox() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
    }
  });
}

// ==========================================================================
// 8. DYNAMIC SKILLS & CONTACT INFO RENDERING
// ==========================================================================
function renderSkillsAndContact(info) {
  // 1. Render CS Skills list
  const skillsContainer = document.getElementById("cs-skills-list");
  if (skillsContainer) {
    skillsContainer.innerHTML = "";
    
    // Icon map for skill categories
    const categoryIcons = {
      "Ngôn ngữ Lập trình": "fa-code",
      "Khoa học Máy tính": "fa-brain",
      "Hợp tác & Kiểm soát bản bản": "fa-code-branch",
      "Ứng dụng AI tạo sinh": "fa-wand-magic-sparkles"
    };
    
    info.skills.forEach(cat => {
      const card = document.createElement("div");
      card.className = "skill-category-card";
      
      const icon = categoryIcons[cat.category] || "fa-terminal";
      
      let tagsHTML = "";
      cat.items.forEach(tag => {
        tagsHTML += `<span class="skill-tag">${tag}</span>`;
      });
      
      card.innerHTML = `
        <h4><i class="fa-solid ${icon}"></i> ${cat.category}</h4>
        <div class="skill-tags">${tagsHTML}</div>
      `;
      skillsContainer.appendChild(card);
    });
  }
  
  // 2. Render Contact Links
  const contactContainer = document.getElementById("contact-info-panel");
  if (contactContainer) {
    contactContainer.innerHTML = "";
    
    const contacts = [
      { label: "Email", value: info.contact.email, icon: "fa-envelope", href: `mailto:${info.contact.email}` },
      { label: "GitHub", value: info.contact.github.replace("https://", ""), icon: "fa-github", href: info.contact.github, target: "_blank" },
      { label: "Phone", value: info.contact.phone, icon: "fa-phone", href: `tel:${info.contact.phone.replace(/\s+/g, '')}` },
      { label: "LinkedIn", value: info.contact.linkedin.replace("https://", ""), icon: "fa-linkedin", href: info.contact.linkedin, target: "_blank" }
    ];
    
    contacts.forEach(c => {
      const link = document.createElement("a");
      link.className = "contact-info-link";
      link.href = c.href;
      if (c.target) link.target = c.target;
      
      link.innerHTML = `
        <div class="contact-icon-wrapper">
          <i class="${c.icon === 'fa-github' || c.icon === 'fa-linkedin' ? 'fa-brands ' + c.icon : 'fa-solid ' + c.icon}"></i>
        </div>
        <div class="contact-details-text">
          <span class="contact-details-label">${c.label}</span>
          <span class="contact-details-value">${c.value}</span>
        </div>
      `;
      contactContainer.appendChild(link);
    });
  }
}

// ==========================================================================
// 9. TERMINAL MOCK MAIL SENDER
// ==========================================================================
function sendTerminalMail() {
  const emailVal = document.getElementById("sender-email").value.trim();
  const msgVal = document.getElementById("sender-message").value.trim();
  const outputConsole = document.getElementById("terminal-output-console");
  const sendBtn = document.getElementById("terminal-send-btn");
  
  if (!emailVal || !msgVal) {
    outputConsole.style.display = "block";
    outputConsole.style.color = "#ff5f56"; // error red
    outputConsole.innerHTML = `[ERROR] Field validation failed.\nEmail and Message fields cannot be blank!\n[nam@uet:~/contact]$ _`;
    return;
  }
  
  // Disable button while sending
  sendBtn.disabled = true;
  sendBtn.textContent = "Processing...";
  
  outputConsole.style.display = "block";
  outputConsole.style.color = "var(--text-muted)";
  
  // Step-by-step terminal print logs
  let lines = [
    `Connecting to UET mail server (smtp.vnu.edu.vn)...`,
    `Authenticating client credentials... OK`,
    `Encrypting payload with TLS 1.3 key exchange...`,
    `Sending message body (${msgVal.length} bytes)...`,
    `Success! Message sent successfully. Ref ID: UET-${Math.floor(Math.random()*900000 + 100000)}`,
    `[nam@uet:~/contact]$ _`
  ];
  
  outputConsole.innerHTML = "";
  let currentLineIdx = 0;
  
  function printNextLine() {
    if (currentLineIdx < lines.length) {
      if (currentLineIdx === lines.length - 2) {
        outputConsole.innerHTML += `<span style="color:#27c93f;">${lines[currentLineIdx]}</span>\n`;
      } else {
        outputConsole.innerHTML += `${lines[currentLineIdx]}\n`;
      }
      currentLineIdx++;
      
      // Auto scroll console
      const body = document.querySelector(".contact-terminal .terminal-body");
      if (body) {
        body.scrollTop = body.scrollHeight;
      }
      
      // Dynamic printing intervals
      setTimeout(printNextLine, 350 + Math.random()*250);
    } else {
      // Re-enable and reset fields
      sendBtn.disabled = false;
      sendBtn.textContent = "Execute Send";
      document.getElementById("sender-email").value = "";
      document.getElementById("sender-message").value = "";
    }
  }
  
  printNextLine();
}





