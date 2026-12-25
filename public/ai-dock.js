(() => {
  if (window.__JEPNU_AI_STUDIO__) return;
  window.__JEPNU_AI_STUDIO__ = true;

  const tools = [
    {id:"gemini",name:"Gemini",symbol:"✦",color:"#4285F4",desc:"مساعد Google"},
    {id:"chatgpt",name:"ChatGPT",symbol:"◉",color:"#111827",desc:"مساعد OpenAI"},
    {id:"claude",name:"Claude",symbol:"✳",color:"#B65C37",desc:"مساعد Anthropic"},
    {id:"gamma",name:"Gamma",symbol:"▧",color:"#805AD5",desc:"العروض التقديمية"},
    {id:"jepnu",name:"JEPNU AI",symbol:"Rx",color:"#147D64",desc:"مساعدك التعليمي"}
  ];

  const css = `
  .shield{
    cursor:pointer;
    transition:transform .3s,filter .3s;
    outline:none;
  }
  .shield:hover{
    transform:scale(1.06);
    filter:drop-shadow(0 0 20px #d7ad5880);
  }
  .shield:focus-visible{
    outline:3px solid #d7ad58;
    outline-offset:8px;
  }

  /* شعار كلية الصيدلة بجانب هوية JEPNU */
  .jepnu-college-logo{
    width:48px;
    height:48px;
    object-fit:contain;
    flex:0 0 48px;
    border-radius:50%;
    background:#fff;
    padding:3px;
    border:2px solid #d7ad58;
    box-sizing:border-box;
  }
  .logo .jepnu-college-logo{
    margin-inline-start:10px;
  }
  .jepnu-college-brand{
    display:flex;
    align-items:center;
    justify-content:center;
    gap:12px;
    width:100%;
    margin:8px auto;
    direction:rtl;
    flex-wrap:wrap;
  }
  .jepnu-college-brand h1,
  .jepnu-college-brand h2{
    margin:0;
  }
  @media(max-width:480px){
    .jepnu-college-logo{
      width:40px;
      height:40px;
      flex-basis:40px;
    }
    .jepnu-college-brand{
      gap:8px;
    }
  }

  #jepnu-studio{
    position:fixed;
    inset:0;
    z-index:999999;
    display:none;
    align-items:center;
    justify-content:center;
    padding:18px;
    background:#071329c9;
    backdrop-filter:blur(9px);
    font-family:Cairo,Arial,sans-serif;
    direction:rtl;
  }
  #jepnu-studio.open{display:flex}
  #jepnu-studio-card{
    width:min(540px,100%);
    max-height:88vh;
    overflow:auto;
    position:relative;
    padding:25px;
    border:1px solid #d7ad5870;
    border-radius:25px;
    color:white;
    background:linear-gradient(145deg,#14294c,#0b1730);
    box-shadow:0 25px 90px #0008;
    animation:studioEnter .3s ease;
  }
  @keyframes studioEnter{
    from{opacity:0;transform:translateY(20px) scale(.96)}
    to{opacity:1;transform:translateY(0) scale(1)}
  }
  #jepnu-studio-close{
    position:absolute;
    left:16px;
    top:15px;
    border:1px solid #ffffff30;
    border-radius:50%;
    width:36px;
    height:36px;
    color:white;
    background:#ffffff12;
    font-size:18px;
    cursor:pointer;
  }
  .studio-brand{text-align:center;margin:8px 0 23px}
  .studio-brand .rx{
    width:58px;height:58px;
    margin:auto auto 10px;
    display:grid;place-items:center;
    border:2px solid #d7ad58;
    border-radius:18px;
    color:#f0d18f;
    font:bold 24px Arial;
    background:#ffffff0c;
  }
  .studio-brand h2{
    margin:0;color:#f0d18f;font-size:23px
  }
  .studio-brand p{
    margin:6px 0;color:#cbd5e1;font-size:12px
  }
  .studio-tools{
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:12px;
  }
  .studio-tool{
    min-height:112px;
    padding:13px 6px;
    border:1px solid #ffffff20;
    border-radius:17px;
    background:#ffffff0c;
    color:white;
    font:700 12px Cairo,Arial,sans-serif;
    cursor:pointer;
    transition:.2s;
  }
  .studio-tool:hover{
    transform:translateY(-4px);
    border-color:#d7ad58;
    background:#ffffff18;
  }
  .studio-icon{
    width:43px;height:43px;
    display:grid;place-items:center;
    margin:0 auto 9px;
    border-radius:14px;
    background:white;
    font-size:24px;
    font-weight:900;
  }
  .studio-tool small{
    display:block;
    margin-top:4px;
    color:#b9c5d8;
    font-size:10px;
  }
  .studio-note{
    text-align:center;
    margin:19px 0 0;
    color:#b9c5d8;
    font-size:10px;
    line-height:1.8;
  }

  #jepnu-ai-modal{
    position:fixed;
    inset:0;
    z-index:1000000;
    display:none;
    align-items:center;
    justify-content:center;
    padding:16px;
    background:#071329d9;
    font-family:Cairo,Arial,sans-serif;
    direction:rtl;
  }
  #jepnu-ai-modal.open{display:flex}
  #jepnu-ai-dialog{
    width:min(540px,100%);
    max-height:85vh;
    overflow:auto;
    padding:22px;
    border-radius:20px;
    background:white;
    color:#17243d;
  }
  #jepnu-ai-dialog h3{margin:0;color:#101d3a}
  #jepnu-ai-close{
    float:left;
    border:0;
    border-radius:9px;
    padding:8px 12px;
    cursor:pointer;
  }
  #jepnu-ai-question{
    width:100%;
    min-height:120px;
    box-sizing:border-box;
    margin:12px 0;
    padding:12px;
    border:1px solid #dce3ee;
    border-radius:12px;
    font:14px Cairo,Arial,sans-serif;
  }
  #jepnu-ai-send{
    padding:11px 20px;
    border:0;
    border-radius:10px;
    color:white;
    background:#101d3a;
    font:700 13px Cairo,Arial,sans-serif;
    cursor:pointer;
  }
  #jepnu-ai-send:disabled{
    opacity:.65;
    cursor:wait;
  }
  #jepnu-ai-answer{
    margin-top:12px;
    padding:13px;
    min-height:30px;
    border-radius:12px;
    background:#f3f6fb;
    white-space:pre-wrap;
    line-height:2;
    overflow-wrap:anywhere;
  }
  #jepnu-ai-toast{
    position:fixed;
    z-index:1000010;
    bottom:20px;
    left:15px;
    right:15px;
    max-width:400px;
    margin:auto;
    padding:13px;
    border-radius:12px;
    background:#101d3a;
    color:white;
    text-align:center;
    font:12px/1.8 Cairo,Arial,sans-serif;
    display:none;
  }
  #jepnu-ai-footer-section{
    padding:45px 16px;
    background:linear-gradient(135deg,#101d3a,#1b3766);
    color:white;
    text-align:center;
    font-family:Cairo,Arial,sans-serif;
  }
  #jepnu-ai-footer-section h2{color:#f0d18f}
  #jepnu-ai-footer-section p{color:#d6dfed;font-size:13px}
  #jepnu-ai-footer-section .studio-tools{
    width:min(650px,100%);
    margin:22px auto 0;
  }
  @media(max-width:420px){
    #jepnu-studio-card{padding:20px 14px}
    .studio-tools{gap:8px}
    .studio-tool{min-height:100px;font-size:11px}
  }`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* إضافة لوجو الكلية بجانب اسم JEPNU في كل صفحة */
  function addCollegeLogo(){
    if(document.querySelector(".jepnu-college-logo")) return;

    const logoImage = document.createElement("img");
    logoImage.src = "/pharmacy-logo.jpg";
    logoImage.alt = "شعار كلية الصيدلة";
    logoImage.className = "jepnu-college-logo";
    logoImage.loading = "eager";

    /* الصفحة الرئيسية */
    const homeLogo = document.querySelector(".logo");

    if(homeLogo){
      homeLogo.appendChild(logoImage);
      return;
    }

    /* صفحات الإدارة والامتحانات والمساعد */
    const headings = Array.from(
      document.querySelectorAll("header h1, header h2")
    );

    const brandHeading = headings.find(element =>
      element.textContent.toUpperCase().includes("JEPNU")
    );

    if(brandHeading && brandHeading.parentNode){
      const brand = document.createElement("div");
      brand.className = "jepnu-college-brand";

      brandHeading.parentNode.insertBefore(brand,brandHeading);
      brand.appendChild(logoImage);
      brand.appendChild(brandHeading);
      return;
    }

    /* حل احتياطي إذا اختلف شكل الهيدر */
    const header = document.querySelector("header");

    if(header){
      const brand = document.createElement("div");
      brand.className = "jepnu-college-brand";
      brand.appendChild(logoImage);
      header.prepend(brand);
    }
  }

  addCollegeLogo();

  /* إنشاء نافذة JEPNU AI STUDIO */
  const studio = document.createElement("div");
  studio.id = "jepnu-studio";

  studio.innerHTML = `
    <div id="jepnu-studio-card">
      <button id="jepnu-studio-close" aria-label="إغلاق">×</button>
      <div class="studio-brand">
        <div class="rx">Rx</div>
        <h2>JEPNU AI STUDIO</h2>
        <p>كل أدوات الذكاء الاصطناعي في مكان واحد</p>
      </div>
      <div class="studio-tools">
        ${tools.map(t => `
          <button class="studio-tool" data-ai-tool="${t.id}">
            <span class="studio-icon" style="color:${t.color}">
              ${t.symbol}
            </span>
            ${t.name}
            <small>${t.desc}</small>
          </button>
        `).join("")}
      </div>
      <p class="studio-note">
        اختر الأداة التي تريد استخدامها.
        الخدمات الخارجية تحتاج ربط API رسمي قبل تشغيلها.
      </p>
    </div>`;

  document.body.appendChild(studio);

  const openStudio = () => studio.classList.add("open");
  const closeStudio = () => studio.classList.remove("open");

  /* ربط الدرع الكبير في الصفحة الرئيسية */
  const shield = document.querySelector(".hero .shield");

  if(shield){
    shield.setAttribute("role","button");
    shield.setAttribute("tabindex","0");
    shield.setAttribute("aria-label","فتح أدوات الذكاء الاصطناعي");

    shield.addEventListener("click",openStudio);

    shield.addEventListener("keydown",e => {
      if(e.key === "Enter" || e.key === " "){
        e.preventDefault();
        openStudio();
      }
    });
  }

  document.getElementById("jepnu-studio-close")
    .addEventListener("click",closeStudio);

  studio.addEventListener("click",e => {
    if(e.target === studio) closeStudio();
  });

  /* نافذة المساعد التعليمي */
  const modal = document.createElement("div");
  modal.id = "jepnu-ai-modal";

  modal.innerHTML = `
    <div id="jepnu-ai-dialog">
      <button id="jepnu-ai-close">إغلاق ×</button>
      <h3>✦ JEPNU AI</h3>
      <p style="font-size:12px;color:#788397">
        اسأل عن محاضراتك أو اطلب شرحًا أو تلخيصًا أو امتحانًا تدريبيًا.
      </p>
      <textarea id="jepnu-ai-question"
        placeholder="اكتب سؤالك هنا..."></textarea>
      <button id="jepnu-ai-send">إرسال السؤال</button>
      <div id="jepnu-ai-answer">سأعرض الإجابة هنا.</div>
    </div>`;

  document.body.appendChild(modal);

  const toast = document.createElement("div");
  toast.id = "jepnu-ai-toast";
  document.body.appendChild(toast);

  function notify(message){
    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(window.__jepnuToastTimer);

    window.__jepnuToastTimer = setTimeout(
      () => toast.style.display = "none",
      4000
    );
  }

  function openAi(){
    closeStudio();
    modal.classList.add("open");
  }

  function chooseTool(id){
    if(id === "jepnu"){
      openAi();
      return;
    }

    const tool = tools.find(t => t.id === id);

    if(tool){
      notify(
        tool.name +
        " غير مربوطة بعد. تحتاج API رسمي لتفعيلها داخل JEPNU."
      );
    }
  }

  /* تشغيل الأدوات من النافذة أو من قسم أسفل الصفحة */
  document.addEventListener("click",e => {
    const button = e.target.closest("[data-ai-tool]");

    if(button){
      chooseTool(button.dataset.aiTool);
    }
  });

  document.getElementById("jepnu-ai-close")
    .addEventListener("click",() => {
      modal.classList.remove("open");
    });

  modal.addEventListener("click",e => {
    if(e.target === modal){
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown",e => {
    if(e.key === "Escape"){
      closeStudio();
      modal.classList.remove("open");
    }
  });

  /* إرسال السؤال إلى المساعد */
  document.getElementById("jepnu-ai-send")
    .addEventListener("click",async () => {
      const question = document
        .getElementById("jepnu-ai-question")
        .value.trim();

      const answer = document.getElementById("jepnu-ai-answer");
      const send = document.getElementById("jepnu-ai-send");

      if(!question){
        answer.textContent = "اكتب سؤالك أولاً.";
        return;
      }

      send.disabled = true;
      send.textContent = "جارٍ التفكير...";
      answer.textContent = "جاري تجهيز الإجابة...";

      try{
        const {createClient} = await import(
          "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm"
        );

        const db = createClient(
          "https://wvlasmqmwdekkbiwjtmc.supabase.co",
          "sb_publishable_QbTEpTzDNK0W1Qw5IdnW_Q_u1CbY0Sn"
        );

        const {data:{session},error} = await db.auth.getSession();

        if(error) throw error;

        if(!session){
          throw new Error("سجّل الدخول إلى JEPNU أولاً.");
        }

        const response = await fetch("/api/ai",{
          method:"POST",
          headers:{
            "Content-Type":"application/json",
            Authorization:"Bearer " + session.access_token
          },
          body:JSON.stringify({
            question,
            subject:"مساعد JEPNU التعليمي"
          })
        });

        const result = await response.json();

        if(!response.ok){
          throw new Error(
            result.error || "تعذر الحصول على الإجابة."
          );
        }

        answer.textContent = result.answer || "لم تصل إجابة.";

      }catch(error){
        answer.textContent =
          error.message || "حدث خطأ أثناء الاتصال.";

      }finally{
        send.disabled = false;
        send.textContent = "إرسال السؤال";
      }
    });

  /* إضافة قسم الأدوات أسفل الصفحة الرئيسية فقط */
  if(
    location.pathname === "/" ||
    location.pathname.endsWith("/index.html")
  ){
    const footer = document.querySelector("footer");

    if(
      footer &&
      !document.getElementById("jepnu-ai-footer-section")
    ){
      const section = document.createElement("section");
      section.id = "jepnu-ai-footer-section";

      section.innerHTML = `
        <h2>JEPNU AI STUDIO</h2>
        <p>
          أدوات الذكاء الاصطناعي في مكان واحد داخل منصتك التعليمية
        </p>
        <div class="studio-tools">
          ${tools.map(t => `
            <button class="studio-tool" data-ai-tool="${t.id}">
              <span class="studio-icon" style="color:${t.color}">
                ${t.symbol}
              </span>
              ${t.name}
              <small>${t.desc}</small>
            </button>
          `).join("")}
        </div>`;

      footer.parentNode.insertBefore(section,footer);
    }
  }
})();