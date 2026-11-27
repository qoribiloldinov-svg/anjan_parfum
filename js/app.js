// META IT SCHOOL - Asosiy JavaScript Mantig'i

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialise Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Render Courses
  initCourses();

  // 3. Render Mentors
  initMentors();

  // 4. Render Reviews
  initReviews();

  // 5. Render FAQs
  initFAQs();

  // 6. Interactive Quiz Setup
  initQuiz();

  // 7. Salary & ROI Calculator
  initCalculator();

  // 8. Contact / Enrollment Form
  initForm();

  // 9. Scroll Progress & Navigation
  initScrollAndNav();
});

// --- KURSALARNI CHIQARISH VA FILTERLASH ---
let currentCategory = "all";

function initCourses() {
  const container = document.getElementById("courses-grid");
  const filterButtons = document.querySelectorAll(".course-filter-btn");

  function render(category = "all") {
    if (!container) return;
    
    const filtered = category === "all" 
      ? COURSES_DATA 
      : COURSES_DATA.filter(c => c.category === category);

    container.innerHTML = filtered.map(course => `
      <div class="card-hover glass-panel rounded-2xl p-6 flex flex-col justify-between border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 relative group overflow-hidden">
        <!-- Ambient glow on hover -->
        <div class="absolute -right-20 -top-20 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/20 transition-all"></div>

        <div>
          <!-- Header: Category & Badge -->
          <div class="flex items-center justify-between gap-2 mb-4">
            <span class="text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/60 border border-indigo-800/50 px-3 py-1 rounded-full">
              ${course.categoryLabel}
            </span>
            <span class="text-xs font-medium px-2.5 py-0.5 rounded-full border ${course.badgeColor}">
              ${course.badge}
            </span>
          </div>

          <!-- Title & Subtitle -->
          <h3 class="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
            ${course.title}
          </h3>
          <p class="text-slate-400 text-sm line-clamp-2 mb-4 leading-relaxed">
            ${course.description}
          </p>

          <!-- Badges / Info Grid -->
          <div class="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-5 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
            <div class="flex items-center gap-1.5">
              <i data-lucide="clock" class="w-3.5 h-3.5 text-indigo-400"></i>
              <span>Davomiyligi: <strong class="text-white">${course.duration}</strong></span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="monitor" class="w-3.5 h-3.5 text-cyan-400"></i>
              <span>Format: <strong class="text-white">${course.format}</strong></span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="bar-chart-2" class="w-3.5 h-3.5 text-amber-400"></i>
              <span>Daraja: <strong class="text-white">${course.level.split(" ")[0]}</strong></span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="star" class="w-3.5 h-3.5 text-yellow-400 fill-yellow-400"></i>
              <span>Reyting: <strong class="text-white">${course.rating} (${course.studentsCount})</strong></span>
            </div>
          </div>

          <!-- Technologies tags -->
          <div class="flex flex-wrap gap-1.5 mb-6">
            ${course.techs.slice(0, 5).map(tech => `
              <span class="text-[11px] font-mono text-slate-300 bg-slate-800/80 px-2 py-0.5 rounded-md border border-slate-700/60">
                ${tech}
              </span>
            `).join('')}
            ${course.techs.length > 5 ? `<span class="text-[11px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded-md border border-indigo-800/30">+${course.techs.length - 5}</span>` : ''}
          </div>
        </div>

        <!-- Footer: Pricing & Action Buttons -->
        <div class="pt-4 border-t border-slate-800/80 mt-2">
          <div class="flex items-baseline justify-between mb-4">
            <div>
              <span class="text-xs text-slate-400 block">Oylik to'lov:</span>
              <span class="text-lg font-bold text-white">${course.discountPrice}</span>
              <span class="text-xs text-slate-500 line-through ml-1">${course.price}</span>
            </div>
            <span class="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded">
              -15% chegirma
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button onclick="openCourseModal('${course.id}')" class="w-full text-center py-2.5 px-3 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 transition-all">
              Dastur bilan tanishish
            </button>
            <button onclick="enrollInCourse('${course.id}', '${course.title}')" class="w-full text-center py-2.5 px-3 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-1">
              <span>Yozilish</span>
              <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
  }

  // Filter click handlers
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => {
        b.classList.remove("bg-indigo-600", "text-white", "shadow-indigo-600/30");
        b.classList.add("bg-slate-900/80", "text-slate-400", "border-slate-800");
      });
      btn.classList.add("bg-indigo-600", "text-white", "shadow-indigo-600/30");
      btn.classList.remove("bg-slate-900/80", "text-slate-400", "border-slate-800");

      const cat = btn.getAttribute("data-category");
      render(cat);
    });
  });

  render("all");
}

// --- KURS MODALI (BATAFSIL DASTUR & SILLABUS) ---
window.openCourseModal = function(courseId) {
  const course = COURSES_DATA.find(c => c.id === courseId);
  if (!course) return;

  const modal = document.getElementById("course-modal");
  const modalContent = document.getElementById("course-modal-body");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <!-- Modal Header -->
    <div class="flex items-start justify-between pb-4 border-b border-slate-800">
      <div>
        <div class="flex items-center gap-2 mb-2">
          <span class="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800/60 px-2.5 py-0.5 rounded-full">
            ${course.categoryLabel}
          </span>
          <span class="text-xs px-2.5 py-0.5 rounded-full border ${course.badgeColor}">
            ${course.badge}
          </span>
        </div>
        <h2 class="text-2xl lg:text-3xl font-extrabold text-white">${course.title}</h2>
        <p class="text-slate-400 text-sm mt-1">${course.subtitle}</p>
      </div>
      <button onclick="closeCourseModal()" class="text-slate-400 hover:text-white p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 transition-colors">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
      <div class="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-center">
        <span class="text-xs text-slate-400 block mb-1">Davomiyligi</span>
        <span class="text-base font-bold text-white">${course.duration}</span>
      </div>
      <div class="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-center">
        <span class="text-xs text-slate-400 block mb-1">Darslar jadvali</span>
        <span class="text-xs font-semibold text-white">Haftada 3 kun / 2 soat</span>
      </div>
      <div class="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-center">
        <span class="text-xs text-slate-400 block mb-1">Junior Maosh</span>
        <span class="text-base font-bold text-emerald-400">${course.salaryJunior}</span>
      </div>
      <div class="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-center">
        <span class="text-xs text-slate-400 block mb-1">Middle Maosh</span>
        <span class="text-base font-bold text-cyan-400">${course.salaryMiddle}</span>
      </div>
    </div>

    <!-- Technologies Grid -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
        <i data-lucide="layers" class="w-4 h-4 text-indigo-400"></i>
        O'rganiladigan texnologiyalar
      </h4>
      <div class="flex flex-wrap gap-2">
        ${course.techs.map(t => `
          <span class="px-3 py-1 bg-slate-800/90 text-indigo-300 border border-slate-700/80 text-xs font-mono font-medium rounded-lg">
            ${t}
          </span>
        `).join('')}
      </div>
    </div>

    <!-- Syllabus Modules Accordion -->
    <div class="mb-6">
      <h4 class="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
        <i data-lucide="book-open" class="w-4 h-4 text-cyan-400"></i>
        Kursning batafsil o'quv dasturi (Sillabus)
      </h4>
      <div class="space-y-3">
        ${course.syllabus.map((s, idx) => `
          <div class="bg-slate-900/70 border border-slate-800 rounded-xl overflow-hidden">
            <button onclick="toggleModule(${idx})" class="w-full flex items-center justify-between p-3.5 text-left hover:bg-slate-800/40 transition-colors">
              <div class="flex items-center gap-3">
                <span class="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 font-bold text-xs flex items-center justify-center border border-indigo-500/30">
                  ${idx + 1}
                </span>
                <div>
                  <span class="text-xs text-indigo-400 font-semibold block">${s.module}</span>
                  <span class="text-sm font-bold text-white">${s.title}</span>
                </div>
              </div>
              <i data-lucide="chevron-down" id="module-chevron-${idx}" class="w-4 h-4 text-slate-400 transition-transform duration-200"></i>
            </button>
            <div id="module-body-${idx}" class="px-4 pb-3 pt-1 border-t border-slate-800/60 ${idx === 0 ? '' : 'hidden'}">
              <ul class="space-y-1.5 text-xs text-slate-300 mt-2">
                ${s.topics.map(t => `
                  <li class="flex items-start gap-2">
                    <i data-lucide="check-circle" class="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5"></i>
                    <span>${t}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Real Projects built -->
    <div class="mb-6 bg-slate-900/60 border border-slate-800/90 rounded-2xl p-4">
      <h4 class="text-sm font-semibold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
        <i data-lucide="folder-check" class="w-4 h-4 text-emerald-400"></i>
        Kurs davomida yaratiladigan amaliy loyihalar:
      </h4>
      <div class="grid sm:grid-cols-2 gap-2 text-xs text-slate-300">
        ${course.projects.map(p => `
          <div class="flex items-start gap-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
            <span class="text-emerald-400 font-bold">✓</span>
            <span>${p}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Modal Footer Call To Action -->
    <div class="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <span class="text-xs text-slate-400 block">Kurs to'lovi (oylik):</span>
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-black text-white">${course.discountPrice}</span>
          <span class="text-sm text-slate-500 line-through">${course.price}</span>
        </div>
      </div>
      <div class="flex gap-3 w-full sm:w-auto">
        <button onclick="closeCourseModal()" class="w-1/2 sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors">
          Yopish
        </button>
        <button onclick="enrollInCourse('${course.id}', '${course.title}')" class="w-1/2 sm:w-auto px-6 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2">
          <span>Ariza qoldirish</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  if (window.lucide) lucide.createIcons();
};

window.toggleModule = function(idx) {
  const body = document.getElementById(`module-body-${idx}`);
  const chevron = document.getElementById(`module-chevron-${idx}`);
  if (!body) return;

  if (body.classList.contains("hidden")) {
    body.classList.remove("hidden");
    if (chevron) chevron.classList.add("rotate-180");
  } else {
    body.classList.add("hidden");
    if (chevron) chevron.classList.remove("rotate-180");
  }
};

window.closeCourseModal = function() {
  const modal = document.getElementById("course-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
};

window.enrollInCourse = function(courseId, courseTitle) {
  closeCourseModal();
  const selectElem = document.getElementById("form-course");
  if (selectElem) {
    selectElem.value = courseId;
  }
  const formSection = document.getElementById("contact");
  if (formSection) {
    formSection.scrollIntoView({ behavior: "smooth" });
  }
};

// --- MENTORLARNI CHIQARISH ---
function initMentors() {
  const container = document.getElementById("mentors-grid");
  if (!container) return;

  container.innerHTML = MENTORS_DATA.map(mentor => `
    <div class="card-hover glass-panel rounded-2xl p-6 border border-slate-800 text-center relative group overflow-hidden">
      <div class="w-24 h-24 mx-auto rounded-2xl overflow-hidden mb-4 border-2 border-indigo-500/40 relative shadow-lg shadow-indigo-500/10">
        <img src="${mentor.image}" alt="${mentor.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
      </div>
      <h3 class="text-lg font-bold text-white mb-0.5">${mentor.name}</h3>
      <p class="text-xs font-semibold text-indigo-400 mb-1">${mentor.role}</p>
      <p class="text-xs text-slate-400 mb-3">${mentor.company}</p>

      <span class="inline-block text-[11px] font-medium text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2.5 py-0.5 rounded-full mb-3">
        ${mentor.experience}
      </span>

      <p class="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
        ${mentor.bio}
      </p>

      <div class="flex flex-wrap justify-center gap-1">
        ${mentor.skills.map(s => `
          <span class="text-[10px] font-mono bg-slate-800/90 text-slate-300 px-2 py-0.5 rounded border border-slate-700/60">
            ${s}
          </span>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// --- BITIRUVCHILAR FIKRLARI ---
function initReviews() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;

  container.innerHTML = REVIEWS_DATA.map(review => `
    <div class="card-hover glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
      <div>
        <div class="flex items-center gap-1 text-yellow-400 mb-4">
          ${[...Array(5)].map(() => `<i data-lucide="star" class="w-4 h-4 fill-yellow-400"></i>`).join('')}
        </div>
        <p class="text-slate-300 text-sm italic mb-6 leading-relaxed">
          "${review.text}"
        </p>
      </div>

      <div class="flex items-center justify-between pt-4 border-t border-slate-800">
        <div class="flex items-center gap-3">
          <img src="${review.avatar}" alt="${review.name}" class="w-10 h-10 rounded-full object-cover border border-indigo-500/40">
          <div>
            <h4 class="text-sm font-bold text-white">${review.name}</h4>
            <p class="text-xs text-indigo-400 font-medium">${review.role}</p>
          </div>
        </div>
        <span class="text-xs font-semibold text-emerald-400 bg-emerald-950/50 border border-emerald-800/40 px-2.5 py-1 rounded-lg">
          ${review.salary}
        </span>
      </div>
    </div>
  `).join('');
}

// --- FAQ AKKORDEON ---
function initFAQs() {
  const container = document.getElementById("faq-accordion");
  if (!container) return;

  container.innerHTML = FAQS_DATA.map((faq, idx) => `
    <div class="glass-panel border border-slate-800 rounded-2xl overflow-hidden transition-all duration-200">
      <button onclick="toggleFAQ(${idx})" class="w-full flex items-center justify-between p-5 text-left hover:bg-slate-800/30 transition-colors">
        <span class="text-base font-semibold text-white pr-4">${faq.q}</span>
        <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
          <i data-lucide="chevron-down" id="faq-chevron-${idx}" class="w-4 h-4 text-indigo-400 transition-transform duration-200"></i>
        </div>
      </button>
      <div id="faq-answer-${idx}" class="px-5 pb-5 pt-0 text-slate-300 text-sm leading-relaxed hidden">
        <p class="border-t border-slate-800/80 pt-3">${faq.a}</p>
      </div>
    </div>
  `).join('');
}

window.toggleFAQ = function(idx) {
  const ans = document.getElementById(`faq-answer-${idx}`);
  const chevron = document.getElementById(`faq-chevron-${idx}`);
  if (!ans) return;

  if (ans.classList.contains("hidden")) {
    ans.classList.remove("hidden");
    if (chevron) chevron.classList.add("rotate-180");
  } else {
    ans.classList.add("hidden");
    if (chevron) chevron.classList.remove("rotate-180");
  }
};

// --- INTERAKTIV TEST (QUIZ) ---
let quizStep = 0;
let userAnswers = [];

function initQuiz() {
  const quizBox = document.getElementById("quiz-container");
  if (!quizBox) return;

  renderQuizStep();
}

function renderQuizStep() {
  const quizBox = document.getElementById("quiz-container");
  if (!quizBox) return;

  if (quizStep >= QUIZ_QUESTIONS.length) {
    // Show result!
    showQuizResult();
    return;
  }

  const q = QUIZ_QUESTIONS[quizStep];
  quizBox.innerHTML = `
    <div class="mb-4 flex items-center justify-between">
      <span class="text-xs font-bold text-indigo-400 tracking-wider uppercase">Savol ${quizStep + 1} / ${QUIZ_QUESTIONS.length}</span>
      <div class="flex gap-1.5">
        ${QUIZ_QUESTIONS.map((_, i) => `
          <div class="w-6 h-1.5 rounded-full ${i <= quizStep ? 'bg-indigo-500' : 'bg-slate-700'}"></div>
        `).join('')}
      </div>
    </div>

    <h3 class="text-xl sm:text-2xl font-bold text-white mb-6">${q.question}</h3>

    <div class="space-y-3">
      ${q.options.map((opt, i) => `
        <button onclick="chooseQuizOption('${opt.category}')" class="w-full text-left p-4 rounded-xl glass-panel border border-slate-800 hover:border-indigo-500/60 hover:bg-slate-800/60 transition-all flex items-center gap-3 group">
          <span class="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs flex items-center justify-center border border-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            ${String.fromCharCode(65 + i)}
          </span>
          <span class="text-sm text-slate-200 font-medium group-hover:text-white transition-colors">${opt.text}</span>
        </button>
      `).join('')}
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

window.chooseQuizOption = function(category) {
  userAnswers.push(category);
  quizStep++;
  renderQuizStep();
};

function showQuizResult() {
  const quizBox = document.getElementById("quiz-container");
  if (!quizBox) return;

  // Find most frequent category
  const counts = {};
  userAnswers.forEach(cat => counts[cat] = (counts[cat] || 0) + 1);
  const bestCategory = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

  // Match course
  const matchedCourse = COURSES_DATA.find(c => c.category === bestCategory) || COURSES_DATA[0];

  quizBox.innerHTML = `
    <div class="text-center py-4">
      <div class="w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 mx-auto flex items-center justify-center mb-4">
        <i data-lucide="award" class="w-8 h-8"></i>
      </div>
      <span class="text-xs font-bold text-emerald-400 tracking-wider uppercase block mb-1">Tabriklaymiz! Siz uchun eng mos yo'nalish:</span>
      <h3 class="text-2xl sm:text-3xl font-extrabold text-white mb-2">${matchedCourse.title}</h3>
      <p class="text-slate-300 text-sm max-w-lg mx-auto mb-6">${matchedCourse.description}</p>

      <div class="glass-panel border border-slate-800 rounded-xl p-4 max-w-md mx-auto mb-6 text-left grid grid-cols-2 gap-3 text-xs">
        <div>
          <span class="text-slate-400 block">Kutilayotgan oylik maosh:</span>
          <span class="text-base font-bold text-emerald-400">${matchedCourse.salaryJunior}</span>
        </div>
        <div>
          <span class="text-slate-400 block">O'qish muddati:</span>
          <span class="text-base font-bold text-white">${matchedCourse.duration}</span>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <button onclick="resetQuiz()" class="px-5 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors">
          Qayta topshirish
        </button>
        <button onclick="enrollInCourse('${matchedCourse.id}', '${matchedCourse.title}')" class="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2">
          <span>Ushbu kursga yozilish</span>
          <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

window.resetQuiz = function() {
  quizStep = 0;
  userAnswers = [];
  renderQuizStep();
};

// --- KALKULYATOR (MAOSH VA ROI) ---
function initCalculator() {
  const selectCourse = document.getElementById("calc-course");
  const selectLevel = document.getElementById("calc-level");
  const resultSalary = document.getElementById("calc-result-salary");
  const resultDuration = document.getElementById("calc-result-duration");
  const resultRoi = document.getElementById("calc-result-roi");

  if (!selectCourse || !selectLevel || !resultSalary) return;

  // Populate course dropdown
  selectCourse.innerHTML = COURSES_DATA.map(c => `
    <option value="${c.id}">${c.title}</option>
  `).join('');

  function updateCalc() {
    const course = COURSES_DATA.find(c => c.id === selectCourse.value) || COURSES_DATA[0];
    const level = selectLevel.value; // "junior" or "middle"

    if (level === "junior") {
      resultSalary.textContent = course.salaryJunior;
      resultDuration.textContent = `${course.duration} kurs + 1-2 oy amaliyot`;
      resultRoi.textContent = "1.5 - 2 oyda kurs xarajatini to'liq qoplaydi";
    } else {
      resultSalary.textContent = course.salaryMiddle;
      resultDuration.textContent = `${course.duration} kurs + 1.5-2 yil ish tajribasi`;
      resultRoi.textContent = "Barqaror yuqori daromad va xalqaro remote imkoniyat";
    }
  }

  selectCourse.addEventListener("change", updateCalc);
  selectLevel.addEventListener("change", updateCalc);
  updateCalc();
}

// --- ARIZA QOLDIRISH FORMASI ---
function initForm() {
  const form = document.getElementById("enrollment-form");
  const courseSelect = document.getElementById("form-course");
  const phoneInput = document.getElementById("form-phone");

  if (courseSelect) {
    courseSelect.innerHTML = `
      <option value="">Kursni tanlang...</option>
      ${COURSES_DATA.map(c => `<option value="${c.id}">${c.title} (${c.duration})</option>`).join('')}
    `;
  }

  // Format phone number (+998 __ ___-__-__)
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let val = e.target.value.replace(/\D/g, "");
      if (!val.startsWith("998")) {
        val = "998" + val;
      }
      val = val.substring(0, 12); // 998 + 9 digits

      let formatted = "+998";
      if (val.length > 3) formatted += " (" + val.substring(3, 5);
      if (val.length >= 5) formatted += ") " + val.substring(5, 8);
      if (val.length >= 8) formatted += "-" + val.substring(8, 10);
      if (val.length >= 10) formatted += "-" + val.substring(10, 12);

      e.target.value = formatted;
    });

    phoneInput.addEventListener("focus", (e) => {
      if (!e.target.value) e.target.value = "+998 (";
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("form-name").value.trim();
      const phone = document.getElementById("form-phone").value.trim();
      const courseId = document.getElementById("form-course").value;
      const format = document.querySelector('input[name="format"]:checked')?.value || "Offline";
      const timePref = document.getElementById("form-time")?.value || "Kechki (19:00 - 21:00)";

      if (!name || phone.length < 18 || !courseId) {
        alert("Iltimos, ismingiz, to'liq telefon raqamingiz va kerakli kursni tanlang!");
        return;
      }

      const selectedCourse = COURSES_DATA.find(c => c.id === courseId);
      const courseName = selectedCourse ? selectedCourse.title : "Tanlanmagan";

      // Show success modal
      showSuccessModal({
        name,
        phone,
        courseName,
        format,
        timePref
      });

      form.reset();
    });
  }
}

function showSuccessModal(data) {
  const modal = document.getElementById("success-modal");
  const detailsBox = document.getElementById("success-modal-details");
  if (!modal || !detailsBox) return;

  detailsBox.innerHTML = `
    <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2 text-xs text-left mb-4">
      <div class="flex justify-between">
        <span class="text-slate-400">O'quvchi:</span>
        <span class="font-bold text-white">${data.name}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Telefon:</span>
        <span class="font-bold text-indigo-400">${data.phone}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Tanlangan kurs:</span>
        <span class="font-bold text-cyan-400">${data.courseName}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">O'qish shakli:</span>
        <span class="font-bold text-emerald-400">${data.format}</span>
      </div>
      <div class="flex justify-between">
        <span class="text-slate-400">Ma'qul vaqt:</span>
        <span class="font-bold text-white">${data.timePref}</span>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  if (window.lucide) lucide.createIcons();
}

window.closeSuccessModal = function() {
  const modal = document.getElementById("success-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
};

// --- SCROLL, NAV & BACK TO TOP ---
function initScrollAndNav() {
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.remove("opacity-0", "pointer-events-none");
        backToTopBtn.classList.add("opacity-100");
      } else {
        backToTopBtn.classList.add("opacity-0", "pointer-events-none");
        backToTopBtn.classList.remove("opacity-100");
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    const links = mobileMenu.querySelectorAll("a");
    links.forEach(l => {
      l.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }
}
