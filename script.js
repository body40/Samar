// ==================== إعدادات سهلة التعديل ====================
const CONFIG = {
  password: "762007", // مكان تغيير رمز القفل
  musicPath: "assets/song.mp3", // مكان تغيير الأغنية
  profilePath: "assets/profile.jpg", // مكان تغيير صورة البروفايل
  typingSpeed: 45,
  messageDelay: 1000,
  whatsappNumber: "201556969501", // مكان تغيير رقم واتساب بصيغة دولية
  whatsappMessage: "عاوزه اقولك حاجه"
};

// مكان تعديل الرسالة الرومانسية. حافظ على السطر الفارغ بين الفقرات.
const ROMANTIC_LETTER = `عارفة؟ ❤️

أنا مش من الناس اللي بتعرف تعبّر بالكلام كتير... بس من يوم ما عرفتك، والدنيا بقت أهدى وأحلى. 🥹✨

وجودك لوحده بيخلّي أي يوم صعب يعدّي، وضحكتك كفاية تغيّر مودي في ثانية. 😊🤍

يمكن مبقولهاش دايمًا، بس إنتِ من أجمل الحاجات اللي حصلتلي. ❤️

ورغيك العسل اللي اتعودت عليه بقى جزء من يومي. 🫶🏻 كل مرة بتتكلمي فيها ببقى نفسي تقولي تفاصيل أكتر، مش عشان أي حاجة... بس عشان أفضل سامع صوتك، لأنه بيريحني. 🎙️🥹

ربنا يديمك في حياتي يا سمر، ويديم ضحكتك اللي بتنور أي وقت. 🌹🤍`;

// مكان تعديل رسائل المحادثة. sender: aboud لليمين، و samar لليسار.
const CHAT_MESSAGES = [
  { sender: "aboud", name: "عبود", text: "إزيك يا سمر؟ ❤️" },
  { sender: "samar", name: "سموور", text: "الحمد لله، إنت عامل إيه؟ 😊", typing: true },
  { sender: "aboud", name: "عبود", text: "بقيت أحسن أول ما كلمتك." },
  { sender: "samar", name: "سموور", text: "يا بخت الكلام الحلو. 😂🤍", typing: true },
  { sender: "aboud", name: "عبود", text: "هو أنا أصلًا بعرف أكلم غيرك؟" },
  { sender: "samar", name: "سمور", text: "شكلك بتجامل. 🙈", typing: true },
  { sender: "aboud", name: "عبود", text: "لا والله... دي الحقيقة." },
  { sender: "samar", name: "سموور", text: "طب قول الحقيقة كلها. 👀", typing: true },
  { sender: "aboud", name: "عبود", text: "الحقيقة إن وجودك فرّق معايا في حاجات كتير من غير ما تحسي." },
  { sender: "samar", name: "سموور", text: "زي إيه؟ 🥹", typing: true },
  { sender: "aboud", name: "عبود", text: "بقيت أستنى كلامك، وأفرح برسالتك، وأضحك من قلبي بسببك. ❤️" },
  { sender: "aboud", name: "عبود", text: "أنا اتعودت عليكي أكتر ما كنت متخيل." },
  { sender: "aboud", name: "عبود", text: "بقيت مبعرفش أعدّي يومي وأنا مش مطمن عليكي، أو من غير ما أكلمك حتى لو دقايق." },
  { sender: "aboud", name: "عبود", text: "بحب أسمع صوتك، حتى لو بتحكيلي عن يوم عادي جدًا أو بتقولي كلام ملوش لازمة. 😂❤️" },
  { sender: "aboud", name: "عبود", text: "بحب حكاياتك كلها... فرحك، زعلك، ضحكتك، وحتى وقت ما تكوني مكتئبة ومش طايقة تتكلمي." },
  { sender: "aboud", name: "عبود", text: "مش بحب منك النسخة المبسوطة بس..." },
  { sender: "aboud", name: "عبود", text: "يمكن إنتِ مش واخدة بالك، بس وجودك بقى جزء أساسي من يومي." },
  { sender: "aboud", name: "عبود", text: "ولما اليوم يعدّي من غير ما أسمع منك، بحس إن في حاجة ناقصة ومش عارف ." },
  { sender: "aboud", name: "عبود", text: "بس خليكي عارفة إنك بقيتي غالية عليا أوي، وإن كل اللي يخصك بقى يهمني. ❤️" },
  { sender: "samar", name: "سموور", text: "🥹🤍", typing: true },
  { sender: "aboud", name: "عبود", text: "وعارفة؟" },
  { sender: "aboud", name: "عبود", text: "في حاجات كتير نفسي أقولها..." },
  { sender: "aboud", name: "عبود", text: "بس يمكن أهمها..." },
  { sender: "aboud", name: "عبود", text: "إني بدعي ربنا دايمًا يحفظك ويخليكي معايا وتكوني مبسوطة. 🌹" },
  { sender: "aboud", name: "عبود", text: "...", delay: 1500 },
  { sender: "aboud", name: "عبود", text: "وبالمناسبة... ❤️", delay: 1400 },
  { sender: "aboud", name: "عبود", text: "بتمنى بجد متبعديش.", delay: 2600 }
];

const $ = (selector) => document.querySelector(selector);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const lockScreen = $("#lockScreen");
const letterScreen = $("#letterScreen");
const chatScreen = $("#chatScreen");
const lockCard = $(".lock-card");
const lockIcon = $("#lockIcon");
const lockError = $("#lockError");
const dots = [...document.querySelectorAll("#pinDots span")];
const music = $("#backgroundMusic");
const soundToggle = $("#soundToggle");
let pin = "";
let unlocked = false;

music.src = CONFIG.musicPath;
music.volume = 0.45;
$("#profileImage").src = CONFIG.profilePath;

function createHearts() {
  const host = $("#floatingHearts");
  for (let i = 0; i < 15; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = i % 3 ? "♥" : "♡";
    heart.style.cssText = `left:${Math.random() * 100}%;--duration:${12 + Math.random() * 10}s;--delay:${-Math.random() * 18}s;--size:${9 + Math.random() * 13}px`;
    host.appendChild(heart);
  }
}

function updateDots() {
  dots.forEach((dot, index) => dot.classList.toggle("filled", index < pin.length));
  $("#pinDots").setAttribute("aria-label", `تم إدخال ${pin.length} من 6 أرقام`);
}

function resetWrongPin() {
  lockError.textContent = "الرمز مش صح.. حاولي تاني ❤️";
  lockCard.classList.remove("shake");
  void lockCard.offsetWidth;
  lockCard.classList.add("shake");
  pin = "";
  updateDots();
}

async function unlock() {
  if (unlocked) return;
  unlocked = true;
  lockError.textContent = "";
  lockIcon.classList.add("unlocked");
  music.play().catch(() => soundToggle.classList.add("muted"));
  soundToggle.classList.remove("is-hidden");
  await sleep(800);
  lockScreen.classList.add("fade-out");
  await sleep(750);
  lockScreen.classList.add("is-hidden");
  letterScreen.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
  await sleep(450);
  typeLetter();
}

$("#keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || unlocked) return;
  if (button.dataset.action === "delete") pin = pin.slice(0, -1);
  else if (button.dataset.digit && pin.length < 6) pin += button.dataset.digit;
  lockError.textContent = "";
  updateDots();
  if (pin.length === 6) pin === CONFIG.password ? unlock() : resetWrongPin();
});

soundToggle.addEventListener("click", () => {
  music.muted = !music.muted;
  soundToggle.classList.toggle("muted", music.muted);
  soundToggle.setAttribute("aria-label", music.muted ? "تشغيل الصوت" : "كتم الصوت");
  soundToggle.title = music.muted ? "تشغيل الصوت" : "كتم الصوت";
  if (!music.muted && music.paused) music.play().catch(() => {});
});

async function typeLetter() {
  const output = $("#typedLetter");
  const cursor = $("#typingCursor");
  for (const char of ROMANTIC_LETTER) {
    output.textContent += char;
    if (char !== " ") await sleep(char === "\n" ? CONFIG.typingSpeed * 2 : CONFIG.typingSpeed);
    const bottom = document.documentElement.scrollHeight - window.innerHeight;
    if (bottom > window.scrollY + 100) window.scrollTo({ top: bottom, behavior: "smooth" });
  }
  cursor.classList.add("is-hidden");
  await sleep(1000);
  $("#enterMindButton").classList.remove("is-hidden");
  $("#enterMindButton").scrollIntoView({ behavior: "smooth", block: "center" });
}

$("#enterMindButton").addEventListener("click", async () => {
  letterScreen.classList.add("fade-out");
  await sleep(750);
  letterScreen.classList.add("is-hidden");
  chatScreen.classList.remove("is-hidden");
  document.body.style.overflow = "hidden";
  startChat();
});

function getTime(offsetMinutes) {
  return new Intl.DateTimeFormat("ar-EG", { hour: "numeric", minute: "2-digit" }).format(new Date(Date.now() + offsetMinutes * 60000));
}

function scrollChat() {
  const chat = $("#chatMessages");
  requestAnimationFrame(() => chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" }));
}

async function showTyping() {
  const indicator = $("#typingIndicator");
  indicator.classList.remove("is-hidden");
  scrollChat();
  await sleep(850);
  indicator.classList.add("is-hidden");
}

async function startChat() {
  const messagesHost = $("#chatMessages");
  for (let index = 0; index < CHAT_MESSAGES.length; index += 1) {
    const item = CHAT_MESSAGES[index];
    await sleep(item.delay ?? CONFIG.messageDelay);
    if (item.typing) await showTyping();
    const bubble = document.createElement("div");
    bubble.className = `message ${item.sender === "aboud" ? "sent" : "received"}`;
    const author = document.createElement("span");
    author.className = "message-author";
    author.textContent = item.name;
    const body = document.createElement("div");
    body.textContent = item.text;
    const time = document.createElement("time");
    time.className = "message-time";
    time.textContent = getTime(index);
    bubble.append(author, body, time);
    messagesHost.appendChild(bubble);
    scrollChat();
  }
  await sleep(2000);
  $("#whatsappArea").classList.remove("is-hidden");
  scrollChat();
}

$("#whatsappButton").addEventListener("click", () => {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

$("#profileImage").addEventListener("error", (event) => { event.currentTarget.style.display = "none"; });
createHearts();
