(() => {
  'use strict';

  const COPY = {
    en: {
      navFeatures: 'Features',
      navPricing: 'Pricing',
      navPrivacy: 'Privacy',
      navFaq: 'FAQ',
      navCta: 'Get ThreadAtlas',
      heroTitle: 'Stop scrolling through 80-message AI threads.',
      heroLead:
        'ThreadAtlas sits quietly beside ChatGPT, Claude, and Gemini. Jump to any past prompt in one click, insert reusable {{variable}} templates, and export spotless Markdown or print-ready PDFs — 100% locally in your browser.',
      heroPrimaryCta: 'Install free for Chrome',
      heroSecondaryCta: 'Unlock Pro — $12 once',
      heroMeta: 'Works on ChatGPT, Claude, and Gemini. Zero accounts. Zero monthly fees.',
      demoInteractiveLabel: 'Live preview',
      demoTabOutline: 'Outline (4)',
      demoTabPrompts: 'Prompts',
      demoTabExport: 'Export',
      demoTurn1Q: 'Audit our Express JWT middleware for refresh token race conditions.',
      demoTurn1A: 'Found two race windows: concurrent 401 retries trigger parallel rotations, and revoked JTIs lack a short grace cache.',
      demoTurn2Q: 'Compare rotating opaque sessions in Redis vs short-lived JWTs.',
      demoTurn2A: 'For a 3-service stack, opaque Redis sessions simplify instant logout and remove public-key rotation overhead.',
      demoTurn3Q: 'Write the PostgreSQL migration for refresh_tokens with family_id tracking.',
      demoTurn4Q: 'List the 5 regression tests we must run before deploying to production.',
      demoTurn4A: '1. Replay detection revokes entire token family. 2. Parallel tab refresh coalesces cleanly. 3. Clock skew tolerance check.',
      demoItem1: 'Audit Express JWT middleware race conditions',
      demoItem2: 'Compare Redis sessions vs short-lived JWTs',
      demoItem3: 'PostgreSQL migration for refresh_tokens',
      demoItem4: '5 production regression tests before deploy',
      demoPromptTitle: 'Staff Code Review',
      demoInsertBtn: 'Insert into chat',
      demoExportNote: 'Exports spotless Markdown, Obsidian YAML, or vector Print-to-PDF locally.',
      featuresHeading: 'Three daily annoyances, fixed in one lightweight side panel',
      featuresSub: 'Built for people who spend hours every week inside AI chats and want their work organized, searchable, and portable.',
      feat1Label: 'Live Conversation Map',
      feat1Title: 'Jump straight to prompt #14 without losing your place',
      feat1Body: 'ThreadAtlas indexes every turn as you chat across ChatGPT, Claude, and Gemini. Filter by keyword, star the turning points worth keeping, and glide straight back with a subtle highlight.',
      feat2Label: 'Variable Prompt Vault',
      feat2Title: 'Reuse your sharpest prompts with dynamic {{variables}}',
      feat2Body: 'Stop copy-pasting from scattered Notion pages. Save templates with placeholders like {{audience}} or {{language}}, summon the quick picker with Alt+Shift+P, or right-click any text on the web to save it straight to your vault.',
      feat3Label: 'Clean Export Studio',
      feat3Title: 'Export Markdown, Obsidian notes, or print-ready PDFs without UI clutter',
      feat3Body: 'Preserves fenced code blocks with language tags, headings, nested lists, and tables while stripping Copy/Regenerate buttons. Export the full thread, only pinned stars, or hand-picked turns.',
      privacyHeading: 'Your AI chats are confidential. ThreadAtlas never uploads them.',
      privacyLead: 'There is no ThreadAtlas cloud database, no analytics tracker, and no login wall. Every outline, bookmark, prompt template, and PDF runs locally inside your browser.',
      privacyReadLink: 'Read the plain-English privacy policy',
      privacyFact1: 'Scoped only to ChatGPT, Claude, and Gemini — never asks for access to all websites.',
      privacyFact2: 'Prompt templates and pinned turns stay in your browser local storage with one-click JSON backup.',
      privacyFact3: 'Only your license key string is sent when activating Pro. Zero conversation text ever leaves your device.',
      pricingHeading: 'Simple pricing. No subscription fatigue.',
      pricingSub: 'You already pay monthly for AI models. Your workspace utility should be a fair one-time purchase.',
      freePlanTitle: 'Free',
      freePlanTerm: 'forever',
      freePlanDesc: 'Everything you need to navigate long chats and copy clean Markdown daily.',
      freeItem1: 'Live outline & keyword search on ChatGPT, Claude, and Gemini',
      freeItem2: 'Up to 5 saved prompt templates with {{variables}}',
      freeItem3: 'Full conversation Copy & Download Markdown (.md)',
      freeItem4: 'English & Traditional Chinese bilingual UI',
      freePlanCta: 'Install from Chrome Web Store',
      proPlanTitle: 'Pro Lifetime',
      onceBadge: 'Pay once',
      proPlanTerm: 'one-time license',
      proPlanDesc: 'Unlock unlimited templates, bookmarks, Obsidian export, and vector PDFs for life.',
      proItem1: 'Everything in Free, forever',
      proItem2: 'Unlimited prompt templates + JSON backup & restore',
      proItem3: 'Pin key turns across long threads & filter by stars',
      proItem4: 'Print-ready styled PDF export with clean code blocks & TOC',
      proItem5: 'Obsidian YAML frontmatter & selective turn export',
      proPlanCta: 'Buy Pro lifetime — $12',
      faqHeading: 'Common questions',
      faq1Q: 'Does ThreadAtlas read or send my AI conversations to any server?',
      faq1A: 'No. Everything runs strictly inside your Chrome browser. ThreadAtlas has no backend server and never collects or transmits your chats, prompts, or browsing history.',
      faq2Q: 'Which AI platforms are supported right now?',
      faq2A: 'ChatGPT (chatgpt.com / chat.openai.com), Claude (claude.ai), and Google Gemini (gemini.google.com). All future platform updates are included free.',
      faq3Q: 'How does the Pro license key work after purchase?',
      faq3A: 'Immediately after checkout, you receive a license key by email. Open ThreadAtlas in Chrome, click Upgrade, paste your key, and all Pro features unlock permanently.',
      faq4Q: 'Can I use my Pro license on both my work laptop and home desktop?',
      faq4A: 'Yes. Your single lifetime license covers all Chrome profiles you personally use.',
      footerPrivacy: 'Privacy Policy',
      footerContact: 'Contact Support'
    },
    'zh-TW': {
      navFeatures: '功能亮點',
      navPricing: '方案定價',
      navPrivacy: '隱私承諾',
      navFaq: '常見問題',
      navCta: '立即取得',
      heroTitle: '別再對著 80 輪 AI 長對話瘋狂滾輪了。',
      heroLead:
        'ThreadAtlas 安靜地待在 ChatGPT、Claude 與 Gemini 側邊。一鍵跳回任意提問、用 {{變數}} 快速插入常用 Prompt 模板，並乾淨匯出 Markdown 或列印級 PDF —— 100% 在本機瀏覽器完成。',
      heroPrimaryCta: '免費安裝 Chrome 擴充',
      heroSecondaryCta: '解鎖 Pro 終身版 — $12 買斷',
      heroMeta: '支援 ChatGPT、Claude 與 Gemini。免註冊帳號、免月費訂閱。',
      demoInteractiveLabel: '互動試玩',
      demoTabOutline: '目錄 (4)',
      demoTabPrompts: '模板庫',
      demoTabExport: '匯出',
      demoTurn1Q: '請檢查這段 Express JWT middleware 是否有 refresh token 競態問題。',
      demoTurn1A: '發現兩個風險：並發 401 重試會觸發重複輪換，且已撤銷的 JTI 缺少短暫寬限快取。',
      demoTurn2Q: '比較 Redis 不透明 session 與短效 JWT 的維運成本。',
      demoTurn2A: '在三個微服務的規模下，Redis session 能立即強制登出，也省去公鑰輪換負擔。',
      demoTurn3Q: '幫我寫 refresh_tokens 的 PostgreSQL migration，包含 family_id 追蹤。',
      demoTurn4Q: '列出上線前必跑的 5 個回歸測試案例。',
      demoTurn4A: '1. 重放攻擊會撤銷整組 token family。2. 多分頁同時 refresh 合併請求。3. 時鐘偏移容忍測試。',
      demoItem1: '檢查 Express JWT middleware 競態風險',
      demoItem2: '比較 Redis session 與短效 JWT',
      demoItem3: 'refresh_tokens 的 PostgreSQL migration',
      demoItem4: '上線前必跑的 5 個回歸測試案例',
      demoPromptTitle: '資深程式碼審查',
      demoInsertBtn: '插入模擬對話框',
      demoExportNote: '於本機匯出乾淨 Markdown、Obsidian YAML 筆記或列印級向量 PDF。',
      featuresHeading: '一個輕量側邊欄，解決每天最耗時間的三個 AI 痛點',
      featuresSub: '專為每天花數小時與 AI 協作的工程師、研究者、寫作者與 PM 設計。',
      feat1Label: '即時對話地圖',
      feat1Title: '一鍵秒跳回第 14 則提問，不再上下滑到眼花',
      feat1Body: '跨 ChatGPT、Claude 與 Gemini 自動建立對話目錄。支援關鍵字即時篩選、把關鍵結論打上星號釘選，點一下平滑捲動並高亮定位。',
      feat2Label: '動態變數模板庫',
      feat2Title: '用 {{變數}} 重複呼叫你打磨過的最佳 Prompt',
      feat2Body: '不必再翻找散落各處的筆記。儲存含 {{受眾}} 或 {{程式語言}} 的模板，按 Alt+Shift+P 立刻搜尋插入，或在任意網頁反白按右鍵直接存進模板庫。',
      feat3Label: '乾淨匯出工作台',
      feat3Title: '一鍵產出乾淨 Markdown、Obsidian 筆記與列印級 PDF',
      feat3Body: '完整保留程式碼區塊與語法標記、標題階層、表格與清單，自動濾除網頁上的複製／重新產生按鈕。支援整份、僅星號或自選輪次匯出。',
      privacyHeading: '你的 AI 對話屬於機密資料，ThreadAtlas 絕不上傳任何一字。',
      privacyLead: '沒有雲端資料庫、沒有行為追蹤碼、也不用登入帳號。所有目錄、星號、Prompt 模板與 PDF 匯出全部在你的瀏覽器本地運算。',
      privacyReadLink: '閱讀白話隱私權政策',
      privacyFact1: '權限嚴格限定在 ChatGPT、Claude 與 Gemini，絕不索取「讀取所有網站」權限。',
      privacyFact2: '模板庫與釘選紀錄全部存在本機瀏覽器，支援一鍵 JSON 匯出備份。',
      privacyFact3: '僅在輸入 Pro 授權金鑰時送出金鑰字串進行驗證，對話內容絕不離開你的電腦。',
      pricingHeading: '透明定價，告別月費訂閱疲勞。',
      pricingSub: '你每個月已經付錢買 AI 模型了，順手的效率小工具就該一次性公平買斷。',
      freePlanTitle: '免費版',
      freePlanTerm: '永久免費',
      freePlanDesc: '日常長對話導覽與複製乾淨 Markdown 的核心功能全部免費。',
      freeItem1: 'ChatGPT / Claude / Gemini 即時目錄與關鍵字搜尋',
      freeItem2: '最多 5 則支援 {{變數}} 的 Prompt 模板',
      freeItem3: '完整對話一鍵複製與下載 Markdown (.md)',
      freeItem4: '繁體中文與英文介面一鍵切換',
      freePlanCta: '前往 Chrome 線上應用程式商店免費安裝',
      proPlanTitle: 'Pro 終身買斷版',
      onceBadge: '付費一次',
      proPlanTerm: '終身授權・免月費',
      proPlanDesc: '一次買斷，永久解鎖無限模板、星號重點、Obsidian 筆記與列印級 PDF。',
      proItem1: '包含免費版所有功能，永久更新',
      proItem2: '無限 Prompt 模板＋JSON 備份與還原',
      proItem3: '長對話星號釘選重點＋僅看星號篩選',
      proItem4: '列印級排版向量 PDF（含目錄與清晰程式碼區塊）',
      proItem5: 'Obsidian YAML Frontmatter 與自選輪次匯出',
      proPlanCta: '購買 Pro 終身授權 — $12 美元',
      faqHeading: '常見問題',
      faq1Q: 'ThreadAtlas 會把我的 AI 對話上傳到伺服器嗎？',
      faq1A: '完全不會。所有解析、搜尋與匯出都在你的 Chrome 瀏覽器本機端執行，我們沒有後端資料庫，也不收集任何對話內容。',
      faq2Q: '目前支援哪些 AI 平台？',
      faq2A: '完整支援 ChatGPT（chatgpt.com / chat.openai.com）、Claude（claude.ai）與 Google Gemini（gemini.google.com），後續介面改版維護免費更新。',
      faq3Q: '購買 Pro 買斷版後怎麼啟用？',
      faq3A: '結帳完成後會立即透過 Email 收到一組授權金鑰（License Key）。打開 Chrome 裡的 ThreadAtlas 側邊欄點「升級 Pro」貼上金鑰即可永久解鎖。',
      faq4Q: '買一組授權可以在公司筆電和家裡桌機同時用嗎？',
      faq4A: '可以！單一終身授權涵蓋你個人使用的 Chrome 瀏覽器裝置。',
      footerPrivacy: '隱私權政策',
      footerContact: '聯絡客服'
    }
  };

  let currentLang = navigator.language?.toLowerCase().startsWith('zh') ? 'zh-TW' : 'en';

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant-TW' : 'en';
    const dict = COPY[lang] || COPY.en;
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    }
    const langBtn = document.getElementById('btnLandingLang');
    if (langBtn) {
      langBtn.textContent = lang === 'zh-TW' ? 'English' : '繁體中文';
    }
  }

  // Interactive demo tabs
  const tabs = document.querySelectorAll('.demo-tab');
  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.demoTab;
      tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      document.getElementById('demoTabOutline').hidden = target !== 'outline';
      document.getElementById('demoTabPrompts').hidden = target !== 'prompts';
      document.getElementById('demoTabExport').hidden = target !== 'export';
    });
  });

  // Interactive outline jump in demo
  const outlineItems = document.querySelectorAll('.demo-outline-item');
  outlineItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jump;
      outlineItems.forEach((b) => b.classList.toggle('is-active', b === btn));
      const targetTurn = document.querySelector(`[data-demo-turn="${id}"]`);
      if (!targetTurn) return;
      targetTurn.scrollIntoView({ behavior: 'smooth', block: 'center' });
      targetTurn.classList.add('flash');
      setTimeout(() => targetTurn.classList.remove('flash'), 1200);
    });
  });

  // Interactive prompt insert in demo
  const insertBtn = document.getElementById('btnDemoInsert');
  if (insertBtn) {
    insertBtn.addEventListener('click', () => {
      const lang = document.getElementById('demoVarLang')?.value || 'TypeScript';
      const focus = document.getElementById('demoVarFocus')?.value || 'edge cases';
      const input = document.getElementById('demoComposerInput');
      if (!input) return;
      input.value =
        currentLang === 'zh-TW'
          ? `請以資深架構師角度審查這段 ${lang} 程式碼，重點檢查：${focus}`
          : `Review this ${lang} code as a staff engineer, focusing on: ${focus}`;
      input.focus();
    });
  }

  document.getElementById('btnLandingLang')?.addEventListener('click', () => {
    applyLang(currentLang === 'zh-TW' ? 'en' : 'zh-TW');
  });

  applyLang(currentLang);
})();
