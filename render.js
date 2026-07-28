/* 军哥懂保 · 星空背景与页面渲染 - 整合保险专业内容 */
let starCanvas, starCtx, starsArr = [], meteorsArr = [];

function initStarCanvas() {
    starCanvas = document.getElementById('starCanvas');
    if (!starCanvas) return;
    starCtx = starCanvas.getContext('2d');
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    const count = Math.floor((starCanvas.width * starCanvas.height) / 6000);
    for (let i = 0; i < count; i++) {
        starsArr.push({
            x: Math.random() * starCanvas.width, y: Math.random() * starCanvas.height,
            r: Math.random() * 1.4 + 0.2, baseAlpha: Math.random() * 0.7 + 0.2,
            twinkleSpeed: Math.random() * 0.004 + 0.001, twinkleOffset: Math.random() * Math.PI * 2,
            hue: Math.random() * 60 + 200
        });
    }
    window.addEventListener('resize', () => {
        starCanvas.width = window.innerWidth; starCanvas.height = window.innerHeight;
        starsArr = starsArr.filter(s => s.x < starCanvas.width && s.y < starCanvas.height);
    });
    animateStars();
}

function animateStars(time) {
    if (!starCtx) return;
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    starsArr.forEach(s => {
        const a = Math.max(0.1, Math.min(1, s.baseAlpha + Math.sin(time * s.twinkleSpeed + s.twinkleOffset) * 0.3));
        starCtx.beginPath();
        starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        starCtx.fillStyle = `hsla(${s.hue},70%,80%,${a})`;
        starCtx.fill();
        if (s.r > 1.1 && a > 0.6) {
            starCtx.beginPath();
            starCtx.arc(s.x, s.y, s.r * 2.4, 0, Math.PI * 2);
            starCtx.fillStyle = `hsla(${s.hue},80%,75%,${a*0.12})`;
            starCtx.fill();
        }
    });
    if (Math.random() > 0.996) {
        meteorsArr.push({
            x: Math.random() * starCanvas.width, y: -50,
            len: Math.random() * 80 + 80, speed: Math.random() * 6 + 8,
            angle: Math.PI/4 + Math.random()*0.2, life: 1
        });
    }
    for (let i = meteorsArr.length-1; i >= 0; i--) {
        const m = meteorsArr[i];
        m.x += Math.cos(m.angle)*m.speed; m.y += Math.sin(m.angle)*m.speed; m.life -= 0.015;
        const g = starCtx.createLinearGradient(m.x, m.y, m.x-Math.cos(m.angle)*m.len, m.y-Math.sin(m.angle)*m.len);
        g.addColorStop(0, `rgba(200,230,255,${m.life})`); g.addColorStop(1, 'rgba(200,230,255,0)');
        starCtx.beginPath(); starCtx.strokeStyle=g; starCtx.lineWidth=1.5;
        starCtx.moveTo(m.x,m.y); starCtx.lineTo(m.x-Math.cos(m.angle)*m.len,m.y-Math.sin(m.angle)*m.len); starCtx.stroke();
        if (m.life<=0 || m.y>starCanvas.height+50) meteorsArr.splice(i,1);
    }
    requestAnimationFrame(animateStars);
}

/* 页面渲染 */
function renderSite() {
    const logoHtml = siteData.site.logo ? `<img class="nav-logo-img" src="${siteData.site.logo}" alt="Logo">` : '';
    document.querySelector('.nav-brand').innerHTML = `${logoHtml}${siteData.site.brand}`;
    renderHome(); renderAbout(); renderHonors(); renderCases(); renderIndustry(); renderChats(); renderFuture(); renderContact();
    updateNavbar();
}

function renderHome() {
    const p = document.getElementById('page-home');
    if (!p) return;
    
    const titleHtml = (siteData.site.titles || []).map(t => `<span class="title-badge">${t}</span>`).join('');
    
    const statsHtml = siteData.stats.map(s => `
        <div class="stat-card">
            <div class="stat-icon">${s.icon}</div>
            <div class="stat-num">${s.num}</div>
            <div class="stat-label">${s.label}</div>
        </div>
    `).join('');
    
    const traitsHtml = siteData.traits.map(t => `<span class="trait-tag">${t}</span>`).join('');
    
    const servicesHtml = siteData.services.map(s => `
        <div class="service-card">
            <div class="service-icon">${s.icon}</div>
            <div class="service-title">${s.title}</div>
            <div class="service-desc">${s.desc}</div>
        </div>
    `).join('');
    
    const honorsHtml = siteData.honors.items.map(h => `
        <div class="honor-chip">${h.title}</div>
    `).join('');
    
    p.innerHTML = `
        <div class="hero-section">
            ${siteData.site.avatar ? `<img class="hero-avatar" src="${siteData.site.avatar}" alt="头像">` : '<div class="avatar-placeholder">😊</div>'}
            <div class="hero-badge">✦ 四川省健康险团体险会长 · 平安理赔索赔专家</div>
            <h1 class="hero-title">${siteData.site.title}</h1>
            <p class="hero-subtitle">${siteData.site.subtitle}</p>
            <div class="title-badges">${titleHtml}</div>
            <p class="hero-quote">"${siteData.site.quote}"</p>
            <div style="margin-top:20px;">
                <button class="btn-sm" onclick="switchPage('story')">了解更多</button>
                <button class="btn-sm gold" onclick="switchPage('contact')">联系我</button>
            </div>
        </div>
        
        <div class="stats-grid">${statsHtml}</div>
        
        <div class="glass-card" style="margin-top:20px;">
            <h3 style="color:var(--accent-cyan);margin-bottom:12px;font-size:1.1rem;letter-spacing:1px;">🌟 个人特质</h3>
            <div class="traits-cloud">${traitsHtml}</div>
        </div>
        
        <div class="glass-card" style="margin-top:20px;">
            <h3 style="color:var(--accent-gold);margin-bottom:12px;font-size:1.1rem;letter-spacing:1px;">🏆 荣誉资质</h3>
            <div class="honor-chips">${honorsHtml}</div>
            <div style="text-align:center;margin-top:14px;">
                <button class="btn-sm" onclick="switchPage('honor')">查看全部荣誉 →</button>
            </div>
        </div>
        
        <div style="margin-top:30px;">
            <h3 style="color:var(--accent-cyan);margin-bottom:16px;font-size:1.1rem;letter-spacing:1px;text-align:center;">⚡ 我们能提供的服务</h3>
            <div class="services-grid">${servicesHtml}</div>
        </div>
        
        <div class="glass-card" style="margin-top:30px;text-align:center;">
            <h3 style="color:var(--accent-gold);margin-bottom:12px;">💼 服务承诺</h3>
            <p style="color:var(--text-secondary);font-size:.9rem;line-height:1.8;max-width:600px;margin:0 auto;">
                专业严谨 · 知识面广 · 亲近耐心 · 人品可靠<br>
                10年行业经验，服务客户1000+，经手理赔200+<br>
                覆盖四川·泸州·合江·川渝·西南地区
            </p>
            <button class="btn-sm" style="margin-top:16px;" onclick="switchPage('cases')">查看成功案例 →</button>
        </div>`;
}

function renderAbout() {
    const p = document.getElementById('page-story');
    if (!p) return;
    const tl = siteData.about.timeline.map(i => `
        <div class="timeline-item"><div class="timeline-year">${i.year}</div><div style="font-weight:600;color:var(--text-primary);margin-bottom:3px;">${i.title}</div><div style="color:var(--text-secondary);font-size:0.85rem;">${i.desc}</div></div>
    `).join('');
    
    const titlesHtml = (siteData.site.titles || []).map(t => `<span class="trait-tag">${t}</span>`).join('');
    
    p.innerHTML = `
        <div class="page-header"><h2>${siteData.about.title}</h2><div class="line"></div><p>一段精彩的保险从业旅程</p></div>
        <div class="grid-2">
            <div class="glass-card" style="text-align:center;">
                <div class="profile-avatar">👤</div>
                <h3 style="color:var(--text-primary);margin-bottom:8px;">军哥懂保</h3>
                <p style="color:var(--text-secondary);font-size:0.85rem;line-height:1.7;margin-bottom:12px;">
                    四川·泸州·合江·川渝·西南<br>
                    10年保险行业经验<br>
                    中国平安 · 全域保险专家<br>
                    四川省健康险团体险会长
                </p>
                <div class="skill-tags">
                    <span class="skill-tag">保险专家</span>
                    <span class="skill-tag">理赔索赔</span>
                    <span class="skill-tag">社保精通</span>
                    <span class="skill-tag">工伤处理</span>
                </div>
                <div style="margin-top:16px;">
                    <div style="font-size:.78rem;color:var(--text-muted);margin-bottom:6px;">专业领域</div>
                    ${titlesHtml}
                </div>
            </div>
            <div class="glass-card">
                <p style="color:var(--text-secondary);line-height:1.8;margin-bottom:16px;">${siteData.about.intro}</p>
                <div class="timeline">${tl}</div>
            </div>
        </div>`;
}

function renderHonors() {
    const p = document.getElementById('page-honor');
    if (!p) return;
    const items = siteData.honors.items.map(i => `
        <div class="glass-card honor-item">
            <div class="honor-item-icon">🏆</div>
            <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <h3 style="color:var(--accent-gold);font-size:1rem;">${i.title}</h3>
                    <span style="color:var(--accent-cyan);font-size:0.8rem;background:rgba(77,201,246,0.1);padding:3px 10px;border-radius:12px;">${i.year}</span>
                </div>
                <p style="color:var(--text-secondary);font-size:0.85rem;">${i.desc}</p>
            </div>
        </div>`).join('');
    const photos = siteData.honors.photos.length > 0
        ? siteData.honors.photos.map(ph => `<div class="photo-item"><img src="${ph.url}" alt="${ph.label}"><div class="photo-label">${ph.label}</div></div>`).join('')
        : '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:30px;">荣誉相册暂未上传</div>';
    p.innerHTML = `
        <div class="page-header"><h2>${siteData.honors.title}</h2><div class="line"></div><p>一路走来的荣誉见证</p></div>
        <div class="grid-3">${items}</div>
        <div style="margin-top:40px;"><h3 style="color:var(--accent-cyan);margin-bottom:16px;">📸 荣誉相册</h3><div class="photo-gallery">${photos}</div></div>`;
}

function renderCases() {
    const p = document.getElementById('page-cases');
    if (!p) return;
    
    const cases = siteData.cases.items.map((c, i) => `
        <div class="case-accordion" id="case-${i}">
            <div class="case-header" onclick="toggleCase(${i})">
                <div class="case-header-left">
                    <div class="case-number">${c.num || String(i + 1).padStart(2, '0')}</div>
                    <div class="case-title-text">${c.title}</div>
                </div>
                <div class="case-toggle">+</div>
            </div>
            <div class="case-summary">${c.desc}</div>
            <div class="case-detail">
                <div class="case-detail-inner">${c.detail}</div>
                <div class="case-tags-inline">
                    ${(c.tags || []).map(t => `<span class="case-tag">${t}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    p.innerHTML = `
        <div class="page-header">
            <h2>${siteData.cases.title}</h2>
            <div class="line"></div>
            <p>12个真实理赔案例 · 点击展开查看详情</p>
        </div>
        <div style="max-width:900px;margin:0 auto;">${cases}</div>
        <div style="text-align:center;margin-top:24px;">
            <button class="btn-sm" onclick="document.querySelectorAll('.case-accordion').forEach(el=>el.classList.toggle('open'))">展开/收起全部</button>
        </div>`;
}

function toggleCase(i) {
    const el = document.getElementById('case-' + i);
    if (el) el.classList.toggle('open');
}

function renderIndustry() {
    const p = document.getElementById('page-industry');
    if (!p) return;
    
    const industries = siteData.industries.map(ind => `
        <div class="industry-section">
            <div class="industry-card">
                <div class="industry-header">
                    <div class="industry-icon">${ind.icon}</div>
                    <div class="industry-name">${ind.name}</div>
                </div>
                <div class="industry-items">
                    ${ind.items.map(item => `<span class="industry-item">${item}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    
    p.innerHTML = `
        <div class="page-header">
            <h2>服务领域</h2>
            <div class="line"></div>
            <p>覆盖各行各业的团体保险服务 · 企业风险规避专家</p>
        </div>
        <div class="grid-3">${industries}</div>
        <div class="glass-card" style="margin-top:30px;text-align:center;">
            <h3 style="color:var(--accent-cyan);margin-bottom:12px;">🏢 企业风险规避专家</h3>
            <p style="color:var(--text-secondary);font-size:.9rem;line-height:1.8;">
                对企业风险规避有丰富的经验，为各类企业提供团体保险方案设计和风险规避服务。<br>
                无论是生产型企业、机构单位、销售行业还是建筑、运输、餐饮等行业，都能提供专业的保险方案。
            </p>
            <h3 style="color:var(--accent-gold);margin:20px 0 12px;font-size:1rem;">⚕️ 精通社保体系</h3>
            <p style="color:var(--text-secondary);font-size:.9rem;line-height:1.8;">
                精通职工五险、灵活就业保险、居民养老保险和新型农村合作医疗<br>
                帮助客户全面了解社保体系，合理规划养老保障
            </p>
            <button class="btn-sm" style="margin-top:16px;" onclick="switchPage('contact')">咨询企业方案 →</button>
        </div>`;
}

function renderChats() {
    const p = document.getElementById('page-chat');
    if (!p) return;
    const tabs = siteData.chats.records.map((c,i) => `<button class="chat-tab ${i===0?'active':''}" onclick="selectChat(${i})">${c.contact}</button>`).join('');
    const fc = siteData.chats.records[0];
    const msgs = fc ? fc.messages.map(m => `<div class="chat-message ${m.type}"><div style="max-width:75%;"><div class="chat-time">${m.time}</div><div class="chat-bubble">${m.text}</div></div></div>`).join('') : '';
    p.innerHTML = `
        <div class="page-header"><h2>${siteData.chats.title}</h2><div class="line"></div><p>真实对话记录 · 服务见证</p></div>
        <div style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;">${tabs}</div>
        <div class="chat-container">
            <div class="chat-header"><div class="chat-avatar" style="background:linear-gradient(135deg,#4dc9f6,#a78bfa);display:flex;align-items:center;justify-content:center;font-size:1rem;color:#fff;">${fc?fc.contact[0]:'?'}</div><div><div style="font-weight:600;">${fc?fc.contact:''}</div><div style="font-size:0.75rem;color:var(--accent-green);">● 在线</div></div></div>
            <div class="chat-body">${msgs}</div>
        </div>`;
    if (!document.getElementById('chatTabStyle')) {
        const s = document.createElement('style'); s.id='chatTabStyle';
        s.textContent = `.chat-tab{padding:10px 16px;background:rgba(20,25,50,.6);border:1px solid var(--glass-border);border-radius:25px;color:var(--text-secondary);cursor:pointer;font-size:.85rem;transition:var(--transition)}.chat-tab:hover{border-color:var(--accent-cyan);color:#fff}.chat-tab.active{background:rgba(77,201,246,.15);border-color:var(--accent-cyan);color:var(--accent-cyan)}`;
        document.head.appendChild(s);
    }
}

function selectChat(i) {
    const c = siteData.chats.records[i]; if (!c) return;
    document.querySelectorAll('.chat-tab').forEach((t,idx)=>t.classList.toggle('active',idx===i));
    const msgs = c.messages.map(m => `<div class="chat-message ${m.type}"><div style="max-width:75%;"><div class="chat-time">${m.time}</div><div class="chat-bubble">${m.text}</div></div></div>`).join('');
    document.querySelector('.chat-container').innerHTML = `
        <div class="chat-header"><div class="chat-avatar" style="background:linear-gradient(135deg,#4dc9f6,#a78bfa);display:flex;align-items:center;justify-content:center;font-size:1rem;color:#fff;">${c.contact[0]}</div><div><div style="font-weight:600;">${c.contact}</div><div style="font-size:0.75rem;color:var(--accent-green);">● 在线</div></div></div>
        <div class="chat-body">${msgs}</div>`;
}

function renderFuture() {
    const p = document.getElementById('page-future');
    if (!p) return;
    const items = siteData.future.items.map(i => `
        <div class="glass-card"><h3 style="color:var(--accent-cyan);margin-bottom:16px;font-size:1.1rem;letter-spacing:1px;">${i.title}</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">${i.items.map((t,idx)=>`<div style="display:flex;gap:10px;"><span style="color:var(--accent-gold);font-weight:600;flex-shrink:0;">${String(idx+1).padStart(2,'0')}</span><span style="color:var(--text-secondary);font-size:.88rem;">${t}</span></div>`).join('')}</div></div>
    `).join('');
    p.innerHTML = `<div class="page-header"><h2>${siteData.future.title}</h2><div class="line"></div><p>心中有光，脚下有路</p></div>${items}`;
}

function renderContact() {
    const p = document.getElementById('page-contact');
    if (!p) return;
    const fields = siteData.contact.fields.map((f,i) => `
        <div class="encrypted-field ${f.locked?'':'revealed'}" onclick="this.classList.toggle('revealed')">
            <span style="color:var(--text-muted);font-size:.78rem;margin-right:6px;">${f.label}:</span>
            <span class="hidden-text">${'●'.repeat(Math.min(8,f.value.length))}</span>
            <span class="revealed-text">${f.value}</span>
            ${f.locked?'<span style="color:var(--accent-gold);font-size:.7rem;">🔒</span>':''}
        </div>`).join('');
    p.innerHTML = `
        <div class="page-header"><h2>${siteData.contact.title}</h2><div class="line"></div><p>点击解锁查看详细信息</p></div>
        <div style="max-width:500px;margin:0 auto;">
            <div class="glass-card" style="text-align:center;">
                <div class="profile-avatar">📇</div>
                <h3 style="color:var(--text-primary);margin-bottom:8px;">${siteData.contact.fields.find(f=>f.label==='姓名')?.value||'军哥懂保'}</h3>
                <p style="color:var(--text-muted);font-size:.85rem;margin-bottom:20px;">${siteData.contact.fields.find(f=>f.label==='职位')?.value||'保险代理人 · AI探索者'}</p>
                <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;margin-bottom:20px;">${fields}</div>
                <div style="padding-top:20px;border-top:1px solid rgba(255,255,255,0.05);">
                    <p style="color:var(--text-muted);font-size:.82rem;margin-bottom:12px;">🔒 保护隐私，点击字段解锁</p>
                    <button class="btn-sm" onclick="document.querySelectorAll('#page-contact .encrypted-field').forEach(el=>el.classList.add('revealed'))">一键解锁</button>
                    <button class="btn-sm gold" onclick="document.querySelectorAll('#page-contact .encrypted-field').forEach(el=>el.classList.remove('revealed'))">全部锁定</button>
                </div>
            </div>
            <div class="glass-card" style="text-align:center;margin-top:20px;">
                <h3 style="color:var(--accent-cyan);margin-bottom:16px;font-size:1rem;">🌐 扫码添加好友</h3>
                <div style="display:flex;justify-content:center;gap:20px;flex-wrap:wrap;">
                    <div><div class="qr-placeholder">微信二维码</div><div style="font-size:.78rem;color:var(--text-muted);">微信号：xunijiayuan</div></div>
                    <div><div class="qr-placeholder">QQ二维码</div><div style="font-size:.78rem;color:var(--text-muted);">QQ：100469004</div></div>
                </div>
            </div>
        </div>`;
}

function switchPage(id) {
    document.querySelectorAll('.page-panel').forEach(p=>p.classList.remove('active'));
    document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
    const panel = document.getElementById('page-'+id); if(panel) panel.classList.add('active');
    const link = document.querySelector(`.nav-links a[data-page="${id}"]`); if(link) link.classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
    document.querySelector('.nav-links').classList.remove('open');
}

function updateNavbar() {
    const nav = siteData.nav.map(n=>`<a href="javascript:void(0)" data-page="${n.id}" onclick="switchPage('${n.id}')">${n.label}</a>`).join('');
    document.querySelector('.nav-links').innerHTML = nav;
}