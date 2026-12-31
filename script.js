const openButton = document.getElementById("open-letter");
const intro = document.getElementById("intro");
const letterSection = document.getElementById("letter-section");
const backButton = document.getElementById("back-to-top");
const chapters = [...document.querySelectorAll(".letter-chapter")];
const previousButton = document.getElementById("chapter-prev");
const nextButton = document.getElementById("chapter-next");
const chapterDots = [...document.querySelectorAll(".chapter-dot")];
const chapterCount = document.getElementById("chapter-count");
const progressPercent = document.getElementById("progress-percent");
const progressFill = document.getElementById("progress-fill");
const chapterHint = document.getElementById("chapter-hint");
let opening = false;
let currentChapter = 0;

function showChapter(index) {
  currentChapter = Math.max(0, Math.min(index, chapters.length - 1));
  chapters.forEach((chapter, i) => {
    const active = i === currentChapter;
    chapter.hidden = !active;
    chapter.classList.toggle("is-active", active);
  });

  const number = String(currentChapter + 1).padStart(2, "0");
  const percent = Math.round(((currentChapter + 1) / chapters.length) * 100);
  chapterCount.textContent = `CHAPTER ${number} OF ${String(chapters.length).padStart(2, "0")}`;
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  previousButton.disabled = currentChapter === 0;
  nextButton.textContent = currentChapter === chapters.length - 1 ? "Read again ↻" : "Continue →";
  chapterHint.textContent = currentChapter === chapters.length - 1
    ? "Four years behind us. A whole future ahead. ♡"
    : "Take your time. This letter is for you.";

  chapterDots.forEach((dot, i) => {
    dot.classList.toggle("is-current", i === currentChapter);
    if (i === currentChapter) dot.setAttribute("aria-current", "step");
    else dot.removeAttribute("aria-current");
  });
}

openButton.addEventListener("click", () => {
  if (opening) return;
  opening = true;
  intro.classList.add("is-opening");
  openButton.setAttribute("aria-label", "Opening your letter");
  window.setTimeout(() => {
    intro.hidden = true;
    letterSection.hidden = false;
    showChapter(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const shell = letterSection.querySelector(".letter-shell");
    shell.setAttribute("tabindex", "-1");
    shell.focus({ preventScroll: true });
    opening = false;
  }, 950);
});

previousButton.addEventListener("click", () => showChapter(currentChapter - 1));
nextButton.addEventListener("click", () => {
  if (currentChapter === chapters.length - 1) showChapter(0);
  else showChapter(currentChapter + 1);
  window.scrollTo({ top: 0, behavior: "smooth" });
});
chapterDots.forEach(dot => dot.addEventListener("click", () => {
  showChapter(Number(dot.dataset.go));
  window.scrollTo({ top: 0, behavior: "smooth" });
}));

backButton.addEventListener("click", () => {
  letterSection.hidden = true;
  intro.hidden = false;
  intro.classList.remove("is-opening");
  showChapter(0);
  window.scrollTo({ top: 0, behavior: "smooth" });
  openButton.removeAttribute("aria-label");
  openButton.focus({ preventScroll: true });
});
