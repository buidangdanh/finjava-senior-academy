/* Giao diện lộ trình 32 giờ (Java & Spring Boot tài chính · 2 ngày) kèm tính năng chuyển văn bản thành giọng đọc Tiếng Việt cho từng mục. */
let bootcampDay = 1;
let bootcampSelected = 'FB01';
let bootcampSearch = '';
let bootcampOptional = {};

/* ================= BỘ ĐỌC GIỌNG NÓI TIẾNG VIỆT (WEB SPEECH + AI VITS FALLBACK) ================= */
let bcSpeechMap = {};
let bcActiveSpeechKey = '';
let bcSpeechToken = 0;
let bcAudioEl = null;
let bcVitsModulePromise = null;
let bcStatusMessage = '';
let bcVoicesBound = false;

function bootcampProgress(value) {
  return {
    done: value?.done || {},
    checks: value?.checks || {},
    theoryChecks: value?.theoryChecks || {},
    quiz: value?.quiz || {},
    notes: value?.notes || {},
    ttsRate: Number(value?.ttsRate) || 1,
    ttsVoice: value?.ttsVoice || 'auto'
  };
}

function bcGetNativeViVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  return all
    .filter(v => /^vi([-_]|$)/i.test(v.lang || '') || /vietnam|tiếng việt|tieng viet|hoaimy|namminh/i.test(v.name || ''))
    .sort((a, b) => {
      const score = v =>
        (/natural|online|hoaimy|namminh/i.test(v.name) ? 4 : 0) +
        (/google/i.test(v.name) ? 2 : 0) +
        (v.localService ? 1 : 0);
      return score(b) - score(a);
    });
}

function bcBindVoicesChangedOnce() {
  if (bcVoicesBound || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  bcVoicesBound = true;
  if ('onvoiceschanged' in window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      const sel = document.getElementById('bc-tts-voice');
      if (sel) {
        const cur = state?.bootcamp?.ttsVoice || 'auto';
        sel.innerHTML = bcRenderVoiceOptions(cur);
      }
    });
  }
}

function bcRenderVoiceOptions(selectedVoice) {
  const viVoices = bcGetNativeViVoices();
  const opts = [
    `<option value="auto" ${selectedVoice === 'auto' ? 'selected' : ''}>Tự động · Giọng Tiếng Việt chuẩn (${viVoices.length ? viVoices[0].name.replace(/Microsoft |Online \(Natural\) - /g, '') : 'AI Tiếng Việt'})</option>`
  ];
  viVoices.forEach(v => {
    const val = 'native:' + v.voiceURI;
    opts.push(`<option value="${esc(val)}" ${selectedVoice === val ? 'selected' : ''}>Trình duyệt: ${esc(v.name)}</option>`);
  });
  opts.push(
    `<option value="vits:vi_VN-vivos-x_low" ${selectedVoice === 'vits:vi_VN-vivos-x_low' ? 'selected' : ''}>AI Tiếng Việt · Nhanh (Chạy mọi trình duyệt)</option>`,
    `<option value="vits:vi_VN-vais1000-medium" ${selectedVoice === 'vits:vi_VN-vais1000-medium' ? 'selected' : ''}>AI Tiếng Việt · Giọng Nữ Studio (VAIS)</option>`
  );
  return opts.join('');
}

function bcFormatSpeechText(raw) {
  let s = String(raw ?? '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[—–]/g, ', ')
    .replace(/·/g, ', ')
    .replace(/→/g, ' dẫn tới ')
    .replace(/×/g, ' nhân ')
    .replace(/>=/g, ' lớn hơn hoặc bằng ')
    .replace(/<=/g, ' nhỏ hơn hoặc bằng ')
    .replace(/!=/g, ' khác ')
    .replace(/==/g, ' bằng ')
    .replace(/\.java\b/gi, ' chấm java')
    .replace(/\.class\b/gi, ' chấm class')
    .replace(/pom\.xml\b/gi, 'pom chấm x m l')
    .replace(/@([A-Za-z][A-Za-z0-9_]*)/g, 'a còng $1')
    .replace(/\bO\(1\)/g, 'O một')
    .replace(/\bO\(n\)/gi, 'O n')
    .replace(/\bO\(n\s*\+\s*m\)/gi, 'O n cộng m')
    .replace(/\bO\(k\s*log\s*k\)/gi, 'O k log k')
    .replace(/\bO\(log\s*n\)/gi, 'O log n')
    .replace(/\bN\+1\b/g, 'N cộng một')
    .replace(/\bI\/O\b/g, 'I O')
    .replace(/\bBOLA\/IDOR\b/g, 'BOLA và IDOR')
    .replace(/\bJVM\b/g, 'J V M')
    .replace(/\bJDK\b/g, 'J D K')
    .replace(/\bJRE\b/g, 'J R E')
    .replace(/\bOOP\b/g, 'O O P')
    .replace(/\bSQL\b/g, 'S Q L')
    .replace(/\bJPA\b/g, 'J P A')
    .replace(/\bORM\b/g, 'O R M')
    .replace(/\bDTO\b/g, 'D T O')
    .replace(/\bAPI\b/g, 'A P I')
    .replace(/\bHTTPS\b/g, 'H T T P S')
    .replace(/\bHTTP\b/g, 'H T T P')
    .replace(/\bCSRF\b/g, 'C S R F')
    .replace(/\bCORS\b/g, 'C O R S')
    .replace(/\bJWT\b/g, 'J W T')
    .replace(/\bJWS\b/g, 'J W S')
    .replace(/\bMVCC\b/g, 'M V C C')
    .replace(/\bACID\b/g, 'A C I D')
    .replace(/\bDLT\b/g, 'D L T')
    .replace(/\bCDC\b/g, 'C D C')
    .replace(/\bTTL\b/g, 'T T L')
    .replace(/\bGC\b/g, 'G C')
    .replace(/\bDI\b/g, 'D I')
    .replace(/\bIoC\b/g, 'I o C')
    .replace(/\bAOP\b/g, 'A O P')
    .replace(/\bSLA\b/g, 'S L A')
    .replace(/\bSLO\b/g, 'S L O')
    .replace(/\bSLI\b/g, 'S L I')
    .replace(/\bCPU\b/g, 'C P U')
    .replace(/\bDB\b/g, 'D B')
    .replace(/\bID\b/g, 'I D')
    .replace(/\bVND\b/g, 'Việt Nam Đồng')
    .replace(/\bUSD\b/g, 'U S D')
    .replace(/\s+/g, ' ')
    .trim();
  if (s && !/[.!?]$/.test(s)) s += '.';
  return s;
}

function bcSplitChunks(text, maxLen = 210) {
  const cleaned = bcFormatSpeechText(text);
  if (!cleaned) return [];
  const rawSentences = cleaned.split(/(?<=[.!?;])\s+/);
  const chunks = [];
  for (const sent of rawSentences) {
    if (sent.length <= maxLen) {
      chunks.push(sent);
    } else {
      const clauses = sent.split(/,\s+/);
      let buf = '';
      for (const cl of clauses) {
        const next = buf ? buf + ', ' + cl : cl;
        if (next.length <= maxLen) {
          buf = next;
        } else {
          if (buf) chunks.push(buf);
          if (cl.length <= maxLen) {
            buf = cl;
          } else {
            const words = cl.split(' ');
            let wbuf = '';
            for (const w of words) {
              if ((wbuf + ' ' + w).trim().length <= maxLen) {
                wbuf = (wbuf + ' ' + w).trim();
              } else {
                if (wbuf) chunks.push(wbuf);
                wbuf = w;
              }
            }
            buf = wbuf;
          }
        }
      }
      if (buf) chunks.push(buf);
    }
  }
  return chunks.filter(Boolean);
}

function bcSyncSpeakingDom(statusText) {
  bcStatusMessage = statusText || '';
  const statusEl = document.getElementById('bc-tts-status');
  if (statusEl) {
    statusEl.textContent =
      bcStatusMessage ||
      (bcActiveSpeechKey
        ? `🔊 Đang đọc: ${bcSpeechMap[bcActiveSpeechKey]?.label || ''}`
        : 'Sẵn sàng chuyển văn bản thành giọng đọc Tiếng Việt');
  }
  const stopTop = document.getElementById('bc-tts-stop');
  if (stopTop) stopTop.style.display = bcActiveSpeechKey ? 'inline-flex' : 'none';

  document.querySelectorAll('[data-bc-speak]').forEach(btn => {
    const key = btn.dataset.bcSpeak;
    const active = key === bcActiveSpeechKey;
    btn.classList.toggle('is-speaking', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    const defaultLabel = btn.dataset.bcLabel || '🔊 Đọc';
    btn.textContent = active ? '⏹ Đừng đọc' : defaultLabel;
  });

  document.querySelectorAll('[data-bc-box]').forEach(box => {
    box.classList.toggle('bc-speaking-box', box.dataset.bcBox === bcActiveSpeechKey);
  });
}

function bcStopSpeech() {
  bcSpeechToken++;
  bcActiveSpeechKey = '';
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (_) {}
  }
  if (bcAudioEl) {
    try {
      bcAudioEl.pause();
      bcAudioEl.removeAttribute('src');
      bcAudioEl.load();
    } catch (_) {}
  }
  bcSyncSpeakingDom('');
}

async function bcGetVits() {
  if (!bcVitsModulePromise) {
    bcVitsModulePromise = import('https://esm.sh/@diffusionstudio/vits-web@1.0.3');
  }
  return bcVitsModulePromise;
}

async function bcPlayWithVits(chunks, voiceId, rate, token, label) {
  bcSyncSpeakingDom(`⏳ Đang khởi tạo giọng đọc AI Tiếng Việt cho "${label}"...`);
  const vits = await bcGetVits();
  if (token !== bcSpeechToken) return;

  let storedList = [];
  try {
    storedList = await vits.stored();
  } catch (_) {}

  if (!storedList.includes(voiceId)) {
    await vits.download(voiceId, prog => {
      if (token !== bcSpeechToken) return;
      const pctNum = prog.total ? Math.min(99, Math.round((prog.loaded / prog.total) * 100)) : 0;
      bcSyncSpeakingDom(`⏳ Tải gói giọng đọc Tiếng Việt lần đầu (${pctNum}%) — các lần sau đọc tức thì...`);
    });
  }
  if (token !== bcSpeechToken) return;

  if (!bcAudioEl) bcAudioEl = new Audio();
  let nextBlobPromise = vits.predict({ text: chunks[0], voiceId });

  for (let i = 0; i < chunks.length; i++) {
    if (token !== bcSpeechToken) return;
    bcSyncSpeakingDom(`🔊 Đang đọc (${i + 1}/${chunks.length}): ${label}`);
    const wavBlob = await nextBlobPromise;
    if (token !== bcSpeechToken) return;

    if (i + 1 < chunks.length) {
      nextBlobPromise = vits.predict({ text: chunks[i + 1], voiceId });
    }

    const blobUrl = URL.createObjectURL(wavBlob);
    try {
      await new Promise((resolve, reject) => {
        bcAudioEl.src = blobUrl;
        bcAudioEl.playbackRate = rate;
        bcAudioEl.onended = () => resolve();
        bcAudioEl.onerror = err => reject(err);
        const playPromise = bcAudioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(reject);
        }
      });
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }

  if (token === bcSpeechToken) {
    bcActiveSpeechKey = '';
    bcSyncSpeakingDom('✓ Đã đọc xong');
  }
}

function bcPlayWithNativeSpeech(chunks, voiceObj, rate, token, label) {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  let idx = 0;

  const speakNext = () => {
    if (token !== bcSpeechToken) return;
    if (idx >= chunks.length) {
      bcActiveSpeechKey = '';
      bcSyncSpeakingDom('✓ Đã đọc xong');
      return;
    }
    const u = new SpeechSynthesisUtterance(chunks[idx]);
    u.lang = voiceObj?.lang || 'vi-VN';
    if (voiceObj) u.voice = voiceObj;
    u.rate = rate;
    bcSyncSpeakingDom(`🔊 Đang đọc (${idx + 1}/${chunks.length}): ${label}`);
    u.onend = () => {
      idx++;
      speakNext();
    };
    u.onerror = () => {
      if (token === bcSpeechToken) {
        bcActiveSpeechKey = '';
        bcSyncSpeakingDom('Đã dừng giọng đọc');
      }
    };
    window.speechSynthesis.speak(u);
  };

  speakNext();
  return true;
}

async function bcSpeakByKey(key) {
  if (bcActiveSpeechKey === key) {
    bcStopSpeech();
    return;
  }
  const item = bcSpeechMap[key];
  if (!item || !item.text) return;

  bcStopSpeech();
  const token = ++bcSpeechToken;
  bcActiveSpeechKey = key;

  const rate = Number(state?.bootcamp?.ttsRate) || 1;
  const pref = state?.bootcamp?.ttsVoice || 'auto';
  const chunks = bcSplitChunks(item.text);
  if (!chunks.length) {
    bcStopSpeech();
    return;
  }

  const viVoices = bcGetNativeViVoices();
  let chosenNative = null;
  let chosenVitsId = null;

  if (pref.startsWith('vits:')) {
    chosenVitsId = pref.slice(5);
  } else if (pref.startsWith('native:')) {
    const uri = pref.slice(7);
    chosenNative = viVoices.find(v => v.voiceURI === uri) || viVoices[0] || null;
    if (!chosenNative) chosenVitsId = 'vi_VN-vivos-x_low';
  } else {
    if (viVoices.length > 0) chosenNative = viVoices[0];
    else chosenVitsId = 'vi_VN-vivos-x_low';
  }

  bcSyncSpeakingDom(`🔊 Đang chuẩn bị đọc: ${item.label}`);

  if (chosenNative) {
    bcPlayWithNativeSpeech(chunks, chosenNative, rate, token, item.label);
  } else {
    try {
      await bcPlayWithVits(chunks, chosenVitsId || 'vi_VN-vivos-x_low', rate, token, item.label);
    } catch (err) {
      console.warn('VITS fallback error, trying Web Speech vi-VN:', err);
      if (token === bcSpeechToken) {
        if (!bcPlayWithNativeSpeech(chunks, null, rate, token, item.label)) {
          bcActiveSpeechKey = '';
          bcSyncSpeakingDom('⚠️ Trình duyệt hiện tại chặn phát âm thanh tự động.');
        }
      }
    }
  }
}

function bcSpeakBtn(key, labelText = '🔊 Đọc', ariaLabel = '') {
  const active = bcActiveSpeechKey === key;
  return `<button type="button" class="bc-tts-btn ${active ? 'is-speaking' : ''}" data-bc-speak="${esc(key)}" data-bc-label="${esc(labelText)}" aria-pressed="${active}" ${ariaLabel ? `aria-label="${esc(ariaLabel)}"` : ''}>${active ? '⏹ Đừng đọc' : esc(labelText)}</button>`;
}

/* ================= RENDER GIAO DIỆN CHÍNH ================= */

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
  bcBindVoicesChangedOnce();
  state.bootcamp = bootcampProgress(state.bootcamp);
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
    ${heading('Học lý thuyết · Hiểu cơ chế · Nghe giảng Tiếng Việt', esc(course.title), `<span class="pill" id="bootcamp-progress">${done}/16 chặng · ${done * 2}/32 giờ theo kế hoạch</span>`)}
    <section class="bc-hero card">
      <div><span class="tag purple">${esc(course.subtitle)}</span><h2>${esc(course.project)}</h2>
      <p class="muted">${esc(course.stack)}. Ngày 1 xây nền và chuyển nội bộ; ngày 2 tập trung độ tin cậy, bảo mật và vận hành.</p></div>
      <div class="bc-rhythm">${course.rhythm.map(([label, minutes]) => `<div><b>${minutes}′</b><span>${esc(label)}</span></div>`).join('')}</div>
      <p class="bc-small">Mỗi chặng 120 phút học thực. Cạnh từng khái niệm (như Java, Bytecode, JVM...) và dưới mỗi phần học đều có nút <b>🔊 Đọc</b> để bạn vừa nghe vừa ngẫm.</p>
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

function bcBuildSpeechRegistry(l, reading, defs) {
  const map = {};
  defs.forEach(([term, def], i) => {
    map[`def-${i}`] = { label: term, text: `${term}. ${def}` };
  });
  map['sec-1'] = {
    label: 'Phần 1. Định nghĩa cơ bản',
    text: `Phần 1, Định nghĩa cơ bản. ` + defs.map(([t, d]) => `${t}. ${d}`).join(' ')
  };
  map['outcome'] = {
    label: 'Mục tiêu hiểu',
    text: `${reading.title}. Mục tiêu hiểu: ${reading.outcome}`
  };
  map['sec-2'] = {
    label: 'Phần 2. Liên hệ với tài chính',
    text: `Phần 2, Liên hệ với tài chính. ${l.story}`
  };
  l.theory.forEach(([title, body], i) => {
    map[`theory-${i}`] = { label: title, text: `${title}. ${body}` };
  });
  map['sec-3'] = {
    label: 'Phần 3. Nền tảng lý thuyết',
    text: `Phần 3, Nền tảng lý thuyết. ` + l.theory.map(([t, b]) => `${t}. ${b}`).join(' ')
  };
  reading.mechanism.forEach(([title, body], i) => {
    map[`mech-${i}`] = { label: title, text: `${title}. ${body}` };
  });
  map['sec-4'] = {
    label: 'Phần 4. Cơ chế và bản chất',
    text: `Phần 4, Cơ chế và bản chất. ` + reading.mechanism.map(([t, b]) => `${t}. ${b}`).join(' ')
  };
  reading.compare.forEach((row, i) => {
    map[`cmp-${i}`] = {
      label: row[0],
      text: `${row[0]}. Phân biệt: ${row[1]} Ý nghĩa trong tài chính: ${row[2]}`
    };
  });
  map['senior'] = {
    label: 'Góc nhìn senior',
    text: `Góc nhìn senior. ${l.senior}`
  };
  map['sec-5'] = {
    label: 'Phần 5. Phân biệt và đánh đổi',
    text:
      `Phần 5, Phân biệt và đánh đổi. ` +
      reading.compare.map(r => `${r[0]}. Phân biệt: ${r[1]} Ý nghĩa trong tài chính: ${r[2]}`).join(' ') +
      ` Góc nhìn senior: ${l.senior}`
  };
  map['takeaways'] = {
    label: 'Ba ý cần nhớ',
    text: `Ba ý cần nhớ. ` + reading.takeaways.map((t, i) => `Ý ${i + 1}: ${t}`).join(' ')
  };
  reading.oral.forEach(([q, a], i) => {
    map[`oral-${i}`] = { label: q, text: `Câu hỏi: ${q} Trả lời: ${a}` };
  });
  map['sec-6'] = {
    label: 'Phần 6. Tổng kết và vấn đáp lý thuyết',
    text:
      map['takeaways'].text +
      ' ' +
      reading.oral.map(([q, a]) => `Câu hỏi: ${q} Trả lời: ${a}`).join(' ')
  };
  l.quiz.forEach((q, i) => {
    map[`quiz-${i}`] = {
      label: `Câu hỏi ${i + 1}`,
      text: `Câu ${i + 1}: ${q.q} Các lựa chọn: ` + q.options.map((o, oi) => `${String.fromCharCode(65 + oi)}, ${o}`).join('. ')
    };
  });
  l.examples.forEach((ex, i) => {
    map[`ex-${i}`] = {
      label: ex.title,
      text: `Ví dụ: ${ex.title}. Kết quả và phạm vi: ${ex.expected} Giải thích: ${ex.explain.join(' ')}`
    };
  });
  map['all'] = {
    label: `Toàn bộ chuyên đề ${l.id}`,
    text: [
      map['outcome'].text,
      map['sec-1'].text,
      map['sec-2'].text,
      map['sec-3'].text,
      map['sec-4'].text,
      map['sec-5'].text,
      map['sec-6'].text
    ].join(' ')
  };
  return map;
}

function renderBootcampLesson(l, all) {
  const reading = window.FINANCE_THEORY[l.id];
  const defs = window.FINANCE_DEFINITIONS[l.id] || [];
  bcSpeechMap = bcBuildSpeechRegistry(l, reading, defs);

  const savedQuiz = state.bootcamp.quiz[l.id] || { answers: {} };
  const checks = state.bootcamp.theoryChecks[l.id] || {};
  const score = bootcampQuizScore(l);
  const currentIndex = all.findIndex(x => x.id === l.id);
  const prev = all[currentIndex - 1];
  const next = all[currentIndex + 1];
  const rate = Number(state.bootcamp.ttsRate) || 1;
  const voicePref = state.bootcamp.ttsVoice || 'auto';

  return `
    <article class="card bc-lesson" data-bc-current="${l.id}">
      <div class="actions"><span class="tag purple">${l.id} · Ngày ${l.day}</span><span class="tag">Giờ ${(l.slot - 1) * 2 + 1}–${l.slot * 2} · 120 phút</span><span class="tag gray">${esc(l.level)}</span></div>
      <h2 class="bc-lesson-title">${esc(reading.title)}</h2>

      <div class="bc-tts-bar" role="region" aria-label="Điều khiển giọng đọc Tiếng Việt">
        <div class="bc-tts-controls">
          ${bcSpeakBtn('all', '🔊 Đọc cả chuyên đề', 'Đọc toàn bộ chuyên đề')}
          <button type="button" class="btn sm danger" id="bc-tts-stop" style="display:${bcActiveSpeechKey ? 'inline-flex' : 'none'}">⏹ Dừng</button>
          <label class="bc-small" for="bc-tts-voice" style="display:inline">Giọng:</label>
          <select id="bc-tts-voice" class="bc-tts-select" aria-label="Chọn giọng đọc Tiếng Việt">
            ${bcRenderVoiceOptions(voicePref)}
          </select>
          <label class="bc-small" for="bc-tts-rate" style="display:inline">Tốc độ:</label>
          <select id="bc-tts-rate" class="bc-tts-select" aria-label="Chọn tốc độ đọc">
            ${[0.85, 1, 1.15, 1.3].map(r => `<option value="${r}" ${rate === r ? 'selected' : ''}>${r}x</option>`).join('')}
          </select>
        </div>
        <span class="bc-tts-status" id="bc-tts-status" role="status">${esc(bcStatusMessage || 'Bấm nút 🔊 Đọc cạnh bất kỳ mục nào để nghe')}</span>
      </div>

      <div class="notice success bc-item-head" data-bc-box="outcome">
        <span><b>Mục tiêu hiểu:</b> ${esc(reading.outcome)}</span>
        ${bcSpeakBtn('outcome', '🔊 Đọc mục tiêu', 'Đọc mục tiêu chuyên đề')}
      </div>

      <section class="bc-section bc-definitions" data-bc-box="sec-1" aria-labelledby="bc-definitions-title">
        <div class="bc-sec-head">
          <h3 id="bc-definitions-title">1. Định nghĩa cơ bản · 20 phút</h3>
          ${bcSpeakBtn('sec-1', '🔊 Đọc cả phần 1', 'Đọc toàn bộ phần 1 Định nghĩa cơ bản')}
        </div>
        <p class="bc-small" style="margin-top:8px">Đọc phần “là gì” trước. Bấm nút <b>🔊 Đọc</b> ngay cạnh tên từng khái niệm để nghe giải thích.</p>
        <dl>
          ${defs.map(([term, definition], i) => `
            <div class="bc-definition ${bcActiveSpeechKey === `def-${i}` ? 'bc-speaking-box' : ''}" data-bc-box="def-${i}">
              <dt class="bc-item-head">
                <span class="bc-def-term-group">
                  <span class="bc-term-badge">${esc(term)}</span>
                  ${bcSpeakBtn(`def-${i}`, '🔊 Đọc', `Đọc định nghĩa ${term}`)}
                </span>
              </dt>
              <dd>${richText(definition)}</dd>
            </div>`).join('')}
        </dl>
      </section>

      <section class="bc-section ${bcActiveSpeechKey === 'sec-2' ? 'bc-speaking-box' : ''}" data-bc-box="sec-2">
        <div class="bc-sec-head">
          <h3>2. Liên hệ với tài chính</h3>
          ${bcSpeakBtn('sec-2', '🔊 Đọc phần 2', 'Đọc phần 2 Liên hệ với tài chính')}
        </div>
        <p style="margin-top:10px">${richText(l.story)}</p>
      </section>

      <section class="bc-section" data-bc-box="sec-3">
        <div class="bc-sec-head">
          <h3>3. Nền tảng lý thuyết · 40 phút</h3>
          ${bcSpeakBtn('sec-3', '🔊 Đọc cả phần 3', 'Đọc toàn bộ phần 3 Nền tảng lý thuyết')}
        </div>
        ${l.theory.map(([title, body], i) => `
          <div class="bc-theory ${bcActiveSpeechKey === `theory-${i}` ? 'bc-speaking-box' : ''}" data-bc-box="theory-${i}">
            <div class="bc-item-head">
              <h4>${esc(title)}</h4>
              ${bcSpeakBtn(`theory-${i}`, '🔊 Đọc', `Đọc mục ${title}`)}
            </div>
            <p>${richText(body)}</p>
          </div>`).join('')}
      </section>

      <section class="bc-section" data-bc-box="sec-4">
        <div class="bc-sec-head">
          <h3>4. Cơ chế và bản chất · 30 phút</h3>
          ${bcSpeakBtn('sec-4', '🔊 Đọc cả phần 4', 'Đọc toàn bộ phần 4 Cơ chế và bản chất')}
        </div>
        ${reading.mechanism.map(([title, body], i) => `
          <div class="bc-theory ${bcActiveSpeechKey === `mech-${i}` ? 'bc-speaking-box' : ''}" data-bc-box="mech-${i}">
            <div class="bc-item-head">
              <h4>${esc(title)}</h4>
              ${bcSpeakBtn(`mech-${i}`, '🔊 Đọc', `Đọc cơ chế ${title}`)}
            </div>
            <p>${richText(body)}</p>
          </div>`).join('')}
      </section>

      <section class="bc-section" data-bc-box="sec-5">
        <div class="bc-sec-head" style="margin-bottom:12px">
          <h3>5. Phân biệt và đánh đổi · 20 phút</h3>
          ${bcSpeakBtn('sec-5', '🔊 Đọc cả phần 5', 'Đọc toàn bộ phần 5 Phân biệt và đánh đổi')}
        </div>
        <div class="table-wrap">
          <table class="comp-table">
            <thead><tr><th>Khái niệm</th><th>Phân biệt</th><th>Ý nghĩa trong tài chính</th></tr></thead>
            <tbody>
              ${reading.compare.map((row, i) => `
                <tr data-bc-box="cmp-${i}" class="${bcActiveSpeechKey === `cmp-${i}` ? 'bc-speaking-box' : ''}">
                  <td>
                    <div class="bc-def-term-group">
                      <b>${richText(row[0])}</b>
                      ${bcSpeakBtn(`cmp-${i}`, '🔊 Đọc', `Đọc so sánh ${row[0]}`)}
                    </div>
                  </td>
                  <td>${richText(row[1])}</td>
                  <td>${richText(row[2])}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="bc-senior ${bcActiveSpeechKey === 'senior' ? 'bc-speaking-box' : ''}" data-bc-box="senior">
          <div class="bc-item-head">
            <b>Góc nhìn senior</b>
            ${bcSpeakBtn('senior', '🔊 Đọc góc nhìn senior', 'Đọc góc nhìn senior')}
          </div>
          <p>${richText(l.senior)}</p>
        </div>
      </section>

      <section class="bc-section" data-bc-box="sec-6">
        <div class="bc-sec-head" style="margin-bottom:10px">
          <h3>6. Tổng kết và vấn đáp lý thuyết · 10 phút</h3>
          ${bcSpeakBtn('sec-6', '🔊 Đọc cả phần 6', 'Đọc toàn bộ phần 6 Tổng kết và vấn đáp')}
        </div>
        <div class="bc-theory ${bcActiveSpeechKey === 'takeaways' ? 'bc-speaking-box' : ''}" data-bc-box="takeaways">
          <div class="bc-item-head">
            <h4>Ba ý cần nhớ</h4>
            ${bcSpeakBtn('takeaways', '🔊 Đọc 3 ý', 'Đọc ba ý cần nhớ')}
          </div>
          <ul>${reading.takeaways.map(text => `<li>${richText(text)}</li>`).join('')}</ul>
        </div>
        ${reading.oral.map(([q, a], i) => `
          <div class="bc-oral ${bcActiveSpeechKey === `oral-${i}` ? 'bc-speaking-box' : ''}" data-bc-box="oral-${i}">
            <div class="bc-item-head">
              <h4>${esc(q)}</h4>
              ${bcSpeakBtn(`oral-${i}`, '🔊 Đọc câu này', `Đọc vấn đáp: ${q}`)}
            </div>
            <p>${richText(a)}</p>
          </div>`).join('')}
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
        ${l.quiz.map((q, i) => `<fieldset class="bc-quiz" data-bc-box="quiz-${i}"><legend>${i + 1}. ${esc(q.q)} &nbsp;${bcSpeakBtn(`quiz-${i}`, '🔊 Đọc câu hỏi', `Đọc câu hỏi ${i + 1}`)}</legend>
          ${q.options.map((option, oi) => `<label class="bc-option"><input type="radio" name="bc-quiz-${i}" data-bc-question="${i}" value="${oi}" ${savedQuiz.answers?.[i] === oi ? 'checked' : ''}><span>${esc(option)}</span></label>`).join('')}
          ${savedQuiz.graded ? `<p class="${savedQuiz.answers?.[i] === q.answer ? 'bc-correct' : 'bc-wrong'}">${savedQuiz.answers?.[i] === q.answer ? '✓ Đúng' : 'Cần xem lại'} · Đáp án: ${esc(q.options[q.answer])}. ${esc(q.why)}</p>` : ''}
        </fieldset>`).join('')}
        <div class="actions"><button class="btn" id="bc-grade">Chấm quiz</button><span id="bc-quiz-result" role="status">${score === null ? 'Chọn đủ đáp án rồi chấm.' : `Kết quả ${score}/${l.quiz.length}`}</span></div>
      </details>

      <details class="bc-section bc-optional" data-bc-optional="reference" ${bootcampOptional[l.id]?.reference ? 'open' : ''}><summary>Code và thực hành tham khảo · chỉ mở khi cần</summary>
        <p class="bc-small">Tài liệu phụ để kiểm chứng khái niệm. Không thuộc thời lượng lý thuyết 120 phút và không bắt buộc thực hiện.</p>
        ${l.examples.map((ex, index) => `<section class="bc-example" data-bc-box="ex-${index}"><div class="row"><h4>${esc(ex.title)}</h4><div class="actions">${bcSpeakBtn(`ex-${index}`, '🔊 Đọc giải thích', `Đọc giải thích ví dụ ${index + 1}`)}<button class="btn sm alt" data-bc-copy="${index}" aria-label="Sao chép ví dụ ${index + 1}">Copy code</button></div></div>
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

  // Tự động dừng giọng đọc nếu người dùng bấm chuyển sang tab khác trên thanh menu
  document.querySelectorAll('[data-page], [data-lesson]').forEach(navBtn => {
    const prevClick = navBtn.onclick;
    navBtn.onclick = e => {
      if (navBtn.dataset.page !== 'bootcamp') bcStopSpeech();
      if (typeof prevClick === 'function') prevClick(e);
    };
  });

  document.querySelectorAll('[data-bc-speak]').forEach(btn => {
    btn.onclick = () => bcSpeakByKey(btn.dataset.bcSpeak);
  });

  const stopBtn = document.getElementById('bc-tts-stop');
  if (stopBtn) stopBtn.onclick = () => bcStopSpeech();

  const voiceSel = document.getElementById('bc-tts-voice');
  if (voiceSel) {
    voiceSel.onchange = e => {
      state.bootcamp.ttsVoice = e.target.value;
      save();
      if (bcActiveSpeechKey) {
        const restartKey = bcActiveSpeechKey;
        bcStopSpeech();
        bcSpeakByKey(restartKey);
      }
    };
  }

  const rateSel = document.getElementById('bc-tts-rate');
  if (rateSel) {
    rateSel.onchange = e => {
      state.bootcamp.ttsRate = Number(e.target.value) || 1;
      save();
      if (bcAudioEl && bcActiveSpeechKey) bcAudioEl.playbackRate = state.bootcamp.ttsRate;
      else if (bcActiveSpeechKey) {
        const restartKey = bcActiveSpeechKey;
        bcStopSpeech();
        bcSpeakByKey(restartKey);
      }
    };
  }

  document.querySelectorAll('[data-bc-day]').forEach(button => {
    button.onclick = () => {
      bcStopSpeech();
      bootcampDay = Number(button.dataset.bcDay);
      bootcampSearch = '';
      bootcampSelected = course.lessons.find(l => l.day === bootcampDay).id;
      render();
    };
  });
  document.querySelectorAll('[data-bc-lesson]').forEach(button => {
    button.onclick = () => {
      bcStopSpeech();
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
