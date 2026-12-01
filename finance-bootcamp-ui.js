/* Giao diện lộ trình 32 giờ; dùng state và các helper của app.js khi render. */
let bootcampDay = 1;
let bootcampSelected = 'FB01';
let bootcampSearch = '';
let bootcampOptional = {};

function bootcampProgress(value) {
  return {
    done: value?.done || {},
    checks: value?.checks || {},
    theoryChecks: value?.theoryChecks || {},
    quiz: value?.quiz || {},
    notes: value?.notes || {}
  };
}

function bootcampNormalize(value) {
  return String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

function bootcampQuizScore(lesson) {
  const saved = state.bootcamp.quiz[lesson.id];
  if (!saved?.graded) return null;
  return lesson.quiz.filter((q, i) => saved.answers?.[i] === q.answer).length;
}

function renderFinanceBootcamp() {
  const course = window.FINANCE_BOOTCAMP;
  const all = course.lessons;
  const query = bootcampNormalize(bootcampSearch.trim());
  const visible = all.filter(l => l.day === bootcampDay && (!query || bootcampNormalize(
    [l.id, window.FINANCE_THEORY[l.id].title, window.FINANCE_THEORY[l.id].outcome,
      ...window.FINANCE_DEFINITIONS[l.id].flat(),
      ...window.FINANCE_THEORY[l.id].mechanism.flat(), ...window.FINANCE_THEORY[l.id].compare.flat(),
      ...window.FINANCE_THEORY[l.id].oral.flat(), l.story, ...l.theory.flat(), ...l.links].join(' ')
  ).includes(query)));
  const lesson = visible.find(l => l.id === bootcampSelected) || visible[0];
  if (lesson) bootcampSelected = lesson.id;
  const done = all.filter(l => state.bootcamp.done[l.id]).length;
  const dailyDone = all.filter(l => l.day === bootcampDay && state.bootcamp.done[l.id]).length;
  const day = course.days.find(d => d.id === bootcampDay);
  return `
    ${heading('Học lý thuyết · Hiểu cơ chế · Luyện lập luận', esc(course.title), `<span class="pill" id="bootcamp-progress">${done}/16 chặng · ${done * 2}/32 giờ theo kế hoạch</span>`)}
    <section class="bc-hero card">
      <div><span class="tag purple">${esc(course.subtitle)}</span><h2>${esc(course.project)}</h2>
      <p class="muted">${esc(course.stack)}. Ngày 1 xây nền và chuyển nội bộ; ngày 2 tập trung độ tin cậy, bảo mật và vận hành.</p></div>
      <div class="bc-rhythm">${course.rhythm.map(([label, minutes]) => `<div><b>${minutes}′</b><span>${esc(label)}</span></div>`).join('')}</div>
      <p class="bc-small">Mỗi chặng 120 phút học thực. Hai ngày × 16 giờ; thời gian nghỉ và ăn nằm ngoài lịch. Số giờ hoàn thành là quy đổi theo chặng, không phải đồng hồ đo thời gian thực.</p>
    </section>
    <details class="card section bc-setup"><summary>Cách đọc lý thuyết và phân bổ 32 giờ</summary><ol>${course.prerequisites.map(p => `<li>${richText(p)}</li>`).join('')}</ol>
    </details>
    <div class="bc-day-tabs section" role="group" aria-label="Chọn ngày học">
      ${course.days.map(d => `<button class="btn ${d.id === bootcampDay ? '' : 'alt'}" data-bc-day="${d.id}" aria-pressed="${d.id === bootcampDay}">${esc(d.title.split(' · ')[0])} · 16 giờ</button>`).join('')}
      <span class="muted">${dailyDone}/8 chặng của ngày ${bootcampDay}</span>
    </div>
    <div class="notice"><b>${esc(day.title)}</b><br>${esc(day.goal)}</div>
    <div class="bc-layout section">
      <aside class="card bc-outline" aria-label="Lộ trình theo giờ">
        <label for="bc-search"><b>Tìm trong ngày ${bootcampDay}</b></label>
        <input class="field" id="bc-search" type="search" value="${esc(bootcampSearch)}" placeholder="Ví dụ: transaction, tiền, FB08...">
        <p class="bc-small" role="status">${visible.length}/8 chặng · hỗ trợ không dấu</p>
        <div class="bc-lesson-nav">${visible.map(l => `<button class="bc-nav-item ${l.id === lesson?.id ? 'selected' : ''}" data-bc-lesson="${l.id}" ${l.id === lesson?.id ? 'aria-current="step"' : ''}>
          <span>${state.bootcamp.done[l.id] ? '✓' : String(l.slot).padStart(2, '0')} · Giờ ${(l.slot - 1) * 2 + 1}–${l.slot * 2}</span>
          <b>${esc(window.FINANCE_THEORY[l.id].title)}</b><small>${esc(l.level)}</small>
        </button>`).join('')}</div>
        <p class="bc-small">Học theo thứ tự. Có thể mở bài nền trong giáo trình 60 bài khi cần giải thích sâu hơn.</p>
      </aside>
      <div class="bc-detail" id="bc-detail">${lesson ? renderBootcampLesson(lesson, all) : `<section class="card empty"><h2>Không tìm thấy chặng phù hợp</h2><p>Thử từ khóa khác hoặc chuyển ngày.</p><button class="btn alt" id="bc-clear-search">Xóa tìm kiếm</button></section>`}</div>
    </div>
  `;
}

function renderBootcampLesson(l, all) {
  const reading = window.FINANCE_THEORY[l.id];
  const savedQuiz = state.bootcamp.quiz[l.id] || { answers: {} };
  const checks = state.bootcamp.theoryChecks[l.id] || {};
  const score = bootcampQuizScore(l);
  const currentIndex = all.findIndex(x => x.id === l.id);
  const prev = all[currentIndex - 1];
  const next = all[currentIndex + 1];
  return `
    <article class="card bc-lesson" data-bc-current="${l.id}">
      <div class="actions"><span class="tag purple">${l.id} · Ngày ${l.day}</span><span class="tag">Giờ ${(l.slot - 1) * 2 + 1}–${l.slot * 2} · 120 phút</span><span class="tag gray">${esc(l.level)}</span></div>
      <h2 class="bc-lesson-title">${esc(reading.title)}</h2>
      <div class="notice success"><b>Mục tiêu hiểu:</b> ${esc(reading.outcome)}</div>
      <section class="bc-section bc-definitions" aria-labelledby="bc-definitions-title"><h3 id="bc-definitions-title">1. Định nghĩa cơ bản · 20 phút</h3>
        <p class="bc-small">Đọc phần “là gì” trước. Chưa cần biết code; khi gặp từ chưa quen ở phần sau, quay lại các định nghĩa này.</p>
        <dl>${window.FINANCE_DEFINITIONS[l.id].map(([term, definition]) => `<div class="bc-definition"><dt>${esc(term)}</dt><dd>${richText(definition)}</dd></div>`).join('')}</dl>
      </section>
      <section class="bc-section"><h3>2. Liên hệ với tài chính</h3><p>${richText(l.story)}</p></section>
      <section class="bc-section"><h3>3. Nền tảng lý thuyết · 40 phút</h3>${l.theory.map(([title, body]) => `<div class="bc-theory"><h4>${esc(title)}</h4><p>${richText(body)}</p></div>`).join('')}</section>
      <section class="bc-section"><h3>4. Cơ chế và bản chất · 30 phút</h3>${reading.mechanism.map(([title, body]) => `<div class="bc-theory"><h4>${esc(title)}</h4><p>${richText(body)}</p></div>`).join('')}</section>
      <section class="bc-section"><h3>5. Phân biệt và đánh đổi · 20 phút</h3>
        <div class="table-wrap"><table class="comp-table"><thead><tr><th>Khái niệm</th><th>Phân biệt</th><th>Ý nghĩa trong tài chính</th></tr></thead><tbody>${reading.compare.map(row => `<tr>${row.map(cell => `<td>${richText(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
        <div class="bc-senior"><b>Góc nhìn senior</b><p>${richText(l.senior)}</p></div>
      </section>
      <section class="bc-section"><h3>6. Tổng kết và vấn đáp lý thuyết · 10 phút</h3>
        <h4>Ba ý cần nhớ</h4><ul>${reading.takeaways.map(text => `<li>${richText(text)}</li>`).join('')}</ul>
        ${reading.oral.map(([q,a]) => `<div class="bc-oral"><h4>${esc(q)}</h4><p>${richText(a)}</p></div>`).join('')}
        <p class="bc-small">Thử diễn đạt lại bằng lời của bạn: khái niệm là gì, cơ chế hoạt động ra sao, khi nào áp dụng và giới hạn ở đâu.</p>
      </section>
      <section class="bc-section"><h3>Lưu tiến độ đọc và ghi chú</h3>
        <div class="checklist">${reading.takeaways.map((text, i) => `<label class="checkline"><input type="checkbox" data-bc-check="${i}" ${checks[i] ? 'checked' : ''}><span>Tôi giải thích được: ${esc(text)}</span></label>`).join('')}</div>
        <p class="bc-small">Checklist giúp tự ôn. Bạn tự đánh dấu đã học theo mức độ hiểu; không cần làm quiz hoặc chạy code.</p>
        <button class="btn ${state.bootcamp.done[l.id] ? 'success' : ''}" id="bc-complete">${state.bootcamp.done[l.id] ? '✓ Đã học · Bỏ đánh dấu' : 'Đánh dấu đã học chuyên đề'}</button>
        <label class="bc-note-label" for="bc-note">Ghi chú lý thuyết và câu hỏi còn chưa rõ</label>
        <textarea class="field" id="bc-note" rows="5" placeholder="Tóm tắt khái niệm bằng lời của mình, điều kiện áp dụng và điểm còn chưa rõ...">${esc(state.bootcamp.notes[l.id] || '')}</textarea>
        <small id="bc-note-status" role="status">Ghi chú tự lưu trên trình duyệt và đi kèm sao lưu/mã đồng bộ.</small>
      </section>
      <details class="bc-section bc-optional" data-bc-optional="quiz" ${bootcampOptional[l.id]?.quiz ? 'open' : ''}><summary>Tự kiểm tra kiến thức · tùy chọn</summary>
        <p class="bc-small">Phần ôn thêm sau khi đọc; không phải điều kiện hoàn thành chuyên đề.</p>
        ${l.quiz.map((q, i) => `<fieldset class="bc-quiz"><legend>${i + 1}. ${esc(q.q)}</legend>
          ${q.options.map((option, oi) => `<label class="bc-option"><input type="radio" name="bc-quiz-${i}" data-bc-question="${i}" value="${oi}" ${savedQuiz.answers?.[i] === oi ? 'checked' : ''}><span>${esc(option)}</span></label>`).join('')}
          ${savedQuiz.graded ? `<p class="${savedQuiz.answers?.[i] === q.answer ? 'bc-correct' : 'bc-wrong'}">${savedQuiz.answers?.[i] === q.answer ? '✓ Đúng' : 'Cần xem lại'} · Đáp án: ${esc(q.options[q.answer])}. ${esc(q.why)}</p>` : ''}
        </fieldset>`).join('')}
        <div class="actions"><button class="btn" id="bc-grade">Chấm quiz</button><span id="bc-quiz-result" role="status">${score === null ? 'Chọn đủ đáp án rồi chấm.' : `Kết quả ${score}/${l.quiz.length}`}</span></div>
      </details>
      <details class="bc-section bc-optional" data-bc-optional="reference" ${bootcampOptional[l.id]?.reference ? 'open' : ''}><summary>Code và thực hành tham khảo · chỉ mở khi cần</summary>
        <p class="bc-small">Tài liệu phụ để kiểm chứng khái niệm. Không thuộc thời lượng lý thuyết 120 phút và không bắt buộc thực hiện.</p>
        ${l.examples.map((ex, index) => `<section class="bc-example"><div class="row"><h4>${esc(ex.title)}</h4><button class="btn sm alt" data-bc-copy="${index}" aria-label="Sao chép ví dụ ${index + 1}">Copy code</button></div>
          <p class="bc-small">${esc(ex.kind)} · ${esc(ex.lang)}</p>
          <pre class="code">${highlightCode(ex.code, true)}</pre>
          <div class="bc-expected"><b>Kết quả và phạm vi</b><p>${esc(ex.expected)}</p></div>
          <ul>${ex.explain.map(p => `<li>${richText(p)}</li>`).join('')}</ul>
        </section>`).join('')}
        <h4>Gợi ý thực hành thêm</h4><ol class="bc-lab">${l.lab.map(step => `<li>${richText(step)}</li>`).join('')}</ol>
      </details>
      <section class="bc-section"><h3>Đọc sâu và tài liệu gốc</h3>
        <div class="actions">${l.links.map(id => LESSONS.find(x => x.id === id)).filter(Boolean).map(item => `<button class="btn sm alt" data-lesson="${item.id}" title="${esc(item.title)}">Bài ${item.id}</button>`).join('')}</div>
        <ul>${l.sources.map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a></li>`).join('')}</ul>
        <p class="bc-small">Khóa học chọn Java 21 và Spring Boot 3.5 để giữ nhất quán ví dụ. Trang tài liệu không ghim phiên bản có thể hiển thị bản mới hơn; đối chiếu API với dependency của backend lab.</p>
      </section>
      <nav class="bc-prev-next" aria-label="Chuyển chặng">
        ${prev ? `<button class="btn alt" data-bc-lesson="${prev.id}">← ${prev.id} · Chặng trước</button>` : '<span></span>'}
        ${next ? `<button class="btn" data-bc-lesson="${next.id}">${next.id} · Chặng tiếp →</button>` : '<span class="tag green">Đã đến cuối lộ trình 32 giờ</span>'}
      </nav>
    </article>
  `;
}

function wireFinanceBootcamp() {
  const course = window.FINANCE_BOOTCAMP;
  const rerender = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };
  document.querySelectorAll('[data-bc-day]').forEach(button => {
    button.onclick = () => {
      bootcampDay = Number(button.dataset.bcDay);
      bootcampSearch = '';
      bootcampSelected = course.lessons.find(l => l.day === bootcampDay).id;
      render();
    };
  });
  document.querySelectorAll('[data-bc-lesson]').forEach(button => {
    button.onclick = () => {
      const l = course.lessons.find(x => x.id === button.dataset.bcLesson);
      bootcampSelected = l.id;
      bootcampDay = l.day;
      bootcampSearch = '';
      render();
      document.getElementById('bc-detail').scrollIntoView({ block: 'start' });
    };
  });
  document.getElementById('bc-search').oninput = e => {
    bootcampSearch = e.target.value;
    const pos = e.target.selectionStart;
    rerender();
    const input = document.getElementById('bc-search');
    input.focus({ preventScroll: true });
    input.setSelectionRange(pos, pos);
  };
  const clear = document.getElementById('bc-clear-search');
  if (clear) clear.onclick = () => { bootcampSearch = ''; render(); };
  const l = course.lessons.find(x => x.id === document.querySelector('[data-bc-current]')?.dataset.bcCurrent);
  if (!l) return;
  document.querySelectorAll('[data-bc-optional]').forEach(details => {
    details.ontoggle = () => {
      bootcampOptional[l.id] = bootcampOptional[l.id] || {};
      bootcampOptional[l.id][details.dataset.bcOptional] = details.open;
    };
  });
  document.querySelectorAll('[data-bc-copy]').forEach(button => {
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(l.examples[Number(button.dataset.bcCopy)].code);
        showToast('Đã sao chép code. Xem loại ví dụ và điều kiện chạy phía trên.');
      } catch (_) { showToast('Hãy chọn đoạn code và nhấn Ctrl+C để sao chép.'); }
    };
  });
  document.querySelectorAll('[data-bc-question]').forEach(input => {
    input.onchange = () => {
      const saved = state.bootcamp.quiz[l.id] || { answers: {} };
      saved.answers[input.dataset.bcQuestion] = Number(input.value);
      saved.graded = false;
      state.bootcamp.quiz[l.id] = saved;
      save();
      rerender();
    };
  });
  document.getElementById('bc-grade').onclick = () => {
    const saved = state.bootcamp.quiz[l.id];
    if (!saved || !l.quiz.every((_, i) => Number.isInteger(saved.answers?.[i]))) {
      document.getElementById('bc-quiz-result').textContent = 'Hãy chọn đủ đáp án trước khi chấm.';
      return;
    }
    saved.graded = true;
    save();
    rerender();
  };
  document.querySelectorAll('[data-bc-check]').forEach(input => {
    input.onchange = () => {
      const checks = state.bootcamp.theoryChecks[l.id] || {};
      checks[input.dataset.bcCheck] = input.checked;
      state.bootcamp.theoryChecks[l.id] = checks;
      save();
      rerender();
    };
  });
  document.getElementById('bc-complete').onclick = () => {
    if (state.bootcamp.done[l.id]) delete state.bootcamp.done[l.id];
    else {
      state.bootcamp.done[l.id] = true;
      record('bootcamp-completed', l.id);
    }
    save();
    rerender();
  };
  document.getElementById('bc-note').oninput = e => {
    state.bootcamp.notes[l.id] = e.target.value;
    save();
    document.getElementById('bc-note-status').textContent = 'Đã tự lưu ghi chú trên trình duyệt.';
  };
}
