/* 军哥懂保 · 管理后台 */
let currentAdminSection = 'site';

function openAdmin() {
    document.getElementById('adminPanel').classList.add('active');
    renderAdminSection('site');
}

function closeAdmin() {
    document.getElementById('adminPanel').classList.remove('active');
}

function renderAdminSection(section) {
    currentAdminSection = section;
    document.querySelectorAll('.section-tab').forEach(t=>t.classList.toggle('active', t.dataset.section===section));
    const c = document.getElementById('adminContent');
    const map = { site: renderSiteEditor, about: renderAboutEditor, honors: renderHonorsEditor, cases: renderCasesEditor, industry: renderIndustryEditor, chats: renderChatsEditor, future: renderFutureEditor, contact: renderContactEditor, image: renderImageEditor, share: renderShareEditor };
    if (map[section]) map[section](c);
}

function renderSiteEditor(c) {
    c.innerHTML = `
        <div class="editor-label">品牌名称</div><input type="text" id="eBrand" value="${siteData.site.brand}">
        <div class="editor-label">网站标题</div><input type="text" id="eTitle" value="${siteData.site.title}">
        <div class="editor-label">副标题</div><input type="text" id="eSub" value="${siteData.site.subtitle}">
        <div class="editor-label">个性签名</div><textarea id="eQuote">${siteData.site.quote}</textarea>
        <div class="editor-label">头像上传</div>
        <div class="image-upload-area" onclick="document.getElementById('avatarFile').click()"><div class="image-upload-icon">📸</div><div class="image-upload-text">点击上传头像</div></div>
        <input type="file" id="avatarFile" accept="image/*" style="display:none;" onchange="handleAvatar(this)">
        <div id="avatarPrev"></div>
        <div style="display:flex;gap:10px;margin-top:16px;">
            <button class="admin-btn primary" onclick="siteData.site.brand=document.getElementById('eBrand').value;siteData.site.title=document.getElementById('eTitle').value;siteData.site.subtitle=document.getElementById('eSub').value;siteData.site.quote=document.getElementById('eQuote').value;if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}}">保存</button>
        </div>`;
    if (siteData.site.avatar) document.getElementById('avatarPrev').innerHTML = `<div style="text-align:center;"><img src="${siteData.site.avatar}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:2px solid var(--accent-cyan);"><div style="font-size:.78rem;color:var(--text-muted);margin-top:6px;">当前头像</div></div>`;
}

function handleAvatar(input) {
    const f = input.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = e => { siteData.site.avatar = e.target.result; showToast('头像已更新，请保存'); document.getElementById('avatarPrev').innerHTML = `<div style="text-align:center;"><img src="${e.target.result}" style="width:100px;height:100px;border-radius:50%;object-fit:cover;border:2px solid var(--accent-green);"><div style="font-size:.78rem;color:var(--accent-green);margin-top:6px;">✓ 已更新</div></div>`; };
    r.readAsDataURL(f);
}

function renderAboutEditor(c) {
    c.innerHTML = `
        <div class="editor-label">标题</div><input type="text" id="aTitle" value="${siteData.about.title}">
        <div class="editor-label">简介</div><textarea id="aIntro">${siteData.about.intro}</textarea>
        <div class="editor-label">时间轴（JSON）</div><textarea id="aTL" style="min-height:350px;">${JSON.stringify(siteData.about.timeline,null,2)}</textarea>
        <div style="font-size:.78rem;color:var(--text-muted);margin-bottom:12px;">格式：[{"year":"年份","title":"标题","desc":"描述"}]</div>
        <div style="display:flex;gap:10px;">
            <button class="admin-btn primary" onclick="try{siteData.about.title=document.getElementById('aTitle').value;siteData.about.intro=document.getElementById('aIntro').value;siteData.about.timeline=JSON.parse(document.getElementById('aTL').value);if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}}catch(e){showToast('❌ JSON格式错误');}">保存</button>
            <button class="admin-btn" onclick="if(confirm('恢复默认？')){siteData.about=JSON.parse(JSON.stringify(DEFAULT_DATA.about));saveData(siteData);renderAdminSection('about');renderSite();showToast('✓ 已恢复');}">恢复默认</button>
        </div>`;
}

function renderHonorsEditor(c) {
    const h = siteData.honors.items.map((it,i) => `
        <div style="background:rgba(15,20,40,.6);padding:14px;border-radius:10px;margin-bottom:10px;border:1px solid var(--glass-border);">
            <div style="display:grid;grid-template-columns:1fr 80px;gap:10px;margin-bottom:8px;">
                <input type="text" value="${it.title}" onchange="siteData.honors.items[${i}].title=this.value">
                <input type="text" value="${it.year}" onchange="siteData.honors.items[${i}].year=this.value">
            </div>
            <input type="text" value="${it.desc}" onchange="siteData.honors.items[${i}].desc=this.value" style="width:100%;">
            <button class="admin-btn danger" style="margin-top:8px;padding:5px 12px;font-size:.78rem;" onclick="siteData.honors.items.splice(${i},1);renderAdminSection('honors')">删除</button>
        </div>`).join('');
    const ph = siteData.honors.photos.map((p,i) => `
        <div style="position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;border:1px solid var(--glass-border);">
            <img src="${p.url}" style="width:100%;height:100%;object-fit:cover;">
            <input type="text" value="${p.label}" onchange="siteData.honors.photos[${i}].label=this.value" style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.7);color:#fff;border:none;padding:6px;text-align:center;font-size:.75rem;">
            <button onclick="siteData.honors.photos.splice(${i},1);renderAdminSection('honors')" style="position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;background:rgba(244,114,182,.9);color:#fff;border:none;cursor:pointer;">×</button>
        </div>`).join('');
    c.innerHTML = `
        <div class="editor-label">荣誉列表</div>${h}
        <button class="admin-btn" onclick="siteData.honors.items.push({title:'新荣誉',year:'${new Date().getFullYear()}',desc:'点击编辑'});renderAdminSection('honors')" style="margin-bottom:20px;">+ 添加</button>
        <div class="editor-label">荣誉相册</div>
        <div class="photo-gallery">${ph}<div class="photo-upload" onclick="document.getElementById('hpFile').click()"><div style="text-align:center;font-size:1.5rem;">📷</div><div style="font-size:.78rem;">上传</div></div></div>
        <input type="file" id="hpFile" accept="image/*" multiple style="display:none;" onchange="handleHonorPhotos(this)">
        <div style="display:flex;gap:10px;margin-top:20px;">
            <button class="admin-btn primary" onclick="if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>
        </div>`;
}

function handleHonorPhotos(input) {
    const files = Array.from(input.files);
    let n = 0;
    files.forEach(f => {
        const r = new FileReader();
        r.onload = e => { siteData.honors.photos.push({url:e.target.result,label:f.name.replace(/\.[^.]+$/,'')}); n++; if(n===files.length){saveData(siteData);renderAdminSection('honors');showToast(`✓ 上传${n}张`);}};
        r.readAsDataURL(f);
    });
    input.value='';
}

function renderCasesEditor(c) {
    const cs = siteData.cases.items.map((it,i) => `
        <div style="background:rgba(15,20,40,.6);padding:16px;border-radius:12px;margin-bottom:16px;border:1px solid var(--glass-border);">
            <div style="display:grid;grid-template-columns:80px 1fr 1fr;gap:10px;margin-bottom:10px;">
                <div><div class="editor-label" style="margin-bottom:4px;">编号</div><input type="text" value="${it.num||''}" onchange="siteData.cases.items[${i}].num=this.value"></div>
                <div><div class="editor-label" style="margin-bottom:4px;">标题</div><input type="text" value="${it.title}" onchange="siteData.cases.items[${i}].title=this.value"></div>
                <div><div class="editor-label" style="margin-bottom:4px;">链接</div><input type="url" value="${it.link||''}" onchange="siteData.cases.items[${i}].link=this.value"></div>
            </div>
            <div class="editor-label" style="margin-bottom:4px;">简要描述</div><textarea onchange="siteData.cases.items[${i}].desc=this.value" style="width:100%;min-height:60px;">${it.desc}</textarea>
            <div class="editor-label" style="margin:10px 0 4px;">详细内容</div><textarea onchange="siteData.cases.items[${i}].detail=this.value" style="width:100%;min-height:120px;">${it.detail||''}</textarea>
            <div class="editor-label" style="margin:10px 0 4px;">标签(逗号分隔)</div><input type="text" value="${(it.tags||[]).join(',')}" onchange="siteData.cases.items[${i}].tags=this.value.split(',').map(t=>t.trim()).filter(t=>t)">
            <div style="display:flex;gap:10px;align-items:center;margin-top:10px;">
                <input type="file" accept="image/*" onchange="handleCover(event,${i})" style="flex:1;padding:6px;">
                ${it.cover?`<img src="${it.cover}" style="width:60px;height:60px;border-radius:8px;object-fit:cover;">`:'<div style="width:60px;height:60px;background:rgba(30,40,70,.5);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.2rem;">🛠️</div>'}
            </div>
            <button class="admin-btn danger" style="margin-top:10px;padding:5px 12px;font-size:.78rem;" onclick="siteData.cases.items.splice(${i},1);renderAdminSection('cases')">删除</button>
        </div>`).join('');
    c.innerHTML = `
        <div class="editor-label">案例标题</div><input type="text" id="cTitle" value="${siteData.cases.title}">
        <div style="margin:16px 0;">${cs}<button class="admin-btn" onclick="siteData.cases.items.push({title:'新案例',num:'',cover:'',desc:'描述',detail:'详细内容',tags:['标签'],link:''});renderAdminSection('cases')">+ 添加</button></div>
        <button class="admin-btn primary" onclick="siteData.cases.title=document.getElementById('cTitle').value;if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>`;
}

function handleCover(e, i) {
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = ev => { siteData.cases.items[i].cover = ev.target.result; saveData(siteData); showToast('✓ 封面已更新'); renderAdminSection('cases'); };
    r.readAsDataURL(f);
}

function renderIndustryEditor(c) {
    const inds = siteData.industries.map((ind, ii) => {
        const items = ind.items.map((item, iti) => `
            <div style="display:flex;gap:6px;margin-bottom:4px;align-items:center;">
                <input type="text" value="${item}" onchange="siteData.industries[${ii}].items[${iti}]=this.value" style="flex:1;padding:6px 10px;font-size:.82rem;">
                <button class="admin-btn danger" style="padding:4px 10px;font-size:.75rem;" onclick="siteData.industries[${ii}].items.splice(${iti},1);renderAdminSection('industry')">×</button>
            </div>`).join('');
        return `<div style="background:rgba(15,20,40,.6);padding:16px;border-radius:12px;margin-bottom:16px;border:1px solid var(--glass-border);">
            <div style="display:flex;gap:10px;margin-bottom:12px;align-items:center;">
                <input type="text" value="${ind.icon}" onchange="siteData.industries[${ii}].icon=this.value" style="width:60px;text-align:center;">
                <input type="text" value="${ind.name}" onchange="siteData.industries[${ii}].name=this.value" style="flex:1;font-weight:600;">
                <button class="admin-btn danger" style="padding:5px 12px;font-size:.78rem;" onclick="siteData.industries.splice(${ii},1);renderAdminSection('industry')">删除</button>
            </div>
            <div style="font-size:.78rem;color:var(--text-muted);margin-bottom:8px;">行业项目</div>
            ${items}
            <button class="admin-btn" style="margin-top:8px;padding:5px 12px;font-size:.78rem;" onclick="siteData.industries[${ii}].items.push('新项目');renderAdminSection('industry')">+ 添加项目</button>
        </div>`;
    }).join('');
    c.innerHTML = `
        <div class="editor-label">服务领域管理</div>
        <p style="color:var(--text-muted);font-size:.82rem;margin-bottom:12px;">管理各行业分类及其包含的具体项目</p>
        <div style="margin:16px 0;">${inds}<button class="admin-btn" onclick="siteData.industries.push({name:'新行业',icon:'🏢',items:['项目1']});renderAdminSection('industry')">+ 添加行业</button></div>
        <button class="admin-btn primary" onclick="if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>`;
}

function renderChatsEditor(c) {
    const cs = siteData.chats.records.map((ch,ci) => {
        const ms = ch.messages.map((m,mi) => `
            <div style="display:grid;grid-template-columns:130px 1fr 90px auto;gap:6px;margin-bottom:6px;">
                <input type="text" value="${m.time}" onchange="siteData.chats.records[${ci}].messages[${mi}].time=this.value" style="padding:4px 8px;font-size:.8rem;">
                <input type="text" value="${m.text}" onchange="siteData.chats.records[${ci}].messages[${mi}].text=this.value" style="padding:4px 8px;">
                <select onchange="siteData.chats.records[${ci}].messages[${mi}].type=this.value" style="padding:4px 8px;"><option value="received" ${m.type==='received'?'selected':''}>对方</option><option value="sent" ${m.type==='sent'?'selected':''}>自己</option></select>
                <button class="admin-btn danger" style="padding:4px 10px;font-size:.75rem;" onclick="siteData.chats.records[${ci}].messages.splice(${mi},1);renderAdminSection('chats')">×</button>
            </div>`).join('');
        return `<div style="background:rgba(15,20,40,.6);padding:16px;border-radius:12px;margin-bottom:16px;border:1px solid var(--glass-border);">
            <div style="display:flex;gap:10px;margin-bottom:12px;align-items:center;">
                <div style="white-space:nowrap;font-size:.82rem;color:var(--text-muted);">联系人：</div>
                <input type="text" value="${ch.contact}" onchange="siteData.chats.records[${ci}].contact=this.value" style="flex:1;">
                <button class="admin-btn danger" style="padding:5px 12px;font-size:.78rem;" onclick="siteData.chats.records.splice(${ci},1);renderAdminSection('chats')">删除</button>
            </div>
            <div style="max-height:300px;overflow-y:auto;">${ms}</div>
            <button class="admin-btn" style="margin-top:10px;padding:5px 12px;font-size:.78rem;" onclick="siteData.chats.records[${ci}].messages.push({time:new Date().toLocaleString('zh-CN'),type:'received',text:'新消息'});renderAdminSection('chats')">+ 添加消息</button>
        </div>`;
    }).join('');
    c.innerHTML = `
        <div class="editor-label">标题</div><input type="text" id="chTitle" value="${siteData.chats.title}">
        <div style="margin:16px 0;">${cs}<button class="admin-btn" onclick="siteData.chats.records.push({contact:'新联系人',messages:[{time:new Date().toLocaleString('zh-CN'),type:'received',text:'您好'}]});renderAdminSection('chats')">+ 添加对话</button></div>
        <button class="admin-btn primary" onclick="siteData.chats.title=document.getElementById('chTitle').value;if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>`;
}

function renderFutureEditor(c) {
    const fs = siteData.future.items.map((it,i) => {
        const its = it.items.map((t,ti) => `<div style="display:flex;gap:8px;margin-bottom:6px;align-items:center;"><input type="text" value="${t}" onchange="siteData.future.items[${i}].items[${ti}]=this.value" style="flex:1;padding:6px 10px;"><button class="admin-btn danger" style="padding:4px 10px;font-size:.75rem;" onclick="siteData.future.items[${i}].items.splice(${ti},1);renderAdminSection('future')">×</button></div>`).join('');
        return `<div style="background:rgba(15,20,40,.6);padding:16px;border-radius:12px;margin-bottom:16px;border:1px solid var(--glass-border);">
            <div style="display:flex;gap:10px;margin-bottom:12px;align-items:center;"><input type="text" value="${it.title}" onchange="siteData.future.items[${i}].title=this.value" style="flex:1;padding:8px 12px;font-weight:600;"><button class="admin-btn danger" style="padding:5px 12px;font-size:.78rem;" onclick="siteData.future.items.splice(${i},1);renderAdminSection('future')">删除</button></div>
            ${its}
            <button class="admin-btn" style="margin-top:10px;padding:5px 12px;font-size:.78rem;" onclick="siteData.future.items[${i}].items.push('新目标');renderAdminSection('future')">+ 添加目标</button>
        </div>`;
    }).join('');
    c.innerHTML = `
        <div class="editor-label">标题</div><input type="text" id="fTitle" value="${siteData.future.title}">
        <div style="margin:16px 0;">${fs}<button class="admin-btn" onclick="siteData.future.items.push({title:'新阶段',items:['新目标']});renderAdminSection('future')">+ 添加</button></div>
        <button class="admin-btn primary" onclick="siteData.future.title=document.getElementById('fTitle').value;if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>`;
}

function renderContactEditor(c) {
    const fs = siteData.contact.fields.map((f,i) => `
        <div style="display:grid;grid-template-columns:80px 1fr auto;gap:10px;margin-bottom:8px;align-items:center;">
            <div style="font-size:.82rem;color:var(--text-muted);">${f.label}</div>
            <input type="text" value="${f.value}" onchange="siteData.contact.fields[${i}].value=this.value">
            <label style="display:flex;align-items:center;gap:4px;font-size:.78rem;cursor:pointer;"><input type="checkbox" ${f.locked?'checked':''} onchange="siteData.contact.fields[${i}].locked=this.checked">🔒</label>
        </div>`).join('');
    c.innerHTML = `
        <div class="editor-label">标题</div><input type="text" id="ctTitle" value="${siteData.contact.title}">
        <div style="margin:16px 0;">${fs}</div>
        <div style="display:flex;gap:10px;">
            <button class="admin-btn primary" onclick="siteData.contact.title=document.getElementById('ctTitle').value;if(saveData(siteData)){showToast('✓ 保存成功');renderSite();}">保存</button>
            <button class="admin-btn" onclick="siteData.contact.fields.push({label:'新字段',value:'',locked:false});renderAdminSection('contact')">+ 添加</button>
            <button class="admin-btn danger" onclick="if(confirm('确定重置所有数据？')){localStorage.removeItem(STORAGE_KEY);siteData=loadData();renderAdminSection('contact');renderSite();showToast('✓ 已重置');}">重置数据</button>
        </div>`;
}

function renderImageEditor(c) {
    const gs = siteData.honors.photos.length > 0
        ? siteData.honors.photos.map((p,i)=>`<div style="position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;border:1px solid var(--glass-border);"><img src="${p.url}" style="width:100%;height:100%;object-fit:cover;"><div style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,.7);padding:6px;text-align:center;font-size:.75rem;color:#fff;">${p.label}</div><button onclick="siteData.honors.photos.splice(${i},1);saveData(siteData);renderAdminSection('image');renderSite();" style="position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;background:rgba(244,114,182,.9);color:#fff;border:none;cursor:pointer;">×</button></div>`).join('')
        : '<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:30px;">暂无图片</div>';
    c.innerHTML = `
        <div class="editor-label">图片管理中心</div>
        <p style="color:var(--text-muted);font-size:.85rem;margin-bottom:20px;">管理所有上传的图片资源</p>
        <div class="image-upload-area" onclick="document.getElementById('imgFile').click()"><div class="image-upload-icon">📁</div><div class="image-upload-text">点击或拖拽上传图片（支持多选）</div></div>
        <input type="file" id="imgFile" accept="image/*" multiple style="display:none;" onchange="handleImgUpload(this)">
        <div class="photo-gallery" style="margin-top:20px;">${gs}</div>
        <div style="margin-top:20px;padding:16px;background:rgba(20,25,50,.5);border-radius:10px;border:1px solid var(--glass-border);">
            <h4 style="color:var(--accent-cyan);margin-bottom:10px;">💡 说明</h4>
            <ul style="color:var(--text-secondary);font-size:.82rem;line-height:1.8;padding-left:20px;">
                <li>图片转换为Base64保存在浏览器中</li>
                <li>可在荣誉相册、案例封面处引用</li>
                <li>清除浏览器数据会导致丢失，请导出备份</li>
            </ul>
        </div>`;
}

function handleImgUpload(input) {
    const files = Array.from(input.files); let n = 0;
    files.forEach(f => { const r = new FileReader(); r.onload = e => { siteData.honors.photos.push({url:e.target.result,label:f.name.replace(/\.[^.]+$/,'')}); n++; if(n===files.length){saveData(siteData);renderAdminSection('image');renderSite();showToast(`✓ 上传${n}张`);}}; r.readAsDataURL(f); });
    input.value='';
}

function renderShareEditor(c) {
    c.innerHTML = `
        <div class="share-card">
            <h3>🎁 分享给朋友</h3>
            <p>将网站模板分享给朋友，让他们也能轻松创建自己的个人网站！</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin:20px 0;">
                <button class="admin-btn primary" onclick="exportData()">📤 导出数据</button>
                <button class="admin-btn gold" onclick="document.getElementById('impFile').click()">📥 导入数据</button>
                <button class="admin-btn" onclick="copyLink()">🔗 复制链接</button>
                <button class="admin-btn success" onclick="downloadFiles()">📦 下载模板</button>
            </div>
            <input type="file" id="impFile" accept=".json" style="display:none;" onchange="handleImport(event)">
            <div style="margin-top:20px;padding:16px;background:rgba(20,25,50,.5);border-radius:12px;border:1px solid var(--glass-border);text-align:left;">
                <h4 style="color:var(--accent-cyan);margin-bottom:10px;text-align:center;">📖 使用教程</h4>
                <ol style="color:var(--text-secondary);font-size:.85rem;line-height:2;padding-left:20px;">
                    <li>复制 <b>index.html</b>、<b>style.css</b>、<b>app.js</b>、<b>render.js</b>、<b>admin.js</b> 五个文件</li>
                    <li>用浏览器打开 index.html</li>
                    <li>点击右上角 ⚙️ 管理 进入后台</li>
                    <li>修改所有文字内容、上传自己的图片</li>
                    <li>导出数据备份，分享给朋友使用</li>
                </ol>
            </div>
        </div>`;
}

function exportData() {
    const dataStr = JSON.stringify(siteData, null, 2);
    const blob = new Blob([dataStr], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'my-website-data.json'; a.click();
    URL.revokeObjectURL(url);
    showToast('✓ 数据已导出');
}

function handleImport(e) {
    const file = e.target.files[0]; if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
        try {
            const d = JSON.parse(ev.target.result);
            siteData = d;
            saveData(siteData);
            renderSite();
            showToast('✓ 数据已导入');
        } catch(err) { showToast('❌ 文件格式错误'); }
    };
    r.readAsText(file);
    e.target.value = '';
}

function copyLink() {
    const text = window.location.href || '本地网页文件';
    navigator.clipboard?.writeText(text).then(()=>showToast('✓ 链接已复制'), ()=>showToast('链接: '+text));
}

function downloadFiles() {
    showToast('📦 模板文件说明：将5个文件（index.html, style.css, app.js, render.js, admin.js）打包分享给朋友即可');
}

/* 键盘快捷键 */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (document.getElementById('adminPanel').classList.contains('active')) closeAdmin();
    }
});

/* 导航栏滚动效果 */
window.addEventListener('scroll', () => {
    document.querySelector('.navbar').classList.toggle('scrolled', window.scrollY > 20);
});

/* 移动端菜单切换 */
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('open');
}

/* 初始化 */
document.addEventListener('DOMContentLoaded', () => {
    initStarCanvas();
    renderSite();
    
    // 默认打开首页
    switchPage('home');
});
