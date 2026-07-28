/* 军哥懂保 · 个人网站核心逻辑 - 整合保险专业内容 */
const DEFAULT_DATA = {
    site: {
        brand: '🚀 军哥懂保',
        title: '军哥懂保 · 全域保险专家',
        subtitle: '保险从业者 · 四川·泸州·合江·川渝·西南 · 10年经验',
        quote: '专业严谨、知识面广、亲近耐心、人品可靠。10年保险行业经验，服务客户1000+，经手理赔200+。',
        avatar: '',
        logo: '',
        titles: ['全域保险专家', '精通社保体系', '工伤事故处理', '理赔索赔专家']
    },
    nav: [
        { id: 'home', label: '首页' },
        { id: 'story', label: '关于我' },
        { id: 'honor', label: '荣誉资质' },
        { id: 'cases', label: '成功案例' },
        { id: 'industry', label: '服务领域' },
        { id: 'chat', label: '客户评价' },
        { id: 'future', label: '服务承诺' },
        { id: 'contact', label: '联系我' }
    ],
    stats: [
        { num: '10', label: '年行业经验', icon: '🎯' },
        { num: '30+', label: '团体保单', icon: '📋' },
        { num: '1000+', label: '客户数', icon: '🤝' },
        { num: '200+', label: '理赔案例', icon: '🏆' }
    ],
    traits: ['专业严谨', '知识面广', '亲近耐心', '人品可靠'],
    about: {
        title: '关于我',
        intro: '军哥懂保，四川泸州合江人，10年保险行业从业经验。现任四川省健康险团体险会长、平安保险专家委员会成员。经手团体保单30+，累计服务客户1000+，成功处理理赔案例200+。精通社保体系、工伤事故处理，为各行各业客户提供专业保险服务。',
        timeline: [
            { year: '2016', title: '加入保险行业', desc: '结缘保险，开始职业生涯' },
            { year: '2017', title: '加入中国平安', desc: '正式成为平安保险代理人' },
            { year: '2018-2019', title: '开办个人工作室', desc: '在佛荫创办工作室，带团经营' },
            { year: '2020', title: '当选健康险会长', desc: '担任泸州市健康险分会长' },
            { year: '2021', title: '获四川省团体健康险第一', desc: '带领团队取得全省第一的成绩' },
            { year: '2022', title: '入选平安专家委员会', desc: '凭借专业能力入选专家委员会' },
            { year: '2023', title: '成为理赔索赔专家', desc: '处理复杂理赔案件，为客户争取权益' },
            { year: '2024', title: '自媒体先锋', desc: '探索自媒体营销，成为平安自媒体先锋' },
            { year: '2025', title: '产品委员会成员', desc: '参与公司产品研发和评审工作' },
            { year: '2026', title: '10周年里程碑', desc: '10年行业经验，服务千余客户' }
        ]
    },
    honors: {
        title: '荣誉资质',
        items: [
            { title: '平安优秀导师', year: '2024', desc: '荣获平安优秀导师称号，培养优秀人才' },
            { title: '平安健康险会长', year: '2020', desc: '担任泸州市健康险分会长，引领行业发展' },
            { title: '平安优才', year: '2021', desc: '入选平安优秀人才计划' },
            { title: '平安自媒体先锋', year: '2024', desc: '在自媒体营销领域表现突出' },
            { title: '平安产品委员会成员', year: '2025', desc: '参与产品研发与评审' },
            { title: '平安理赔索赔专家', year: '2023', desc: '精通理赔流程，为客户争取权益' }
        ],
        photos: []
    },
    industries: [
        { name: '生产型企业', icon: '🏭', items: ['酒厂', '纸箱厂', '制衣厂', '电子厂', '玻璃厂', '砖厂', '塑料制品厂'] },
        { name: '机构单位', icon: '🏛️', items: ['政府机构', '养老院', '律师事务所', '医院', '诊所', '牙科门诊', '运动协会'] },
        { name: '销售行业', icon: '🏪', items: ['驼奶', '杂货铺', '超市', '大型超市', '五金店', '灯具灯饰', '服饰', '中药饮品'] },
        { name: '建筑业', icon: '🏗️', items: ['建筑工程', '房屋装饰装修', '铝合金门窗安装', '修建施工'] },
        { name: '运输业', icon: '🚚', items: ['拼多多分拣中心', '货车运输公司', '快递站'] },
        { name: '餐饮业', icon: '🍜', items: ['火锅店', '中餐店', '加盟快餐餐饮', '面馆', '包子铺'] }
    ],
    cases: {
        title: '成功案例',
        items: [
            { title: '非本司客户理赔协调', num: '01', cover: '', desc: '非本人客户出险，多次为他司保险从业者处理未获得理赔事故', detail: '经本人梳理案件经过，协助沟通处理后，指导理赔申请，保司按约定责任履约赔付。', tags: ['理赔协调', '跨公司服务'], link: '' },
            { title: '摔倒引发高血压理赔', num: '02', cover: '', desc: '本人客户因摔倒引发高血压症，核赔老师初期以疾病为由拒赔意外险', detail: '客户因摔倒引发高血压症，治疗期间大部分费用用于治疗疾病。核赔老师初期以疾病为由拒赔意外险，后经本人协调沟通，按意外险责任赔付。', tags: ['意外险', '协调沟通'], link: '' },
            { title: '就近就医额外赔偿', num: '03', cover: '', desc: '非本司客户办理意外事故理赔，对理赔不满', detail: '经本人研究后，依据意外事件符合就近就医就诊原则，向客户争取了额外非合同约定医院的赔偿。', tags: ['理赔研究', '权益争取'], link: '' },
            { title: '扭伤与疾病折中赔付', num: '04', cover: '', desc: '客户因下腰时扭伤，治疗腰间椎疾病，初期拒赔', detail: '沟通后，因双方无法证明意外还是疾病导致该事件，采取折中承担对半责任赔付。', tags: ['争议处理', '折中方案'], link: '' },
            { title: '重疾医疗险理赔指导', num: '05', cover: '', desc: '非本司客户患重大疾病理赔医疗险，互联网购买保险理赔困难', detail: '客户企业自行在互联网购买保险，办理理赔时选择赔付为重大疾病导致拒赔。分析事件后帮忙办理，顺利获得医疗险理赔金。', tags: ['医疗险', '理赔指导'], link: '' },
            { title: '团险中草药通融理赔', num: '06', cover: '', desc: '团险客户因意外工伤住院治疗，合同特别约定除外中草药', detail: '客户不知情导致首次理赔金额不满意，后续持续沟通，多方因素，争取到更多的通融理赔金额。', tags: ['团体险', '通融理赔'], link: '' },
            { title: '雇主险+百万险组合方案', num: '07', cover: '', desc: '幼儿园老师跳舞导致肌腱断裂设残', detail: '通过雇主险+团体百万医疗险的设计，完全转移企业事故费用的支出。', tags: ['雇主险', '方案设计'], link: '' },
            { title: 'AI辅助重疾就医服务', num: '08', cover: '', desc: '非本司客户重大疾病案件，网购平安保险产品', detail: '结合人工智能AI为客户解决了就医前置服务：挂号、陪诊、垫付医疗费、探视、护工、二诊、远程会诊、出院交通、上门康复服务、远程康复指导、指导报销方式和渠道。', tags: ['AI服务', '重疾理赔', '就医服务'], link: '' },
            { title: '错过理赔时效重新梳理', num: '09', cover: '', desc: '医疗保险、身故保险客户因不懂保险错过理赔最佳时间', detail: '无偿热心为客户重新梳理和整理后，重新向保司申请理赔，获得合同约定的理赔金。', tags: ['时效处理', '身故理赔', '无偿服务'], link: '' },
            { title: '保单梳理优化配置', num: '10', cover: '', desc: '客户购买了多份具有重复性质的保险产品', detail: '梳理后节省不必要支出的保费，将保险配置更加合理化，同等保费获得更重要和合理的保险配置。', tags: ['保单梳理', '配置优化'], link: '' },
            { title: '企业风险规避专家', num: '11', cover: '', desc: '对企业风险规避有丰富的经验', detail: '为生产型企业、机构单位、销售行业、建筑业、运输业、餐饮业等各类企业提供团体保险方案设计和风险规避服务。', tags: ['企业服务', '风险规避', '团险设计'], link: '' },
            { title: '社保体系精通', num: '12', cover: '', desc: '精通社会保障体系', detail: '精通职工五险、灵活就业保险、居民养老保险和新型农村合作医疗，帮助客户全面了解社保体系，合理规划养老保障。', tags: ['社保体系', '养老规划', '五险'], link: '' }
        ]
    },
    services: [
        { title: '保险咨询', desc: '免费咨询保险方案，分析个人/家庭需求', icon: '💬' },
        { title: '方案设计', desc: '量身定制保险方案，合理配置保障', icon: '📋' },
        { title: '理赔协助', desc: '专业理赔指导，为您争取最大权益', icon: '🏆' },
        { title: '保单梳理', desc: '优化现有保单，减少不必要支出', icon: '🔍' },
        { title: '企业团险', desc: '企业团体保险方案设计与服务', icon: '🏢' },
        { title: '社保咨询', desc: '社保体系解读与规划建议', icon: '🏛️' },
        { title: '工伤处理', desc: '工伤事故理赔与权益维护', icon: '⛑️' },
        { title: 'AI就医服务', desc: 'AI辅助重疾就医全流程服务', icon: '🤖' }
    ],
    chats: {
        title: '客户评价',
        records: [
            { contact: '客户王先生', avatar: '', messages: [
                { time: '2025-03-15', type: 'received', text: '军哥，我那个理赔案件怎么样了？' },
                { time: '2025-03-15', type: 'sent', text: '王总您好！已经帮您协调好了，保司同意按意外险责任赔付，预计3-5个工作日到账。' },
                { time: '2025-03-16', type: 'received', text: '太好了！真的非常感谢！我自己跑了半年都没解决' },
                { time: '2025-03-16', type: 'sent', text: '不用客气，这是我们应该做的。后续有任何问题随时联系我。' }
            ]},
            { contact: '某企业HR', avatar: '', messages: [
                { time: '2025-04-20', type: 'received', text: '军哥，我们公司想给员工买团体险，您能帮忙设计一下吗？' },
                { time: '2025-04-20', type: 'sent', text: '没问题！请提供一下员工人数、行业类型、预算范围，我给您出几套方案对比。' },
                { time: '2025-04-22', type: 'received', text: '方案很详细，我们就按第二套来，帮我们办理吧' },
                { time: '2025-04-22', type: 'sent', text: '好的，我马上安排，预计明天可以出单。后续理赔我全程跟进。' }
            ]},
            { contact: '客户李女士', avatar: '', messages: [
                { time: '2025-05-10', type: 'received', text: '军哥，我之前买了好几份保险，感觉有些重复，能帮我看看吗？' },
                { time: '2025-05-10', type: 'sent', text: '李姐您好！请把保单发给我，我帮您梳理一下，看看哪些可以优化。' },
                { time: '2025-05-12', type: 'received', text: '您整理的报告太详细了，帮我省了不少钱！' },
                { time: '2025-05-12', type: 'sent', text: '能帮到您就好，以后有任何保险问题随时找我。' }
            ]}
        ]
    },
    future: {
        title: '服务承诺',
        items: [
            { title: '专业保障', items: ['10年行业经验', '200+理赔案例', '1000+客户服务', '专家委员会成员'] },
            { title: '贴心服务', items: ['全程协助理赔', '保单定期梳理', '风险预警提醒', '专属顾问服务'] },
            { title: '持续成长', items: ['紧跟行业政策', '学习前沿知识', '提升专业能力', '更好服务客户'] }
        ]
    },
    contact: {
        title: '联系方式',
        fields: [
            { label: '姓名', value: '军哥懂保', locked: false },
            { label: '微信号', value: 'xunijiayuan', locked: true },
            { label: '手机号', value: '18180309010', locked: true },
            { label: '邮箱', value: '100469004@qq.com', locked: true },
            { label: '公司', value: '中国平安人寿', locked: false },
            { label: '职位', value: '全域保险专家 / 理赔索赔专家', locked: false },
            { label: '地址', value: '四川省泸州市合江县', locked: false },
            { label: '荣誉', value: '四川省健康险团体险会长', locked: true }
        ]
    }
};

const STORAGE_KEY = 'jungedongbao_site_data_v3';
let siteData = loadData();

function loadData() { try { const s = localStorage.getItem(STORAGE_KEY); if (s) return JSON.parse(s); } catch(e){} return JSON.parse(JSON.stringify(DEFAULT_DATA)); }
function saveData(d) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); return true; } catch(e){ showToast('保存失败'); return false; } }
function showToast(msg) { const t=document.createElement('div'); t.className='admin-toast'; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2000); }