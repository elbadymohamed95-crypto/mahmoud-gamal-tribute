const PASSWORD = "2027";
const lockForm = document.getElementById("lockForm");
const lockScreen = document.getElementById("lockScreen");
const memoryScreen = document.getElementById("memoryScreen");
const lockError = document.getElementById("lockError");
const passwordInput = document.getElementById("password");
const tributeSong = document.getElementById("tributeSong");
const nextButton = document.getElementById("nextButton");
const soundButton = document.getElementById("soundButton");
const soundLabel = document.getElementById("soundLabel");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const finalScreen = document.getElementById("finalScreen");
const studentPhoto = document.getElementById("studentPhoto");
const tributeScreen = document.getElementById("tributeScreen");
const scene = document.getElementById("scene");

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
  },
  {
    title: "تكريم يضاف لذكرياتنا",
    caption: "لحظة تقدير وفخر تحمل ذكرى جميلة مع الأستاذ محمود جمال."
  },
  {
    title: "مع الأستاذ محمود جمال",
    caption: "لحظة نحتفظ بها دائمًا، تجمعنا بفخرنا وأستاذنا الذي أثّر فينا."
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
  tributeScreen.hidden = true;
  scene.hidden = false;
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

lockForm.addEventListener("submit", event => {
  event.preventDefault();
  if (passwordInput.value === PASSWORD) {
    lockError.textContent = "";
    lockScreen.classList.remove("active");
    memoryScreen.classList.add("active");
    tributeSong.play().catch(() => {});
    window.setTimeout(startTypewriter, 350);
  } else {
    lockError.textContent = "كلمة السر غير صحيحة، حاول مرة أخرى.";
    passwordInput.select();
  }
});

soundButton.addEventListener("click", () => {
  if (tributeSong.paused) {
    tributeSong.play();
    soundButton.classList.add("playing");
    soundLabel.textContent = "تشغيل";
  } else {
    tributeSong.pause();
    soundButton.classList.remove("playing");
    soundLabel.textContent = "الموسيقى";
  }
});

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
