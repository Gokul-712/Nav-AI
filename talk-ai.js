// ===================================================
//  Nav AI — talk-ai.js
//  Uses data.js for recommendations
//  Groq only for general questions
// ===================================================

const API_KEY = "jvn_iPcI5oghkHdscQP9BwPFZJgbe3IBG0S7CaqskEZyvsi1RBCb8wCh";

let conversationHistory = [];

// Inject Nav AI label into composer bar
function injectLabel() {
  const composer  = document.getElementById("chat-composer");
  const attachBtn = document.getElementById("composer-attach");

  const wrap = document.createElement("div");
  wrap.innerHTML = `<span class="ai-label">✦ Nav AI</span>`;
  wrap.style.cssText = `
    display:flex; align-items:center;
    background:rgba(255,255,255,0.05);
    border:1px solid rgba(255,255,255,0.10);
    border-radius:999px; padding:6px 14px; flex-shrink:0;
  `;
  composer.insertBefore(wrap, attachBtn);

  const style = document.createElement("style");
  style.textContent = `
    .ai-label { font-size:12.5px; font-weight:600; color:#5b4ef8; font-family:inherit; }

    .tool-cards-wrapper {
      display:flex; flex-direction:column; gap:12px;
      align-self:flex-start; max-width:90%;
    }
    .tool-cards-intro {
      font-size:16px; color:#e8e8f0; line-height:1.7;
      font-family:"Space Grotesk", sans-serif; font-weight:500;
      background:#13131c; border:1px solid rgba(255,255,255,0.08);
      border-left: 3px solid #5b4ef8;
      border-radius:14px; padding:18px 22px;
      max-width:680px;
    }
    .tool-cards-grid {
      display:flex; gap:12px; flex-wrap:wrap;
    }
    .tool-card-chat {
      display:flex; flex-direction:column; align-items:center;
      background:#13131c; border:1px solid rgba(255,255,255,0.08);
      border-radius:14px; padding:18px 16px; width:120px;
      cursor:pointer; text-decoration:none;
      transition:transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      gap:10px;
    }
    .tool-card-chat:hover {
      transform:translateY(-4px);
      border-color:rgba(91,78,248,0.5);
      box-shadow:0 8px 24px rgba(91,78,248,0.2);
    }
    .tool-card-logo {
      width:52px; height:52px; border-radius:12px;
      object-fit:contain; background:#fff; padding:6px;
    }
    .tool-card-fallback {
      width:52px; height:52px; border-radius:12px;
      background:linear-gradient(135deg,#5b4ef8,#7060ff);
      display:flex; align-items:center; justify-content:center;
      font-size:20px; font-weight:700; color:#fff;
    }
    .tool-card-name { font-size:12.5px; font-weight:600; color:#e8e8f0; text-align:center; line-height:1.3; }
    .tool-card-company { font-size:11px; color:#5b4ef8; text-align:center; }
  `;
  document.head.appendChild(style);
}

// Detect how many tools the user wants (default 4)
function detectRequestedCount(userMessage) {
  const msg = userMessage.toLowerCase();

  // Check explicit digits first — "best 2", "top 3", "2 tools" etc.
  const digitMatch = msg.match(/\b(\d)\b/);
  if (digitMatch) {
    const n = parseInt(digitMatch[1], 10);
    if (n >= 1 && n <= 4) return n;
  }

  // Written numbers
  if (/\btwo\b/.test(msg)) return 2;
  if (/\bthree\b/.test(msg)) return 3;
  if (/\bfour\b|\ball\b/.test(msg)) return 4;

  // Phrases implying a single best pick (only if no number was found above)
  if (/\bbest one\b|\bthe best\b|\bbest tool\b|\bwhich one\b|\brecommend one\b|\bsingle\b|\bonly one\b|\bbest ai\b/.test(msg)) return 1;

  return 4; // default
}

// Varied professional intro messages (n = number of tools)
const INTROS = [
  (label, n) => n === 1
    ? `Based on our research, this is the strongest ${label} tool available right now.`
    : `We've charted the best ${label} tools so you don't have to — here's your curated shortlist.`,
  (label, n) => n === 1
    ? `If you only pick one ${label} tool, make it this one.`
    : `Navigating the ${label} space? These are the tools leading the way right now.`,
  (label, n) => `Based on our in-depth research and user ratings, here ${n === 1 ? "is our top pick" : `are the top ${n} ${label} picks`} Nav AI recommends.`,
  (label, n) => n === 1
    ? `Out of everything we evaluated, this ${label} tool stood out the most.`
    : `The ${label} landscape is crowded — so we filtered it down to the ${n} worth your time.`,
  (label, n) => `After evaluating the full ${label} market, here's what consistently comes out on top.`,
  (label, n) => `Looking for the right ${label} tool? Nav AI has done the research — here's what we found.`,
  (label, n) => `These are the ${label} tools our community rates highest for features, speed and reliability.`,
  (label, n) => `Cut through the noise. Here ${n === 1 ? "is the one" : `are the ${n}`} ${label} tool${n === 1 ? "" : "s"} that actually deliver${n === 1 ? "s" : ""} results.`,
];

// Build a single tool card
function buildChatCard(tool) {
  const card = document.createElement("a");
  card.className = "tool-card-chat";
  card.href = getToolLink(tool);
  card.target = getToolLinkTarget(tool);
  if (card.target === "_blank") card.rel = "noopener noreferrer";

  const img = document.createElement("img");
  img.className = "tool-card-logo";
  img.src = tool.logo;
  img.alt = tool.name;

  const fallback = document.createElement("div");
  fallback.className = "tool-card-fallback";
  fallback.textContent = tool.name.charAt(0);
  fallback.style.display = "none";

  img.onerror = () => {
    img.style.display = "none";
    fallback.style.display = "flex";
  };

  const name = document.createElement("div");
  name.className = "tool-card-name";
  name.textContent = tool.name;

  const company = document.createElement("div");
  company.className = "tool-card-company";
  company.textContent = tool.company;

  card.appendChild(img);
  card.appendChild(fallback);
  card.appendChild(name);
  card.appendChild(company);
  return card;
}

// Render tool cards from data.js
function renderToolCards(categoryLabel, tools, threadEl) {
  const wrapper = document.createElement("div");
  wrapper.className = "tool-cards-wrapper";

  // Pick a random intro
  const introFn = INTROS[Math.floor(Math.random() * INTROS.length)];

  const intro = document.createElement("div");
  intro.className = "tool-cards-intro";
  intro.textContent = introFn(categoryLabel, tools.length);
  wrapper.appendChild(intro);

  // Top tools
  const grid = document.createElement("div");
  grid.className = "tool-cards-grid";
  tools.forEach(tool => grid.appendChild(buildChatCard(tool)));
  wrapper.appendChild(grid);

  threadEl.appendChild(wrapper);
  threadEl.scrollTop = threadEl.scrollHeight;
}

// Ask Groq for general questions only
async function askGroq(messages) {
  const payload = [
    {
      role: "system",
      content: `You are Nav AI — a friendly assistant inside the Nav AI platform, a directory of AI tools across 30 categories. Answer general questions clearly and concisely. Do not make up tool recommendations — those are handled separately.`
    },
    ...messages
  ];

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type":  "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model:      "openai/gpt-oss-20b",
      messages:   payload,
      max_tokens: 512
    })
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || "Something went wrong. Please try again.");
  }

  const data = await res.json();
  return data.choices[0].message.content;
}

// Setup chat
function setupChat() {
  const oldForm = document.getElementById("chat-composer");
  const newForm = oldForm.cloneNode(true);
  oldForm.parentNode.replaceChild(newForm, oldForm);

  const composerForm  = document.getElementById("chat-composer");
  const composerInput = document.getElementById("composer-input");
  const composerSend  = document.getElementById("composer-send");
  const greetingEl    = document.getElementById("chat-greeting");
  const threadEl      = document.getElementById("chat-thread");

  let hasStartedChat = false;

  composerInput.addEventListener("input", () => {
    composerSend.disabled = composerInput.value.trim().length === 0;
  });

  // Enter key support
  composerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!composerSend.disabled) composerForm.dispatchEvent(new Event("submit"));
    }
  });

  function startChatIfNeeded() {
    if (hasStartedChat) return;
    hasStartedChat = true;
    greetingEl.classList.add("is-hidden");
    threadEl.classList.add("is-active");
  }

  function appendBubble(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    threadEl.appendChild(bubble);
    threadEl.scrollTop = threadEl.scrollHeight;
    return bubble;
  }

  function appendTypingIndicator() {
    const bubble = document.createElement("div");
    bubble.className = "chat-bubble ai typing";
    bubble.innerHTML = `
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    `;
    threadEl.appendChild(bubble);
    threadEl.scrollTop = threadEl.scrollHeight;
    return bubble;
  }

  composerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = composerInput.value.trim();
    if (!text) return;

    startChatIfNeeded();
    appendBubble(text, "user");
    composerInput.value = "";
    composerSend.disabled = true;

    conversationHistory.push({ role: "user", content: text });

    const typingBubble = appendTypingIndicator();

    try {
      // First check if user is asking for tool recommendations
      const matched = matchCategory(text);

      if (matched) {
        // Use data.js — no API call needed
        const requestedCount = detectRequestedCount(text);
        const tools = getTopTools(matched.id).slice(0, requestedCount);
        typingBubble.remove();

        if (tools.length > 0) {
          renderToolCards(
            matched.label,
            tools,
            threadEl
          );
          conversationHistory.push({
            role: "assistant",
            content: `Here are the top ${tools.length} AI tools for ${matched.label}.`
          });
        } else {
          appendBubble("I don't have tools listed for that category yet.", "ai");
        }

      } else {
        // General question — ask Groq
        const reply = await askGroq(conversationHistory);
        conversationHistory.push({ role: "assistant", content: reply });
        typingBubble.remove();
        appendBubble(reply, "ai");
      }

    } catch (error) {
      typingBubble.remove();
      appendBubble(`⚠️ ${error.message}`, "ai");
      conversationHistory.pop();
    }
  });
}

injectLabel();
setupChat();
