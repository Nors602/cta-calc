const STORAGE_KEY = 'cta_university_calculator_v1';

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

// نطاق علامتي المساعدة: العلامة الدقيقة (قبل الجبر) بين 57.1 و 59.0
const GRACE_MIN = 57.1;
const GRACE_MAX = 59.0;
const GRACE_EPS = 1e-9;

let state = {
  globalWeight: 30,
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
  } catch (_) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.courses) && parsed.courses.length > 0) {
      state = { ...state, ...parsed };
    }
  } catch (_) {}
}

function isValidMark(val) {
  if (val === '' || val === null || val === undefined) return false;
  const num = Number(val);
  return !Number.isNaN(num) && num >= 0 && num <= 100;
}

function isGraceRange(exact) {
  return exact >= GRACE_MIN - GRACE_EPS && exact <= GRACE_MAX + GRACE_EPS;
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

// تقييم علامة مادة (مشروع + امتحان) مع شرط الـ 40 وعلامتي المساعدة
function evaluateSplitCourse(projectVal, examVal, projectWeight) {
  const p = Number(projectVal);
  const e = Number(examVal);
  const pw = projectWeight / 100;
  const ew = (100 - projectWeight) / 100;

  const exact = p * pw + e * ew;
  const rounded = Math.round(exact);

  const minThresholdMet = p >= 40 && e >= 40;
  let status = 'fail'; // 'pass' | 'grace_eligible' | 'fail'
  let reason = '';

  if (!minThresholdMet) {
    status = 'fail';
    if (p < 40 && e < 40) {
      reason = 'راسب: المشروع والامتحان تحت الحد الأدنى (40).';
    } else if (p < 40) {
      reason = 'راسب: علامة المشروع تحت الحد الأدنى (40).';
    } else {
      reason = 'راسب: علامة الامتحان تحت الحد الأدنى (40).';
    }
  } else if (exact >= 59.5) {
    status = 'pass';
    reason = 'ناجح! علامتك 60 أو أكثر.';
  } else if (isGraceRange(exact)) {
    status = 'grace_eligible';
    reason = 'قريب من النجاح، ومؤهل لعلامتي المساعدة ليصير معك 60 (لمادة وحدة بس بالفصل).';
  } else {
    status = 'fail';
    reason = 'راسب: علامتك النهائية أقل من 60.';
  }

  return {
    exact,
    rounded,
    status,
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

  document.getElementById('neededWeight').value = String(state.globalWeight);
  document.getElementById('passWeight').value = String(state.globalWeight);
}

// 1. حاسبة العلامة المطلوبة للامتحان
function renderNeededCalculator() {
  const weight = Number(document.getElementById('neededWeight').value);
  const projInput = document.getElementById('neededProject');
  const box = document.getElementById('neededResult');

  if (projInput.value === '') {
    projInput.classList.remove('invalid');
    box.className = 'result-box empty';
    box.textContent = 'أدخل علامتك لتشوف النتيجة.';
    return;
  }

  if (!isValidMark(projInput.value)) {
    projInput.classList.add('invalid');
    box.className = 'result-box fail';
    box.innerHTML = '<span class="badge fail">خطأ في الإدخال</span><div>العلامة لازم تكون بين 0 و 100.</div>';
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
      <div>علامة مشروعك (${p}) أقل من الحد الأدنى (40).</div>
      <div class="metrics-row">
        <div class="metric-card"><span>مساهمة المشروع (${weight}%)</span><strong>${projectContribution.toFixed(2)}</strong></div>
      </div>
    `;
    return;
  }

  // أي مجموع دقيق >= 59.5 يُجبر إلى 60 فأكثر
  const raw = (59.5 - projectContribution) / ew;
  const alreadyPassed = raw <= 40;
  const minExam = alreadyPassed ? 40 : raw;
  const ceilExam = alreadyPassed ? 40 : Math.ceil(raw - 1e-9);

  const badgeClass = alreadyPassed ? 'pass' : 'info';
  const badgeText = alreadyPassed ? 'النجاح مضمون بأقل علامة بالامتحان (40)' : 'العلامة المطلوبة للنجاح';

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
        <span>الحد الأدنى بالامتحان</span>
        <strong>${minExam.toFixed(2)}</strong>
      </div>
      <div class="metric-card">
        <span>العلامة المطلوبة (بالعدد الصحيح)</span>
        <strong>${ceilExam} / 100</strong>
      </div>
    </div>
  `;
}

// 2. استعلام عن نجاح مادة
function renderPassCalculator() {
  const weight = Number(document.getElementById('passWeight').value);
  const pInput = document.getElementById('passProject');
  const eInput = document.getElementById('passExam');
  const box = document.getElementById('passResult');

  if (pInput.value === '' || eInput.value === '') {
    pInput.classList.toggle('invalid', pInput.value !== '' && !isValidMark(pInput.value));
    eInput.classList.toggle('invalid', eInput.value !== '' && !isValidMark(eInput.value));
    box.className = 'result-box empty';
    box.textContent = 'عبّي العلامتين لتشوف نتيجتك.';
    return;
  }

  const pOk = isValidMark(pInput.value);
  const eOk = isValidMark(eInput.value);
  pInput.classList.toggle('invalid', !pOk);
  eInput.classList.toggle('invalid', !eOk);

  if (!pOk || !eOk) {
    box.className = 'result-box fail';
    box.innerHTML = '<span class="badge fail">خطأ في الإدخال</span><div>العلامتين لازم تكونوا بين 0 و 100.</div>';
    return;
  }

  const res = evaluateSplitCourse(pInput.value, eInput.value, weight);
  const boxClass = res.status === 'pass' ? 'pass' : (res.status === 'grace_eligible' ? 'grace' : 'fail');
  const badgeLabel = res.status === 'pass'
    ? 'ناجح'
    : (res.status === 'grace_eligible' ? 'مؤهل لعلامتي المساعدة' : 'راسب');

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
}

// 3. حساب المواد والمعدل الفصلي والتراكمي مع علامتي المساعدة لمادة واحدة في الفصل
function computeSemesterResults() {
  const evaluated = state.courses.map((course, idx) => {
    const hours = Math.max(0, Number(course.hours) || 0);
    let baseMark = null;
    let valid = true;
    let errorMsg = '';
    let eligibleForGrace = false;
    let baseStatus = 'invalid';

    if (course.mode === 'split') {
      if (course.project === '' || course.exam === '') {
        valid = false;
      } else if (!isValidMark(course.project) || !isValidMark(course.exam)) {
        valid = false;
        errorMsg = 'علامة المشروع أو الامتحان خارج النطاق (0 - 100).';
      } else {
        const ev = evaluateSplitCourse(course.project, course.exam, Number(course.weight));
        baseMark = ev.rounded;
        baseStatus = ev.status;
        eligibleForGrace = ev.status === 'grace_eligible';
      }
    } else {
      if (course.finalMark === '') {
        valid = false;
      } else if (!isValidMark(course.finalMark)) {
        valid = false;
        errorMsg = 'العلامة النهائية خارج النطاق (0 - 100).';
      } else {
        const exactFinal = Number(course.finalMark);
        baseMark = Math.round(exactFinal);
        if (exactFinal >= 59.5) {
          baseStatus = 'pass';
        } else if (isGraceRange(exactFinal)) {
          baseStatus = 'grace_eligible';
          eligibleForGrace = true;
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
      graceApplied: false,
      finalMark: baseMark,
      finalStatus: baseStatus
    };
  });

  // تحديد المادة المستفيدة من علامتي المساعدة (مادة واحدة فقط في الفصل)
  const eligibleList = evaluated.filter(item => item.valid && item.eligibleForGrace);
  let chosenGraceItem = null;

  if (eligibleList.length > 0) {
    if (state.preferredGraceCourseId) {
      chosenGraceItem = eligibleList.find(item => item.course.id === state.preferredGraceCourseId) || null;
    }
    if (!chosenGraceItem) {
      // اختيار المادة ذات الساعات الأكبر افتراضياً
      chosenGraceItem = [...eligibleList].sort((a, b) => b.hours - a.hours)[0];
    }
    chosenGraceItem.graceApplied = true;
    chosenGraceItem.finalMark = 60;
    chosenGraceItem.finalStatus = 'pass_grace';
  }

  for (const item of evaluated) {
    if (!item.valid) continue;
    if (!item.graceApplied) {
      if (item.finalMark >= 60) {
        item.finalStatus = 'pass';
      } else {
        item.finalStatus = 'fail';
      }
    }
    item.gradeInfo = getGradeInfo(item.finalMark);
  }

  // حساب المعدل الفصلي: مجموع (العلامة * الساعات) / مجموع الساعات
  let weightedSum = 0;
  let totalHours = 0;
  for (const item of evaluated) {
    if (item.valid && item.hours > 0) {
      weightedSum += item.finalMark * item.hours;
      totalHours += item.hours;
    }
  }

  const termGpa = totalHours > 0 ? weightedSum / totalHours : null;

  // حساب المعدل التراكمي إذا تم إدخال الساعات والمعدل السابق
  const prevH = Number(state.prevHours);
  const prevG = Number(state.prevGpa);
  let cumulativeGpa = null;
  let totalCumulativeHours = totalHours;

  if (
    state.prevHours !== '' &&
    state.prevGpa !== '' &&
    !Number.isNaN(prevH) &&
    !Number.isNaN(prevG) &&
    prevH >= 0 &&
    prevG >= 0 &&
    prevG <= 100 &&
    totalHours > 0
  ) {
    totalCumulativeHours = prevH + totalHours;
    cumulativeGpa = (prevG * prevH + weightedSum) / totalCumulativeHours;
  }

  return {
    evaluated,
    eligibleList,
    chosenGraceItem,
    totalHours,
    termGpa,
    cumulativeGpa,
    totalCumulativeHours
  };
}

function renderCourses() {
  const { evaluated, eligibleList, chosenGraceItem, termGpa, totalHours, cumulativeGpa, totalCumulativeHours } =
    computeSemesterResults();

  const container = document.getElementById('coursesList');
  container.innerHTML = '';

  evaluated.forEach((item, index) => {
    const c = item.course;
    const card = document.createElement('div');
    card.className = `course-card ${item.graceApplied ? 'grace-applied' : ''}`;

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
          <input type="number" class="input course-project" data-id="${c.id}" value="${c.project}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" />
        </div>
        <div class="field">
          <label>الامتحان</label>
          <input type="number" class="input course-exam" data-id="${c.id}" value="${c.exam}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" />
        </div>
        <div class="field">
          <label>الساعات</label>
          <input type="number" class="input course-hours" data-id="${c.id}" value="${c.hours}" min="1" max="20" step="1" inputmode="numeric" />
        </div>
      `
      : `
        <div class="field">
          <label>العلامة النهائية</label>
          <input type="number" class="input course-final" data-id="${c.id}" value="${c.finalMark}" min="0" max="100" step="any" inputmode="decimal" placeholder="0 - 100" />
        </div>
        <div class="field">
          <label>الساعات</label>
          <input type="number" class="input course-hours" data-id="${c.id}" value="${c.hours}" min="1" max="20" step="1" inputmode="numeric" />
        </div>
      `;

    let statusBadge = '<span class="badge info">بانتظار الإدخال</span>';
    let summaryText = 'أدخل علاماتك لتشوف نتيجتك.';

    if (item.errorMsg) {
      statusBadge = '<span class="badge fail">خطأ</span>';
      summaryText = item.errorMsg;
    } else if (item.valid) {
      if (item.graceApplied) {
        statusBadge = '<span class="badge grace">نجح بعلامتي المساعدة (60)</span>';
        summaryText = `كانت ${item.baseMark} وصارت <strong>60</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
      } else if (item.finalStatus === 'pass') {
        statusBadge = '<span class="badge pass">ناجح</span>';
        summaryText = `العلامة: <strong>${item.finalMark}</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
      } else if (item.eligibleForGrace && !item.graceApplied) {
        statusBadge = '<span class="badge fail">راسب (المساعدة مستخدمة بمادة تانية)</span>';
        summaryText = `تبقى <strong>${item.finalMark}</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
      } else {
        statusBadge = '<span class="badge fail">راسب</span>';
        summaryText = `العلامة: <strong>${item.finalMark}</strong> (${item.gradeInfo.letter} | ${item.gradeInfo.gpa4.toFixed(2)})`;
      }
    }

    const graceBtnHtml = (item.valid && item.eligibleForGrace && eligibleList.length > 1)
      ? `<button type="button" class="grace-select-btn ${item.graceApplied ? 'active' : ''}" data-grace-id="${c.id}">
           ${item.graceApplied ? 'مطبّقة عليها ✓' : 'طبّقها هون'}
         </button>`
      : '';

    card.innerHTML = `
      <div class="course-top">
        <div class="course-title-wrap">
          <span class="course-index">${index + 1}</span>
          <input type="text" class="input course-name-input" data-id="${c.id}" value="${escapeHtml(c.name)}" placeholder="اسم المادة" />
        </div>
        <div class="course-controls">
          <select class="input course-mode" data-id="${c.id}" style="width:auto; padding:6px 10px; font-size:0.84rem;">
            <option value="split" ${c.mode === 'split' ? 'selected' : ''}>مشروع + امتحان</option>
            <option value="final" ${c.mode === 'final' ? 'selected' : ''}>علامة نهائية مباشرة</option>
          </select>
          ${state.courses.length > 1 ? `<button type="button" class="btn-danger-sm delete-course" data-id="${c.id}">حذف</button>` : ''}
        </div>
      </div>
      <div class="course-inputs">${inputsHtml}</div>
      <div class="course-footer">
        <div>${statusBadge} <span style="margin-right:6px;">${summaryText}</span></div>
        <div>${graceBtnHtml}</div>
      </div>
    `;

    container.appendChild(card);
  });

  bindCourseEvents();
  renderGpaSummary({ eligibleList, chosenGraceItem, termGpa, totalHours, cumulativeGpa, totalCumulativeHours });
}

function renderGpaSummary({ eligibleList, chosenGraceItem, termGpa, totalHours, cumulativeGpa, totalCumulativeHours }) {
  const summaryEl = document.getElementById('gpaSummary');

  let bannerHtml = '';
  if (eligibleList.length > 1 && chosenGraceItem) {
    bannerHtml = `
      <div class="grace-banner">
        عندك أكثر من مادة مؤهلة لعلامتي المساعدة، وتم تطبيقها على <strong>${escapeHtml(chosenGraceItem.course.name)}</strong>. فيك تبدلها لأي مادة ثانية مؤهلة من الزر أدناه.
      </div>
    `;
  } else if (eligibleList.length === 1 && chosenGraceItem) {
    bannerHtml = `
      <div class="grace-banner">
        تم تطبيق علامتي المساعدة تلقائياً على <strong>${escapeHtml(chosenGraceItem.course.name)}</strong> لترتفع لـ 60.
      </div>
    `;
  }

  const termText = termGpa !== null ? `${termGpa.toFixed(2)}%` : '—';
  const termGrade = termGpa !== null ? getGradeInfo(termGpa) : null;
  const cumText = cumulativeGpa !== null ? `${cumulativeGpa.toFixed(2)}%` : '—';
  const cumGrade = cumulativeGpa !== null ? getGradeInfo(cumulativeGpa) : null;

  summaryEl.innerHTML = `
    ${bannerHtml}
    <div class="result-box">
      <span class="badge info">ملخص المعدل</span>
      <div class="metrics-row">
        <div class="metric-card">
          <span>ساعات الفصل</span>
          <strong>${totalHours}</strong>
        </div>
        <div class="metric-card">
          <span>المعدل الفصلي</span>
          <strong>${termText}${termGrade ? ` (${termGrade.letter})` : ''}</strong>
        </div>
        <div class="metric-card">
          <span>الساعات التراكمية</span>
          <strong>${totalCumulativeHours}</strong>
        </div>
        <div class="metric-card">
          <span>المعدل التراكمي</span>
          <strong>${cumText}${cumGrade ? ` (${cumGrade.letter})` : ''}</strong>
        </div>
      </div>
    </div>
  `;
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
      if (c) { c.project = e.target.value; saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.course-exam').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.exam = e.target.value; saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.course-final').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.finalMark = e.target.value; saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.course-hours').forEach(el => {
    el.addEventListener('input', e => {
      const c = state.courses.find(x => x.id === e.target.dataset.id);
      if (c) { c.hours = e.target.value; saveState(); renderCourses(); }
    });
  });

  document.querySelectorAll('.delete-course').forEach(el => {
    el.addEventListener('click', e => {
      const id = e.target.dataset.id;
      state.courses = state.courses.filter(x => x.id !== id);
      if (state.preferredGraceCourseId === id) state.preferredGraceCourseId = null;
      saveState();
      renderCourses();
    });
  });

  document.querySelectorAll('.grace-select-btn').forEach(el => {
    el.addEventListener('click', e => {
      state.preferredGraceCourseId = e.target.dataset.graceId;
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
initTabsAndWeight();

document.getElementById('neededWeight').addEventListener('change', renderNeededCalculator);
document.getElementById('neededProject').addEventListener('input', renderNeededCalculator);

document.getElementById('passWeight').addEventListener('change', renderPassCalculator);
document.getElementById('passProject').addEventListener('input', renderPassCalculator);
document.getElementById('passExam').addEventListener('input', renderPassCalculator);

document.getElementById('addCourseBtn').addEventListener('click', () => {
  state.courses.push(createDefaultCourse(state.courses.length + 1, state.globalWeight));
  saveState();
  renderCourses();
});

document.getElementById('resetAllBtn').addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  state = {
    globalWeight: 30,
    preferredGraceCourseId: null,
    prevHours: '',
    prevGpa: '',
    courses: [createDefaultCourse(1), createDefaultCourse(2)]
  };
  document.getElementById('prevHours').value = '';
  document.getElementById('prevGpa').value = '';
  initTabsAndWeight();
  renderCourses();
});

const prevHoursEl = document.getElementById('prevHours');
const prevGpaEl = document.getElementById('prevGpa');
prevHoursEl.value = state.prevHours;
prevGpaEl.value = state.prevGpa;

prevHoursEl.addEventListener('input', e => {
  state.prevHours = e.target.value;
  saveState();
  renderCourses();
});

prevGpaEl.addEventListener('input', e => {
  state.prevGpa = e.target.value;
  saveState();
  renderCourses();
});

renderNeededCalculator();
renderPassCalculator();
renderCourses();
