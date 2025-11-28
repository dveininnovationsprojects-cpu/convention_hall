
document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initNav();
  initChatbot();
  initContactForm();
});

function initYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggle = document.createElement("button");
  toggle.className = "chatbot-toggle";
  toggle.textContent = "💍";
  root.appendChild(toggle);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>Elysian Planning Assistant</span>
      <small style="font-size:0.7rem;">Dates · Halls · Guest flow</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Ask about halls, dates or guest count..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = "chat-msg " + type;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Vanakkam! I’m your Elysian planning assistant. Ask me about hall size, ideal guest count, or how to plan multiple functions in one venue.",
    "bot"
  );

  toggle.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("guest") || t.includes("people") || t.includes("capacity")) {
    addMessage(
      "As a quick guide: up to 250 guests works beautifully in Skyline Terrace or a mid-sized hall, 300–700 guests fit best in Lotus Mandapam, and 700–1000+ guests are perfect for Crystal Ballroom.",
      "bot"
    );
  } else if (t.includes("date") || t.includes("booking") || t.includes("availability")) {
    addMessage(
      "Popular muhurtham dates and weekends get booked 6–9 months in advance. Weekday events usually have more flexibility. Share your dates in the Contact form for specific availability.",
      "bot"
    );
  } else if (t.includes("functions") || t.includes("haldi") || t.includes("mehendi") || t.includes("sangeet") || t.includes("cocktail")) {
    addMessage(
      "Many families host muhurtham in Lotus Mandapam, reception in Crystal Ballroom and haldi/mehendi or cocktail at Skyline Terrace. We help you design the flow so elders and youngsters are both happy.",
      "bot"
    );
  } else if (t.includes("food") || t.includes("catering") || t.includes("menu")) {
    addMessage(
      "We offer in-house veg and non-veg catering with South Indian, North Indian and select global menus. You can mix breakfast, lunch and hi-tea concepts based on each function.",
      "bot"
    );
  } else if (t.includes("budget") || t.includes("cost") || t.includes("price") || t.includes("package")) {
    addMessage(
      "Budgets depend on hall, dates, guest count and inclusions like décor and food. The Packages page gives a starting point – the Contact form helps us share a realistic ballpark for your event.",
      "bot"
    );
  } else {
    addMessage(
      "Great question! I’m a demo assistant, so I can’t see your actual plans – but you can tell us your dates, guest count and function list on the Contact page, and the events team will share detailed options.",
      "bot"
    );
  }
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been recorded for this demo site. In a real deployment, the venue team would receive your details and get back to you.");
    form.reset();
  });
}
