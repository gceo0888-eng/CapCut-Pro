const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const iconPaths = {
  autocut:'<rect x="4" y="5" width="17" height="15" rx="2"/><path d="M9 9l5 3-5 3zM18 3l3 3-3 3"/>',
  retouch:'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M12 2v5m-2-2h4M9 13l2 2 4-5"/>',
  ai:'<rect x="3" y="6" width="17" height="14" rx="2"/><path d="M8 2l1 3m7-3-1 3m5 5 3 1-3 1"/>',
  photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
  camera:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M19 5l3-2m-2 7 2 1"/>',
  wand:'<path d="m4 20 13-13 3 3L7 23zM15 3l1 3m4-1 2 2m-1 4 3 1"/>',
  cover:'<rect x="4" y="3" width="15" height="18" rx="2"/><path d="m9 15 5-5m-2 0 2 0 0 2"/>',
  captions:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h4m-4 4h10m-1-4h2"/>',
  scissors:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="m8 8 12 10M8 16 20 6"/>',
  person:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
  cloud:'<path d="M6 18h12a4 4 0 0 0 0-8 6 6 0 0 0-12-1 4.5 4.5 0 0 0 0 9z"/>',
  speed:'<path d="M4 18a9 9 0 1 1 16 0M12 13l5-5"/>',
  shop:'<path d="M4 8h16l-1 13H5L4 8zM8 8V5a4 4 0 0 1 8 0v3"/>',
  audio:'<path d="M4 10v4m4-8v12m4-15v18m4-12v6m4-9v12"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9H3z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'
};

const tools = [
  ['autocut','AutoCut'],['retouch','Retouch'],['ai','Pembuat AI'],
  ['photo','Alat foto'],['camera','Ambil gambar dan rekam'],
  ['wand','Sempurnakan secara otomatis'],['cover','Pembuat sampul'],
  ['captions','Keterangan otomatis'],['scissors','Pemotong klip AI'],
  ['person','Hapus latar belakang'],['photo','Editor foto AI'],
  ['cloud','Ruang'],['speed','Sesuaikan kecepatan'],
  ['shop','Alat pemasaran'],['audio','Alat audio'],
  ['person','Alat avatar'],['folder','Hasilkan media'],
  ['grid','Semua alat (34)']
];

function svgIcon(name){
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]||iconPaths.grid}</svg>`;
}

function renderTools(){
  $('#toolsGrid').innerHTML=tools.map(([icon,name])=>`
    <button class="tool-button" data-tool="${name}">
      <span class="tool-icon">${svgIcon(icon)}</span>
      <span>${name}</span>
    </button>
  `).join('');
}

const templates = [
  {title:'JJ hihuu kece',creator:'jarjit',uses:'88.1K',tag:'For you',label:'HIHUUU',image:'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=700&auto=format&fit=crop'},
  {title:'8 Clips Videos',creator:'AZTEMPLATEID...',uses:'7.3K',tag:'Seedance 2.0 🔥',label:'CINEMATIC',image:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&auto=format&fit=crop'},
  {title:'Selfie trend',creator:'daily creator',uses:'12.4K',tag:'Selfie',label:'TRENDING',image:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&auto=format&fit=crop'},
  {title:'Butterbear moments',creator:'CapCut resmi',uses:'Official',tag:'For you',label:'BUTTERBEAR',image:'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=700&auto=format&fit=crop'},
  {title:'Summer memories',creator:'creator studio',uses:'5.8K',tag:'Vlog',label:'SUMMER',image:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&auto=format&fit=crop'},
  {title:'Beat photo edit',creator:'video maker',uses:'9.2K',tag:'Beat',label:'BEAT',image:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700&auto=format&fit=crop'}
];

let activeCategory='For you';

function renderTemplates(){
  const query=($('#templateSearch').value||'').toLowerCase();
  const list=templates.filter(t=>
    (activeCategory==='Mengikuti'||t.tag===activeCategory||activeCategory==='For you') &&
    (t.title+' '+t.creator+' '+t.label).toLowerCase().includes(query)
  );

  $('#templateFeed').innerHTML=list.map(t=>`
    <article class="template-card">
      <div class="template-cover" style="background-image:url('${t.image}')">
        ${t.tag==='Seedance 2.0 🔥'?'<span class="standard-tag">◆ Standar</span>':''}
        <span class="cover-label">${t.label}</span>
        <span class="template-usage">✂ ${t.uses}</span>
      </div>
      <h3>${t.title}</h3>
      <div class="creator"><span class="creator-avatar">●</span>${t.creator}</div>
    </article>
  `).join('') || '<p class="muted">Template tidak ditemukan.</p>';
}

function switchScreen(name){
  $$('.screen').forEach(s=>s.classList.remove('active'));
  const target=$('#screen-'+name);
  if(target) target.classList.add('active');

  $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.screen===name));
  window.scrollTo({top:0,behavior:'smooth'});
}

let toastTimer;
function toast(message){
  const el=$('#toast');
  el.textContent=message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>el.classList.remove('show'),2400);
}

function showModal(title,message){
  $('#modalTitle').textContent=title;
  $('#modalText').textContent=message;
  $('#modal').classList.add('show');
}
function closeModal(){$('#modal').classList.remove('show')}

function getProjects(){
  try{return JSON.parse(localStorage.getItem('replicaProjects')||'[]')}
  catch{return []}
}
function saveProjects(list){
  localStorage.setItem('replicaProjects',JSON.stringify(list));
}

function renderLibrary(){
  const list=getProjects();
  const area=$('#libraryContent');
  if(!list.length){
    area.innerHTML=`
      <div class="empty-library">
        <div class="archive-icon">▱</div>
        <h2>Belum ada proyek</h2>
        <p>Proyek Anda akan muncul di sini.<br>Mulai buat sekarang.</p>
        <button class="outline-create" data-action="new-video">＋ Buat</button>
      </div>`;
    return;
  }

  area.innerHTML=list.map((p,i)=>`
    <button class="project-row" data-project="${i}">
      <span class="project-thumb">${p.type==='Video'?'▶':'▧'}</span>
      <span class="project-copy">
        <b>${escapeHTML(p.name)}</b>
        <small>${p.type} · ${p.date}</small>
      </span>
      <span>•••</span>
    </button>
  `).join('');
}

function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

function addFiles(files,type){
  [...files].forEach(file=>{
    const list=getProjects();
    list.unshift({
      name:file.name,
      type,
      date:new Date().toLocaleDateString('id-ID')
    });
    saveProjects(list.slice(0,50));
  });
  renderLibrary();
  if(files.length) toast(`${files.length} file ditambahkan ke daftar proyek.`);
}

function pickVideo(){$('#videoPicker').click()}
function pickPhoto(){$('#photoPicker').click()}

function handleAction(action){
  switch(action){
    case 'new-video': pickVideo(); break;
    case 'new-photo': pickPhoto(); break;
    case 'trial':
      showModal('CapCut Standar','Ini hanya tampilan demo. Langganan dan pembayaran resmi tidak terhubung.');
      break;
    case 'login':
      showModal('Masuk','Login akun CapCut tidak tersedia pada replika HTML ini.');
      break;
    case 'settings':
      showModal('Pengaturan','Halaman pengaturan demo.');
      break;
    case 'history':
      switchScreen('library');
      break;
    case 'help':
      showModal('Pusat Bantuan','Pusat bantuan online belum terhubung.');
      break;
    case 'search':
    case 'search-template':
      switchScreen('template');
      $('#templateSearch').focus();
      break;
    case 'search-library':
      toast('Pencarian pustaka demo');
      break;
    case 'sort':
      toast('Pengurutan proyek');
      break;
    case 'more':
      showModal('Menu Pustaka','Pilihan menu pustaka demo.');
      break;
    case 'autocut':
      showModal('AutoCut','Fitur AutoCut membutuhkan mesin pemrosesan video.');
      break;
    case 'ai-video':
    case 'seedance':
    case 'ai-tools':
      showModal('AI tools','Fitur AI online membutuhkan koneksi ke layanan backend.');
      break;
    case 'voice':
      toast('Input suara belum diaktifkan.');
      break;
    case 'feature':
      showModal('Fitur Standar','Fitur ini merupakan tampilan contoh.');
      break;
    case 'close-modal': closeModal(); break;
  }
}

document.addEventListener('click',event=>{
  const nav=event.target.closest('[data-screen]');
  if(nav){switchScreen(nav.dataset.screen);return}

  const action=event.target.closest('[data-action]');
  if(action){handleAction(action.dataset.action);return}

  const tool=event.target.closest('[data-tool]');
  if(tool){
    showModal(tool.dataset.tool,'Tampilan fitur tersedia sebagai demo UI. Fungsi aslinya memerlukan layanan editor.');
    return;
  }

  const category=event.target.closest('.category');
  if(category){
    $$('.category').forEach(c=>c.classList.remove('selected'));
    category.classList.add('selected');
    activeCategory=category.textContent.trim();
    renderTemplates();
    return;
  }

  const libraryTab=event.target.closest('.library-tabs button');
  if(libraryTab){
    $$('.library-tabs button').forEach(b=>b.classList.remove('active'));
    libraryTab.classList.add('active');
    toast(libraryTab.textContent+' dipilih');
    return;
  }

  const filter=event.target.closest('.library-filters button');
  if(filter){
    $$('.library-filters button').forEach(b=>b.classList.remove('active'));
    filter.classList.add('active');
    toast('Filter '+filter.textContent);
    return;
  }

  const project=event.target.closest('[data-project]');
  if(project){
    const item=getProjects()[Number(project.dataset.project)];
    if(item) showModal(item.name,'File tercatat di pustaka demo. Editor video/foto belum terintegrasi.');
  }
});

$('#templateSearch').addEventListener('input',renderTemplates);
$('#videoPicker').addEventListener('change',e=>addFiles(e.target.files,'Video'));
$('#photoPicker').addEventListener('change',e=>addFiles(e.target.files,'Foto'));

function updateClock(){
  const now=new Date();
  $('#clock').textContent=now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false});
}
updateClock();
setInterval(updateClock,30000);

renderTools();
renderTemplates();
renderLibrary();
