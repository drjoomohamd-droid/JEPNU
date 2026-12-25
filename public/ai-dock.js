
(() => {
  if (window.__JEPNU_AI_DOCK__) return;
  window.__JEPNU_AI_DOCK__ = true;

  const css = `
  #jepnu-ai-dock{position:fixed;right:16px;bottom:18px;z-index:99990;font-family:Cairo,Arial,sans-serif;direction:rtl}
  #jepnu-ai-toggle{width:58px;height:58px;border:2px solid #d7ad58;border-radius:20px;background:linear-gradient(145deg,#172b50,#101d3a);color:#f4d58e;box-shadow:0 8px 28px #07132955;cursor:pointer;font-size:25px;font-weight:900}
  #jepnu-ai-menu{display:none;position:absolute;right:0;bottom:70px;width:min(310px,calc(100vw - 32px));padding:15px;background:#fff;border:1px solid #e7ebf2;border-radius:20px;box-shadow:0 15px 45px #101d3a30;color:#17243d}
  #jepnu-ai-menu.open{display:block;animation:jepnuPop .18s ease-out}
  @keyframes jepnuPop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
  .jepnu-ai-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-weight:900;color:#101d3a}
  .jepnu-ai-head small{font-size:10px;color:#7c8798;font-weight:700}
  .jepnu-ai-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
  .jepnu-ai-tool{border:1px solid #edf0f5;background:#f8f9fc;border-radius:14px;padding:10px 4px;cursor:pointer;color:#26344c;font:700 11px Cairo,Arial,sans-serif;min-width:0}
  .jepnu-ai-tool:hover{border-color:#d7ad58;transform:translateY(-2px)}
  .jepnu-ai-symbol{display:grid;place-items:center;width:36px;height:36px;margin:0 auto 5px;border-radius:12px;background:#eaf0f8;font-size:21px;font-weight:900}
  .jepnu-ai-note{font-size:10px;color:#8791a1;text-align:center;margin:12px 0 0;line-height:1.7}
  #jepnu-ai-modal{display:none;position:fixed;inset:0;z-index:100000;background:#071329aa;padding:18px;align-items:center;justify-content:center;font-family:Cairo,Arial,sans-serif}
  #jepnu-ai-modal.open{display:flex}
  #jepnu-ai-dialog{width:min(560px,100%);max-height:85vh;overflow:auto;background:#fff;border-radius:20px;padding:18px;direction:rtl;color:#17243d;box-shadow:0 20px 60px #0004}
  #jepnu-ai-dialog h3{margin:0;color:#101d3a}
  #jepnu-ai-close{float:left;border:0;background:#eef2f8;border-radius:10px;padding:7px 11px;cursor:pointer}
  #jepnu-ai-question{width:100%;min-height:120px;resize:vertical;margin:14px 0;padding:12px;border:1px solid #dce3ee;border-radius:12px;font:14px Cairo,Arial,sans-serif;box-sizing:border-box}
  #jepnu-ai-send{background:#101d3a;color:#fff;border:0;border-radius:11px;padding:11px 18px;font:700 13px Cairo,Arial,sans-serif;cursor:pointer}
  #jepnu-ai-answer{white-space:pre-wrap;line-height:2;background:#f5f7fb;border-radius:12px;padding:12px;margin-top:12px;min-height:24px;font-size:13px;overflow-wrap:anywhere}
  #jepnu-ai-toast{position:fixed;z-index:100010;bottom:88px;right:16px;max-width:min(330px,calc(100vw - 32px));background:#101d3a;color:white;padding:12px 15px;border-radius:12px;box-shadow:0 8px 25px #0003;font:12px/1.8 Cairo,Arial,sans-serif;display:none}
  #jepnu-ai-footer-section{padding:48px 16px;background:linear-gradient(135deg,#101d3a,#1b3766);color:white;text-align:center;direction:rtl;font-family:Cairo,Arial,sans-serif}
  #jepnu-ai-footer-section h2{margin:0 0 8px;color:#f0d18f;font-size:25px}
  #jepnu-ai-footer-section p{margin:0 0 22px;color:#d6dfed;font-size:13px}
  #jepnu-ai-footer-section .jepnu-ai-footer-grid{width:min(760px,100%);margin:auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
  #jepnu-ai-footer-section .jepnu-ai-footer-item{background:#ffffff12;border:1px solid #ffffff25;border-radius:16px;padding:15px 6px;color:white;cursor:pointer;font:700 12px Cairo,Arial,sans-serif}
  #jepnu-ai-footer-section .jepnu-ai-footer-item:hover{background:#ffffff20;border-color:#d7ad58}
  #jepnu-ai-footer-section .jepnu-ai-symbol{background:#ffffff;color:#17243d}
  #jepnu-ai-footer-section small{display:block;color:#cbd5e1;font-size:10px;margin-top:4px}
  body.jepnu-ai-docked{padding-bottom:82px}
  @media(max-width:520px){
    #jepnu-ai-dock{right:12px;bottom:12px}
    #jepnu-ai-toggle{width:53px;height:53px;border-radius:18px}
    #jepnu-ai-footer-section{padding:36px 12px}
    #jepnu-ai-footer-section h2{font-size:21px}
    #jepnu-ai-footer-section .jepnu-ai-footer-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    #jepnu-ai-footer-section .jepnu-ai-footer-item{padding:12px 4px}
  }`;

  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const tools = [
    {id:'gemini',name:'Gemini',symbol:'✦',color:'#4285F4',desc:'مساعد Google'},
    {id:'chatgpt',name:'ChatGPT',symbol:'◉',color:'#111827',desc:'مساعد OpenAI'},
    {id:'claude',name:'Claude',symbol:'✳',color:'#B65C37',desc:'مساعد Anthropic'},
    {id:'gamma',name:'Gamma',symbol:'▧',color:'#805AD5',desc:'العروض التقديمية'},
    {id:'jepnu',name:'JEPNU AI',symbol:'Rx',color:'#147D64',desc:'يعمل داخل المنصة'}
  ];

  const makeTool = (t, cls) =>
    '<button type="button" class="'+cls+'" data-ai-tool="'+t.id+'">' +
    '<span class="jepnu-ai-symbol" style="color:'+t.color+'">'+t.symbol+'</span>' +
    t.name +
    (cls === 'jepnu-ai-footer-item' ? '<small>'+t.desc+'</small>' : '') +
    '</button>';

  const dock = document.createElement('div');
  dock.id = 'jepnu-ai-dock';
  dock.innerHTML =
    '<div id="jepnu-ai-menu">' +
      '<div class="jepnu-ai-head"><span>✦ JEPNU AI STUDIO</span><small>أدواتك الذكية</small></div>' +
      '<div class="jepnu-ai-grid">'+tools.map(t=>makeTool(t,'jepnu-ai-tool')).join('')+'</div>' +
      '<p class="jepnu-ai-note">اختر الأداة. الخدمات الخارجية تحتاج ربط API رسمي قبل تفعيلها.</p>' +
    '</div>' +
    '<button id="jepnu-ai-toggle" type="button" aria-label="فتح أدوات الذكاء الاصطناعي" aria-expanded="false">✦</button>';

  document.body.appendChild(dock);
  document.body.classList.add('jepnu-ai-docked');

  const modal = document.createElement('div');
  modal.id = 'jepnu-ai-modal';
  modal.innerHTML =
    '<div id="jepnu-ai-dialog">' +
      '<button id="jepnu-ai-close" type="button">إغلاق ✕</button>' +
      '<h3>✦ JEPNU AI</h3>' +
      '<p style="font-size:12px;color:#788397">اسأل عن محاضراتك أو اطلب شرحًا أو تلخيصًا أو امتحانًا تدريبيًا.</p>' +
      '<textarea id="jepnu-ai-question" placeholder="اكتب سؤالك هنا..."></textarea>' +
      '<button id="jepnu-ai-send" type="button">إرسال السؤال</button>' +
      '<div id="jepnu-ai-answer" aria-live="polite">سأعرض الإجابة هنا.</div>' +
    '</div>';

  document.body.appendChild(modal);

  const toast = document.createElement('div');
  toast.id = 'jepnu-ai-toast';
  document.body.appendChild(toast);

  let toastTimer;

  function notify(s) {
    toast.textContent = s;
    toast.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.style.display = 'none', 4500);
  }

  function openModal() {
    modal.classList.add('open');
    document.getElementById('jepnu-ai-menu').classList.remove('open');
  }

  function choose(id) {
    if (id === 'jepnu') {
      openModal();
      return;
    }

    const t = tools.find(x => x.id === id);
    notify(t.name + ' لم يتم ربطها بعد. سنفعّلها بعد إعداد API الرسمي ومفتاح الخدمة.');
  }

  document.getElementById('jepnu-ai-toggle').addEventListener('click', () => {
    const menu = document.getElementById('jepnu-ai-menu');
    menu.classList.toggle('open');
    document.getElementById('jepnu-ai-toggle').setAttribute(
      'aria-expanded',
      menu.classList.contains('open') ? 'true' : 'false'
    );
  });

  document.getElementById('jepnu-ai-close').addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ai-tool]');
    if (b) choose(b.getAttribute('data-ai-tool'));
  });

  const send = document.getElementById('jepnu-ai-send');

  send.addEventListener('click', async () => {
    const q = document.getElementById('jepnu-ai-question').value.trim();
    const out = document.getElementById('jepnu-ai-answer');

    if (!q) {
      out.textContent = 'اكتب سؤالك أولاً.';
      return;
    }

    send.disabled = true;
    send.textContent = 'جارٍ التفكير...';
    out.textContent = 'جاري تجهيز الإجابة...';

    try {
      const {createClient} = await import(
        'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'
      );

      const db = createClient(
        'https://wvlasmqmwdekkbiwjtmc.supabase.co',
        'sb_publishable_QbTEpTzDNK0W1Qw5IdnW_Q_u1CbY0Sn'
      );

      const {data:{session},error} = await db.auth.getSession();

      if (error) throw error;
      if (!session) throw new Error('سجّل الدخول إلى JEPNU أولاً لاستخدام المساعد.');

      const response = await fetch('/api/ai', {
        method:'POST',
        headers:{
          'Content-Type':'application/json',
          Authorization:'Bearer '+session.access_token
        },
        body:JSON.stringify({
          question:q,
          subject:'مساعد JEPNU التعليمي'
        })
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.error || 'تعذر الحصول على الإجابة');

      out.textContent = result.answer || 'لم تصل إجابة.';

    } catch (err) {
      out.textContent = err.message || 'حدث خطأ أثناء الاتصال بالمساعد.';
    } finally {
      send.disabled = false;
      send.textContent = 'إرسال السؤال';
    }
  });

  if (location.pathname === '/' || location.pathname.endsWith('/index.html')) {
    const footer = document.querySelector('footer');

    if (footer && !document.getElementById('jepnu-ai-footer-section')) {
      const section = document.createElement('section');
      section.id = 'jepnu-ai-footer-section';

      section.innerHTML =
        '<h2>JEPNU AI STUDIO</h2>' +
        '<p>أدوات الذكاء الاصطناعي في مكان واحد — داخل منصتك التعليمية</p>' +
        '<div class="jepnu-ai-footer-grid">' +
        tools.map(t => makeTool(t,'jepnu-ai-footer-item')).join('') +
        '</div>';

      footer.parentNode.insertBefore(section, footer);
    }
  }
})();
