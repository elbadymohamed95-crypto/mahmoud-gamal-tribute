const nextButton = document.getElementById("nextButton");
const soundButton = document.getElementById("soundButton");
const soundLabel = document.getElementById("soundLabel");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const finalScreen = document.getElementById("finalScreen");
const studentPhoto = document.getElementById("studentPhoto");
const tributeScreen = document.getElementById("tributeScreen");
const scene = document.getElementById("scene");
const voiceButton = document.getElementById("voiceButton");
const voiceLabel = document.getElementById("voiceLabel");
let audioContext = null;
let ambientNodes = null;

const typedMessage = document.getElementById("typedMessage");
const tributeText =
`حضرتك من الناس اللي الواحد بيكون فخور إنه اتعلم على إيديها ❤️

مش مجرد مدرس بيشرح درس ويمشي، لكن حضرتك بتسيب أثر حلو في نفوسنا،
وبتخلينا نحب المادة ونستنى حصتك.
أسلوبك وذوقك وصبرك معانا بيخلونا نحترمك ونقدّرك أكتر كل يوم.

شكرًا على تعبك ومجهودك معانا،
وعلى كل مرة حاولت تفهمنا فيها،
وعلى كل كلمة شجعتنا بيها.

حضرتك مش بس مستر بنحضر عنده،
حضرتك شخص بنحترمه وبنحبه
وبنتمنى نكون سبب في فخرك بينا.`;

function startTypewriter() {
  let index = 0;
  const speed = 28;
  typedMessage.textContent = "";
  const timer = window.setInterval(() => {
    typedMessage.textContent += tributeText[index] || "";
    index += 1;
    if (index >= tributeText.length) {
      window.clearInterval(timer);
      typedMessage.classList.add("done");
    }
  }, speed);
}

nextButton.addEventListener("click", () => {
  finalScreen.showModal();
});

const memoryPage = document.getElementById("memoryPage");
const memoryPageImage = document.getElementById("memoryPageImage");
const memoryPageNumber = document.getElementById("memoryPageNumber");
const memoryPageTitle = document.getElementById("memoryPageTitle");
const memoryPageCaption = document.getElementById("memoryPageCaption");

const memoryDetails = [
  {
    title: "لحظة نتذكرها بفخر",
    caption: "صورة تجمعنا مع الأستاذ محمود جمال في ذكرى جميلة من رحلة التعلم والتقدير."
  },
  {
    title: "تقدير يستحق من القلب",
    caption: "لحظة بسيطة، لكنها تحمل معنى كبيرًا ويومًا لن ننسيه."
  },
  {
    title: "ذكريات تصنعها المحبة",
    caption: "كل صورة فيها اهتمام، ودعم، وتشجيع كان له أثر حقيقي فينا."
  },
  {
    title: "فخورون بأننا اتعلمنا منك",
    caption: "ذكرى سنبقى نفتخر بها ونحكيها بكل امتنان واحترام."
  }
];

function openMemory(index) {
  const detail = memoryDetails[index];
  const image = document.querySelectorAll(".memory-shot")[index].dataset.image;
  memoryPageNumber.textContent = `ذكرى ${index + 1}`;
  memoryPageTitle.textContent = detail.title;
  memoryPageCaption.textContent = detail.caption;
  memoryPageImage.src = image;
  memoryPage.showModal();
  history.replaceState(null, "", `#memory-${index + 1}`);
}

document.querySelectorAll(".memory-shot").forEach((button, index) => {
  button.addEventListener("click", () => {
    openMemory(index);
  });
});

document.getElementById("closeLightbox").addEventListener("click", () => lightbox.close());
document.getElementById("closeMemoryPage").addEventListener("click", () => {
  memoryPage.close();
  history.replaceState(null, "", "#memories");
});
document.getElementById("closeFinal").addEventListener("click", () => finalScreen.close());

document.getElementById("continueButton").addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  voiceButton.classList.remove("speaking");
  voiceLabel.textContent = "تشغيل الرسالة بالصوت";
  tributeScreen.hidden = true;
  scene.hidden = false;
});

voiceButton.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    voiceLabel.textContent = "الصوت غير متاح في المتصفح";
    return;
  }

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    voiceButton.classList.remove("speaking");
    voiceLabel.textContent = "تشغيل الرسالة بالصوت";
    return;
  }

  const messageText = [
    "بجد يا مستر.",
    "حضرتك من الناس اللي الواحد بيكون فخور إنه اتعلم على إيديها.",
    "مش مجرد مدرس بيشرح درس ويمشي، لكن حضرتك بتسيب أثر حلو في نفوسنا، وبتخلينا نحب المادة ونستنى حصتك.",
    "أسلوبك وذوقك وصبرك معانا بيخلونا نحترمك ونقدّرك أكتر كل يوم.",
    "شكرًا على تعبك ومجهودك معانا، وعلى كل مرة حاولت تفهمنا فيها، وعلى كل كلمة شجعتنا بيها.",
    "ربنا يبارك في حضرتك ويديك الصحة وراحة البال، ويفضل دايمًا ليك مكانة مميزة في قلوبنا.",
    "حضرتك مش بس مستر بنحضر عنده، حضرتك شخص بنحترمه وبنحبه وبنتمنى نكون سبب في فخرك بينا.",
  ].join(" ");

  const utterance = new SpeechSynthesisUtterance(messageText);
  utterance.lang = "ar-EG";
  utterance.rate = 0.88;
  utterance.pitch = 1;

  const arabicVoice = window.speechSynthesis
    .getVoices()
    .find(voice => voice.lang && voice.lang.toLowerCase().startsWith("ar"));
  if (arabicVoice) utterance.voice = arabicVoice;

  utterance.onend = () => {
    voiceButton.classList.remove("speaking");
    voiceLabel.textContent = "تشغيل الرسالة بالصوت";
  };

  voiceButton.classList.add("speaking");
  voiceLabel.textContent = "جاري قراءة الرسالة...";
  window.speechSynthesis.speak(utterance);
});

fetch("assets/student.jpg")
  .then(response => {
    if (!response.ok) return;
    const image = document.createElement("img");
    image.src = "assets/student.jpg";
    image.alt = "محمد البادي";
    studentPhoto.replaceChildren(image);
  })
  .catch(() => {});

soundButton.addEventListener("click", () => {
  if (ambientNodes) {
    stopAmbient();
  } else {
    startAmbient();
  }
});

function startAmbient() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  const master = audioContext.createGain();
  master.gain.value = 0.035;
  master.connect(audioContext.destination);

  const notes = [220, 277.18, 329.63];
  const oscillators = notes.map((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? 0.28 : 0.12;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    return oscillator;
  });

  ambientNodes = { oscillators, master };
  soundButton.classList.add("playing");
  soundLabel.textContent = "تشغيل";
}

function stopAmbient() {
  ambientNodes.oscillators.forEach(oscillator => oscillator.stop());
  ambientNodes.master.disconnect();
  ambientNodes = null;
  soundButton.classList.remove("playing");
  soundLabel.textContent = "الموسيقى";
}

function createSnow() {
  const snow = document.getElementById("snow");
  for (let index = 0; index < 45; index += 1) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = index % 4 === 0 ? "❄" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${8 + Math.random() * 10}px`;
    flake.style.opacity = `${0.35 + Math.random() * 0.55}`;
    flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    flake.style.animationDuration = `${7 + Math.random() * 10}s`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    snow.appendChild(flake);
  }
}

createSnow();
window.setTimeout(startTypewriter, 350);
