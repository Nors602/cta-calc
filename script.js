const STORAGE_KEY = 'cta_university_calculator_v1';
const LANGUAGE_STORAGE_KEY = 'cta_calculator_language';
const THEME_STORAGE_KEY = 'cta_calculator_theme';
const MAX_CREDIT_HOURS = 300;
const MAX_SEMESTER_HOURS = 36;

const EN_TRANSLATIONS = {
  'CRΛZY TECH ΛCΛDEMY | حاسبة العلامات والمعدل': 'CRΛZY TECH ΛCΛDEMY | Grade & GPA Calculator',
  'حاسبة العلامات الجامعية': 'University Grade Calculator',
  'حاسبة العلامات والمعدل': 'Grade & GPA Calculator',
  'توزيع العلامة:': 'Grade weighting:',
  'مشروع 30% / امتحان 70%': 'Project 30% / Exam 70%',
  'مشروع 25% / امتحان 75%': 'Project 25% / Exam 75%',
  'احسب علامة الامتحان اللازمة للنجاح، وتحقق من نتيجة المادة، واحسب معدلك.': 'Find the exam score needed to pass, check a course result, and calculate your GPA.',
  'علامة الامتحان المطلوبة': 'Required Exam Score',
  'نجاح المادة': 'Pass Calculator',
  'المعدل الفصلي والتراكمي': 'Semester & Cumulative GPA',
  'علامة الامتحان اللازمة للنجاح': 'Exam Score Needed to Pass',
  'أدخل علامة المشروع لمعرفة الحد الأدنى المطلوب في الامتحان.': 'Enter the project score to find the minimum exam score required.',
  'توزيع الدرجات': 'Grade weighting',
  'علامة المشروع': 'Project score',
  'مثال: 90': 'e.g. 90',
  'أدخل علامة المشروع لحساب النتيجة.': 'Enter the project score to calculate the result.',
  'نتيجة المادة': 'Course Result',
  'أدخل علامتي المشروع والامتحان لمعرفة النتيجة والتقدير.': 'Enter the project and exam scores to see the result and grade.',
  'علامة الامتحان': 'Exam score',
  'مثال: 48': 'e.g. 48',
  'أدخل علامتي المشروع والامتحان لحساب النتيجة.': 'Enter the project and exam scores to calculate the result.',
  'أضف مواد الفصل لحساب المعدل، مع توزيع علامتي المساعدة تلقائيًا على المواد المؤهلة.': 'Add this semester’s courses to calculate your GPA. Up to 2 assistance marks are distributed automatically across eligible courses.',
  'إضافة مادة': 'Add course',
  'مسح البيانات': 'Clear data',
  'المعدل التراكمي والساعات السابقة': 'Previous GPA & credit hours',
  'الساعات السابقة': 'Previous credit hours',
  'مثال: 60': 'e.g. 60',
  'المعدل التراكمي السابق (من 4)': 'Previous cumulative GPA (out of 4)',
  'مثال: 3.25': 'e.g. 3.25',
  'ملخص المعدل': 'GPA Summary',
  'مؤشر المعدل الفصلي': 'Semester GPA indicator',
  'نسبة المعدل الفصلي من 4': 'Semester GPA percentage out of 4',
  'قاعدة المساعدة': 'Assistance rule',
  'تُوزّع علامتا المساعدة تلقائيًا على المواد المؤهلة بحد أقصى علامتين في الفصل.': 'Up to 2 assistance marks are automatically distributed across eligible courses per semester.',
  'نسخ النتيجة': 'Copy results',
  'تثبيت التطبيق 📲': 'Install app 📲',
  'تثبيت التطبيق': 'Install app',
  'مُقدّم من فريق CRAZY TECH ACADEMY الطلابي': 'Presented by the CRAZY TECH ACADEMY student team',
  'مجتمعنا على واتساب': 'Our WhatsApp community',
  'للاقتراحات أو التواصل مع المطور': 'Suggestions or contact the developer',
  'سيتم حذف جميع البيانات المحفوظة. هل تريد المتابعة؟': 'All saved calculator data will be deleted. Do you want to continue?',
  'تعذّر حذف البيانات المحفوظة. حاول مرة أخرى.': 'Could not delete the saved data. Please try again.',
  'تفعيل الوضع النهاري': 'Switch to light mode',
  'تفعيل الوضع الليلي': 'Switch to dark mode',
  'التبديل إلى الإنجليزية': 'Switch to English',
  'التبديل إلى العربية': 'Switch to Arabic',
  'الوضع النهاري': 'Light mode',
  'الوضع الليلي': 'Dark mode',
  'العربية': 'Arabic',
  'اسم المادة': 'Course name',
  'مادة': 'Course',
  'المشروع': 'Project',
  'الامتحان': 'Exam',
  'الساعات': 'Credit hours',
  'العلامة النهائية': 'Final score',
  'مشروع + امتحان': 'Project + Exam',
  'علامة نهائية مباشرة': 'Direct final score',
  'حذف': 'Delete',
  'خطأ': 'Error',
  'خطأ في الإدخال': 'Invalid input',
  'بانتظار الإدخال': 'Waiting for input',
  'أدخل العلامات لحساب النتيجة.': 'Enter scores to calculate the result.',
  'ناجح': 'Passed',
  'ناجح بعد المساعدة': 'Passed with assistance',
  'ناجح بعد تطبيق المساعدة': 'Passed after assistance',
  'مؤهل للمساعدة': 'Eligible for assistance',
  'راسب': 'Failed',
  'راسب (استُنفد رصيد المساعدة)': 'Failed (assistance pool exhausted)',
  'العلامة بعد المساعدة:': 'Score after assistance:',
  'العلامة:': 'Score:',
  'أكثر من': 'More than',
  'المساعدة مطبّقة ✓': 'Assistance applied ✓',
  'تطبيق المساعدة': 'Apply assistance',
  'تأهلت عدة مواد تتجاوز رصيد المساعدة (علامتان). طُبقت على': 'Multiple courses exceeded the 2-mark assistance pool. Applied to',
  'ويمكنك اختيار مادة أخرى أدناه.': 'You can choose another course below.',
  'طُبقت المساعدة تلقائيًا على': 'Assistance was automatically applied to',
  'وطُبقت المساعدة تلقائيًا على': 'and assistance was automatically applied to',
  'لرفع العلامة إلى 60.': 'to raise the score to 60.',
  'العلامة 60 فأكثر.': 'A score of 60 or higher is a pass.',
  'ناجح. العلامة 60 فأكثر.': 'Passed. A score of 60 or higher.',
  'راسب: يجب ألا تقل علامتا المشروع والامتحان عن 40.': 'Failed: both project and exam scores must be at least 40.',
  'راسب: علامة المشروع أقل من 40.': 'Failed: the project score is below 40.',
  'راسب: علامة الامتحان أقل من 40.': 'Failed: the exam score is below 40.',
  'مؤهل للمساعدة؛ تُرفع العلامة إلى 60 ضمن رصيد علامتي مساعدة في الفصل.': 'Eligible for assistance; raised to 60 within a 2-mark semester allowance.',
  'راسب: العلامة النهائية أقل من 60.': 'Failed: the final score is below 60.',
  'غير مؤهل للنجاح': 'Not eligible to pass',
  'يكفي 40 في الامتحان للنجاح': 'A score of 40 on the exam is enough to pass',
  'العلامة المطلوبة للنجاح': 'Score required to pass',
  'مساهمة المشروع': 'Project contribution',
  'المجموع الدقيق': 'Exact total',
  'العلامة بعد الجبر': 'Rounded score',
  'التقدير': 'Grade',
  'نقاط (4.0)': 'GPA points (4.0)',
  'الحد الأدنى في الامتحان': 'Minimum exam score',
  'العلامة المطلوبة (بالعدد الصحيح)': 'Required score (whole number)',
  'وزن المشروع': 'Project weight',
  'والامتحان': 'and exam',
  'يجب أن تكون العلامة بين 0 و100.': 'The score must be between 0 and 100.',
  'يجب أن تتراوح العلامتان بين 0 و100.': 'Both scores must be between 0 and 100.',
  'يجب أن تتراوح علامتا المشروع والامتحان بين 0 و100.': 'Project and exam scores must be between 0 and 100.',
  'يجب أن يتراوح عدد ساعات المادة بين 3 و6 ساعات (عدد صحيح).': 'Course hours must be a whole number between 3 and 6.',
  'يجب أن تتراوح العلامة النهائية بين 0 و100.': 'The final score must be between 0 and 100.',
  'يجب أن يتراوح عدد الساعات السابقة بين 0 و300.': 'Previous credit hours must be between 0 and 300.',
  'يجب أن يتراوح المعدل السابق بين 0 و4.': 'The previous GPA must be between 0 and 4.',
  'يجب ألا يتجاوز مجموع ساعات الفصل 36 ساعة.': 'Semester credit hours cannot exceed 36.',
  'يجب ألا يتجاوز مجموع الساعات السابقة والفصلية 300 ساعة.': 'Previous and current semester credit hours cannot exceed 300.',
  'ملخص المعدل والعلامات': 'GPA and Grades Summary',
  'البيانات غير مكتملة': 'Incomplete data',
  'ساعات الفصل': 'Semester hours',
  'لا تُحتسب في المعدل': 'Not counted in GPA',
  'ساعات المواد الراسبة (غير محتسبة)': 'Failed-course hours (not counted)',
  'المعدل الفصلي (من 4)': 'Semester GPA (out of 4)',
  'المعدل الفصلي': 'Semester GPA',
  'الساعات التراكمية': 'Cumulative hours',
  'المعدل التراكمي (من 4)': 'Cumulative GPA (out of 4)',
  'المعدل التراكمي': 'Cumulative GPA',
  'من 4': 'out of 4',
  'ساعة': 'hours',
  'غير متاح': 'N/A',
  'غير متاحة': 'Not available',
  'تنبيه': 'Notice',
  'لا توجد نتيجة للمعدل الفصلي': 'No semester GPA available',
  'تم نسخ النتيجة.': 'Results copied.',
  'تعذر نسخ النتيجة. تحقق من صلاحية الحافظة وحاول مجددًا.': 'Could not copy results. Check clipboard permissions and try again.'
};
const SORTED_TRANSLATIONS = Object.entries(EN_TRANSLATIONS)
  .sort(([left], [right]) => right.length - left.length);

function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (error) {
    console.warn('Unable to read a saved calculator preference.', error);
    return fallback;
  }
}

let currentLanguage = readPreference(LANGUAGE_STORAGE_KEY, 'ar') === 'en' ? 'en' : 'ar';
let currentTheme = readPreference(THEME_STORAGE_KEY, 'dark') === 'light' ? 'light' : 'dark';
document.documentElement.dataset.theme = currentTheme;

function translate(value) {
  if (currentLanguage === 'en') {
    if (EN_TRANSLATIONS[value]) return EN_TRANSLATIONS[value];
    let translated = value;
    SORTED_TRANSLATIONS.forEach(([arabic, english]) => {
      translated = translated.split(arabic).join(english);
    });
    return translated;
  }
  const arabicValue = SORTED_TRANSLATIONS.find(([, english]) => english === value)?.[0];
  if (arabicValue) return arabicValue;
  let translated = value;
  SORTED_TRANSLATIONS.forEach(([arabic, english]) => {
    translated = translated.split(english).join(arabic);
  });
  return translated;
}

function applyTranslations(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const trimmed = node.nodeValue.trim();
    if (!trimmed) continue;
    const replacement = translate(trimmed);
    if (replacement !== trimmed) node.nodeValue = node.nodeValue.replace(trimmed, replacement);
  }

  root.querySelectorAll?.('[placeholder], [aria-label], [title]').forEach(element => {
    ['placeholder', 'aria-label', 'title'].forEach(attribute => {
      if (element.hasAttribute(attribute)) {
        element.setAttribute(attribute, translate(element.getAttribute(attribute)));
      }
    });
  });
}

function updateLanguageControl() {
  const button = document.getElementById('languageToggleBtn');
  document.getElementById('languageToggleLabel').textContent = currentLanguage === 'ar' ? 'EN' : 'العربية';
  const label = currentLanguage === 'ar' ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.setAttribute('aria-pressed', String(currentLanguage === 'en'));
}

function updateThemeControl() {
  const button = document.getElementById('themeToggleBtn');
  const isDark = currentTheme === 'dark';
  const label = isDark
    ? (currentLanguage === 'ar' ? 'تفعيل الوضع النهاري' : 'Switch to light mode')
    : (currentLanguage === 'ar' ? 'تفعيل الوضع الليلي' : 'Switch to dark mode');
  button.innerHTML = `${isDark
    ? '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>'
    : '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"></path></svg>'}
    <span id="themeToggleLabel">${translate(isDark ? 'الوضع النهاري' : 'الوضع الليلي')}</span>`;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.setAttribute('aria-pressed', String(!isDark));
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.error('Unable to save a calculator preference.', error);
  }
}

function setLanguage(language) {
  currentLanguage = language === 'en' ? 'en' : 'ar';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.title = translate('CRΛZY TECH ΛCΛDEMY | حاسبة العلامات والمعدل');
  savePreference(LANGUAGE_STORAGE_KEY, currentLanguage);
  updateLanguageControl();
  updateThemeControl();
  renderNeededCalculator();
  renderPassCalculator();
  renderCourses();
  applyTranslations();
}

function setTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = currentTheme;
  savePreference(THEME_STORAGE_KEY, currentTheme);
  updateThemeControl();
}

function courseDisplayName(course, index) {
  const defaultName = String(course.name || '').match(/^(?:مادة|Course)\s+(\d+)$/);
  return defaultName ? `${translate('مادة')} ${defaultName[1]}` : (course.name || `${translate('مادة')} ${index}`);
}

// جدول التقديرات ونقاط 4.0 ضمن النطاق المئوي
const GRADE_SCALE = [
  { min: 98, max: 100.01, letter: 'A+', gpa4: 4.00 },
  { min: 95, max: 98,     letter: 'A',  gpa4: 3.75 },
  { min: 90, max: 95,     letter: 'A-', gpa4: 3.50 },
  { min: 85, max: 90,     letter: 'B+', gpa4: 3.25 },
  { min: 80, max: 85,     letter: 'B',  gpa4: 3.00 },
  { min: 75, max: 80,     letter: 'B-', gpa4: 2.75 },
  { min: 70, max: 75,     letter: 'C+', gpa4: 2.50 },
  { min: 65, max: 70,     letter: 'C',  gpa4: 2.25 },
  { min: 60, max: 65,     letter: 'C-', gpa4: 2.00 },
  { min: 55, max: 60,     letter: 'D+', gpa4: 1.75 },
  { min: 50, max: 55,     letter: 'D',  gpa4: 1.50 },
  { min: 0,  max: 50,     letter: 'E/F',gpa4: 0.00 }
];

// نطاق رصيد المساعدة: تُحسب الأهلية على العلامة بعد الجبر (لا العلامة الدقيقة) حتى
// تشمل أي علامة دقيقة تُجبر فعليًا إلى 58 أو 59 (مثل 57.01 التي تُجبر إلى 58)
const GRACE_EPS = 1e-9;
const MAX_GRACE_MARKS = 2;
const GRACE_MIN_ROUNDED = 60 - MAX_GRACE_MARKS; // 58: يحتاج علامتي مساعدة
const GRACE_MAX_ROUNDED = 59; // يحتاج علامة مساعدة واحدة

let state = {
  globalWeight: 30,
  neededWeight: 30,
  passWeight: 30,
  neededProject: '',
  passProject: '',
  passExam: '',
  preferredGraceCourseId: null,
  prevHours: '',
  prevGpa: '',
  courses: [
    createDefaultCourse(1),
    createDefaultCourse(2)
  ]
};

function createDefaultCourse(index, weight) {
  return {
    id: 'c_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    name: `مادة ${index}`,
    mode: 'split', // 'split' (مشروع + امتحان) | 'final' (علامة نهائية مباشرة)
    weight: weight !== undefined ? weight : 30,
    hours: 5,
    project: '',
    exam: '',
    finalMark: ''
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Unable to save calculator data.', error);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.courses) && parsed.courses.length > 0) {
      state = { ...state, ...parsed };
      const defaultWeight = Number(state.globalWeight) === 25 ? 25 : 30;
      state.neededWeight = Number(parsed.neededWeight ?? defaultWeight) === 25 ? 25 : 30;
      state.passWeight = Number(parsed.passWeight ?? defaultWeight) === 25 ? 25 : 30;
      state.neededProject = parsed.neededProject ?? '';
      state.passProject = parsed.passProject ?? '';
      state.passExam = parsed.passExam ?? '';
    }
  } catch (error) {
    console.error('Unable to load saved calculator data.', error);
  }
}

function isValidMark(val) {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 && num <= 100;
}

function isValidHours(val) {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return Number.isInteger(num) && num >= 0 && num <= MAX_CREDIT_HOURS;
}

function isValidCourseHours(val) {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return Number.isInteger(num) && num >= 3 && num <= 6;
}

function isValidGpa(val) {
  if (val === null || val === undefined || val === '') return false;
  const num = Number(val);
  return Number.isFinite(num) && num >= 0 && num <= 4;
}

function isGraceRange(rounded) {
  return rounded >= GRACE_MIN_ROUNDED && rounded <= GRACE_MAX_ROUNDED;
}

function roundMarkUp(mark) {
  return Math.ceil(mark - GRACE_EPS);
}

function getGradeInfo(mark) {
  const clamped = Math.max(0, Math.min(100, Number(mark)));
  for (const item of GRADE_SCALE) {
    if (clamped >= item.min && clamped < item.max) {
      return item;
    }
  }
  return GRADE_SCALE[GRADE_SCALE.length - 1];
}

function getGradeInfoFromGpa(gpa) {
  return GRADE_SCALE.find(item => gpa >= item.gpa4) || GRADE_SCALE[GRADE_SCALE.length - 1];
}

// تحويل المعدل (من 4) إلى نسبة مئوية وفق جدول التقديرات نفسه (GRADE_SCALE):
// كل نقطة معدل تقابل الحد الأدنى لنطاقها المئوي (مثلاً 3.00 ← 80%، 3.50 ← 90%)،
// وبين نقطتين يُستكمل خطيًا. أعلى نقطة (4.00) تقابل 100%، و0 تقابل 0%.
function gpaToPercent(gpa) {
  const points = GRADE_SCALE
    .map((item, index) => ({ gpa: item.gpa4, pct: index === 0 ? 100 : item.min }))
    .sort((a, b) => a.gpa - b.gpa);
  if (gpa <= points[0].gpa) return points[0].pct;
  for (let i = 1; i < points.length; i++) {
    if (gpa <= points[i].gpa) {
      const lo = points[i - 1];
      const hi = points[i];
      return lo.pct + (gpa - lo.gpa) / (hi.gpa - lo.gpa) * (hi.pct - lo.pct);
    }
  }
  return points[points.length - 1].pct;
}

// تقريب المعدل إلى خانتين عشريتين (نفس القيمة المعروضة للمستخدم) حتى يتطابق الرقم
// والتقدير والمؤشر ولا تظهر أخطاء الفاصلة العائمة (مثل 3.4999999 بدل 3.50)
function roundGpa(value) {
  return Number(value.toFixed(2));
}

// المادة المحتسبة هي المادة الناجحة فقط (ناجحة مباشرة أو بعد المساعدة).
// المادة الراسبة لا تدخل في حساب المعدل ولا في الساعات التراكمية.
function isCountedCourse(item) {
  return item.valid && (item.finalStatus === 'pass' || item.finalStatus === 'pass_grace');
}

// تقييم علامة مادة (مشروع + امتحان) مع شرط الـ 40 وعلامتي المساعدة
function evaluateSplitCourse(projectVal, examVal, projectWeight) {
  const p = Number(projectVal);
  const e = Number(examVal);
  const pw = projectWeight / 100;
  const ew = (100 - projectWeight) / 100;

  const exact = p * pw + e * ew;
  const rounded = roundMarkUp(exact);

  const minThresholdMet = p >= 40 && e >= 40;
  let status = 'fail'; // 'pass' | 'grace_eligible' | 'fail'
  let reason = '';
  let graceNeeded = 0;

  if (!minThresholdMet) {
    status = 'fail';
    if (p < 40 && e < 40) {
      reason = 'راسب: يجب ألا تقل علامتا المشروع والامتحان عن 40.';
    } else if (p < 40) {
      reason = 'راسب: علامة المشروع أقل من 40.';
    } else {
      reason = 'راسب: علامة الامتحان أقل من 40.';
    }
  } else if (rounded >= 60) {
    status = 'pass';
    reason = 'ناجح. العلامة 60 فأكثر.';
  } else if (isGraceRange(rounded)) {
    status = 'grace_eligible';
    graceNeeded = 60 - rounded; // 1 لعلامة 59، أو 2 لعلامة 58
    reason = 'مؤهل للمساعدة؛ تُرفع العلامة إلى 60 ضمن رصيد علامتي مساعدة في الفصل.';
  } else {
    status = 'fail';
    reason = 'راسب: العلامة النهائية أقل من 60.';
  }

  return {
    exact,
    rounded,
    status,
    graceNeeded,
    reason,
    gradeInfo: getGradeInfo(rounded)
  };
}

// تهيئة التبويبات والوزن العام
function initTabsAndWeight() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  const segButtons = document.querySelectorAll('#globalWeightToggle .seg-btn');
  segButtons.forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.weight) === state.globalWeight);
    btn.addEventListener('click', () => {
      const w = Number(btn.dataset.weight);
      state.globalWeight = w;
      state.neededWeight = w;
      state.passWeight = w;
      segButtons.forEach(b => b.classList.toggle('active', Number(b.dataset.weight) === w));
      document.getElementById('neededWeight').value = String(w);
      document.getElementById('passWeight').value = String(w);
      state.courses.forEach(c => { c.weight = w; });
      saveState();
      renderNeededCalculator();
      renderPassCalculator();
      renderCourses();
    });
  });

  document.getElementById('neededWeight').value = String(state.neededWeight);
  document.getElementById('passWeight').value = String(state.passWeight);
}

// 1. حاسبة العلامة المطلوبة للامتحان
function renderNeededCalculator() {
  const weight = Number(document.getElementById('neededWeight').value);
  const projInput = document.getElementById('neededProject');
  const box = document.getElementById('neededResult');

  if (projInput.value === '') {
    projInput.classList.remove('invalid');
    box.className = 'result-box empty';
    box.textContent = 'أدخل علامة المشروع لحساب النتيجة.';
    applyTranslations(box);
    return;
  }

  if (!isValidMark(projInput.value)) {
    projInput.classList.add('invalid');
    box.className = 'result-box fail';
    box.innerHTML = '<span class="badge fail">خطأ في الإدخال</span><div>يجب أن تكون العلامة بين 0 و100.</div>';
    applyTranslations(box);
    return;
  }

  projInput.classList.remove('invalid');
  const p = Number(projInput.value);
  const pw = weight / 100;
  const ew = (100 - weight) / 100;
  const projectContribution = p * pw;

  if (p < 40) {
    box.className = 'result-box fail';
    box.innerHTML = `
      <span class="badge fail">غير مؤهل للنجاح</span>
      <div>علامة المشروع (${p}) أقل من الحد الأدنى (40).</div>
      <div class="metrics-row">
        <div class="metric-card"><span>مساهمة المشروع (${weight}%)</span><strong>${projectContribution.toFixed(2)}</strong></div>
      </div>
    `;
    return;
  }

  const raw = (59 - projectContribution) / ew;
  const alreadyPassed = roundMarkUp(projectContribution + 40 * ew) >= 60;
  const minExam = alreadyPassed ? 40 : raw;
  const ceilExam = alreadyPassed ? 40 : Math.floor(raw + GRACE_EPS) + 1;

  const badgeClass = alreadyPassed ? 'pass' : 'info';
  const badgeText = alreadyPassed ? 'يكفي 40 في الامتحان للنجاح' : 'العلامة المطلوبة للنجاح';

  box.className = `result-box ${alreadyPassed ? 'pass' : ''}`;
  box.innerHTML = `
    <span class="badge ${badgeClass}">${badgeText}</span>
    <div>وزن المشروع <strong>${weight}%</strong> والامتحان <strong>${100 - weight}%</strong>:</div>
    <div class="metrics-row">
      <div class="metric-card">
        <span>مساهمة المشروع</span>
        <strong>${projectContribution.toFixed(2)}</strong>
      </div>
      <div class="metric-card">
        <span>الحد الأدنى في الامتحان</span>
        <strong>${alreadyPassed ? '40.00' : `أكثر من ${minExam.toFixed(2)}`}</strong>
      </div>
      <div class="metric-card">
        <span>العلامة المطلوبة (بالعدد الصحيح)</span>
        <strong>${ceilExam} / 100</strong>
      </div>
    </div>
  `;
  applyTranslations(box);
}

// 2. استعلام عن نجاح مادة
function renderPassCalculator() {
  const weight = Number(document.getElementById('passWeight').value);
  const pInput = document.getElementById('passProject');
  const eInput = document.getElementById('passExam');
  const box = document.getElementById('passResult');

  const pOk = isValidMark(pInput.value);
  const eOk = isValidMark(eInput.value);
  pInput.classList.toggle('invalid', pInput.value !== '' && !pOk);
  eInput.classList.toggle('invalid', eInput.value !== '' && !eOk);

  if ((!pOk && pInput.value !== '') || (!eOk && eInput.value !== '')) {
    box.className = 'result-box fail';
    box.innerHTML = '<span class="badge fail">خطأ في الإدخال</span><div>يجب أن تتراوح العلامتان بين 0 و100.</div>';
    applyTranslations(box);
    return;
  }

  if (pInput.value === '' || eInput.value === '') {
    box.className = 'result-box empty';
    box.textContent = 'أدخل علامتي المشروع والامتحان لحساب النتيجة.';
    applyTranslations(box);
    return;
  }

  const res = evaluateSplitCourse(pInput.value, eInput.value, weight);
  const boxClass = res.status === 'pass' ? 'pass' : (res.status === 'grace_eligible' ? 'grace' : 'fail');
  const badgeLabel = res.status === 'pass'
    ? 'ناجح'
    : (res.status === 'grace_eligible' ? 'مؤهل للمساعدة' : 'راسب');

  box.className = `result-box ${boxClass}`;
  box.innerHTML = `
    <span class="badge ${boxClass}">${badgeLabel}</span>
    <div>${res.reason}</div>
    <div class="metrics-row">
      <div class="metric-card"><span>المجموع الدقيق</span><strong>${res.exact.toFixed(2)}</strong></div>
      <div class="metric-card"><span>العلامة بعد الجبر</span><strong>${res.rounded}</strong></div>
      <div class="metric-card"><span>التقدير</span><strong>${res.gradeInfo.letter}</strong></div>
      <div class="metric-card"><span>نقاط (4.0)</span><strong>${res.gradeInfo.gpa4.toFixed(2)}</strong></div>
    </div>
  `;
  applyTranslations(box);
}

// 3. حساب المواد والمعدل الفصلي والتراكمي مع توزيع رصيد علامتي المساعدة (حد أقصى علامتين) على المواد المؤهلة
function computeSemesterResults() {
  const evaluated = state.courses.map((course, idx) => {
    const hours = Number(course.hours);
    const hoursValid = isValidCourseHours(course.hours);
    let baseMark = null;
    let valid = hoursValid;
    let errorMsg = hoursValid ? '' : 'يجب أن يتراوح عدد ساعات المادة بين 3 و6 ساعات (عدد صحيح).';
    let eligibleForGrace = false;
    let graceNeeded = 0;
    let baseStatus = 'invalid';

    if (!hoursValid) {
      valid = false;
    } else if (course.mode === 'split') {
      if (course.project === '' || course.exam === '') {
        valid = false;
      } else if (!isValidMark(course.project) || !isValidMark(course.exam)) {
        valid = false;
        errorMsg = 'يجب أن تتراوح علامتا المشروع والامتحان بين 0 و100.';
      } else {
        const ev = evaluateSplitCourse(course.project, course.exam, Number(course.weight));
        baseMark = ev.rounded;
        baseStatus = ev.status;
        eligibleForGrace = ev.status === 'grace_eligible';
        graceNeeded = ev.graceNeeded;
      }
    } else {
      if (course.finalMark === '') {
        valid = false;
      } else if (!isValidMark(course.finalMark)) {
        valid = false;
        errorMsg = 'يجب أن تتراوح العلامة النهائية بين 0 و100.';
      } else {
        const exactFinal = Number(course.finalMark);
        baseMark = roundMarkUp(exactFinal);
        if (baseMark >= 60) {
          baseStatus = 'pass';
        } else if (isGraceRange(baseMark)) {
          baseStatus = 'grace_eligible';
          eligibleForGrace = true;
          graceNeeded = 60 - baseMark;
        } else {
          baseStatus = 'fail';
        }
      }
    }

    return {
      course,
      idx,
      hours,
      valid,
      errorMsg,
      baseMark,
      baseStatus,
      eligibleForGrace,
      graceNeeded,
      graceUsed: 0,
      graceApplied: false,
      finalMark: baseMark,
      finalStatus: baseStatus
    };
  });

  // توزيع رصيد علامتي المساعدة (بحد أقصى علامتين لكل الفصل) على المواد المؤهلة
  const eligibleList = evaluated.filter(item => item.valid && item.eligibleForGrace);
  const totalGraceNeeded = eligibleList.reduce((sum, item) => sum + item.graceNeeded, 0);
  const hasOverflow = totalGraceNeeded > MAX_GRACE_MARKS;
  let remainingGrace = MAX_GRACE_MARKS;
  const chosenGraceItems = [];

  if (eligibleList.length > 0) {
    // 1. إعطاء الأولوية للمادة التي اختارها المستخدم يدويًا (إن وجدت وتناسب الرصيد المتبقي)
    if (state.preferredGraceCourseId) {
      const preferred = eligibleList.find(item => item.course.id === state.preferredGraceCourseId);
      if (preferred && preferred.graceNeeded <= remainingGrace) {
        preferred.graceApplied = true;
        preferred.graceUsed = preferred.graceNeeded;
        preferred.finalMark = 60;
        preferred.finalStatus = 'pass_grace';
        remainingGrace -= preferred.graceNeeded;
        chosenGraceItems.push(preferred);
      }
    }

    // 2. توزيع ما تبقى من الرصيد تلقائيًا: الأولوية للمواد ذات الساعات الأكبر، ثم الأقل احتياجًا
    const sortedRemaining = [...eligibleList]
      .filter(item => !item.graceApplied)
      .sort((a, b) => (b.hours - a.hours) || (a.graceNeeded - b.graceNeeded));

    for (const item of sortedRemaining) {
      if (item.graceNeeded <= remainingGrace) {
        item.graceApplied = true;
        item.graceUsed = item.graceNeeded;
        item.finalMark = 60;
        item.finalStatus = 'pass_grace';
        remainingGrace -= item.graceNeeded;
        chosenGraceItems.push(item);
      }
    }
  }

  for (const item of evaluated) {
    if (!item.valid) continue;
    if (!item.graceApplied) {
      item.finalStatus = item.finalMark >= 60 ? 'pass' : 'fail';
    }
    item.gradeInfo = getGradeInfo(item.finalMark);
  }

  // حساب المعدل الفصلي: مجموع (نقاط المعدل * الساعات) / مجموع ساعات المواد الناجحة فقط.
  // - totalHours: ساعات الفصل المسجلة (كل المواد الصالحة) وتُستخدم للتحقق من حد 36 ساعة.
  // - earnedHours: ساعات المواد الناجحة فقط، وهي التي تدخل في المعدل والساعات التراكمية.
  // - failedHours / failedCount: المواد الراسبة، وهي مستبعدة من المعدل والساعات التراكمية.
  let weightedGpaSum = 0;
  let totalHours = 0;
  let earnedHours = 0;
  let failedHours = 0;
  let failedCount = 0;
  for (const item of evaluated) {
    if (!item.valid || !(item.hours > 0)) continue;
    totalHours += item.hours;
    if (isCountedCourse(item)) {
      weightedGpaSum += item.gradeInfo.gpa4 * item.hours;
      earnedHours += item.hours;
    } else {
      failedHours += item.hours;
      failedCount += 1;
    }
  }

  const semesterHoursExceeded = totalHours > MAX_SEMESTER_HOURS;
  const termGpa = earnedHours > 0 && !semesterHoursExceeded
    ? roundGpa(weightedGpaSum / earnedHours)
    : null;

  const prevHoursProvided = state.prevHours !== '';
  const prevGpaProvided = state.prevGpa !== '';
  const prevH = Number(state.prevHours);
  const prevG = Number(state.prevGpa);
  const prevHoursValid = !prevHoursProvided || isValidHours(state.prevHours);
  const prevGpaValid = !prevGpaProvided || isValidGpa(state.prevGpa);
  const validationErrors = [];
  let cumulativeGpa = null;
  // الساعات التراكمية = الساعات السابقة + ساعات المواد الناجحة فقط
  let totalCumulativeHours = prevHoursValid ? prevH + earnedHours : null;

  if (!prevHoursValid) {
    validationErrors.push('يجب أن يتراوح عدد الساعات السابقة بين 0 و300.');
  }
  if (!prevGpaValid) {
    validationErrors.push('يجب أن يتراوح المعدل السابق بين 0 و4.');
  }
  if (semesterHoursExceeded) {
    validationErrors.push('يجب ألا يتجاوز مجموع ساعات الفصل 36 ساعة.');
  }

  const cumulativeHoursExceeded =
    prevHoursValid && totalCumulativeHours > MAX_CREDIT_HOURS;
  if (cumulativeHoursExceeded) {
    if (!semesterHoursExceeded) {
      validationErrors.push('يجب ألا يتجاوز مجموع الساعات السابقة والفصلية 300 ساعة.');
    }
    totalCumulativeHours = null;
  }

  if (
    prevHoursValid &&
    prevGpaValid &&
    !semesterHoursExceeded &&
    !cumulativeHoursExceeded &&
    totalCumulativeHours > 0
  ) {
    cumulativeGpa = roundGpa((prevG * prevH + weightedGpaSum) / totalCumulativeHours);
  }

  return {
    evaluated,
    eligibleList,
    chosenGraceItems,
    hasOverflow,
    remainingGrace,
    totalHours,
    earnedHours,
    failedHours,
    failedCount,
    termGpa,
    cumulativeGpa,
    totalCumulativeHours,
    validationErrors
  };
}

function renderCourses() {
  const activeElement = document.activeElement;
  const focusSelector = [
    '.course-name-input',
    '.course-mode',
    '.course-weight',
    '.course-project',
    '.course-exam',
    '.course-final',
    '.course-hours'
  ].find(selector => activeElement.matches(selector));
  const focusedCourseId = focusSelector ? activeElement.dataset.id : null;
  const selectionStart = activeElement.type === 'text' ? activeElement.selectionStart : null;
  const selectionEnd = activeElement.type === 'text' ? activeElement.selectionEnd : null;

  const results = computeSemesterResults();
  const { evaluated, hasOverflow } = results;

  const container = document.getElementById('coursesList');
  container.innerHTML = '';

  evaluated.forEach((item, index) => {
    const c = item.course;
    const card = document.createElement('div');
    card.className = `course-card ${item.graceApplied ? 'grace-applied' : ''}`;
    card.dataset.courseId = c.id;

    const isSplit = c.mode === 'split';
    const inputsHtml = isSplit
      ? `
        <div class="field">
          <label>وزن المشروع</label>
          <select class="input course-weight" data-id="${c.id}">
            <option value="30" ${Number(c.weight) === 30 ? 'selected' : ''}>مشروع 30% / امتحان 70%</option>
            <option value="25" ${Number(c.weight) === 25 ? 'selected' : ''}>مشروع 25% / امتحان 75%</option>
          </select>
        </div>
        <div class="field">
          <label>المشروع</label>
          <input type="number" class="input course-project" dir="ltr" data-id="${c.id}" value="${c.project}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" onfocus="if (!this.dataset.restoringFocus) this.select()" />
        </div>
        <div class="field">
          <label>الامتحان</label>
          <input type="number" class="input course-exam" dir="ltr" data-id="${c.id}" value="${c.exam}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" onfocus="if (!this.dataset.restoringFocus) this.select()" />
        </div>
        <div class="field">
          <label>الساعات</label>
          <input type="number" class="input course-hours ${isValidCourseHours(c.hours) ? '' : 'invalid'}" dir="ltr" data-id="${c.id}" value="${c.hours}" min="3" max="6" step="1" inputmode="numeric" onfocus="if (!this.dataset.restoringFocus) this.select()" />
        </div>
      `
      : `
        <div class="field">
          <label>العلامة النهائية</label>
          <input type="number" class="input course-final" dir="ltr" data-id="${c.id}" value="${c.finalMark}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" onfocus="if (!this.dataset.restoringFocus) this.select()" />
        </div>
        <div class="field">
          <label>الساعات</label>
          <input type="number" class="input course-hours ${isValidCourseHours(c.hours) ? '' : 'invalid'}" dir="ltr" data-id="${c.id}" value="${c.hours}" min="3" max="6" step="1" inputmode="numeric" onfocus="if (!this.dataset.restoringFocus) this.select()" />
        </div>
      `;

    card.innerHTML = `
      <div class="course-top">
        <div class="course-title-wrap">
          <span class="course-index">${index + 1}</span>
          <input type="text" class="input course-name-input" data-id="${c.id}" value="${escapeHtml(courseDisplayName(c, index + 1))}" placeholder="اسم المادة" />
        </div>
        <div class="course-controls">
          <select class="input course-mode" data-id="${c.id}" style="width:auto; padding:6px 10px; font-size:0.84rem;">
            <option value="split" ${c.mode === 'split' ? 'selected' : ''}>مشروع + امتحان</option>
            <option value="final" ${c.mode === 'final' ? 'selected' : ''}>علامة نهائية مباشرة</option>
          </select>
          ${state.courses.length > 1 ? `<button type="button" class="btn-danger-sm delete-course" data-id="${c.id}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"></path></svg><span>حذف</span></button>` : ''}
        </div>
      </div>
      <div class="course-inputs">${inputsHtml}</div>
      <div class="course-footer">${getCourseFooterHtml(item, hasOverflow)}</div>
    `;

    container.appendChild(card);
  });

  bindCourseEvents();
  renderGpaSummary(results);
  applyTranslations();
  bindGraceSelectionEvents(container);

  if (focusSelector && focusedCourseId) {
    const focusedField = [...container.querySelectorAll(focusSelector)]
      .find(field => field.dataset.id === focusedCourseId);
    if (focusedField) {
      focusedField.dataset.restoringFocus = 'true';
      focusedField.focus();
      delete focusedField.dataset.restoringFocus;
      if (selectionStart !== null && focusedField.type === 'text') {
        focusedField.setSelectionRange(selectionStart, selectionEnd);
      }
    }
  }
}

function getCourseFooterHtml(item, hasOverflow) {
  let statusBadge = '<span class="badge info">بانتظار الإدخال</span>';
  let summaryText = 'أدخل العلامات لحساب النتيجة.';

  if (item.errorMsg) {
    statusBadge = '<span class="badge fail">خطأ</span>';
    summaryText = item.errorMsg;
  } else if (item.valid) {
    if (item.graceApplied) {
      statusBadge = `<span class="badge grace">ناجح بعد المساعدة (+${item.graceUsed})</span>`;
      summaryText = `العلامة بعد المساعدة: <strong>60</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
    } else if (item.finalStatus === 'pass') {
      statusBadge = '<span class="badge pass">ناجح</span>';
      summaryText = `العلامة: <strong>${item.finalMark}</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
    } else if (item.eligibleForGrace && !item.graceApplied) {
      statusBadge = '<span class="badge fail">راسب (استُنفد رصيد المساعدة)</span>';
      summaryText = `العلامة: <strong>${item.finalMark}</strong> (${item.gradeInfo.letter}) — لا تُحتسب في المعدل`;
    } else {
      statusBadge = '<span class="badge fail">راسب</span>';
      summaryText = `العلامة: <strong>${item.finalMark}</strong> (${item.gradeInfo.letter}) — لا تُحتسب في المعدل`;
    }
  }

  const graceBtnHtml = item.valid && item.eligibleForGrace && hasOverflow
    ? `<button type="button" class="grace-select-btn ${item.graceApplied ? 'active' : ''}" data-grace-id="${item.course.id}">
         <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"></path><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"></path></svg>
         ${item.graceApplied ? 'المساعدة مطبّقة ✓' : 'تطبيق المساعدة'}
       </button>`
    : '';

  return `
    <div>${statusBadge} <span style="margin-inline-start:6px;">${summaryText}</span></div>
    <div>${graceBtnHtml}</div>
  `;
}

function refreshCourseResults() {
  const results = computeSemesterResults();
  const container = document.getElementById('coursesList');

  results.evaluated.forEach(item => {
    const card = [...container.querySelectorAll('.course-card')]
      .find(courseCard => courseCard.dataset.courseId === item.course.id);
    if (!card) return;

    card.classList.toggle('grace-applied', item.graceApplied);
    card.querySelector('.course-footer').innerHTML = getCourseFooterHtml(item, results.hasOverflow);
    const hoursInput = card.querySelector('.course-hours');
    if (hoursInput) hoursInput.classList.toggle('invalid', !isValidCourseHours(item.course.hours));
  });

  renderGpaSummary(results);
  applyTranslations();
  bindGraceSelectionEvents(container);
}

function renderGpaSummary({ chosenGraceItems, hasOverflow, remainingGrace, termGpa, totalHours, failedHours, failedCount, cumulativeGpa, totalCumulativeHours, validationErrors }) {
  const summaryEl = document.getElementById('gpaSummary');
  const isAr = currentLanguage === 'ar';

  let bannerHtml = '';
  if (chosenGraceItems && chosenGraceItems.length > 0) {
    const sep = isAr ? ' و ' : ' and ';
    const names = chosenGraceItems
      .map(item => `<strong>${escapeHtml(courseDisplayName(item.course, item.idx + 1))}</strong> (+${item.graceUsed})`)
      .join(sep);

    if (hasOverflow) {
      const prefix = isAr
        ? 'تأهلت عدة مواد تتجاوز رصيد المساعدة (علامتان). طُبقت على'
        : 'Multiple courses exceeded the 2-mark assistance pool. Applied to';
      const suffix = isAr
        ? '، ويمكنك اختيار مادة أخرى أدناه.'
        : '. You can choose another course below.';
      bannerHtml = `
        <div class="grace-banner">
          ${prefix} ${names}${suffix}
        </div>
      `;
    } else {
      const remNote = remainingGrace > 0
        ? (isAr ? ` (المتبقي من الرصيد: ${remainingGrace})` : ` (${remainingGrace} remaining)`)
        : '';
      const prefix = isAr ? 'طُبقت المساعدة تلقائيًا على' : 'Assistance was automatically applied to';
      const suffix = isAr ? ` لرفع العلامة إلى 60${remNote}.` : ` to raise the score to 60${remNote}.`;
      bannerHtml = `
        <div class="grace-banner">
          ${prefix} ${names}${suffix}
        </div>
      `;
    }
  }

  const termText = termGpa !== null ? `${termGpa.toFixed(2)} / 4.00` : '—';
  const termGrade = termGpa !== null ? getGradeInfoFromGpa(termGpa) : null;
  const cumText = cumulativeGpa !== null ? `${cumulativeGpa.toFixed(2)} / 4.00` : '—';
  const cumGrade = cumulativeGpa !== null ? getGradeInfoFromGpa(cumulativeGpa) : null;
  const cumulativeHoursText = totalCumulativeHours !== null ? totalCumulativeHours : '—';
  const progressTrack = document.getElementById('gpaProgressTrack');
  const progressFill = document.getElementById('gpaProgressFill');
  const progressValue = document.getElementById('gpaProgressValue');
  document.getElementById('copySummaryStatus').textContent = '';

  // المؤشر يعتمد على المعدل الفصلي المحتسب (المواد الناجحة فقط) بعد تقريبه إلى خانتين،
  // فيتطابق مع الرقم المعروض. إن لم يوجد معدل (لا مواد ناجحة أو بيانات غير مكتملة) يعود المؤشر للحالة المحايدة.
  const hasTermGpa = termGpa !== null;
  const progressPercent = hasTermGpa ? Math.min(100, Math.max(0, gpaToPercent(termGpa))) : 0;
  const progressRounded = Math.round(progressPercent);

  progressFill.style.width = `${progressPercent}%`;
  progressValue.textContent = hasTermGpa ? `${progressRounded}%` : '—';
  progressTrack.dataset.level = !hasTermGpa
    ? 'neutral'
    : (termGpa >= 3 ? 'high' : (termGpa >= 2 ? 'medium' : 'low'));
  progressTrack.setAttribute('aria-valuenow', String(progressRounded));
  progressTrack.setAttribute(
    'aria-valuetext',
    hasTermGpa ? `${termGpa.toFixed(2)} ${translate('من 4')}` : translate('لا توجد نتيجة للمعدل الفصلي')
  );

  // تنبيه توضيحي: المواد الراسبة غير محتسبة في المعدل ولا في الساعات التراكمية
  const failedNoteHtml = failedCount > 0
    ? `<div style="margin-top:10px; font-size:0.85rem; opacity:0.85;">${isAr
        ? `لا تُحتسب المواد الراسبة (${failedHours} ساعة) ضمن الساعات التراكمية ولا في حساب المعدل.`
        : `Failed courses (${failedHours} hours) are not counted in cumulative hours or GPA.`}</div>`
    : '';

  summaryEl.innerHTML = `
    ${bannerHtml}
    ${validationErrors.map(error => `<div class="result-box fail">${error}</div>`).join('')}
    <div class="result-box">
      <span class="badge info">ملخص المعدل</span>
      <div class="metrics-row">
        <div class="metric-card">
          <span>ساعات الفصل</span>
          <strong>${totalHours}</strong>
        </div>
        <div class="metric-card">
          <span>المعدل الفصلي (من 4)</span>
          <strong>${termText}${termGrade ? ` (${termGrade.letter})` : ''}</strong>
        </div>
        <div class="metric-card">
          <span>الساعات التراكمية</span>
          <strong>${cumulativeHoursText}</strong>
        </div>
        <div class="metric-card">
          <span>المعدل التراكمي (من 4)</span>
          <strong>${cumText}${cumGrade ? ` (${cumGrade.letter})` : ''}</strong>
        </div>
      </div>
      ${failedNoteHtml}
    </div>
  `;
}

function getGpaSummaryText() {
  const { evaluated, termGpa, totalHours, failedHours, failedCount, cumulativeGpa, totalCumulativeHours, validationErrors } =
    computeSemesterResults();
  const lines = [translate('ملخص المعدل والعلامات')];
  const separator = currentLanguage === 'ar' ? '،' : ',';

  evaluated.forEach((item, index) => {
    const name = courseDisplayName(item.course, index + 1);
    if (item.errorMsg) {
      lines.push(`${name}: ${translate(item.errorMsg)}`);
    } else if (!item.valid) {
      lines.push(`${name}: ${translate('البيانات غير مكتملة')}`);
    } else {
      const counted = isCountedCourse(item);
      const status = item.graceApplied
        ? translate('ناجح بعد تطبيق المساعدة')
        : translate(item.finalStatus === 'pass' ? 'ناجح' : 'راسب');
      const parts = [`${item.finalMark}/100`, status, item.gradeInfo.letter];
      if (counted) parts.push(`${item.gradeInfo.gpa4.toFixed(2)}/4`);
      parts.push(`${item.hours} ${translate('ساعة')}`);
      if (!counted) parts.push(translate('لا تُحتسب في المعدل'));
      lines.push(`${name}: ${parts.join(`${separator} `)}`);
    }
  });

  lines.push(`${translate('ساعات الفصل')}: ${totalHours}`);
  if (failedCount > 0) {
    lines.push(`${translate('ساعات المواد الراسبة (غير محتسبة)')}: ${failedHours}`);
  }
  lines.push(`${translate('المعدل الفصلي')}: ${termGpa === null ? translate('غير متاح') : `${termGpa.toFixed(2)} ${translate('من 4')}`}`);
  lines.push(`${translate('الساعات التراكمية')}: ${totalCumulativeHours ?? translate('غير متاحة')}`);
  lines.push(`${translate('المعدل التراكمي')}: ${cumulativeGpa === null ? translate('غير متاح') : `${cumulativeGpa.toFixed(2)} ${translate('من 4')}`}`);
  validationErrors.forEach(error => lines.push(`${translate('تنبيه')}: ${translate(error)}`));

  return lines.join('\n');
}

async function copyGpaSummary() {
  const status = document.getElementById('copySummaryStatus');
  try {
    await navigator.clipboard.writeText(getGpaSummaryText());
    status.textContent = translate('تم نسخ النتيجة.');
  } catch {
    status.textContent = translate('تعذر نسخ النتيجة. تحقق من صلاحية الحافظة وحاول مجددًا.');
  }
}

function bindGraceSelectionEvents(container) {
  container.querySelectorAll('.grace-select-btn').forEach(el => {
    el.addEventListener('click', e => {
      state.preferredGraceCourseId = e.currentTarget.dataset.graceId;
      saveState();
      renderCourses();
    });
  });
}

function bindCourseEvents() {
  document.querySelectorAll('.course-name-input').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.name = e.target.value; saveState(); }
    });
  });

  document.querySelectorAll('.course-mode').forEach(el => {
    el.addEventListener('change', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.mode = e.target.value; saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.course-weight').forEach(el => {
    el.addEventListener('change', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.weight = Number(e.target.value); saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.course-project').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.project = e.target.value; saveState(); refreshCourseResults(); }
    });
  });

  document.querySelectorAll('.course-exam').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.exam = e.target.value; saveState(); refreshCourseResults(); }
    });
  });

  document.querySelectorAll('.course-final').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.finalMark = e.target.value; saveState(); refreshCourseResults(); }
    });
  });

  document.querySelectorAll('.course-hours').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.hours = e.target.value; saveState(); refreshCourseResults(); }
    });
  });

  document.querySelectorAll('.delete-course').forEach(el => {
    el.addEventListener('click', e => {
      const id = e.currentTarget.dataset.id;
      state.courses = state.courses.filter(x => x.id !== id);
      if (state.preferredGraceCourseId === id) state.preferredGraceCourseId = null;
      saveState();
      renderCourses();
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// تشغيل التطبيق
loadState();
document.documentElement.lang = currentLanguage;
document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
document.title = translate('CRΛZY TECH ΛCΛDEMY | حاسبة العلامات والمعدل');
initTabsAndWeight();
updateLanguageControl();
updateThemeControl();

document.getElementById('languageToggleBtn').addEventListener('click', () => {
  setLanguage(currentLanguage === 'ar' ? 'en' : 'ar');
});
document.getElementById('themeToggleBtn').addEventListener('click', () => {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});
const neededWeightEl = document.getElementById('neededWeight');
const neededProjectEl = document.getElementById('neededProject');
const passWeightEl = document.getElementById('passWeight');
const passProjectEl = document.getElementById('passProject');
const passExamEl = document.getElementById('passExam');

neededWeightEl.addEventListener('change', e => {
  state.neededWeight = Number(e.target.value);
  saveState();
  renderNeededCalculator();
});
neededProjectEl.addEventListener('input', e => {
  state.neededProject = e.target.value;
  saveState();
  renderNeededCalculator();
});

passWeightEl.addEventListener('change', e => {
  state.passWeight = Number(e.target.value);
  saveState();
  renderPassCalculator();
});
passProjectEl.addEventListener('input', e => {
  state.passProject = e.target.value;
  saveState();
  renderPassCalculator();
});
passExamEl.addEventListener('input', e => {
  state.passExam = e.target.value;
  saveState();
  renderPassCalculator();
});
document.getElementById('copySummaryBtn').addEventListener('click', copyGpaSummary);

document.getElementById('addCourseBtn').addEventListener('click', () => {
  state.courses.push(createDefaultCourse(state.courses.length + 1, state.globalWeight));
  saveState();
  renderCourses();
});

document.getElementById('resetAllBtn').addEventListener('click', () => {
  if (!window.confirm(translate('سيتم حذف جميع البيانات المحفوظة. هل تريد المتابعة؟'))) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Unable to clear saved calculator data.', error);
    window.alert(translate('تعذّر حذف البيانات المحفوظة. حاول مرة أخرى.'));
    return;
  }
  state = {
    globalWeight: 30,
    neededWeight: 30,
    passWeight: 30,
    neededProject: '',
    passProject: '',
    passExam: '',
    preferredGraceCourseId: null,
    prevHours: '',
    prevGpa: '',
    courses: [createDefaultCourse(1), createDefaultCourse(2)]
  };
  document.getElementById('prevHours').value = '';
  document.getElementById('prevGpa').value = '';
  neededProjectEl.value = '';
  passProjectEl.value = '';
  passExamEl.value = '';
  document.getElementById('prevHours').classList.remove('invalid');
  document.getElementById('prevGpa').classList.remove('invalid');
  initTabsAndWeight();
  renderNeededCalculator();
  renderPassCalculator();
  renderCourses();
});

const prevHoursEl = document.getElementById('prevHours');
const prevGpaEl = document.getElementById('prevGpa');
neededWeightEl.value = String(state.neededWeight);
neededProjectEl.value = state.neededProject;
passWeightEl.value = String(state.passWeight);
passProjectEl.value = state.passProject;
passExamEl.value = state.passExam;
prevHoursEl.value = state.prevHours;
prevGpaEl.value = state.prevGpa;
prevHoursEl.classList.toggle('invalid', prevHoursEl.value !== '' && !isValidHours(prevHoursEl.value));
prevGpaEl.classList.toggle('invalid', prevGpaEl.value !== '' && !isValidGpa(prevGpaEl.value));

prevHoursEl.addEventListener('input', e => {
  state.prevHours = e.target.value;
  prevHoursEl.classList.toggle('invalid', prevHoursEl.value !== '' && !isValidHours(prevHoursEl.value));
  saveState();
  refreshCourseResults();
});

prevGpaEl.addEventListener('input', e => {
  state.prevGpa = e.target.value;
  prevGpaEl.classList.toggle('invalid', prevGpaEl.value !== '' && !isValidGpa(prevGpaEl.value));
  saveState();
  refreshCourseResults();
});

let deferredInstallPrompt = null;
const installAppBtn = document.getElementById('installAppBtn');

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installAppBtn.hidden = false;
});

installAppBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  installAppBtn.hidden = true;
  try {
    await promptEvent.prompt();
    await promptEvent.userChoice;
  } catch (error) {
    console.error('Unable to show the app installation prompt.', error);
  }
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  installAppBtn.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .catch(error => console.error('Unable to register the offline app worker.', error));
  }, { once: true });
}

renderNeededCalculator();
renderPassCalculator();
renderCourses();
applyTranslations();
