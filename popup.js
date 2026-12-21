(function () {
  const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwdaJbp35srMtxiarJvEcdYZkY5jtPACRIRjZYomzw4xCyZ1A-lKXv_eaocR2TPcbi-/exec';

  const modalHTML = `
  <style>
    #consultModal input,
    #consultModal select,
    #consultModal textarea {
      background-color: #ffffff !important;
      color: #0f172a !important;
      -webkit-text-fill-color: #0f172a !important;
      caret-color: #0B2863 !important;
      opacity: 1 !important;
    }
    #consultModal input::placeholder,
    #consultModal textarea::placeholder {
      color: #64748b !important;
      -webkit-text-fill-color: #64748b !important;
      opacity: 1 !important;
    }
    #consultModal select option {
      background-color: #ffffff;
      color: #0f172a;
    }
  </style>

  <div id="consultModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="consultModalTitle">
    <div class="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
      <div class="bg-[#0B2863] text-white px-6 py-5 flex items-start justify-between gap-4">
        <div>
          <h2 id="consultModalTitle" class="text-xl font-extrabold">Đăng ký nhận tư vấn</h2>
          <p class="mt-1 text-xs sm:text-sm text-white/80">Đội ngũ FASTGO sẽ liên hệ tư vấn lộ trình phù hợp nhất.</p>
        </div>
        <button type="button" id="closeConsultModal" class="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-lg leading-none cursor-pointer" aria-label="Đóng popup">×</button>
      </div>

      <div class="px-6 pt-5">
        <div class="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100">
          <button type="button" data-tab="b2c" class="consult-tab py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-[#0B2863] text-white shadow-sm transition cursor-pointer">Học sinh / Phụ huynh</button>
          <button type="button" data-tab="b2b" class="consult-tab py-2.5 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-[#0B2863] transition cursor-pointer">Đối tác / Tuyển sinh</button>
        </div>
      </div>

      <form id="formB2C" class="consult-form px-6 py-5 space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Họ và tên *</label>
          <input type="text" name="name" required placeholder="Ví dụ: Nguyễn Văn A" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Số điện thoại / Zalo *</label>
            <input type="tel" name="phone" required placeholder="09xx xxx xxx" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Chương trình quan tâm</label>
            <select name="program" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#F37021]/60">
              <option value="Visa D2-6 (Trao đổi sinh viên)">Visa D2-6 (Trao đổi sinh viên)</option>
              <option value="Visa D4-1 (Liên kết thực tập)">Visa D4-1 (Liên kết thực tập)</option>
              <option value="Cần tư vấn cả hai">Cần tư vấn cả hai</option>
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Ghi chú (GPA, năm tốt nghiệp...)</label>
          <textarea name="note" rows="2" placeholder="Nhập thêm thông tin nếu có..." class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60"></textarea>
        </div>
        <button type="submit" class="w-full py-3 rounded-lg bg-[#F37021] text-white font-bold text-sm hover:bg-[#d95f18] transition shadow cursor-pointer">Gửi đăng ký tư vấn</button>
      </form>

      <form id="formB2B" class="consult-form hidden px-6 py-5 space-y-4">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tên đơn vị / Trường / Trung tâm *</label>
          <input type="text" name="company" required placeholder="Ví dụ: Trung tâm Ngoại ngữ ABC" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Người liên hệ *</label>
            <input type="text" name="contactName" required placeholder="Họ tên người phụ trách" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Số điện thoại / Zalo *</label>
            <input type="tel" name="phone" required placeholder="09xx xxx xxx" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Nội dung hợp tác</label>
          <textarea name="note" rows="2" placeholder="Quan tâm chính sách đối tác D2-6, D4-1..." class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F37021]/60"></textarea>
        </div>
        <button type="submit" class="w-full py-3 rounded-lg bg-[#0B2863] text-white font-bold text-sm hover:bg-[#081d47] transition shadow cursor-pointer">Gửi yêu cầu hợp tác</button>
      </form>

      <div id="consultSuccess" class="hidden px-6 py-10 text-center space-y-3">
        <div class="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold">✓</div>
        <h3 class="text-lg font-extrabold text-[#0B2863]">Đã nhận thông tin!</h3>
        <p class="text-sm text-slate-600">Cảm ơn bạn đã liên hệ. FASTGO sẽ phản hồi trong thời gian sớm nhất.</p>
        <button type="button" id="doneConsultBtn" class="mt-2 px-6 py-2.5 rounded-lg bg-[#F37021] text-white text-sm font-bold hover:bg-[#d95f18] transition cursor-pointer">Đóng</button>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const consultModal = document.getElementById('consultModal');
  const closeConsultModal = document.getElementById('closeConsultModal');
  const doneConsultBtn = document.getElementById('doneConsultBtn');
  const consultSuccess = document.getElementById('consultSuccess');
  const tabBtns = document.querySelectorAll('.consult-tab');
  const formB2C = document.getElementById('formB2C');
  const formB2B = document.getElementById('formB2B');

  function setTab(type) {
    const isB2C = type === 'b2c';
    consultSuccess.classList.add('hidden');
    formB2C.classList.toggle('hidden', !isB2C);
    formB2B.classList.toggle('hidden', isB2C);
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === type;
      btn.classList.toggle('bg-[#0B2863]', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('shadow-sm', active);
      btn.classList.toggle('text-slate-600', !active);
    });
  }

  function openModal(tab = 'b2c') {
    consultModal.classList.remove('hidden');
    consultModal.classList.add('flex');
    setTab(tab === 'b2b' ? 'b2b' : 'b2c');
  }

  function closeModal() {
    consultModal.classList.add('hidden');
    consultModal.classList.remove('flex');
  }

  window.openFastgoPopup = openModal;

  async function sendToGoogleSheet(payload) {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.includes('DAN_URL_WEB_APP_CUA_BAN')) return;
    await fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        ...payload,
        sourcePage: window.location.pathname || 'index.html',
      }),
    });
  }

  document.querySelectorAll('[data-open-popup]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const targetTab = el.dataset.popupTarget || el.dataset.popupTab || 'b2c';
      openModal(targetTab);
    });
  });

  tabBtns.forEach((btn) => btn.addEventListener('click', () => setTab(btn.dataset.tab)));
  [closeConsultModal, doneConsultBtn].forEach((btn) => btn.addEventListener('click', closeModal));
  consultModal.addEventListener('click', (e) => {
    if (e.target === consultModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !consultModal.classList.contains('hidden')) closeModal();
  });

  [formB2C, formB2B].forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const isB2B = form.id === 'formB2B';
      const fd = new FormData(form);
      const getVal = (key) => String(fd.get(key) || '').trim();

      const programText = getVal('program');
      const noteText = getVal('note');
      const combinedB2CNote = noteText ? `[${programText}] ${noteText}` : `[${programText}]`;

      const payload = isB2B
        ? {
            type: 'b2b',
            company: getVal('company'),
            contactName: getVal('contactName'),
            phone: getVal('phone'),
            note: noteText,
          }
        : {
            type: 'b2c',
            name: getVal('name'),
            phone: getVal('phone'),
            note: combinedB2CNote,
          };

      const submitBtn = form.querySelector('button[type="submit"]');
      const oldText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Đang gửi...';
      }

      try {
        await sendToGoogleSheet(payload);
        formB2C.classList.add('hidden');
        formB2B.classList.add('hidden');
        consultSuccess.classList.remove('hidden');
        form.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = oldText;
        }
      }
    });
  });
})();