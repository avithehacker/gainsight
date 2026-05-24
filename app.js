// ============================================================
// DATA
// ============================================================
const customers = [
  {id:1,name:'Acme Corp',industry:'Manufacturing',arr:120000,health:42,csm:'Avinash Singh',lastActivity:'2 hours ago',renewal:'2026-06-15',status:'neutral',logo:'AC',
   npsAccount:28,metrics:{productUsage:35,supportHealth:60,npsScore:40,engagement:30,licenseUtil:72}},
  {id:2,name:'TechFlow Inc',industry:'SaaS',arr:85000,health:41,csm:'Priya Mehta',lastActivity:'1 day ago',renewal:'2026-05-20',status:'neutral',logo:'TF',
   npsAccount:22,metrics:{productUsage:38,supportHealth:55,npsScore:35,engagement:42,licenseUtil:68}},
  {id:3,name:'DataSync Pro',industry:'Data & Analytics',arr:200000,health:91,csm:'Avinash Singh',lastActivity:'Yesterday',renewal:'2026-09-01',status:'healthy',logo:'DS',
   npsAccount:67,metrics:{productUsage:92,supportHealth:95,npsScore:85,engagement:88,licenseUtil:94}},
  {id:4,name:'NovaBridge',industry:'FinTech',arr:55000,health:28,csm:'James Okafor',lastActivity:'3 hours ago',renewal:'2026-05-28',status:'risk',logo:'NB',
   npsAccount:8,metrics:{productUsage:22,supportHealth:35,npsScore:25,engagement:20,licenseUtil:55}},
  {id:5,name:'CloudMatrix',industry:'Cloud Infrastructure',arr:175000,health:67,csm:'Lena Schmidt',lastActivity:'2 days ago',renewal:'2026-07-10',status:'neutral',logo:'CM',
   npsAccount:41,metrics:{productUsage:70,supportHealth:72,npsScore:60,engagement:58,licenseUtil:80}},
  {id:6,name:'PulseHR',industry:'HR Tech',arr:90000,health:55,csm:'Priya Mehta',lastActivity:'3 days ago',renewal:'2026-08-05',status:'neutral',logo:'PH',
   npsAccount:35,metrics:{productUsage:55,supportHealth:65,npsScore:50,engagement:48,licenseUtil:70}},
  {id:7,name:'FinTrack',industry:'Financial Services',arr:310000,health:88,csm:'Avinash Singh',lastActivity:'1 day ago',renewal:'2026-10-20',status:'healthy',logo:'FT',
   npsAccount:62,metrics:{productUsage:88,supportHealth:92,npsScore:80,engagement:85,licenseUtil:91}},
  {id:8,name:'SwiftOps',industry:'DevOps',arr:45000,health:19,csm:'James Okafor',lastActivity:'5 hours ago',renewal:'2026-05-15',status:'risk',logo:'SO',
   npsAccount:-12,metrics:{productUsage:15,supportHealth:25,npsScore:18,engagement:12,licenseUtil:48}},
  {id:9,name:'Meridian AI',industry:'Artificial Intelligence',arr:250000,health:94,csm:'Lena Schmidt',lastActivity:'Today',renewal:'2026-11-01',status:'healthy',logo:'MA',
   npsAccount:72,metrics:{productUsage:96,supportHealth:98,npsScore:92,engagement:94,licenseUtil:97}},
  {id:10,name:'Orbis Retail',industry:'Retail & eCommerce',arr:78000,health:62,csm:'Priya Mehta',lastActivity:'4 days ago',renewal:'2026-06-30',status:'neutral',logo:'OR',
   npsAccount:38,metrics:{productUsage:65,supportHealth:70,npsScore:55,engagement:52,licenseUtil:75}},
  {id:11,name:'Vantage Logistics',industry:'Logistics',arr:130000,health:76,csm:'Avinash Singh',lastActivity:'2 days ago',renewal:'2026-09-15',status:'healthy',logo:'VL',
   npsAccount:48,metrics:{productUsage:78,supportHealth:80,npsScore:72,engagement:70,licenseUtil:85}},
  {id:12,name:'QuantumLeap',industry:'Deep Tech',arr:95000,health:83,csm:'James Okafor',lastActivity:'1 day ago',renewal:'2026-10-05',status:'healthy',logo:'QL',
   npsAccount:56,metrics:{productUsage:85,supportHealth:88,npsScore:78,engagement:80,licenseUtil:88}},
  {id:13,name:'Prism Media',industry:'Media & Entertainment',arr:60000,health:35,csm:'Lena Schmidt',lastActivity:'6 days ago',renewal:'2026-05-25',status:'risk',logo:'PM',
   npsAccount:15,metrics:{productUsage:28,supportHealth:42,npsScore:30,engagement:25,licenseUtil:60}},
  {id:14,name:'Nexus Health',industry:'Healthcare',arr:220000,health:79,csm:'Avinash Singh',lastActivity:'3 days ago',renewal:'2026-08-20',status:'healthy',logo:'NH',
   npsAccount:52,metrics:{productUsage:80,supportHealth:85,npsScore:75,engagement:72,licenseUtil:86}},
  {id:15,name:'BlueWave Energy',industry:'Energy & Utilities',arr:145000,health:58,csm:'Priya Mehta',lastActivity:'4 days ago',renewal:'2026-07-28',status:'neutral',logo:'BE',
   npsAccount:32,metrics:{productUsage:58,supportHealth:68,npsScore:52,engagement:50,licenseUtil:72}},
  {id:16,name:'Apex Retail',industry:'Retail',arr:72000,health:31,csm:'James Okafor',lastActivity:'1 week ago',renewal:'2026-05-10',status:'risk',logo:'AR',
   npsAccount:10,metrics:{productUsage:25,supportHealth:38,npsScore:28,engagement:22,licenseUtil:58}},
  {id:17,name:'Coherent Labs',industry:'Developer Tools',arr:185000,health:87,csm:'Lena Schmidt',lastActivity:'Yesterday',renewal:'2026-12-01',status:'healthy',logo:'CL',
   npsAccount:60,metrics:{productUsage:88,supportHealth:90,npsScore:82,engagement:86,licenseUtil:92}},
  {id:18,name:'SkyBridge Telecom',industry:'Telecom',arr:165000,health:71,csm:'Avinash Singh',lastActivity:'2 days ago',renewal:'2026-09-30',status:'healthy',logo:'ST',
   npsAccount:44,metrics:{productUsage:72,supportHealth:76,npsScore:65,engagement:68,licenseUtil:82}},
  {id:19,name:'Zenith Insurance',industry:'Insurance',arr:108000,health:44,csm:'Priya Mehta',lastActivity:'3 days ago',renewal:'2026-06-20',status:'neutral',logo:'ZI',
   npsAccount:25,metrics:{productUsage:42,supportHealth:58,npsScore:42,engagement:38,licenseUtil:68}},
  {id:20,name:'CoreLogic AI',industry:'PropTech',arr:230000,health:92,csm:'James Okafor',lastActivity:'Today',renewal:'2026-11-15',status:'healthy',logo:'CA',
   npsAccount:68,metrics:{productUsage:94,supportHealth:96,npsScore:88,engagement:90,licenseUtil:95}}
];

const allTasks = [
  {id:1,title:'Send renewal proposal to TechFlow Inc',account:'TechFlow Inc',assignee:'Priya Mehta',due:'2026-04-28',priority:'high',group:'overdue',done:false},
  {id:2,title:'Review health score drop — Acme Corp',account:'Acme Corp',assignee:'Avinash Singh',due:'2026-04-29',priority:'high',group:'overdue',done:false},
  {id:3,title:'Follow up on support ticket — SwiftOps',account:'SwiftOps',assignee:'James Okafor',due:'2026-04-30',priority:'high',group:'overdue',done:false},
  {id:4,title:'Send at-risk alert to NovaBridge exec team',account:'NovaBridge',assignee:'James Okafor',due:'2026-04-30',priority:'high',group:'overdue',done:false},
  {id:5,title:'Log call notes from Orbis Retail check-in',account:'Orbis Retail',assignee:'Priya Mehta',due:'2026-04-30',priority:'med',group:'overdue',done:false},
  {id:6,title:'Complete Prism Media onboarding checklist',account:'Prism Media',assignee:'Lena Schmidt',due:'2026-05-01',priority:'med',group:'overdue',done:false},
  {id:7,title:'Schedule EBR with Apex Retail leadership',account:'Apex Retail',assignee:'James Okafor',due:'2026-05-01',priority:'high',group:'overdue',done:false},
  {id:8,title:'Update contact info — BlueWave Energy',account:'BlueWave Energy',assignee:'Priya Mehta',due:'2026-05-01',priority:'low',group:'overdue',done:false},
  {id:9,title:'Review license utilization — PulseHR',account:'PulseHR',assignee:'Priya Mehta',due:'2026-05-02',priority:'med',group:'overdue',done:false},
  {id:10,title:'Prep churn prevention plan — SwiftOps',account:'SwiftOps',assignee:'James Okafor',due:'2026-05-02',priority:'high',group:'overdue',done:false},
  {id:11,title:'Send quarterly check-in — CloudMatrix',account:'CloudMatrix',assignee:'Lena Schmidt',due:'2026-05-02',priority:'med',group:'overdue',done:false},
  {id:12,title:'Re-activate Zenith Insurance campaign',account:'Zenith Insurance',assignee:'Priya Mehta',due:'2026-05-02',priority:'low',group:'overdue',done:false},
  {id:13,title:'Review health score drop — NovaBridge',account:'NovaBridge',assignee:'Avinash Singh',due:'2026-05-03',priority:'high',group:'today',done:false},
  {id:14,title:'Send NPS survey to FinTrack contacts',account:'FinTrack',assignee:'Avinash Singh',due:'2026-05-03',priority:'med',group:'today',done:false},
  {id:15,title:'Confirm renewal date with Vantage Logistics',account:'Vantage Logistics',assignee:'Avinash Singh',due:'2026-05-03',priority:'med',group:'today',done:false},
  {id:16,title:'Call with Meridian AI — product feedback',account:'Meridian AI',assignee:'Lena Schmidt',due:'2026-05-03',priority:'low',group:'today',done:false},
  {id:17,title:'Deploy at-risk playbook — Prism Media',account:'Prism Media',assignee:'Lena Schmidt',due:'2026-05-03',priority:'high',group:'today',done:false},
  {id:18,title:'Schedule QBR with Meridian AI',account:'Meridian AI',assignee:'Lena Schmidt',due:'2026-05-07',priority:'med',group:'upcoming',done:false},
  {id:19,title:'Prep EBR deck for FinTrack',account:'FinTrack',assignee:'Avinash Singh',due:'2026-05-10',priority:'med',group:'upcoming',done:false},
  {id:20,title:'Upsell proposal — CoreLogic AI',account:'CoreLogic AI',assignee:'James Okafor',due:'2026-05-12',priority:'high',group:'upcoming',done:false}
];

const npsResponses = [
  {name:'Sarah Chen',company:'Meridian AI',score:10,text:'GainPulse has completely transformed how our CS team operates. The health scoring is incredibly accurate.',date:'Apr 28, 2026'},
  {name:'Mark Williams',company:'FinTrack',score:9,text:'Excellent platform. The playbook automation saves us hours every week. Would love deeper Salesforce sync.',date:'Apr 26, 2026'},
  {name:'Priya Nair',company:'DataSync Pro',score:9,text:'Best-in-class customer success tool. Our CSMs love the timeline view. Highly recommend.',date:'Apr 24, 2026'},
  {name:'James Thornton',company:'CoreLogic AI',score:8,text:'Very solid product. Onboarding was smooth. NPS trend charts could use more granularity.',date:'Apr 22, 2026'},
  {name:'Linda Park',company:'Vantage Logistics',score:7,text:'Good tool overall. Playbooks are powerful. Reporting could be more customizable.',date:'Apr 20, 2026'},
  {name:'Tom Bradley',company:'CloudMatrix',score:7,text:'Meets our needs. The health score dashboard is useful but integration with Zendesk is slow.',date:'Apr 18, 2026'},
  {name:'Ayesha Khan',company:'PulseHR',score:5,text:'Decent product but support response times are too slow when we encounter issues.',date:'Apr 16, 2026'},
  {name:'Robert Nguyen',company:'Acme Corp',score:4,text:'Health score dropped and we got no proactive alert from our CSM. Need better automation.',date:'Apr 14, 2026'},
  {name:'Elena Kowalski',company:'TechFlow Inc',score:3,text:'Too many features are buried in menus. UI needs simplification. Still learning the tool.',date:'Apr 12, 2026'},
  {name:'Derek Mason',company:'NovaBridge',score:2,text:'We have had persistent data sync issues for 3 weeks. Support is not resolving them quickly enough.',date:'Apr 10, 2026'},
  {name:'Olivia Turner',company:'Nexus Health',score:9,text:'Fantastic visibility into customer health. Our team\'s proactive engagement has improved significantly.',date:'Apr 8, 2026'},
  {name:'Chris Park',company:'Coherent Labs',score:8,text:'Great product, the playbook templates are a huge time saver. Would like Jira integration.',date:'Apr 6, 2026'}
];

const playbooksData = [
  {id:1,name:'At-Risk Recovery Playbook',icon:'<i class="bi bi-exclamation-triangle-fill"></i>',trigger:'Health score < 40',accounts:8,completion:34,modified:'Apr 20, 2026',status:'Active',steps:[
    {text:'Send immediate health score alert to CSM',owner:'System',done:true},
    {text:'Schedule executive check-in call within 48h',owner:'CSM',done:true},
    {text:'Review top 3 product usage gaps',owner:'CSM',done:false},
    {text:'Create joint success plan with champion',owner:'CSM',done:false},
    {text:'Send personalized recovery email to stakeholders',owner:'CSM',done:false},
    {text:'Escalate to VP CS if no progress in 2 weeks',owner:'VP CS',done:false}
  ]},
  {id:2,name:'New Customer Onboarding',icon:'<i class="bi bi-rocket-takeoff"></i>',trigger:'Contract signed',accounts:5,completion:72,modified:'Apr 18, 2026',status:'Active',steps:[
    {text:'Send welcome email with access credentials',owner:'System',done:true},
    {text:'Schedule kickoff call within 48 hours',owner:'CSM',done:true},
    {text:'Complete technical integration setup',owner:'Solutions Eng',done:true},
    {text:'Deliver product training session (Day 7)',owner:'CSM',done:false},
    {text:'Complete 30-day check-in and health baseline',owner:'CSM',done:false},
    {text:'Introduce to Customer Community',owner:'CSM',done:false}
  ]},
  {id:3,name:'Expansion Opportunity',icon:'<i class="bi bi-graph-up-arrow"></i>',trigger:'Health > 85 & utilization > 80%',accounts:12,completion:58,modified:'Apr 15, 2026',status:'Active',steps:[
    {text:'Identify expansion use cases from product data',owner:'CSM',done:true},
    {text:'Prepare ROI analysis for current plan',owner:'CSM',done:true},
    {text:'Schedule upsell discovery call with champion',owner:'CSM',done:false},
    {text:'Send expansion proposal to economic buyer',owner:'CSM',done:false},
    {text:'Loop in Account Executive for commercial discussion',owner:'AE',done:false}
  ]},
  {id:4,name:'Executive Business Review (EBR)',icon:'<i class="bi bi-handshake"></i>',trigger:'Quarterly — Accounts > $100K ARR',accounts:22,completion:45,modified:'Apr 10, 2026',status:'Active',steps:[
    {text:'Pull YTD health and usage metrics',owner:'CSM',done:true},
    {text:'Prepare EBR deck with business outcomes',owner:'CSM',done:false},
    {text:'Confirm exec attendees from customer side',owner:'CSM',done:false},
    {text:'Conduct EBR session (60 min)',owner:'CSM + VP CS',done:false},
    {text:'Send follow-up summary and next steps',owner:'CSM',done:false}
  ]},
  {id:5,name:'Churn Prevention — 90 Days Out',icon:'<i class="bi bi-clock-history"></i>',trigger:'Renewal in 90 days & health < 65',accounts:7,completion:28,modified:'Apr 8, 2026',status:'Active',steps:[
    {text:'Alert CSM and AE of renewal risk',owner:'System',done:true},
    {text:'Conduct renewal readiness assessment',owner:'CSM',done:false},
    {text:'Identify and resolve top product gaps',owner:'CSM + Product',done:false},
    {text:'Deliver value summary to economic buyer',owner:'CSM',done:false},
    {text:'Negotiate renewal terms with AE',owner:'AE',done:false},
    {text:'Close renewal and update account status',owner:'AE',done:false}
  ]},
  {id:6,name:'Upsell to Enterprise',icon:'<i class="bi bi-briefcase"></i>',trigger:'Mid-market health > 80',accounts:4,completion:20,modified:'Apr 5, 2026',status:'Active',steps:[
    {text:'Flag account for enterprise qualification',owner:'CSM',done:true},
    {text:'Brief AE on expansion opportunity',owner:'CSM',done:false},
    {text:'Conduct enterprise needs analysis call',owner:'AE + CSM',done:false},
    {text:'Present enterprise tier benefits',owner:'AE',done:false},
    {text:'Process upgrade and migrate data',owner:'Solutions Eng',done:false}
  ]},
  {id:7,name:'Low Engagement Re-activation',icon:'<i class="bi bi-person-dash"></i>',trigger:'No login in 21+ days',accounts:11,completion:41,modified:'Apr 2, 2026',status:'Active',steps:[
    {text:'Auto-send re-engagement email via system',owner:'System',done:true},
    {text:'CSM places personal call or sends video message',owner:'CSM',done:false},
    {text:'Identify barriers to product adoption',owner:'CSM',done:false},
    {text:'Schedule personalized training session',owner:'CSM',done:false},
    {text:'Monitor login activity for 2 weeks',owner:'System',done:false}
  ]},
  {id:8,name:'Renewal Kickoff',icon:'<i class="bi bi-arrow-repeat"></i>',trigger:'Renewal in 30 days',accounts:15,completion:63,modified:'Mar 28, 2026',status:'Active',steps:[
    {text:'Confirm renewal date and key contacts',owner:'CSM',done:true},
    {text:'Send renewal quote to economic buyer',owner:'AE',done:true},
    {text:'Schedule renewal call to address questions',owner:'CSM + AE',done:false},
    {text:'Process signed renewal agreement',owner:'AE',done:false},
    {text:'Update account record and send confirmation',owner:'System',done:false}
  ]}
];

const csmLeaderboard = [
  {rank:1,name:'Avinash Singh',accounts:38,health:79,nrr:118,tasks:47,renewals:12},
  {rank:2,name:'Lena Schmidt',accounts:35,health:76,nrr:115,tasks:41,renewals:10},
  {rank:3,name:'James Okafor',accounts:34,health:71,nrr:110,tasks:38,renewals:9},
  {rank:4,name:'Priya Mehta',accounts:35,health:68,nrr:107,tasks:35,renewals:8}
];

const notifications = [
  {id:1,type:'alert',icon:'<i class="bi bi-exclamation-triangle-fill" style="color:var(--red)"></i>',text:'Acme Corp health score dropped to 42',time:'2 hours ago',read:false,accountId:1},
  {id:2,type:'alert',icon:'<i class="bi bi-arrow-repeat" style="color:#d97706"></i>',text:'SwiftOps renewal is in 12 days — no proposal sent',time:'3 hours ago',read:false,accountId:8},
  {id:3,type:'task',icon:'<i class="bi bi-check-circle-fill" style="color:var(--green)"></i>',text:'12 tasks are overdue in your portfolio',time:'Today, 9:00 AM',read:false,accountId:null},
  {id:4,type:'nps',icon:'<i class="bi bi-bar-chart-fill" style="color:var(--blue)"></i>',text:'New NPS response from Derek Mason at NovaBridge (score: 2)',time:'Yesterday',read:false,accountId:4},
  {id:5,type:'info',icon:'<i class="bi bi-check-circle-fill" style="color:var(--green)"></i>',text:'QBR completed with DataSync Pro — score improved to 91',time:'Yesterday',read:true,accountId:3}
];

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(viewId){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const view = document.getElementById('view-'+viewId);
  if(view) view.classList.add('active');
  const nav = document.querySelector('.nav-item[data-view="'+viewId+'"]');
  if(nav) nav.classList.add('active');
  document.getElementById('content').scrollTop = 0;
}

document.querySelectorAll('.nav-item').forEach(item=>{
  item.addEventListener('click',()=>navigateTo(item.dataset.view));
});

// ============================================================
// HEALTH BADGE
// ============================================================
function healthBadge(score){
  if(score>=70) return `<span class="badge badge-green">${score}%</span>`;
  if(score>=40) return `<span class="badge badge-yellow">${score}%</span>`;
  return `<span class="badge badge-red">${score}%</span>`;
}
function healthColor(score){
  if(score>=70) return 'var(--green)';
  if(score>=40) return 'var(--yellow)';
  return 'var(--red)';
}

// ============================================================
// CUSTOMERS TABLE
// ============================================================
let currentFilter = 'all';
function renderCustomers(){
  const search = document.getElementById('customerSearch').value.toLowerCase();
  const tbody = document.getElementById('customerTbody');
  const filtered = customers.filter(c=>{
    const matchSearch = c.name.toLowerCase().includes(search) || c.industry.toLowerCase().includes(search) || c.csm.toLowerCase().includes(search);
    const matchFilter = currentFilter==='all' || c.status===currentFilter;
    return matchSearch && matchFilter;
  });
  tbody.innerHTML = filtered.map(c=>`
    <tr class="clickable" onclick="openCustomer(${c.id})">
      <td><div style="display:flex;align-items:center;gap:8px">
        <div style="width:28px;height:28px;border-radius:6px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.62rem;font-weight:700;flex-shrink:0">${c.logo}</div>
        <span style="font-weight:600">${c.name}</span>
      </div></td>
      <td><span style="font-size:.78rem;color:var(--g400)">${c.industry}</span></td>
      <td><span style="font-weight:600">$${(c.arr/1000).toFixed(0)}K</span></td>
      <td>${healthBadge(c.health)}</td>
      <td><span style="font-size:.78rem">${c.csm}</span></td>
      <td><span style="font-size:.78rem;color:var(--g400)">${c.lastActivity}</span></td>
      <td><span style="font-size:.78rem">${c.renewal}</span></td>
      <td><div style="display:flex;gap:6px">
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();openCustomer(${c.id})">View</button>
        <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();openEditAccountModal(${c.id})">Edit</button>
      </div></td>
    </tr>`).join('');
}
function filterCustomers(){ renderCustomers(); }
function setCustomerFilter(el, filter){
  currentFilter = filter;
  document.querySelectorAll('#customerFilter .pill').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');
  renderCustomers();
}

// ============================================================
// CUSTOMER DETAIL
// ============================================================
let detailHealthChart = null;
let detailNpsChartInst = null;
function openCustomer(id){
  const c = customers.find(x=>x.id===id);
  if(!c) return;
  navigateTo('customer-detail');
  document.getElementById('detailBreadcrumb').textContent = c.name;

  document.getElementById('detailHeader').innerHTML = `
    <div class="detail-logo">${c.logo}</div>
    <div class="detail-info">
      <h2>${c.name}</h2>
      <div class="detail-meta">
        <div class="detail-meta-item">ARR: <span>$${(c.arr/1000).toFixed(0)}K</span></div>
        <div class="detail-meta-item">CSM: <span>${c.csm}</span></div>
        <div class="detail-meta-item">Renewal: <span>${c.renewal}</span></div>
        <div class="detail-meta-item">Industry: <span>${c.industry}</span></div>
      </div>
    </div>
    <div class="detail-header-actions">
      ${healthBadge(c.health)}
      <button class="btn btn-sm btn-secondary" onclick="navigateTo('tasks')">Tasks</button>
      <button class="btn btn-sm btn-primary" onclick="openLogActivityModal(${c.id})">Log Activity</button>
    </div>`;

  const metrics = [
    {name:'Product Usage',val:c.metrics.productUsage},
    {name:'Support Health',val:c.metrics.supportHealth},
    {name:'NPS Score',val:c.metrics.npsScore},
    {name:'Engagement',val:c.metrics.engagement},
    {name:'License Utilization',val:c.metrics.licenseUtil}
  ];
  document.getElementById('detailGauge').innerHTML = `
    <div class="gauge-score" style="color:${healthColor(c.health)}">${c.health}%</div>
    <div class="gauge-label">Health Score · ${c.health>=70?'Healthy':c.health>=40?'Neutral':'At Risk'}</div>`;
  document.getElementById('detailMetrics').innerHTML = metrics.map(m=>`
    <div class="metric-row">
      <div class="metric-name">${m.name}</div>
      <div class="metric-bar"><div class="metric-fill" style="width:${m.val}%;background:${m.val>=70?'var(--green)':m.val>=40?'var(--yellow)':'var(--red)'}"></div></div>
      <div class="metric-pct">${m.val}%</div>
    </div>`).join('');

  document.getElementById('detailContacts').innerHTML = `
    <div style="display:flex;flex-direction:column;gap:10px">
      ${[{name:'Sarah Chen',role:'VP of Operations',email:'sarah.chen@'+c.name.toLowerCase().replace(/\s/g,'')+'.com'},
         {name:'Michael Torres',role:'IT Director',email:'m.torres@'+c.name.toLowerCase().replace(/\s/g,'')+'.com'},
         {name:'Linda Park',role:'Champion / Manager',email:'linda.park@'+c.name.toLowerCase().replace(/\s/g,'')+'.com'}
      ].map(ct=>`<div style="display:flex;align-items:center;gap:10px;padding:8px;background:var(--g50);border-radius:8px">
        <div style="width:32px;height:32px;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:700">${ct.name.split(' ').map(n=>n[0]).join('')}</div>
        <div><div style="font-size:.82rem;font-weight:600">${ct.name}</div><div style="font-size:.72rem;color:var(--g400)">${ct.role}</div><div style="font-size:.7rem;color:var(--navy)">${ct.email}</div></div>
      </div>`).join('')}
    </div>`;

  document.getElementById('detailSubscription').innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
      ${[['Plan','Enterprise Plus'],['Start Date','Jan 1, 2025'],['Renewal Date',c.renewal],['Seats','50 / 62 used'],['ARR','$'+c.arr.toLocaleString()],['Utilization',c.metrics.licenseUtil+'%']].map(([l,v])=>`
        <div style="padding:10px;background:var(--g50);border-radius:8px">
          <div style="font-size:.68rem;color:var(--g400);text-transform:uppercase;letter-spacing:.5px">${l}</div>
          <div style="font-size:.84rem;font-weight:600;margin-top:3px">${v}</div>
        </div>`).join('')}
    </div>`;

  if(detailHealthChart) detailHealthChart.destroy();
  const dctx = document.getElementById('detailHealthChart').getContext('2d');
  detailHealthChart = new Chart(dctx,{type:'line',data:{
    labels:['Nov','Dec','Jan','Feb','Mar','Apr'],
    datasets:[{data:[c.health+15,c.health+10,c.health+5,c.health+8,c.health+3,c.health],
      borderColor:healthColor(c.health),backgroundColor:healthColor(c.health)+'20',
      borderWidth:2,fill:true,tension:.4,pointRadius:3,pointBackgroundColor:healthColor(c.health)}]
  },options:{plugins:{legend:{display:false}},scales:{y:{min:0,max:100,ticks:{font:{size:10}},grid:{color:'#f0efeb'}},x:{ticks:{font:{size:10}},grid:{display:false}}},animation:{duration:0}}});

  document.getElementById('detailTimeline').innerHTML = [
    {date:'Apr 30, 2026',title:'Health Score Alert',desc:'Score dropped from 58 to '+c.health+'% — automated alert triggered'},
    {date:'Apr 25, 2026',title:'QBR Meeting Completed',desc:'60-min Quarterly Business Review with exec team. Action items captured.'},
    {date:'Apr 18, 2026',title:'Support Ticket Opened',desc:'Critical: Data export timeout issue escalated. Ticket #TK-2841 created.'},
    {date:'Apr 10, 2026',title:'NPS Survey Response',desc:'Score 7 received from Sarah Chen — "Good tool, need faster support"'},
    {date:'Mar 28, 2026',title:'Check-in Call Logged',desc:'30-min call with Linda Park. Discussed adoption blockers and roadmap.'},
    {date:'Mar 15, 2026',title:'Feature Usage Spike',desc:'Dashboard views increased 3× week-over-week. New team onboarded.'},
    {date:'Mar 5, 2026',title:'Renewal Discussion Started',desc:'Initial renewal scoping sent to Michael Torres (IT Director)'},
    {date:'Feb 20, 2026',title:'Email: Monthly Digest Sent',desc:'Automated usage summary delivered to champion contacts'},
    {date:'Feb 5, 2026',title:'Onboarding Completed',desc:'All users activated. Onboarding playbook marked complete.'},
    {date:'Jan 1, 2026',title:'Contract Signed',desc:'Enterprise Plus plan — $'+c.arr.toLocaleString()+'/yr. CSM assigned: '+c.csm}
  ].map(t=>`<div class="tl-item">
    <div class="tl-date">${t.date}</div>
    <div class="tl-title">${t.title}</div>
    <div class="tl-desc">${t.desc}</div>
  </div>`).join('');

  document.getElementById('detailPlaybooks').innerHTML = playbooksData.slice(0,3).map(p=>`
    <div style="border:1px solid var(--g200);border-radius:8px;padding:14px;margin-bottom:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:1.1rem">${p.icon}</span>
          <span style="font-weight:600;font-size:.88rem">${p.name}</span>
        </div>
        <span class="badge ${p.completion>60?'badge-green':'badge-yellow'}">${p.completion}% complete</span>
      </div>
      ${p.steps.slice(0,4).map((s,i)=>`<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--g100)">
        <div style="width:16px;height:16px;border-radius:4px;${s.done?'background:var(--navy)':'border:2px solid var(--g200)'}"></div>
        <span style="font-size:.78rem;${s.done?'text-decoration:line-through;color:var(--g400)':'color:var(--g800)'}">${s.text}</span>
      </div>`).join('')}
    </div>`).join('');

  const bd = calcNpsBreakdown(c.npsAccount);
  document.getElementById('detailNpsScore').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
      <div style="text-align:center">
        <div style="font-size:2.5rem;font-weight:800;color:${c.npsAccount>=50?'var(--green)':c.npsAccount>=20?'var(--yellow)':'var(--red)'}">${c.npsAccount}</div>
        <div style="font-size:.72rem;color:var(--g400)">NPS Score</div>
      </div>
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:.75rem;color:var(--green)">Promoters</span><span style="font-size:.75rem;font-weight:600">${bd.promoters}%</span></div>
        <div style="height:6px;background:var(--g100);border-radius:3px;overflow:hidden;margin-bottom:8px"><div style="width:${bd.promoters}%;height:100%;background:var(--green);border-radius:3px"></div></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:.75rem;color:var(--yellow)">Passives</span><span style="font-size:.75rem;font-weight:600">${bd.passives}%</span></div>
        <div style="height:6px;background:var(--g100);border-radius:3px;overflow:hidden;margin-bottom:8px"><div style="width:${bd.passives}%;height:100%;background:var(--yellow);border-radius:3px"></div></div>
        <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span style="font-size:.75rem;color:var(--red)">Detractors</span><span style="font-size:.75rem;font-weight:600">${bd.detractors}%</span></div>
        <div style="height:6px;background:var(--g100);border-radius:3px;overflow:hidden"><div style="width:${bd.detractors}%;height:100%;background:var(--red);border-radius:3px"></div></div>
      </div>
    </div>`;

  if(detailNpsChartInst) detailNpsChartInst.destroy();
  const nctx = document.getElementById('detailNpsChart').getContext('2d');
  const npsBase = c.npsAccount;
  detailNpsChartInst = new Chart(nctx,{type:'line',data:{
    labels:['Q1 25','Q2 25','Q3 25','Q4 25','Q1 26','Q2 26'],
    datasets:[{data:[npsBase-19,npsBase-12,npsBase-8,npsBase-11,npsBase-5,npsBase],borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,.15)',borderWidth:2,fill:true,tension:.4,pointRadius:3,pointBackgroundColor:'#2563eb'}]
  },options:{plugins:{legend:{display:false}},scales:{y:{ticks:{font:{size:10}},grid:{color:'#f0efeb'}},x:{ticks:{font:{size:10}},grid:{display:false}}},animation:{duration:0}}});

  document.getElementById('detailNpsResponses').innerHTML = npsResponses.slice(0,3).map(r=>`
    <div style="padding:12px;border:1px solid var(--g100);border-radius:8px;margin-bottom:8px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <div>
          <span style="font-weight:600;font-size:.82rem">${r.name}</span>
          <span style="font-size:.72rem;color:var(--g400);margin-left:6px">${r.company}</span>
        </div>
        <div class="nps-badge nps-${r.score}">${r.score}</div>
      </div>
      <div style="font-size:.78rem;color:var(--g600);line-height:1.4">"${r.text}"</div>
      <div style="font-size:.7rem;color:var(--g400);margin-top:6px">${r.date}</div>
    </div>`).join('');

  document.getElementById('detailNotes').innerHTML = [
    {date:'Apr 28, 2026',author:'Avinash Singh',content:'Post-QBR: Exec team is satisfied with product roadmap but flagged concerns about the data export feature. Escalated to product team. Will follow up in 2 weeks.'},
    {date:'Apr 10, 2026',author:'Avinash Singh',content:'Monthly check-in completed. Linda Park (Champion) is very engaged. Michael Torres expressed concerns about user adoption in the legal team — organized additional training session.'},
    {date:'Mar 20, 2026',author:'Priya Mehta',content:'Coverage call. Avinash out — I covered. Discussed new feature requests: bulk export, SSO integration. Passed to product team.'},
    {date:'Feb 15, 2026',author:'Avinash Singh',content:'Onboarding milestone reached — all 50 users activated. Health score jumped from 55 to 68. On track for strong renewal.'}
  ].map(n=>`
    <div style="padding:14px;border-bottom:1px solid var(--g100)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
        <div style="width:24px;height:24px;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.6rem;font-weight:700">${n.author.split(' ').map(w=>w[0]).join('')}</div>
        <span style="font-weight:600;font-size:.8rem">${n.author}</span>
        <span style="font-size:.7rem;color:var(--g400);margin-left:auto">${n.date}</span>
      </div>
      <div style="font-size:.8rem;color:var(--g600);line-height:1.5">${n.content}</div>
    </div>`).join('');

  switchDetailTab(document.querySelector('#detailTabs .tab-btn'),'overview');
}

function switchDetailTab(btn, tabId){
  document.querySelectorAll('#detailTabs .tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
  document.getElementById('detail-'+tabId).classList.add('active');
}

// ============================================================
// HEALTH SCORING
// ============================================================
const weights = {
  'Product Usage': 30,
  'Support Health': 20,
  'NPS': 25,
  'Engagement': 15,
  'License Utilization': 10
};
let weightChartInst = null;
function renderSliders(){
  const container = document.getElementById('sliders');
  container.innerHTML = Object.entries(weights).map(([name,val])=>`
    <div class="slider-wrap">
      <div class="slider-header">
        <span class="slider-label">${name}</span>
        <span class="slider-val" id="wval-${name.replace(/\s/g,'_')}">${val}%</span>
      </div>
      <input type="range" min="0" max="60" value="${val}" oninput="updateWeight('${name}',this.value)">
    </div>`).join('');
  updateWeightTotal();
}
function updateWeight(name, val){
  weights[name] = parseInt(val);
  document.getElementById('wval-'+name.replace(/\s/g,'_')).textContent = val+'%';
  updateWeightTotal();
  updateWeightChart();
}
function updateWeightTotal(){
  const total = Object.values(weights).reduce((a,b)=>a+b,0);
  const el = document.getElementById('weightTotal');
  el.textContent = 'Total: '+total+'%';
  el.className = 'weight-total '+(total===100?'weight-ok':'weight-err');
}
function renderWeightChart(){
  const ctx = document.getElementById('weightChart').getContext('2d');
  weightChartInst = new Chart(ctx,{
    type:'doughnut',
    data:{labels:Object.keys(weights),datasets:[{data:Object.values(weights),backgroundColor:['#3b82f6','#22c55e','#1F4E79','#f59e0b','#8b5cf6'],borderWidth:0,hoverOffset:6}]},
    options:{plugins:{legend:{position:'bottom',labels:{font:{size:11},padding:12}}},cutout:'55%'}
  });
}
function updateWeightChart(){
  if(weightChartInst){
    weightChartInst.data.datasets[0].data = Object.values(weights);
    weightChartInst.update();
  }
}
function renderHealthTable(){
  const sorted = [...customers].sort((a,b)=>a.health-b.health);
  document.getElementById('healthTableBody').innerHTML = sorted.map(c=>`
    <tr>
      <td><div style="display:flex;align-items:center;gap:8px">
        <div style="width:26px;height:26px;border-radius:6px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.6rem;font-weight:700">${c.logo}</div>
        <span style="font-weight:500">${c.name}</span>
      </div></td>
      <td>${healthBadge(c.health)}</td>
      <td>${c.health>60?'▲':'▼'} <span style="font-size:.72rem;color:${c.health>60?'var(--green)':'var(--red)'}">${c.health>60?'Improving':'Declining'}</span></td>
      <td><div class="health-bar"><div class="health-bar-track"><div class="health-bar-fill" style="width:${c.metrics.productUsage}%;background:var(--blue)"></div></div><span style="font-size:.72rem">${c.metrics.productUsage}%</span></div></td>
      <td><div class="health-bar"><div class="health-bar-track"><div class="health-bar-fill" style="width:${c.metrics.supportHealth}%;background:var(--green)"></div></div><span style="font-size:.72rem">${c.metrics.supportHealth}%</span></div></td>
      <td><div class="health-bar"><div class="health-bar-track"><div class="health-bar-fill" style="width:${c.metrics.npsScore}%;background:var(--yellow)"></div></div><span style="font-size:.72rem">${c.metrics.npsScore}%</span></div></td>
      <td><div class="health-bar"><div class="health-bar-track"><div class="health-bar-fill" style="width:${c.metrics.engagement}%;background:var(--yellow)"></div></div><span style="font-size:.72rem">${c.metrics.engagement}%</span></div></td>
      <td><div class="health-bar"><div class="health-bar-track"><div class="health-bar-fill" style="width:${c.metrics.licenseUtil}%;background:var(--green)"></div></div><span style="font-size:.72rem">${c.metrics.licenseUtil}%</span></div></td>
      <td>${healthBadge(c.health)}</td>
    </tr>`).join('');
}

// ============================================================
// PLAYBOOKS
// ============================================================
let editingPlaybookId = null;
function renderPlaybooks(){
  const container = document.getElementById('playbookList');
  container.innerHTML = playbooksData.map(p=>`
    <div class="playbook-card">
      <div class="playbook-card-header" onclick="togglePlaybook(${p.id})">
        <div class="playbook-icon">${p.icon}</div>
        <div class="playbook-info">
          <div class="playbook-name">${p.name}</div>
          <div class="playbook-meta">Trigger: ${p.trigger} · ${p.accounts} accounts · ${p.completion}% completion · Modified ${p.modified}</div>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:80px;height:6px;background:var(--g100);border-radius:3px;overflow:hidden">
            <div style="width:${p.completion}%;height:100%;background:${p.completion>60?'var(--green)':p.completion>30?'var(--yellow)':'var(--red)'};border-radius:3px"></div>
          </div>
          <span class="badge badge-green" style="font-size:.65rem">${p.status}</span>
          <span class="playbook-expand" id="expand-${p.id}">▼</span>
        </div>
      </div>
      <div class="playbook-body" id="body-${p.id}">
        <div style="padding:12px 0">
          <div style="font-size:.78rem;font-weight:600;color:var(--g400);text-transform:uppercase;letter-spacing:.5px;margin-bottom:8px">Steps</div>
          ${p.steps.map((s,i)=>`<div class="step-item">
            <div class="step-num">${i+1}</div>
            <div>
              <div class="step-text" style="${s.done?'text-decoration:line-through;color:var(--g400)':''}">${s.text}</div>
              <div class="step-owner">Owner: ${s.owner} ${s.done?'· Done':''}</div>
            </div>
          </div>`).join('')}
        </div>
        <div style="padding-top:10px;display:flex;gap:8px">
          <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();openEditPlaybookModal(${p.id})">Edit Playbook</button>
          <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();duplicatePlaybook(${p.id})">Duplicate</button>
          <button class="btn btn-sm btn-secondary" onclick="event.stopPropagation();openModal('playbookModal')">Assign to Account</button>
        </div>
      </div>
    </div>`).join('');
}
function togglePlaybook(id){
  const body = document.getElementById('body-'+id);
  const arrow = document.getElementById('expand-'+id);
  body.classList.toggle('open');
  arrow.classList.toggle('open');
}

// ============================================================
// NPS TABLE
// ============================================================
function renderNpsTable(){
  document.getElementById('npsTableBody').innerHTML = npsResponses.map(r=>`
    <tr>
      <td><div style="font-weight:600;font-size:.82rem">${r.name}</div></td>
      <td>${r.company}</td>
      <td><div class="nps-badge nps-${r.score}">${r.score}</div></td>
      <td style="max-width:300px"><span style="font-size:.78rem;color:var(--g600)">"${r.text}"</span></td>
      <td><span style="font-size:.78rem;color:var(--g400)">${r.date}</span></td>
    </tr>`).join('');
}

// ============================================================
// TASKS
// ============================================================
function renderTasks(){
  ['Overdue','Today','Upcoming'].forEach(group=>{
    const id = 'tasks'+group;
    const key = group.toLowerCase();
    const list = allTasks.filter(t=>t.group===key);
    document.getElementById(id).innerHTML = list.map(t=>`
      <div class="task-item" id="task-${t.id}">
        <div class="task-check ${t.done?'checked':''}" onclick="toggleTaskCheck(${t.id})"></div>
        <div style="flex:1">
          <div class="task-title" style="${t.done?'text-decoration:line-through;color:var(--g400)':''}">${t.title}</div>
          <div class="task-meta">${t.account} · ${t.assignee} · Due ${t.due} · <span class="priority-${t.priority==='high'?'high':t.priority==='med'?'med':'low'}">${t.priority.toUpperCase()}</span></div>
        </div>
        <button class="btn btn-sm btn-secondary" style="margin-left:auto;flex-shrink:0" onclick="showTaskDetail(${t.id})">Details</button>
      </div>`).join('');
  });
}
function toggleTaskCheck(id){
  const t = allTasks.find(x=>x.id===id);
  if(t) t.done = !t.done;
  renderTasks();
}
function toggleCheck(el){ el.classList.toggle('checked'); }

// ============================================================
// REPORTS
// ============================================================
function renderCsmLeaderboard(){
  document.getElementById('csmLeaderboard').innerHTML = csmLeaderboard.map(c=>`
    <tr>
      <td><div style="width:24px;height:24px;border-radius:50%;background:${c.rank===1?'var(--navy)':c.rank===2?'var(--g200)':c.rank===3?'#60a5fa':'var(--g100)'};display:flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:700;color:${c.rank<=2?'#fff':'var(--g600)'}">${c.rank}</div></td>
      <td><span style="font-weight:600">${c.name}</span></td>
      <td>${c.accounts}</td>
      <td>${healthBadge(c.health)}</td>
      <td><span style="color:var(--green);font-weight:600">${c.nrr}%</span></td>
      <td>${c.tasks}</td>
      <td><span class="badge badge-blue">${c.renewals} won</span></td>
    </tr>`).join('');
}

// ============================================================
// MODALS
// ============================================================
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open');}));

function saveNote(){
  closeModal('noteModal');
  showToast('Note saved','success');
}
function closeSurveyModal(){
  closeModal('surveyModal');
  showToast('Survey queued for delivery','success');
}

// ============================================================
// CHARTS
// ============================================================
function initDashboardCharts(){
  new Chart(document.getElementById('healthDonut').getContext('2d'),{
    type:'doughnut',
    data:{labels:['Healthy','Neutral','At-Risk'],datasets:[{data:[68,42,32],backgroundColor:['#22c55e','#f59e0b','#ef4444'],borderWidth:0,hoverOffset:8}]},
    options:{plugins:{legend:{display:false}},cutout:'65%'}
  });
  new Chart(document.getElementById('nrrChart').getContext('2d'),{
    type:'bar',
    data:{labels:['Q1 25','Q2 25','Q3 25','Q4 25','Q1 26','Q2 26'],
      datasets:[{data:[104,107,109,108,111,112],backgroundColor:['rgba(37,99,235,.6)','rgba(37,99,235,.6)','rgba(37,99,235,.6)','rgba(37,99,235,.6)','rgba(37,99,235,.6)','#2563eb'],borderRadius:6}]},
    options:{plugins:{legend:{display:false}},scales:{y:{min:95,max:120,ticks:{callback:v=>v+'%',font:{size:10}},grid:{color:'#f0efeb'}},x:{ticks:{font:{size:10}},grid:{display:false}}}}
  });
}

function initNpsTrendChart(){
  new Chart(document.getElementById('npsTrendChart').getContext('2d'),{
    type:'line',
    data:{labels:['Q1 25','Q2 25','Q3 25','Q4 25','Q1 26','Q2 26'],
      datasets:[{data:[31,38,42,39,44,47],borderColor:'#2563eb',backgroundColor:'rgba(37,99,235,.15)',borderWidth:2.5,fill:true,tension:.4,pointRadius:4,pointBackgroundColor:'#2563eb'}]},
    options:{plugins:{legend:{display:false}},scales:{y:{min:20,max:60,ticks:{font:{size:10}},grid:{color:'#f0efeb'}},x:{ticks:{font:{size:10}},grid:{display:false}}}}
  });
}

function initReportCharts(){
  new Chart(document.getElementById('reportNrrChart').getContext('2d'),{
    type:'bar',
    data:{labels:['Q1 25','Q2 25','Q3 25','Q4 25','Q1 26','Q2 26'],
      datasets:[{label:'NRR %',data:[104,107,109,108,111,112],backgroundColor:'#1F4E79',borderRadius:8}]},
    options:{plugins:{legend:{display:false}},scales:{y:{min:95,max:120,ticks:{callback:v=>v+'%',font:{size:11}},grid:{color:'#f0efeb'}},x:{ticks:{font:{size:11}},grid:{display:false}}}}
  });
  new Chart(document.getElementById('riskSegChart').getContext('2d'),{
    type:'doughnut',
    data:{labels:['Enterprise','Mid-Market','SMB'],datasets:[{data:[680000,360000,200000],backgroundColor:['#ef4444','#f59e0b','#fca5a5'],borderWidth:0,hoverOffset:6}]},
    options:{plugins:{legend:{position:'bottom',labels:{font:{size:11},padding:12}}},cutout:'50%'}
  });
}

// ============================================================
// GLOBAL SEARCH
// ============================================================
document.getElementById('globalSearch').addEventListener('input', function(){
  const q = this.value.toLowerCase().trim();
  if(!q) return;
  const match = customers.find(c=>c.name.toLowerCase().includes(q));
  if(match){ openCustomer(match.id); this.value=''; }
});

// ============================================================
// INIT
// ============================================================
renderCustomers();
renderHealthTable();
renderSliders();
renderPlaybooks();
renderNpsTable();
renderTasks();
renderCsmLeaderboard();
renderNotifPanel();

const chartsInited = {};
const observer = new MutationObserver(()=>{
  if(document.getElementById('view-dashboard').classList.contains('active') && !chartsInited.dashboard){
    chartsInited.dashboard=true; initDashboardCharts();
  }
  if(document.getElementById('view-nps').classList.contains('active') && !chartsInited.nps){
    chartsInited.nps=true; initNpsTrendChart();
  }
  if(document.getElementById('view-reports').classList.contains('active') && !chartsInited.reports){
    chartsInited.reports=true; initReportCharts();
  }
  if(document.getElementById('view-health').classList.contains('active') && !chartsInited.health){
    chartsInited.health=true; renderWeightChart();
  }
});
observer.observe(document.getElementById('content'),{attributes:true,subtree:true,attributeFilter:['class']});

window.addEventListener('load',()=>{
  chartsInited.dashboard=true;
  initDashboardCharts();
});

// ============================================================
// TOAST
// ============================================================
function showToast(msg, type='success'){
  const colors={success:'var(--green)',error:'var(--red)',info:'var(--blue)',warning:'var(--yellow)'};
  const icons={success:'<i class="bi bi-check-circle-fill" style="color:var(--green)"></i>',error:'<i class="bi bi-x-circle-fill" style="color:var(--red)"></i>',info:'<i class="bi bi-info-circle-fill" style="color:var(--blue)"></i>',warning:'<i class="bi bi-exclamation-triangle-fill" style="color:var(--yellow)"></i>'};
  const toast = document.createElement('div');
  toast.style.cssText=`background:#fff;border:1px solid var(--g200);border-left:4px solid ${colors[type]};border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,.1);min-width:280px;animation:toastIn .2s ease`;
  toast.innerHTML=`<span style="font-size:15px">${icons[type]}</span><span style="font-size:.82rem;font-weight:500;color:var(--g800);flex:1">${msg}</span><span style="cursor:pointer;color:var(--g400);font-size:.85rem;line-height:1" onclick="this.parentElement.remove()">✕</span>`;
  document.getElementById('toastContainer').appendChild(toast);
  setTimeout(()=>{ if(toast.parentElement) toast.style.animation='toastOut .2s ease forwards'; setTimeout(()=>toast.remove(),200); }, 4000);
}

// ============================================================
// NOTIFICATIONS
// ============================================================
function toggleNotifPanel(){
  const panel = document.getElementById('notifPanel');
  const userMenu = document.getElementById('userMenu');
  userMenu.style.display='none';
  panel.style.display = panel.style.display==='none' || !panel.style.display ? 'block' : 'none';
}

function renderNotifPanel(){
  const list = document.getElementById('notifList');
  if(!list) return;
  list.innerHTML = notifications.length
    ? notifications.map(n=>`
      <div style="padding:14px 20px;border-bottom:1px solid var(--g100);cursor:pointer;background:${n.read?'#fff':'#eff6ff'}" onclick="handleNotifClick(${n.id})">
        <div style="display:flex;align-items:flex-start;gap:10px">
          <span style="font-size:15px;margin-top:1px">${n.icon}</span>
          <div style="flex:1">
            <div style="font-size:.8rem;color:var(--g800);line-height:1.4;${n.read?'':'font-weight:500'}">${n.text}</div>
            <div style="font-size:.7rem;color:var(--g400);margin-top:3px">${n.time}</div>
          </div>
          ${!n.read?'<div style="width:7px;height:7px;border-radius:50%;background:#60a5fa;flex-shrink:0;margin-top:4px"></div>':''}
        </div>
      </div>`).join('')
    : '<div style="padding:32px 20px;text-align:center;color:var(--g400);font-size:.82rem">No notifications</div>';

  const unread = notifications.filter(n=>!n.read).length;
  const badge = document.querySelector('.notif-badge');
  if(badge){ badge.textContent=unread||''; badge.style.display=unread?'flex':'none'; }
}

function handleNotifClick(id){
  const n = notifications.find(x=>x.id===id);
  if(!n) return;
  n.read = true;
  if(n.accountId) openCustomer(n.accountId);
  else if(n.type==='task') navigateTo('tasks');
  document.getElementById('notifPanel').style.display='none';
  renderNotifPanel();
}

function markAllRead(){
  notifications.forEach(n=>n.read=true);
  renderNotifPanel();
  showToast('All notifications marked as read','info');
}

// ============================================================
// USER MENU
// ============================================================
function toggleUserMenu(){
  const menu = document.getElementById('userMenu');
  document.getElementById('notifPanel').style.display='none';
  menu.style.display = menu.style.display==='none' || !menu.style.display ? 'block' : 'none';
}
function closeUserMenu(){
  document.getElementById('userMenu').style.display='none';
}

document.addEventListener('click', function(e){
  const notifPanel = document.getElementById('notifPanel');
  const userMenu = document.getElementById('userMenu');
  if(notifPanel && !notifPanel.contains(e.target) && !document.getElementById('notifBtn').contains(e.target)){
    notifPanel.style.display='none';
  }
  if(userMenu && !userMenu.contains(e.target) && !document.querySelector('.header-username').contains(e.target)){
    userMenu.style.display='none';
  }
});

// ============================================================
// ACCOUNT MODAL
// ============================================================
let editingAccountId = null;

function openNewAccountModal(){
  editingAccountId = null;
  document.getElementById('accountModalTitle').textContent = 'Add New Account';
  document.getElementById('acct-name').value='';
  document.getElementById('acct-arr').value='';
  document.getElementById('acct-renewal').value='';
  openModal('accountModal');
}

function openEditAccountModal(id){
  const c = customers.find(x=>x.id===id);
  if(!c) return;
  editingAccountId = id;
  document.getElementById('accountModalTitle').textContent = 'Edit Account';
  document.getElementById('acct-name').value = c.name;
  document.getElementById('acct-industry').value = c.industry;
  document.getElementById('acct-arr').value = c.arr;
  document.getElementById('acct-renewal').value = c.renewal;
  document.getElementById('acct-csm').value = c.csm;
  openModal('accountModal');
}

function saveAccount(){
  const name = document.getElementById('acct-name').value.trim();
  if(!name){ showToast('Company name is required','error'); return; }
  if(editingAccountId){
    const c = customers.find(x=>x.id===editingAccountId);
    if(c){
      c.name = name;
      c.industry = document.getElementById('acct-industry').value;
      c.arr = parseInt(document.getElementById('acct-arr').value)||c.arr;
      c.renewal = document.getElementById('acct-renewal').value||c.renewal;
      c.csm = document.getElementById('acct-csm').value;
    }
    showToast('Account updated','success');
  } else {
    const newId = Math.max(...customers.map(c=>c.id))+1;
    const logo = name.split(' ').map(w=>w[0]).join('').substring(0,2).toUpperCase();
    customers.push({
      id:newId, name, industry:document.getElementById('acct-industry').value,
      arr:parseInt(document.getElementById('acct-arr').value)||0, health:50,
      csm:document.getElementById('acct-csm').value, lastActivity:'Just now',
      renewal:document.getElementById('acct-renewal').value||'2026-12-31',
      status:'neutral', logo, npsAccount:0,
      metrics:{productUsage:50,supportHealth:50,npsScore:50,engagement:50,licenseUtil:50}
    });
    showToast(`${name} added successfully`,'success');
  }
  closeModal('accountModal');
  renderCustomers();
  renderHealthTable();
}

// ============================================================
// TASK MODAL
// ============================================================
function openNewTaskModal(){
  document.getElementById('task-account').innerHTML = customers.map(c=>`<option value="${c.name}">${c.name}</option>`).join('');
  document.getElementById('task-title').value='';
  document.getElementById('task-due').value='';
  openModal('taskModal');
}

function saveTask(){
  const title = document.getElementById('task-title').value.trim();
  if(!title){ showToast('Task title is required','error'); return; }
  const newId = Math.max(...allTasks.map(t=>t.id))+1;
  const dueVal = document.getElementById('task-due').value;
  const today = new Date().toISOString().split('T')[0];
  const group = !dueVal||dueVal<today ? 'overdue' : dueVal===today ? 'today' : 'upcoming';
  allTasks.push({
    id:newId, title, account:document.getElementById('task-account').value,
    assignee:document.getElementById('task-assignee').value,
    due:dueVal||today, priority:document.getElementById('task-priority').value,
    group, done:false
  });
  closeModal('taskModal');
  renderTasks();
  showToast('Task created','success');
}

// ============================================================
// TASK DETAIL
// ============================================================
function showTaskDetail(id){
  const t = allTasks.find(x=>x.id===id);
  if(!t) return;
  document.getElementById('taskDetailContent').innerHTML=`
    <div style="margin-bottom:16px">
      <div style="font-size:.95rem;font-weight:600;color:var(--navy);margin-bottom:12px;line-height:1.4">${t.title}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${[['Account',t.account],['Assignee',t.assignee],['Due Date',t.due],['Priority',t.priority.toUpperCase()],['Group',t.group.charAt(0).toUpperCase()+t.group.slice(1)],['Status',t.done?'Complete':'Open']].map(([l,v])=>`
        <div style="padding:10px;background:var(--g50);border-radius:8px">
          <div style="font-size:.68rem;color:var(--g400);text-transform:uppercase;letter-spacing:.5px">${l}</div>
          <div style="font-size:.84rem;font-weight:500;margin-top:3px">${v}</div>
        </div>`).join('')}
      </div>
    </div>`;
  document.getElementById('taskDetailDoneBtn').textContent = t.done ? 'Mark Incomplete' : 'Mark Complete';
  document.getElementById('taskDetailDoneBtn').onclick = ()=>{
    t.done = !t.done;
    renderTasks();
    closeModal('taskDetailModal');
    showToast(t.done?'Task marked complete':'Task reopened','success');
  };
  document.getElementById('taskDetailDeleteBtn').onclick = ()=>{
    const idx = allTasks.findIndex(x=>x.id===id);
    if(idx>-1) allTasks.splice(idx,1);
    renderTasks();
    closeModal('taskDetailModal');
    showToast('Task deleted','info');
  };
  openModal('taskDetailModal');
}

// ============================================================
// LOG ACTIVITY
// ============================================================
let currentActivityAccountId = null;
function openLogActivityModal(accountId){
  currentActivityAccountId = accountId;
  document.getElementById('activity-date').value = new Date().toISOString().split('T')[0];
  document.getElementById('activity-subject').value='';
  document.getElementById('activity-notes').value='';
  openModal('logActivityModal');
}
function saveActivity(){
  const subject = document.getElementById('activity-subject').value.trim();
  if(!subject){ showToast('Subject is required','error'); return; }
  const type = document.getElementById('activity-type').value;
  const notes = document.getElementById('activity-notes').value;
  const tl = document.getElementById('detailTimeline');
  if(tl){
    const today = new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
    tl.insertAdjacentHTML('afterbegin',`<div class="tl-item">
      <div class="tl-date">${today}</div>
      <div class="tl-title">${type} — ${subject}</div>
      <div class="tl-desc">${notes||'No additional notes.'}</div>
    </div>`);
  }
  closeModal('logActivityModal');
  showToast('Activity logged successfully','success');
}

// ============================================================
// AT-RISK SHORTCUT
// ============================================================
function showAtRiskAccounts(){
  navigateTo('customers');
  setTimeout(()=>{
    const pill = document.querySelector('#customerFilter .pill[data-filter="risk"]');
    if(pill) setCustomerFilter(pill,'risk');
  },50);
}

// ============================================================
// PLAYBOOK ACTIONS
// ============================================================
function openEditPlaybookModal(id){
  const p = playbooksData.find(x=>x.id===id);
  if(!p) return;
  editingPlaybookId = id;
  document.getElementById('playbookModalTitle').textContent = 'Edit Playbook';
  document.getElementById('playbookModalSaveBtn').textContent = 'Save Changes';
  document.getElementById('pb-name').value = p.name;
  document.getElementById('pb-desc').value = '';
  openModal('playbookModal');
}

function savePlaybook(){
  const name = document.getElementById('pb-name').value.trim();
  if(!name){ showToast('Playbook name is required','error'); return; }
  if(editingPlaybookId){
    const p = playbooksData.find(x=>x.id===editingPlaybookId);
    if(p) p.name = name;
    editingPlaybookId = null;
    showToast('Playbook updated','success');
  } else {
    const newId = Math.max(...playbooksData.map(x=>x.id))+1;
    playbooksData.push({id:newId,name,icon:'<i class="bi bi-journal-text"></i>',trigger:document.getElementById('pb-trigger').value,accounts:0,completion:0,modified:'May 3, 2026',status:'Active',steps:[]});
    showToast('Playbook created','success');
  }
  document.getElementById('playbookModalTitle').textContent = 'Create New Playbook';
  document.getElementById('playbookModalSaveBtn').textContent = 'Create Playbook';
  closeModal('playbookModal');
  renderPlaybooks();
}

function duplicatePlaybook(id){
  const p = playbooksData.find(x=>x.id===id);
  if(!p) return;
  const newId = Math.max(...playbooksData.map(x=>x.id))+1;
  playbooksData.push({...p, id:newId, name:p.name+' (Copy)', accounts:0, completion:0, steps:p.steps.map(s=>({...s,done:false}))});
  renderPlaybooks();
  showToast('Playbook duplicated','success');
}

// ============================================================
// REPORT DETAIL
// ============================================================
function openReportDetail(type){
  const details = {
    churn:{
      title:'Churn Risk Report',
      content:`<div style="margin-bottom:16px"><div style="font-size:.82rem;color:var(--g600);margin-bottom:12px">18 accounts are currently at risk, representing <strong style="color:var(--red)">$1.24M ARR</strong>.</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px">
          ${[['Critical (<20)','3 accounts','$142K ARR'],['High Risk (20–39)','7 accounts','$642K ARR'],['Watch (40–50)','8 accounts','$456K ARR']].map(([l,a,r])=>`
          <div style="padding:12px;background:var(--g50);border-radius:8px;text-align:center">
            <div style="font-size:.7rem;color:var(--g400);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${l}</div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--red)">${a}</div>
            <div style="font-size:.75rem;color:var(--g600)">${r}</div>
          </div>`).join('')}
        </div>
        <div style="font-size:.8rem;font-weight:600;color:var(--g800);margin-bottom:8px">Top At-Risk Accounts</div>
        ${customers.filter(c=>c.status==='risk').map(c=>`
        <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--g100)">
          <div style="width:28px;height:28px;border-radius:6px;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.62rem;font-weight:700">${c.logo}</div>
          <span style="font-weight:500;flex:1">${c.name}</span>
          ${healthBadge(c.health)}
          <span style="font-size:.78rem;color:var(--g600)">$${(c.arr/1000).toFixed(0)}K ARR</span>
        </div>`).join('')}</div>`
    },
    nrr:{
      title:'NRR Analysis',
      content:`<div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px">
        ${[['Expansion ARR','$284K','from upsells'],['Contraction ARR','$42K','downgrades'],['Net Churn ARR','$18K','0 full churns']].map(([l,v,s])=>`
        <div style="padding:12px;background:var(--g50);border-radius:8px;text-align:center">
          <div style="font-size:.7rem;color:var(--g400);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${l}</div>
          <div style="font-size:1.2rem;font-weight:700;color:var(--navy)">${v}</div>
          <div style="font-size:.72rem;color:var(--green);margin-top:2px">${s}</div>
        </div>`).join('')}
        </div>
        <div style="padding:14px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;font-size:.82rem;color:#15803d">
          NRR of 112% means for every $1 you had last quarter, you now have $1.12 — expansion is outpacing churn.
        </div></div>`
    },
    csm:{
      title:'CSM Performance',
      content:`<div class="table-wrap"><table>
        <thead><tr><th>Rank</th><th>CSM</th><th>Accounts</th><th>Avg Health</th><th>NRR</th><th>Tasks Done</th><th>Renewals Won</th></tr></thead>
        <tbody>${csmLeaderboard.map(c=>`<tr>
          <td><div style="width:24px;height:24px;border-radius:50%;background:${c.rank===1?'var(--navy)':c.rank===2?'var(--g200)':'#60a5fa'};display:flex;align-items:center;justify-content:center;font-size:.72rem;font-weight:700;color:${c.rank===2?'var(--g600)':'#fff'}">${c.rank}</div></td>
          <td><span style="font-weight:600">${c.name}</span></td>
          <td>${c.accounts}</td><td>${healthBadge(c.health)}</td>
          <td><span style="color:var(--green);font-weight:600">${c.nrr}%</span></td>
          <td>${c.tasks}</td><td><span class="badge badge-blue">${c.renewals} won</span></td>
        </tr>`).join('')}</tbody></table></div>`
    },
    adoption:{
      title:'Product Adoption Report',
      content:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">
        ${[['DAU / MAU','68%','↑ 4% this month'],['Feature Activation','82%','Core features used'],['Avg Sessions / Week','4.2','Per active user'],['Power Users','23%','Daily heavy users']].map(([l,v,s])=>`
        <div style="padding:14px;background:var(--g50);border-radius:8px">
          <div style="font-size:.7rem;color:var(--g400);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${l}</div>
          <div style="font-size:1.4rem;font-weight:700;color:var(--navy)">${v}</div>
          <div style="font-size:.72rem;color:var(--green);margin-top:2px">${s}</div>
        </div>`).join('')}
        </div>
        <div style="font-size:.8rem;font-weight:600;color:var(--g800);margin-bottom:8px">Adoption by Segment</div>
        ${[['Enterprise (>$150K ARR)','84%'],['Mid-Market ($50K–$150K)','71%'],['SMB (<$50K)','52%']].map(([seg,pct])=>`
        <div style="display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--g100)">
          <span style="font-size:.8rem;width:200px;color:var(--g600)">${seg}</span>
          <div style="flex:1;height:7px;background:var(--g100);border-radius:4px;overflow:hidden"><div style="width:${pct};height:100%;background:var(--blue);border-radius:4px"></div></div>
          <span style="font-size:.8rem;font-weight:600;width:36px;text-align:right">${pct}</span>
        </div>`).join('')}</div>`
    }
  };
  const d = details[type];
  if(!d) return;
  document.getElementById('reportDetailTitle').textContent = d.title;
  document.getElementById('reportDetailContent').innerHTML = d.content;
  openModal('reportDetailModal');
}

// ============================================================
// NPS BREAKDOWN HELPER
// ============================================================
function calcNpsBreakdown(npsScore){
  // NPS = promoters% - detractors%, assuming passives = 30
  const promoters = Math.max(0, Math.min(70, Math.round((70 + npsScore) / 2)));
  const detractors = Math.max(0, 70 - promoters);
  const passives = 100 - promoters - detractors;
  return {promoters, passives: Math.max(0, passives), detractors};
}
