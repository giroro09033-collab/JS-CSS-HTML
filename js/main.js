 /* ===============================
       工具：LocalStorage + 簡易 CMS
       =============================== */
    const STORE_KEY = 'blogPosts_v1';
    const THEME_KEY = 'theme_pref_v1';

    const $ = (s, p=document) => p.querySelector(s);
    const $$ = (s, p=document) => [...p.querySelectorAll(s)];

    // function loadPosts(){
    //   const raw = localStorage.getItem(STORE_KEY);
    //   if(!raw){
    //     const demo = [
    //       { id: crypto.randomUUID(), title:'用 JavaScript 打造本地 CMS', tags:['javascript','localstorage'], cover:'https://picsum.photos/seed/blog1/800/480', content:'示範如何使用 LocalStorage 建立可新增/編輯/刪除的文章系統。', status:'published', createdAt: Date.now()-86400000*3 },
    //       { id: crypto.randomUUID(), title:'前端作品集該怎麼呈現？', tags:['portfolio','career'], cover:'https://picsum.photos/seed/blog2/800/480', content:'聚焦「可用性、完整度、與可量化成果」。本文示範卡片式設計與 RWD。', status:'published', createdAt: Date.now()-86400000*2 },
    //       { id: crypto.randomUUID(), title:'暗色 / 亮色主題切換心得', tags:['ui','theme'], cover:'https://picsum.photos/seed/blog3/800/480', content:'用 CSS 變數與 data-theme 實作，並記錄到 localStorage。', status:'draft', createdAt: Date.now()-86400000 }
    //     ];
    //     localStorage.setItem(STORE_KEY, JSON.stringify(demo));
    //     return demo;
    //   }
    //   try { return JSON.parse(raw); } catch { return []; }
    // }
    // function savePosts(posts){ localStorage.setItem(STORE_KEY, JSON.stringify(posts)); }

    // let posts = loadPosts();

    // function upsertPost(data){
    //   if(data.id){
    //     posts = posts.map(p => p.id===data.id? {...p, ...data}: p);
    //   } else {
    //     posts.unshift({ ...data, id: crypto.randomUUID(), createdAt: Date.now() });
    //   }
    //   savePosts(posts); renderPosts();
    // }
    // function removePost(id){ posts = posts.filter(p=>p.id!==id); savePosts(posts); renderPosts(); }

    /* ===============================
       Blog 列表渲染 + 搜尋 / 排序
       =============================== */
    const postsEl = $('#posts');
    const searchEl = $('#search');
    const sortEl = $('#sort');

    function formatDate(ts){
      const d = new Date(ts); const y = d.getFullYear();
      const m = String(d.getMonth()+1).padStart(2,'0');
      const da = String(d.getDate()).padStart(2,'0');
      return `${y}-${m}-${da}`;
    }

    function mdLite(s=''){
      // 超精簡 Markdown：**粗體**、`code`、\n 變段落
      return s
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .split(/\n{2,}/).map(p=>`<p>${p.replace(/\n/g,'<br/>')}</p>`).join('');
    }

    // function renderPosts(){
    //   const q = searchEl.value.trim().toLowerCase();
    //   const mode = sortEl.value;
    //   let list = posts.filter(p => p.status === 'published' || adminMode);
    //   if(q){
    //     list = list.filter(p => p.title.toLowerCase().includes(q) || (p.tags||[]).join(',').toLowerCase().includes(q));
    //   }
    //   if(mode==='newest') list.sort((a,b)=> b.createdAt - a.createdAt);
    //   if(mode==='oldest') list.sort((a,b)=> a.createdAt - b.createdAt);
    //   if(mode==='title') list.sort((a,b)=> a.title.localeCompare(b.title,'zh-Hant'));

    //   postsEl.innerHTML = list.map(p => `
    //     <article class="card post">
    //       ${p.cover? `<img src="${p.cover}" alt="${p.title}"/>`: ''}
    //       <h3 style="margin:0">${p.title}${p.status==='draft'? ' <span class="tag">Draft</span>':''}</h3>
    //       <div class="meta">${formatDate(p.createdAt)} ・ ${(p.tags||[]).map(t=>`<span class="tag">#${t}</span>`).join(' ')}</div>
    //       <div>${mdLite(p.content||'')}</div>
    //       ${adminMode ? `
    //         <div style="display:flex; gap:8px; margin-top:6px">
    //           <button class="btn" data-edit="${p.id}">編輯</button>
    //           <button class="btn" data-del="${p.id}">刪除</button>
    //           <button class="btn" data-toggle-status="${p.id}">${p.status==='published'?'設為 Draft':'發佈'}</button>
    //         </div>`: ''}
    //     </article>
    //   `).join('');

    //   if(adminMode){
    //     // 綁定管理按鈕事件
    //     $$('[data-del]').forEach(b=> b.onclick = () => removePost(b.dataset.del));
    //     $$('[data-edit]').forEach(b=> b.onclick = () => fillForm(posts.find(p=>p.id===b.dataset.edit)) );
    //     $$('[data-toggle-status]').forEach(b=> b.onclick = () => {
    //       const t = posts.find(p=>p.id===b.dataset.toggleStatus);
    //       t.status = t.status==='published' ? 'draft' : 'published';
    //       savePosts(posts); renderPosts();
    //     });
    //   }
    // }

    // searchEl.addEventListener('input', renderPosts);
    // sortEl.addEventListener('change', renderPosts);

    // 匯出 / 匯入 JSON
    // $('#exportBtn').onclick = () => {
    //   const blob = new Blob([JSON.stringify(posts, null, 2)], { type: 'application/json' });
    //   const a = document.createElement('a');
    //   a.href = URL.createObjectURL(blob);
    //   a.download = `blog-posts-${Date.now()}.json`;
    //   a.click(); URL.revokeObjectURL(a.href);
    // };
    // $('#importBtn').onclick = () => $('#importFile').click();
    // $('#importFile').addEventListener('change', (e)=>{
    //   const file = e.target.files?.[0]; if(!file) return;
    //   const reader = new FileReader();
    //   reader.onload = () => {
    //     try {
    //       const data = JSON.parse(reader.result);
    //       if(Array.isArray(data)) { posts = data; savePosts(posts); renderPosts(); }
    //     } catch(err){ alert('匯入失敗：JSON 格式錯誤'); }
    //   };
    //   reader.readAsText(file);
    // });

    /* ===============================
       Admin Panel
       =============================== */
    const adminPanel = $('#adminPanel');
    const adminToggle = $('#adminToggle');
    const postForm = $('#postForm');
    const resetFormBtn = $('#resetForm');
    let adminMode = false;

    adminToggle.onclick = () => {
      adminMode = !adminMode;
      adminPanel.style.display = adminMode ? 'block' : 'none';
      adminToggle.textContent = adminMode ? '🛠️ 管理（開）' : '🛠️ 管理';
      renderPosts();
    };

    function fillForm(p){
      postForm.title.value = p.title || '';
      postForm.tags.value = (p.tags||[]).join(',');
      postForm.cover.value = p.cover || '';
      postForm.status.value = p.status || 'draft';
      postForm.content.value = p.content || '';
      postForm.id.value = p.id || '';
      postForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    postForm.onsubmit = (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(postForm).entries());
      const payload = {
        id: data.id || undefined,
        title: (data.title||'').trim(),
        tags: (data.tags||'').split(',').map(s=>s.trim()).filter(Boolean),
        cover: (data.cover||'').trim(),
        content: (data.content||'').trim(),
        status: data.status || 'draft',
      };
      if(!payload.title) return alert('請輸入標題');
      upsertPost(payload);
      postForm.reset();
    };
    resetFormBtn.onclick = ()=> postForm.reset();

    /* ===============================
       Typing Effect
       =============================== */
    const typingEl = $('#typing');
    const words = ['前端開發(JS / HTML / CCS / ASP.NET)', '後端開發(C# / VB.NET)', '自動化與系統整合'];
    let wi = 0, ci = 0, deleting = false;
    function typeLoop(){
      const w = words[wi % words.length];
      typingEl.textContent = w.slice(0, ci);
      if(!deleting && ci < w.length) { ci++; }
      else if(deleting && ci > 0) { ci--; }
      else { deleting = !deleting; if(!deleting) wi++; }
      const delay = deleting ? 50 : 90; // 打字/刪字速度
      setTimeout(typeLoop, ci===0 || ci===w.length ? 700 : delay);
    }

    /* ===============================
       Scroll Reveal + Skill Bars
       =============================== */
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e => {
        if(e.isIntersecting){
          e.target.classList.add('visible');
          // 技能條動畫
          if(e.target.matches('#skills')){
            $$('#skills .bar > span').forEach(s=>{
              const v = +s.getAttribute('data-skill') || 0;
              requestAnimationFrame(()=> s.style.width = v + '%');
            });
          }
        }
      });
    }, { threshold: 0.16 });

    $$('.reveal').forEach(el => io.observe(el));

    /* ===============================
       Theme 切換
       =============================== */
    const themeBtn = $('#themeToggle');
    function applyTheme(t){ document.documentElement.setAttribute('data-theme', t); localStorage.setItem(THEME_KEY, t); }

    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(savedTheme || (prefersLight? 'light' : 'dark'));

    themeBtn.onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'light' ? 'dark' : 'light');
    };

    /* ===============================
       Init
       =============================== */
    document.getElementById('year').textContent = new Date().getFullYear();
    //renderPosts();
    typeLoop();