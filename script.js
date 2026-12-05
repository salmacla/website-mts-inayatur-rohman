(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.lessonRows = [];
const K={users:'mtsir_users_v4',session:'mtsir_session_v4',docs:'mtsir_docs_v4',lessons:'mtsir_lessons_v4',tasks:'mtsir_tasks_v1',subs:'mtsir_submissions_v1'};
const defaults=[{username:'admin',password:'admin123',name:'Administrator Madrasah',role:'admin',active:true}];
function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}function write(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
let users=read(K.users,defaults);if(!localStorage.getItem(K.users))write(K.users,users);
let docs=read(K.docs,[{id:'seed-a',category:'asesmen',title:'Contoh Format Asesmen',description:'Contoh dokumen, silakan ganti dengan dokumen resmi.',fileName:'',dataUrl:'',date:'Contoh'}]),lessons=read(K.lessons,[]),tasks=read(K.tasks,[]),subs=read(K.subs,[]);
const session=()=>read(K.session,null),current=()=>users.find(u=>u.username===session()?.username&&u.active),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$$('[data-password-toggle]').forEach(b=>b.addEventListener('click',()=>{const f=$('#'+b.dataset.passwordToggle);if(!f)return;const show=f.type==='password';f.type=show?'text':'password';b.textContent=show?'Sembunyikan':'Lihat';b.setAttribute('aria-pressed',String(show))}));
const year=$('#year');if(year)year.textContent=new Date().getFullYear();$('#menuToggle')?.addEventListener('click',()=>$('#mainNav')?.classList.toggle('show'));

// Gerbang login dan pengelolaan konten halaman madrasah
const PAGE_DEFAULTS={
"index": `
<section class="hero-slider">
    <div class="hero-slide active">
        <div class="hero-content">
            <span class="eyebrow">PORTAL DIGITAL MADRASAH</span>
            <h1>Selamat Datang di
                <em>MTs Unggulan Inayatur Rohman</em>
            </h1>
            <p>Mewujudkan generasi berilmu, berakhlak mulia, mandiri, dan berprestasi.</p>
            <div class="hero-actions">
                <a href="profil.html" class="btn btn-gold">Jelajahi Madrasah</a>
                <a href="login.html" class="btn btn-light">Masuk Portal</a>
            </div>
        </div>
    </div>
    <div class="hero-slide">
        <div class="hero-content">
            <span class="eyebrow">GENERASI ISLAMI</span>
            <h1>Membangun Generasi <em>Berilmu dan Berakhlak</em></h1>
            <p>Mengembangkan potensi peserta didik dengan nilai-nilai keislaman.</p>
        </div>
    </div>
    <div class="hero-slide">
        <div class="hero-content">
            <span class="eyebrow">MADRASAH BERPRESTASI</span>
            <h1>Bersama Menuju <em>Masa Depan Gemilang</em></h1>
            <p>Mewujudkan peserta didik yang kreatif, mandiri, dan berprestasi.</p>
        </div>
    </div>
    <button class="slider-prev" type="button">❮</button>
    <button class="slider-next" type="button">❯</button>
    <div class="slider-dots">
        <button class="active" type="button"></button>
        <button type="button"></button>
        <button type="button"></button>
    </div>
</section>

<section class="quick-info">
    <div><span class="quick-icon">⌂</span><div><b>Identitas Madrasah</b><small>MTs Unggulan Inayatur Rohman</small></div></div>
    <div><span class="quick-icon">⌖</span><div><b>Lokasi</b><small>Jember, Jawa Timur</small></div></div>
    <div><span class="quick-icon">▤</span><div><b>Portal Informasi</b><small>Informasi, dokumen, dan pembelajaran</small></div></div>
</section>

<section class="section">
    <div class="section-heading">
        <span class="eyebrow">JELAJAHI WEBSITE</span>
        <h2>Layanan Digital Madrasah</h2>
        <p>Pilih menu untuk membuka halaman yang kamu butuhkan.</p>
    </div>
    <div class="tile-grid">
        <a class="tile" href="profil.html"><b>Profil Madrasah</b><span>Kenali madrasah lebih dekat →</span></a>
        <a class="tile" href="kelembagaan.html"><b>Kelembagaan</b><span>Struktur organisasi →</span></a>
        <a class="tile" href="asesmen.html"><b>Asesmen</b><span>Arsip dokumen asesmen →</span></a>
        <a class="tile" href="pkkm.html"><b>PKKM</b><span>Dokumen penilaian kinerja →</span></a>
        <a class="tile" href="elearning.html"><b>E-Learning</b><span>Materi dan kegiatan belajar →</span></a>
        <a class="tile" href="informasi.html"><b>Informasi</b><span>Berita dan pengumuman →</span></a>
    </div>

    </section>
`, "profil": "<section class=\"page-hero\"><span class=\"eyebrow\">TENTANG KAMI</span><h1>Profil Madrasah</h1><p>Mengenal lebih dekat MTs Unggulan Inayatur Rohman.</p></section><section class=\"section\"><div class=\"profile-grid\"><div class=\"profile-visual\"><img src=\"assets/logo-madrasah.png\" alt=\"Logo resmi madrasah\"><span>MTs UNGGULAN INAYATUR ROHMAN</span></div><div class=\"profile-copy\"><h2>Pendidikan berkualitas dengan nilai keislaman</h2><p>MTs Unggulan Inayatur Rohman merupakan lembaga pendidikan Islam yang berkomitmen mendampingi peserta didik untuk mengembangkan pengetahuan, keterampilan, karakter, dan akhlak mulia.</p><p>Website ini menjadi pusat informasi madrasah serta layanan dokumen dan pembelajaran digital.</p><a href=\"visi-misi.html\" class=\"text-link\">Lihat visi dan misi →</a></div></div></section>", "visi-misi": "<section class=\"page-hero\"><span class=\"eyebrow\">ARAH PENDIDIKAN</span><h1>Visi dan Misi</h1><p>Arah dan tujuan pendidikan madrasah.</p></section><section class=\"section soft-section\"><div class=\"vision-card\"><span class=\"card-kicker\">VISI MADRASAH</span><h2>Menjadi madrasah unggul dalam prestasi, berakhlak mulia, berilmu pengetahuan, dan berlandaskan nilai-nilai Islam.</h2></div><div class=\"mission-grid\"><article class=\"info-card\"><span class=\"number\">01</span><p>Menyelenggarakan pendidikan yang berkualitas dan berorientasi pada perkembangan peserta didik.</p></article><article class=\"info-card\"><span class=\"number\">02</span><p>Membentuk peserta didik yang beriman, bertakwa, dan berakhlak mulia.</p></article><article class=\"info-card\"><span class=\"number\">03</span><p>Meningkatkan prestasi akademik dan nonakademik.</p></article><article class=\"info-card\"><span class=\"number\">04</span><p>Mengembangkan kreativitas, kemandirian, dan keterampilan peserta didik.</p></article></div><p class=\"note\">Catatan: rumusan visi dan misi ini masih berupa contoh awal. Sesuaikan dengan dokumen resmi madrasah.</p></section>", "kelembagaan": "<section class=\"page-hero\"><span class=\"eyebrow\">TATA KELOLA</span><h1>Kelembagaan</h1><p>Informasi struktur dan unsur organisasi madrasah.</p></section><section class=\"section\"><div class=\"institution-grid\"><article class=\"institution-card\"><span>01</span><h3>Kepala Madrasah</h3><p>Azizatul Khoiriyah, S.Kom</p></article><article class=\"institution-card\"><span>02</span><h3>Wakil Kepala Madrasah</h3><p>Bidang kurikulum dan bidang lainnya</p></article><article class=\"institution-card\"><span>03</span><h3>Tenaga Pendidik</h3><p>Guru mata pelajaran dan wali kelas</p></article><article class=\"institution-card\"><span>04</span><h3>Tata Usaha</h3><p>Administrasi dan layanan madrasah</p></article><article class=\"institution-card\"><span>05</span><h3>Komite Madrasah</h3><p>Mitra madrasah dalam mendukung pendidikan</p></article></div><p class=\"note\">Lengkapi nama dan susunan jabatan berdasarkan struktur organisasi resmi.</p></section>", "asesmen": "<section class=\"page-hero\"><span class=\"eyebrow\">EVALUASI PEMBELAJARAN</span><h1>Asesmen</h1><p>Informasi dan arsip dokumen penilaian pembelajaran.</p></section><section class=\"section\"><div class=\"document-intro\"><div><h2>Pusat Dokumen Asesmen</h2><p>Daftar dokumen yang dipublikasikan. Admin dan guru dapat mengelola dokumen setelah login.</p></div><a class=\"btn btn-primary\" href=\"login.html\">Login untuk mengelola</a></div><div class=\"document-grid\" id=\"assessmentPublic\"></div></section>", "informasi": "<section class=\"page-hero\"><span class=\"eyebrow\">KABAR MADRASAH</span><h1>Informasi dan Pengumuman</h1><p>Informasi terbaru dan kegiatan madrasah.</p></section><section class=\"section\"><div class=\"announcement\"><span class=\"announcement-icon\">✦</span><div><b>Selamat datang di Portal Digital Madrasah</b><p>Informasi kegiatan dan pengumuman resmi akan ditambahkan oleh pengelola website.</p></div></div></section>", "kontak": "<section class=\"page-hero\"><span class=\"eyebrow\">HUBUNGI KAMI</span><h1>Kontak Madrasah</h1><p>Informasi MTs Unggulan Inayatur Rohman.</p></section><section class=\"section contact-section\"><div><h2>MTs Unggulan Inayatur Rohman</h2><p>Jember, Jawa Timur</p><p>Silakan hubungi pihak madrasah untuk informasi lebih lanjut.</p></div><div class=\"contact-box\"><b>Informasi Madrasah</b><p>Alamat: Jember</p><p>Kontak: tambahkan nomor resmi madrasah</p><p>Email: tambahkan email resmi madrasah</p></div></section>"};
const PAGE_LABELS={"index":"Beranda","profil":"Profil","visi-misi":"Visi & Misi","kelembagaan":"Kelembagaan","asesmen":"Asesmen","informasi":"Informasi","kontak":"Kontak"};
const pageKey=document.body.dataset.protectedPage;
if(pageKey){const logged=current();if(!logged){write(K.session,null);location.replace('login.html?next='+encodeURIComponent(pageKey+'.html'));return;}const savedPages=read('mtsir_site_pages_v1',{});const main=$('#sitePageMain');if(main&&savedPages[pageKey])main.innerHTML=savedPages[pageKey];
  const hdrLogin=$('.header-login');if(hdrLogin){hdrLogin.textContent=logged.name+' · '+logged.role.toUpperCase();hdrLogin.href='dashboard.html';}
  const nav=$('#mainNav');if(nav&&!nav.querySelector('[data-portal-logout]')){const a=document.createElement('a');a.href='dashboard.html';a.textContent='Dashboard';nav.append(a);}
}
function publicDocs(cat,id){const el=$('#'+id);if(!el)return;const a=docs.filter(d=>d.category===cat);el.innerHTML=a.length?a.map(d=>`<article class="doc-card"><span class="doc-type">${cat.toUpperCase()}</span><h4>${esc(d.title)}</h4><p>${esc(d.description)}</p><small>${esc(d.fileName||'Tanpa lampiran')} · ${esc(d.date)}</small>${d.dataUrl?`<p><a class="small-btn" href="${d.dataUrl}" download="${esc(d.fileName)}">Unduh</a></p>`:''}</article>`).join(''):'<p class="muted">Belum ada dokumen.</p>'}publicDocs('asesmen','assessmentPublic');publicDocs('pkkm','pkkmPublic');

const login = $('#loginForm');

if (login) {
    login.addEventListener('submit', async (e) => {
        e.preventDefault();

        const identity = $('#username').value.trim();
        const password = $('#password').value;
        const message = $('#loginMessage');

        message.textContent = 'Memeriksa akun...';

        try {
            // Login melalui Supabase Authentication
            const { data, error } =
                await window.supabaseClient.auth.signInWithPassword({
                    email: identity,
                    password: password
                });

            if (error) {
                throw error;
            }

            // Mengambil profil dan hak akses pengguna
            const { data: profile, error: profileError } =
                await window.supabaseClient
                    .from('profiles')
                    .select('id, full_name, role')
                    .eq('id', data.user.id)
                    .single();

            if (profileError || !profile) {
                await window.supabaseClient.auth.signOut();
                throw new Error('Profil pengguna tidak ditemukan.');
            }

            // Menyesuaikan data sesi dengan dashboard lama
            const user = {
                username: data.user.email,
                name: profile.full_name,
                role: profile.role,
                active: true
            };

            users = read(K.users, defaults);

            const index = users.findIndex(
                u => u.username === user.username
            );

            if (index >= 0) {
                users[index] = user;
            } else {
                users.push(user);
            }

            write(K.users, users);

            write(K.session, {
                username: user.username,
                role: user.role,
                name: user.name
            });

            const next =
                new URLSearchParams(location.search).get('next');

            location.href = next || 'dashboard.html';

        } catch (error) {
            message.textContent =
                error.message || 'Login gagal. Silakan coba kembali.';
        }
    });
}
const dash=$('.dashboard-page');if(dash){const u=current();if(!u){localStorage.removeItem(K.session);location.href='login.html';return}const role=u.role,admin=role==='admin',staff=admin||role==='guru',student=role==='siswa';$('#welcomeUser').textContent=`Selamat datang, ${u.name} (${role.toUpperCase()}${u.grade?' · Kelas '+u.grade:''})`;
const accountBtn=$('#accountMenuBtn'),accountDrop=$('#accountDropdown'),accountModal=$('#accountModal');
$('#accountName').textContent=u.name;$('#accountRole').textContent=role.toUpperCase()+(u.grade?' · Kelas '+u.grade:'');$('#accountAvatar').textContent=(u.name||u.username||'U').trim().charAt(0).toUpperCase();
accountBtn?.addEventListener('click',()=>{const open=accountDrop.classList.toggle('hidden')===false;accountBtn.setAttribute('aria-expanded',String(open))});
document.addEventListener('click',e=>{if(accountDrop&&!e.target.closest('.account-area')){accountDrop.classList.add('hidden');accountBtn?.setAttribute('aria-expanded','false')}});
$$('[data-account-action]').forEach(b=>b.addEventListener('click',()=>{accountDrop.classList.add('hidden');accountBtn?.setAttribute('aria-expanded','false');const settings=b.dataset.accountAction==='settings';$('#accountModalTitle').textContent=settings?'Pengaturan Akun':'Profil Saya';$('#accountModalContent').innerHTML=settings?'<p>Pengaturan akun dikelola melalui Admin Madrasah. Untuk perubahan username atau kata sandi, silakan hubungi Admin.</p><p class="muted">Pada versi online, pengaturan ini akan dihubungkan ke autentikasi server.</p>':`<dl class="account-profile-list"><dt>Nama</dt><dd>${esc(u.name)}</dd><dt>Username</dt><dd>${esc(u.username)}</dd><dt>Jenis akun</dt><dd>${esc(role.toUpperCase())}</dd>${u.grade?`<dt>Kelas</dt><dd>${esc(u.grade)}</dd>`:''}</dl>`;accountModal.classList.remove('hidden')}));
function closeAccountModal(){accountModal?.classList.add('hidden')}$('#closeAccountModal')?.addEventListener('click',closeAccountModal);$('#closeAccountModal2')?.addEventListener('click',closeAccountModal);accountModal?.addEventListener('click',e=>{if(e.target===accountModal)closeAccountModal()});

const tabs=$$('.dashboard-tabs > .tab[data-tab]'),panels={tasks:$('#tasksPanel'),submissions:$('#submissionsPanel'),docs:$('#docsPanel'),lessons:$('#lessonsPanel'),users:$('#usersPanel'),site:$('#sitePanel'),pages:$('#pagesPanel')};function activate(n){tabs.forEach(t=>t.classList.toggle('active',t.dataset.tab===n));Object.entries(panels).forEach(([k,v])=>v?.classList.toggle('hidden',k!==n))}tabs.forEach(t=>t.addEventListener('click',()=>activate(t.dataset.tab)));
if(!admin){$$('[data-admin-only]').forEach(x=>x.classList.add('hidden'));$('#docCategory option[value="pkkm"]')?.remove()}if(student){$$('[data-staff-only]').forEach(x=>x.classList.add('hidden'));$('#taskPanelTitle').textContent='Tugas untuk Kelas '+(u.grade||'belum diatur');$('#taskPanelHint').textContent='Pilih tugas dan unggah jawaban sebelum batas waktu.';$('#submissionTitle').textContent='Jawaban Saya';$('#submissionHint').textContent='Kamu hanya dapat melihat dan mengelola jawaban milikmu sendiri.'}else{$('#showTaskForm')?.classList.remove('hidden');$('#taskPanelTitle').textContent='Pengelolaan Tugas';$('#taskPanelHint').textContent='Admin dan guru dapat membuat tugas untuk kelas VII, VIII, atau IX.';$('#submissionTitle').textContent='Pengumpulan Jawaban Siswa';$('#submissionHint').textContent='Guru dan Admin dapat memantau jawaban yang dikumpulkan siswa.'}
function renderDocs(){['asesmen','pkkm'].forEach(cat=>{const el=$('#'+(cat==='asesmen'?'assessmentManage':'pkkmManage'));if(!el)return;const a=docs.filter(d=>d.category===cat);el.innerHTML=a.length?a.map(d=>`<div class="manage-item"><div><b>${esc(d.title)}</b><br><small>${esc(d.fileName||'Tanpa lampiran')} · ${esc(d.date)}</small></div><div class="manage-actions"><button class="small-btn" data-edit-doc="${d.id}">Edit</button><button class="delete-btn" data-delete-doc="${d.id}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada dokumen.</p>'})}
function renderUsers(){const el=$('#userList');if(!el)return;el.innerHTML=users.filter(x=>x.role==='guru'||x.role==='siswa').map(x=>`<div class="manage-item"><div><b>${esc(x.name)}</b><br><small>${esc(x.username)} · ${x.role.toUpperCase()} ${x.grade?'· Kelas '+esc(x.grade):''} · ${x.active?'Aktif':'Nonaktif'}</small></div><div class="manage-actions"><button class="small-btn" data-user-edit="${esc(x.username)}">Edit</button><button class="delete-btn" data-user-delete="${esc(x.username)}">Hapus</button></div></div>`).join('')||'<p>Belum ada akun guru/siswa.</p>'}
const lessonCategories = {
  gambar: {
    title: 'Gambar',
    accept: '.jpg,.jpeg,.png,.webp',
    extensions: ['jpg','jpeg','png','webp']
  },
  video: {
    title: 'Video',
    accept: '.mp4,.webm',
    extensions: ['mp4','webm']
  },
  pdf: {
    title: 'PDF',
    accept: '.pdf',
    extensions: ['pdf']
  },
  ppt: {
    title: 'PowerPoint',
    accept: '.ppt,.pptx',
    extensions: ['ppt','pptx']
  },
  excel: {
    title: 'Excel',
    accept: '.xls,.xlsx',
    extensions: ['xls','xlsx']
  },
  word: {
    title: 'Word',
    accept: '.doc,.docx',
    extensions: ['doc','docx']
  }
};
let lessonRows = [];
let activeLessonCategory = 'gambar';

function setLessonCategory(category) {
  if (!lessonCategories[category]) return;

  activeLessonCategory = category;
  $('#lessonCategory').value = category;
  $('#lessonFile').accept = lessonCategories[category].accept;

  $$('#lessonCategoryTabs [data-lesson-category]').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.lessonCategory === category
    );
  });

  $('#lessonCategoryTitle').textContent =
    'Unggah Materi ' + lessonCategories[category].title;

  $('#lessonListTitle').textContent =
    'Daftar Materi ' + lessonCategories[category].title;

  renderLessons();
}

async function renderLessons() {
  const el = $('#lessonList');
  if (!el) return;

  el.innerHTML = '<p class="muted">Memuat materi...</p>';

  const { data, error } = await window.supabaseClient
    .from('materials')
    .select('*')
    .eq('category', activeLessonCategory)
    .order('created_at', { ascending: false });

  if (error) {
    el.innerHTML =
      '<p class="form-message">Gagal memuat materi: ' +
      esc(error.message) + '</p>';
    return;
  }

  window.lessonRows = data || [];

  el.innerHTML = window.lessonRows.length
  ? window.lessonRows.map(item => {
        const attachment = Array.isArray(item.attachments)
          ? item.attachments[0]
          : null;

        const fileName = attachment?.name || 'Belum ada file';
        const status = item.is_published ? 'Terbit' : 'Draft';

        return `
          <div class="manage-item">
            <div>
              <b>${esc(item.title)}</b><br>
              <small>
                ${esc(item.subject || '-')} ·
                Kelas ${esc(item.class_level || '-')} ·
                ${esc(fileName)} ·
                ${status}
              </small>
            </div>
            <div class="manage-actions">
              <button type="button" class="small-btn"
                data-lesson-edit="${esc(item.id)}">Edit</button>
              <button type="button" class="delete-btn"
                data-lesson-delete="${esc(item.id)}">Hapus</button>
            </div>
          </div>
        `;
      }).join('')
    : '<p class="muted">Belum ada materi pada kategori ini.</p>';
}
function renderTasks(){const el=$('#taskList');if(!el)return;const a=tasks.filter(t=>!student||String(t.grade)===String(u.grade));el.innerHTML=a.length?a.map(t=>{const own=subs.find(s=>s.taskId===t.id&&s.username===u.username),closed=Date.now()>new Date(t.deadline).getTime();return `<article class="doc-card"><span class="doc-type">${esc(t.subject)} · KELAS ${esc(t.grade)}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p><p><b>Batas:</b> ${esc(new Date(t.deadline).toLocaleString('id-ID'))}</p>${student?`<p><b>Status:</b> ${own?'Sudah dikumpulkan':'Belum dikumpulkan'}${closed?' · Waktu habis':''}</p>${own?`<p><a class="small-btn" href="${own.dataUrl}" download="${esc(own.fileName)}">Lihat jawaban</a> ${!closed&&t.allowReplace?`<button class="delete-btn" data-sub-delete="${own.id}">Hapus jawaban</button>`:''}</p>`:''}${!closed&&(!own||t.allowReplace)?`<form class="student-upload" data-task-upload="${t.id}"><label>Unggah jawaban (PDF, Word, atau gambar; maks. 5 MB)</label><input type="file" name="answer" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" required><button class="btn btn-primary" type="submit">${own?'Ganti Jawaban':'Kirim Jawaban'}</button><p class="form-message"></p></form>`:''}`:`<p><b>Pengumpulan:</b> ${subs.filter(s=>s.taskId===t.id).length} jawaban</p><div class="manage-actions"><button class="small-btn" data-task-edit="${t.id}">Edit</button><button class="delete-btn" data-task-delete="${t.id}">Hapus</button></div>`}</article>`}).join(''):'<p class="muted">Belum ada tugas untuk kelas ini.</p>'}
function renderSubs(){const el=$('#submissionList');if(!el)return;const a=subs.filter(s=>student?s.username===u.username:true);el.innerHTML=a.length?a.map(s=>{const t=tasks.find(x=>x.id===s.taskId),who=users.find(x=>x.username===s.username);return `<div class="manage-item"><div><b>${esc(t?.title||'Tugas dihapus')}</b><br><small>${esc(who?.name||s.username)} · ${esc(s.fileName)} · ${esc(s.date)}</small></div><div class="manage-actions"><a class="small-btn" href="${s.dataUrl}" download="${esc(s.fileName)}">Unduh</a>${!student?`<button class="delete-btn" data-sub-delete="${s.id}">Hapus</button>`:''}</div></div>`}).join(''):'<p class="muted">Belum ada jawaban yang dikumpulkan.</p>'}
renderDocs();
renderUsers();
if (staff) renderLessons();
renderTasks();
renderSubs();

// Editor halaman hanya ditampilkan untuk Admin
if(admin&&$('#pageEditor')){
 const select = $('#pageSelect');
const editor = $('#pageEditor');
const message = $('#pageEditorMessage');

async function loadPage() {
  const key = select.value;
  message.textContent = 'Memuat halaman...';

  const { data, error } = await window.supabaseClient
    .from('page_contents')
    .select('page_name,title,content,is_published')
    .eq('page_name', key)
    .maybeSingle();

  if (error) {
    message.textContent = 'Gagal memuat halaman: ' + error.message;
    return;
  }

  editor.innerHTML = data?.content || PAGE_DEFAULTS[key] || '<p>Mulai menulis isi halaman.</p>';
  message.textContent = data ? 'Isi halaman berhasil dimuat.' : 'Menggunakan isi halaman awal.';
}

select.addEventListener('change', loadPage);

$('#savePageContent').addEventListener('click', async () => {
  const key = select.value;
  message.textContent = 'Menyimpan...';

  const { error } = await window.supabaseClient
    .from('page_contents')
    .upsert({
      page_name: key,
      title: PAGE_LABELS[key],
      content: editor.innerHTML,
      is_published: true,
      updated_at: new Date().toISOString()
    }, { onConflict: 'page_name' });

  if (error) {
    message.textContent = 'Gagal menyimpan: ' + error.message;
    return;
  }

  message.textContent = 'Halaman ' + PAGE_LABELS[key] + ' berhasil disimpan ke Supabase.';
});

$('#resetPageContent').addEventListener('click', async () => {
  const key = select.value;

  if (!confirm('Kembalikan halaman ini ke isi awal?')) return;

  editor.innerHTML = PAGE_DEFAULTS[key] || '<p>Mulai menulis isi halaman.</p>';

  const { error } = await window.supabaseClient
    .from('page_contents')
    .upsert({
      page_name: key,
      title: PAGE_LABELS[key],
      content: editor.innerHTML,
      is_published: true,
      updated_at: new Date().toISOString()
    }, { onConflict: 'page_name' });

  message.textContent = error
    ? 'Gagal memulihkan: ' + error.message
    : 'Isi awal berhasil dipulihkan.';
});

$$('#pagesPanel [data-format]').forEach(b => {
  b.addEventListener('click', () => {
    editor.focus();
    document.execCommand(b.dataset.format, false, null);
  });
});

$('#addPageImage').addEventListener('click', () => $('#pageImageFile').click());

$('#pageImageFile').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;

  if (!f.type.startsWith('image/')) {
    alert('Pilih file gambar.');
    return;
  }

  if (f.size > 1500000) {
    alert('Ukuran foto maksimal 1,5 MB.');
    e.target.value = '';
    return;
  }

  const r = new FileReader();
  r.onload = () => {
    editor.focus();
    document.execCommand('insertHTML', false,
      `<p><img src="${r.result}" alt="Foto kegiatan madrasah"></p>`
    );
    e.target.value = '';
  };
  r.readAsDataURL(f);
});

loadPage();
}

$('#newRole')?.addEventListener('change',()=>$('#studentGradeWrap')?.classList.toggle('hidden',$('#newRole').value!=='siswa'));
$('#showTaskForm')?.addEventListener('click',()=>$('#taskFormPanel').classList.toggle('hidden'));$('#cancelTask')?.addEventListener('click',()=>{$('#taskForm').reset();$('#taskId').value='';$('#taskFormPanel').classList.add('hidden')});
$('#taskForm')?.addEventListener('submit',e=>{e.preventDefault();const id=$('#taskId').value,obj={id:id||'t'+Date.now(),title:$('#taskTitle').value.trim(),subject:$('#taskSubject').value,grade:$('#taskGrade').value,deadline:$('#taskDeadline').value,description:$('#taskDescription').value.trim(),allowReplace:$('#taskAllowReplace').checked,createdBy:u.username};tasks=id?tasks.map(x=>x.id===id?obj:x):[obj,...tasks];write(K.tasks,tasks);$('#taskForm').reset();$('#taskId').value='';$('#taskFormPanel').classList.add('hidden');$('#taskMessage').textContent='Tugas berhasil disimpan.';renderTasks()});
$('#userForm')?.addEventListener('submit',e=>{e.preventDefault();const old=$('#userOld').value,username=$('#newUsername').value.trim().toLowerCase(),name=$('#newName').value.trim(),password=$('#newPassword').value,roleNew=$('#newRole').value,grade=roleNew==='siswa'?$('#newGrade').value:null;if(users.some(x=>x.username===username&&x.username!==old)){$('#userMessage').textContent='Username sudah digunakan.';return}if(old){users=users.map(x=>x.username===old?{...x,username,name,role:roleNew,grade,password:password||x.password}:x)}else{if(!password){$('#userMessage').textContent='Password wajib diisi untuk akun baru.';return}users.push({username,name,password,role:roleNew,grade,active:true})}write(K.users,users);$('#userForm').reset();$('#userOld').value='';$('#studentGradeWrap').classList.add('hidden');$('#userMessage').textContent='Akun berhasil disimpan.';renderUsers()});
$('#lessonForm')?.addEventListener('submit', async e => {
  e.preventDefault();

  const msg = $('#lessonMessage');
  const id = $('#lessonId').value;
  const category = $('#lessonCategory').value;
  const file = $('#lessonFile').files[0];

  const config = lessonCategories[category];

  if (!config) {
    msg.textContent = 'Kategori materi tidak valid.';
    return;
  }

  if (!id && !file) {
    msg.textContent = 'Silakan pilih file materi.';
    return;
  }

  if (file) {
    const extension = file.name.split('.').pop().toLowerCase();

    if (!config.extensions.includes(extension)) {
      msg.textContent = 'Format file tidak sesuai kategori.';
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      msg.textContent = 'Ukuran file maksimal 50 MB.';
      return;
    }
  }

  msg.textContent = 'Menyimpan materi...';

  let uploadedPath = null;

  try {
    const { data: authData, error: authError } =
      await window.supabaseClient.auth.getUser();

    if (authError || !authData.user) {
      throw new Error('Sesi login tidak ditemukan. Silakan login kembali.');
    }

    const oldItem = window.lessonRows.find(x => String(x.id) === String(id));

    let storagePath = oldItem?.storage_path || null;

    let attachments = Array.isArray(oldItem?.attachments)
      ? oldItem.attachments
      : [];

    if (file) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');

      uploadedPath =
        authData.user.id + '/' + Date.now() + '_' + safeName;

      const { error: uploadError } = await window.supabaseClient
        .storage
        .from('E-Learning')
        .upload(uploadedPath, file, { upsert: false });

      if (uploadError) throw uploadError;

      storagePath = uploadedPath;

      attachments = [{
        name: file.name,
        storage_path: uploadedPath,
        type: file.type || file.name.split('.').pop().toLowerCase()
      }];
    }

    const payload = {
      title: $('#lessonTitle').value.trim(),
      description: $('#lessonDescription').value.trim(),
      subject: $('#lessonSubject').value,
      class_level: $('#lessonGrade').value,
      category,
      file_url: $('#lessonUrl').value.trim() || null,
      storage_path: storagePath,
      attachments,
      is_published: $('#lessonPublish').checked
    };

    let result;

    if (id) {
      result = await window.supabaseClient
        .from('materials')
        .update(payload)
        .eq('id', id);
    } else {
      result = await window.supabaseClient
        .from('materials')
        .insert({
          ...payload,
          created_by: authData.user.id
        });
    }

    if (result.error) throw result.error;

    // Hapus file lama hanya setelah data baru berhasil disimpan.
    if (file && oldItem?.storage_path) {
      await window.supabaseClient
        .storage
        .from('E-Learning')
        .remove([oldItem.storage_path]);
    }

    $('#lessonForm').reset();
    $('#lessonId').value = '';
    $('#lessonCategory').value = category;
    $('#lessonFile').accept = config.accept;
    $('#lessonMessage').textContent = 'Materi berhasil disimpan ke Supabase.';

    setLessonCategory(category);
  } catch (error) {
    // Jika penyimpanan database gagal, bersihkan file baru yang terunggah.
    if (uploadedPath) {
      await window.supabaseClient
        .storage
        .from('E-Learning')
        .remove([uploadedPath]);
    }

    msg.textContent = 'Gagal menyimpan materi: ' + error.message;
  }
});
// Tombol kategori E-Learning
$('#lessonCategoryTabs')?.addEventListener('click', e => {
  const button = e.target.closest('[data-lesson-category]');
  if (!button) return;

  setLessonCategory(button.dataset.lessonCategory);
});

// Tombol batal edit materi
$('#cancelLessonEdit')?.addEventListener('click', () => {
  const category = activeLessonCategory;

  $('#lessonForm').reset();
  $('#lessonId').value = '';
  $('#lessonCategory').value = category;
  $('#lessonMessage').textContent = '';

  setLessonCategory(category);
});
$('#showUpload')?.addEventListener('click',()=>{$('#uploadPanel').classList.toggle('hidden');$('#docEditId').value=''});$('#cancelUpload')?.addEventListener('click',()=>{$('#uploadForm').reset();$('#uploadPanel').classList.add('hidden')});
$('#uploadForm')?.addEventListener('submit', async e => {
  e.preventDefault();

  const id = $('#docEditId').value;
  const cat = $('#docCategory').value;
  const title = $('#docTitle').value.trim();
  const file = $('#docFile').files[0];
  const description = $('#docDescription').value;
  const msg = $('#uploadMessage');

  if (!admin && cat === 'pkkm') {
    msg.textContent = 'Hanya Admin yang dapat mengelola PKKM.';
    return;
  }

  if (file && file.size > 2 * 1024 * 1024) {
    msg.textContent = 'Ukuran file maksimal 2 MB.';
    return;
  }

  // SIMPAN ASESMEN KE SUPABASE
  if (cat === 'asesmen') {
    if (id) {
      msg.textContent = 'Fitur edit Asesmen akan dihubungkan berikutnya.';
      return;
    }

    if (!file) {
      msg.textContent = 'Silakan pilih file dokumen.';
      return;
    }

    msg.textContent = 'Sedang mengunggah dokumen...';

    try {
      await saveAssessmentToSupabase(
        file,
        title,
        description,
        true
      );

      msg.textContent = 'Dokumen Asesmen berhasil disimpan.';

      $('#uploadForm').reset();
      $('#docEditId').value = '';
      $('#uploadPanel').classList.add('hidden');

    } catch (error) {
      console.error(error);
      msg.textContent = 'Gagal menyimpan: ' + error.message;
    }

    return;
  }

  // SIMPAN PKKM DENGAN CARA LAMA
  const save = data => {
    const old = docs.find(d => d.id === id);

    const obj = {
      id: id || 'd' + Date.now(),
      category: cat,
      title,
      description,
      fileName: file?.name || old?.fileName || '',
      dataUrl: data || old?.dataUrl || '',
      date: new Date().toLocaleDateString('id-ID')
    };

    docs = id
      ? docs.map(d => d.id === id ? obj : d)
      : [obj, ...docs];

    write(K.docs, docs);

    $('#uploadForm').reset();
    $('#docEditId').value = '';
    $('#uploadPanel').classList.add('hidden');

    renderDocs();
    publicDocs('pkkm', 'pkkmPublic');
  };

  if (file) {
    const r = new FileReader();
    r.onload = () => save(r.result);
    r.onerror = () => msg.textContent = 'File gagal dibaca.';
    r.readAsDataURL(file);
  } else {
    save('');
  }
});

$('#logoutBtn')?.addEventListener('click',()=>{if(!confirm('Apakah Anda yakin ingin keluar dari akun ini?'))return;localStorage.removeItem(K.session);location.href='login.html'});
dash.addEventListener('submit',e=>{const form=e.target.closest('[data-task-upload]');if(!form)return;e.preventDefault();const task=tasks.find(t=>t.id===form.dataset.taskUpload),file=form.querySelector('input[type=file]').files[0],msg=form.querySelector('.form-message');if(!task||!student)return;if(Date.now()>new Date(task.deadline).getTime()){msg.textContent='Batas pengumpulan sudah lewat.';return}if(!file){msg.textContent='Pilih file jawaban terlebih dahulu.';return}if(file.size>5*1024*1024){msg.textContent='Ukuran file maksimal 5 MB.';return}const existing=subs.find(s=>s.taskId===task.id&&s.username===u.username);if(existing&&!task.allowReplace){msg.textContent='Penggantian jawaban tidak diizinkan.';return}const r=new FileReader();r.onload=()=>{const s={id:existing?.id||'s'+Date.now(),taskId:task.id,username:u.username,fileName:file.name,dataUrl:r.result,date:new Date().toLocaleString('id-ID')};subs=existing?subs.map(x=>x.id===existing.id?s:x):[s,...subs];write(K.subs,subs);renderTasks();renderSubs();activate('tasks')};r.onerror=()=>msg.textContent='File gagal dibaca.';r.readAsDataURL(file)});
// Tombol pengelolaan pada dashboard. Siswa hanya dapat menghapus submission miliknya.

// Penutup blok dashboard
}

// Pengelolaan Edit dan Hapus materi E-Learning melalui Supabase
$('#lessonList')?.addEventListener('click', async e => {
  const button = e.target.closest('button');
  if (!button) return;

  // EDIT MATERI
  if (button.dataset.lessonEdit) {
    const item = window.lessonRows.find(
      x => String(x.id) === button.dataset.lessonEdit
    );

    if (!item) return;

    setLessonCategory(item.category);

    $('#lessonId').value = item.id;
    $('#lessonTitle').value = item.title || '';
    $('#lessonSubject').value = item.subject || 'IPA';
    $('#lessonGrade').value = item.class_level || 'VII';
    $('#lessonDescription').value = item.description || '';
    $('#lessonUrl').value = item.file_url || '';
    $('#lessonPublish').checked = !!item.is_published;

    $('#lessonMessage').textContent =
      'Mode edit. Pilih file baru hanya jika ingin mengganti file lama.';

    $('#lessonForm').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  // HAPUS MATERI
  if (button.dataset.lessonDelete) {
    const item = window.lessonRows.find(
      x => String(x.id) === button.dataset.lessonDelete
    );

    if (!item) return;

    if (!confirm('Yakin ingin menghapus materi ini?')) return;

    button.disabled = true;

    try {
      if (item.storage_path) {
        const { error: storageError } = await window.supabaseClient
          .storage
          .from('E-Learning')
          .remove([item.storage_path]);

        if (storageError) throw storageError;
      }

      const { error } = await window.supabaseClient
        .from('materials')
        .delete()
        .eq('id', item.id);

      if (error) throw error;

      $('#lessonMessage').textContent = 'Materi berhasil dihapus.';
      await renderLessons();

    } catch (error) {
      button.disabled = false;
      alert('Gagal menghapus materi: ' + error.message);
    }
  }
});
const lc = $('#publicLessons');

if (lc) {
  (async () => {
    const params = new URLSearchParams(location.search);
    const subject = params.get('mapel');
    const grade = params.get('kelas');

    const emptyMessage = document.querySelector('.empty-doc');

    if (emptyMessage) emptyMessage.style.display = 'none';

    const title = $('#courseTitle');
    if (title && subject) title.textContent = subject;

    lc.innerHTML = '<p class="muted">Memuat materi pembelajaran...</p>';

    let query = window.supabaseClient
      .from('materials')
      .select('id,title,description,subject,class_level,category,file_url,storage_path,attachments,created_at')
      .eq('is_published', true);

    if (subject) query = query.eq('subject', subject);
    if (grade) query = query.eq('class_level', grade);

    const { data, error } = await query.order(
      'created_at',
      { ascending: false }
    );

    if (error) {
      lc.innerHTML =
        '<p class="form-message">Gagal memuat materi: ' +
        esc(error.message) + '</p>';
      return;
    }

    if (!data || !data.length) {
      lc.innerHTML =
        '<p class="muted">Belum ada materi yang diterbitkan untuk mata pelajaran ini.</p>';
      return;
    }

    const cards = await Promise.all(data.map(async item => {
      let fileLink = '';

      const attachment = Array.isArray(item.attachments)
        ? item.attachments[0]
        : null;

      if (item.storage_path) {
        const { data: signed, error: signedError } =
          await window.supabaseClient
            .storage
            .from('E-Learning')
            .createSignedUrl(item.storage_path, 3600);

        if (!signedError && signed?.signedUrl) {
          fileLink = `
            <a class="small-btn"
              href="${esc(signed.signedUrl)}"
              target="_blank"
              rel="noopener">
              Buka / Unduh Materi
            </a>
          `;
        }
      } else if (item.file_url) {
        fileLink = `
          <a class="small-btn"
            href="${esc(item.file_url)}"
            target="_blank"
            rel="noopener">
            Buka Materi
          </a>
        `;
      }

      return `
        <article class="doc-card">
          <span class="doc-type">
            ${esc(item.subject)} · KELAS ${esc(item.class_level)}
          </span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.description)}</p>
          <small>
            Kategori: ${esc(item.category)}
            ${attachment?.name ? ' · ' + esc(attachment.name) : ''}
          </small>
          ${fileLink || '<p class="muted">File belum tersedia atau tidak dapat diakses.</p>'}
        </article>
      `;
    }));

    lc.innerHTML = cards.join('');
  
// =====================================
// PENYIMPANAN DOKUMEN ASESMEN SUPABASE
// =====================================

async function saveAssessmentToSupabase(file, title, description, publish) {
  const client = window.supabaseClient;

  if (!client) {
    throw new Error('Koneksi Supabase belum tersedia.');
  }

  if (!file) {
    throw new Error('Pilih file dokumen terlebih dahulu.');
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `asesmen/${Date.now()}_${safeName}`;

  // Upload file
  const { error: uploadError } = await client.storage
    .from('E-Learning')
    .upload(storagePath, file);

  if (uploadError) throw uploadError;

  // Simpan informasi dokumen
  const { data, error } = await client
    .from('assessments')
    .insert([{
      title: title,
      description: description,
      file_name: file.name,
      storage_path: storagePath,
      is_published: publish
    }])
    .select()
    .single();

  if (error) {
    await client.storage.from('E-Learning').remove([storagePath]);
    throw error;
  }

  return data;
} 
    })();
}
})();
