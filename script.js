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
"index": "<!-- TES SLIDER BARU -->\n\n    <!-- BANNER UTAMA -->\n    \n<section class=\"hero-slider\">\n\n    <div class=\"hero-slide active\">\n        <div class=\"hero-content\">\n            <span class=\"eyebrow\">PORTAL DIGITAL MADRASAH</span>\n            <h1>Selamat Datang di\n                <em>MTs Unggulan Inayatur Rohman</em>\n            </h1>\n            <p>Mewujudkan generasi berilmu, berakhlak mulia, mandiri, dan berprestasi.</p>\n            <div class=\"hero-actions\">\n                <a href=\"profil.html\" class=\"btn btn-gold\">Jelajahi Madrasah</a>\n                <a href=\"login.html\" class=\"btn btn-light\">Masuk Portal</a>\n            </div>\n        </div>\n    </div>\n\n    <div class=\"hero-slide\">\n        <div class=\"hero-content\">\n            <span class=\"eyebrow\">GENERASI ISLAMI</span>\n            <h1>Membangun Generasi\n                <em>Berakhlak Mulia</em>\n            </h1>\n            <p>Mengembangkan ilmu pengetahuan, karakter, dan nilai-nilai keislaman.</p>\n            <div class=\"hero-actions\">\n                <a href=\"profil.html\" class=\"btn btn-gold\">Kenali Madrasah</a>\n            </div>\n        </div>\n    </div>\n\n    <div class=\"hero-slide\">\n        <div class=\"hero-content\">\n            <span class=\"eyebrow\">MADRASAH BERPRESTASI</span>\n            <h1>Belajar, Berkarya,\n                <em>Meraih Prestasi</em>\n            </h1>\n            <p>Mendorong peserta didik untuk mengembangkan potensi dan bakatnya.</p>\n            <div class=\"hero-actions\">\n                <a href=\"informasi.html\" class=\"btn btn-gold\">Lihat Informasi</a>\n            </div>\n        </div>\n    </div>\n\n    <button class=\"slider-prev\" type=\"button\" aria-label=\"Slide sebelumnya\">❮</button>\n    <button class=\"slider-next\" type=\"button\" aria-label=\"Slide berikutnya\">❯</button>\n\n    <div class=\"slider-dots\">\n        <button class=\"active\" type=\"button\" aria-label=\"Slide 1\"></button>\n        <button type=\"button\" aria-label=\"Slide 2\"></button>\n        <button type=\"button\" aria-label=\"Slide 3\"></button>\n    </div>\n\n</section>\n\n\n    <!-- INFORMASI SINGKAT -->\n    <section class=\"quick-info\">\n        <div>\n            <span>📍</span>\n            <h3>Lokasi Madrasah</h3>\n            <p>Jember, Jawa Timur</p>\n        </div>\n        <div>\n            <span>🎓</span>\n            <h3>Pendidikan Berkualitas</h3>\n            <p>Membentuk generasi berkarakter</p>\n        </div>\n        <div>\n            <span>🌙</span>\n            <h3>Madrasah Islami</h3>\n            <p>Mengutamakan ilmu dan akhlak</p>\n        </div>\n    </section>\n\n    <!-- SAMBUTAN KEPALA MADRASAH -->\n    <section class=\"section welcome-section\" id=\"welcomeSection\">\n <div class=\"section-heading\"><span class=\"eyebrow\">SAMBUTAN</span><h2 id=\"welcomeHeading\">Sambutan Kepala Madrasah</h2></div>\n <div class=\"welcome-content\"><img id=\"welcomeImage\" src=\"assets/logo-madrasah.png\" alt=\"Kepala Madrasah\"><div><h3 id=\"welcomeNamePublic\">Azizatul Khoiriyah, S.Kom</h3><p id=\"welcomeTextPublic\">Selamat datang di website resmi MTs Unggulan Inayatur Rohman. Website ini menjadi sarana informasi, komunikasi, dan publikasi kegiatan madrasah bagi peserta didik, orang tua, guru, serta masyarakat.</p></div></div>\n</section>\n\n    <!-- PROFIL SINGKAT -->\n    <section class=\"section profile-section\">\n        <div class=\"section-heading\">\n            <span class=\"eyebrow\">PROFIL MADRASAH</span>\n            <h2>Mengenal Madrasah Kami</h2>\n            <p>Membangun pendidikan yang unggul dan berlandaskan nilai-nilai Islam.</p>\n        </div>\n\n        <div class=\"profile-content\">\n            <img src=\"assets/gedung-madrasah.jpg\" alt=\"Gedung Madrasah\">\n            <div>\n                <h3>MTs Unggulan Inayatur Rohman</h3>\n                <p>\n                    MTs Unggulan Inayatur Rohman merupakan lembaga\n                    pendidikan Islam yang berkomitmen membentuk\n                    peserta didik yang berilmu, berakhlak mulia,\n                    mandiri, dan berprestasi.\n                </p>\n                <a href=\"profil.html\" class=\"btn btn-gold\">Selengkapnya</a>\n            </div>\n        </div>\n    </section>\n\n    <!-- STATISTIK -->\n    <section class=\"section stats-section\" id=\"statisticsSection\">\n <div class=\"section-heading\"><span class=\"eyebrow\">MADRASAH DALAM ANGKA</span><h2>Informasi Madrasah</h2></div>\n <div class=\"stats-grid\" id=\"homeStatistics\"><p class=\"muted\">Data madrasah akan ditampilkan di sini.</p></div>\n</section>\n\n    <!-- BERITA DAN INFORMASI -->\n    <section class=\"section news-section\" id=\"newsSection\">\n <div class=\"section-heading\"><span class=\"eyebrow\">INFORMASI TERBARU</span><h2>Berita dan Pengumuman</h2><p>Informasi kegiatan dan pengumuman madrasah.</p></div>\n <div class=\"news-grid\" id=\"homeNews\"><p class=\"muted\">Memuat berita dan pengumuman...</p></div>\n <div class=\"center-button\"><a href=\"informasi.html\" class=\"btn btn-gold\">Lihat Informasi</a></div>\n</section>\n\n    <!-- LAYANAN DIGITAL -->\n    <section class=\"section\">\n        <div class=\"section-heading\">\n            <span class=\"eyebrow\">LAYANAN DIGITAL</span>\n            <h2>Jelajahi Layanan Madrasah</h2>\n            <p>Akses layanan pendidikan secara lebih mudah.</p>\n        </div>\n\n        <div class=\"tile-grid\">\n            <a href=\"spmb.html\">SPMB</a><a href=\"elearning.html\" class=\"tile-card\">\n                <span>📚</span>\n                <h3>E-Learning</h3>\n                <p>Materi dan kegiatan pembelajaran.</p>\n            </a>\n\n            <a href=\"asesmen.html\" class=\"tile-card\">\n                <span>📝</span>\n                <h3>Asesmen</h3>\n                <p>Informasi dan layanan asesmen.</p>\n            </a>\n\n            <a href=\"pkkm.html\" class=\"tile-card\">\n                <span>📊</span>\n                <h3>PKKM</h3>\n                <p>Informasi penilaian kinerja kepala madrasah.</p>\n            </a>\n\n            <a href=\"profil.html\" class=\"tile-card\">\n                <span>🏫</span>\n                <h3>Profil Madrasah</h3>\n                <p>Kenali lingkungan dan identitas madrasah.</p>\n            </a>\n\n            <a href=\"visi-misi.html\" class=\"tile-card\">\n                <span>🎯</span>\n                <h3>Visi dan Misi</h3>\n                <p>Arah dan tujuan pendidikan madrasah.</p>\n            </a>\n\n            <a href=\"kontak.html\" class=\"tile-card\">\n                <span>☎️</span>\n                <h3>Hubungi Kami</h3>\n                <p>Informasi kontak madrasah.</p>\n            </a>\n        </div>\n    </section>\n\n    <!-- GALERI -->\n    <section class=\"section gallery-section\" id=\"gallerySection\">\n <div class=\"section-heading\"><span class=\"eyebrow\">GALERI</span><h2>Dokumentasi Kegiatan Madrasah</h2></div>\n <div class=\"gallery-grid\" id=\"homeGallery\"><p class=\"muted\">Dokumentasi kegiatan akan ditampilkan di sini.</p></div>\n</section>\n\n<section class=\"section spmb-banner\"><div><span class=\"eyebrow\">PENERIMAAN MURID BARU</span><h2>Informasi SPMB</h2><p>Ketahui informasi penerimaan murid baru MTs Unggulan Inayatur Rohman.</p></div><a class=\"btn btn-primary\" href=\"spmb.html\">Lihat Informasi SPMB</a></section>", "profil": "<section class=\"page-hero\"><span class=\"eyebrow\">TENTANG KAMI</span><h1>Profil Madrasah</h1><p>Mengenal lebih dekat MTs Unggulan Inayatur Rohman.</p></section><section class=\"section\"><div class=\"profile-grid\"><div class=\"profile-visual\"><img src=\"assets/logo-madrasah.png\" alt=\"Logo resmi madrasah\"><span>MTs UNGGULAN INAYATUR ROHMAN</span></div><div class=\"profile-copy\"><h2>Pendidikan berkualitas dengan nilai keislaman</h2><p>MTs Unggulan Inayatur Rohman merupakan lembaga pendidikan Islam yang berkomitmen mendampingi peserta didik untuk mengembangkan pengetahuan, keterampilan, karakter, dan akhlak mulia.</p><p>Website ini menjadi pusat informasi madrasah serta layanan dokumen dan pembelajaran digital.</p><a href=\"visi-misi.html\" class=\"text-link\">Lihat visi dan misi →</a></div></div></section>", "visi-misi": "<section class=\"page-hero\"><span class=\"eyebrow\">ARAH PENDIDIKAN</span><h1>Visi dan Misi</h1><p>Arah dan tujuan pendidikan madrasah.</p></section><section class=\"section soft-section\"><div class=\"vision-card\"><span class=\"card-kicker\">VISI MADRASAH</span><h2>Menjadi madrasah unggul dalam prestasi, berakhlak mulia, berilmu pengetahuan, dan berlandaskan nilai-nilai Islam.</h2></div><div class=\"mission-grid\"><article class=\"info-card\"><span class=\"number\">01</span><p>Menyelenggarakan pendidikan yang berkualitas dan berorientasi pada perkembangan peserta didik.</p></article><article class=\"info-card\"><span class=\"number\">02</span><p>Membentuk peserta didik yang beriman, bertakwa, dan berakhlak mulia.</p></article><article class=\"info-card\"><span class=\"number\">03</span><p>Meningkatkan prestasi akademik dan nonakademik.</p></article><article class=\"info-card\"><span class=\"number\">04</span><p>Mengembangkan kreativitas, kemandirian, dan keterampilan peserta didik.</p></article></div><p class=\"note\">Catatan: rumusan visi dan misi ini masih berupa contoh awal. Sesuaikan dengan dokumen resmi madrasah.</p></section>", "kelembagaan": "<section class=\"page-hero\"><span class=\"eyebrow\">TATA KELOLA</span><h1>Kelembagaan</h1><p>Informasi struktur dan unsur organisasi madrasah.</p></section><section class=\"section\"><div class=\"institution-grid\"><article class=\"institution-card\"><span>01</span><h3>Kepala Madrasah</h3><p>Azizatul Khoiriyah, S.Kom</p></article><article class=\"institution-card\"><span>02</span><h3>Wakil Kepala Madrasah</h3><p>Bidang kurikulum dan bidang lainnya</p></article><article class=\"institution-card\"><span>03</span><h3>Tenaga Pendidik</h3><p>Guru mata pelajaran dan wali kelas</p></article><article class=\"institution-card\"><span>04</span><h3>Tata Usaha</h3><p>Administrasi dan layanan madrasah</p></article><article class=\"institution-card\"><span>05</span><h3>Komite Madrasah</h3><p>Mitra madrasah dalam mendukung pendidikan</p></article></div><p class=\"note\">Lengkapi nama dan susunan jabatan berdasarkan struktur organisasi resmi.</p></section>", "asesmen": "<section class=\"page-hero\"><span class=\"eyebrow\">EVALUASI PEMBELAJARAN</span><h1>Asesmen</h1><p>Informasi dan arsip dokumen penilaian pembelajaran.</p></section><section class=\"section\"><div class=\"document-intro\"><div><h2>Pusat Dokumen Asesmen</h2><p>Daftar dokumen yang dipublikasikan. Admin dan guru dapat mengelola dokumen setelah login.</p></div><a class=\"btn btn-primary\" href=\"login.html\">Login untuk mengelola</a></div><div class=\"document-grid\" id=\"assessmentPublic\"></div></section>", "informasi": "<section class=\"page-hero\"><span class=\"eyebrow\">KABAR MADRASAH</span><h1>Informasi dan Pengumuman</h1><p>Informasi terbaru dan kegiatan madrasah.</p></section><section class=\"section\"><div class=\"news-grid\" id=\"newsPublic\"><p class=\"muted\">Memuat berita dan pengumuman...</p></div></section>", "spmb": "<section class=\"page-hero\"><span class=\"eyebrow\">PENERIMAAN MURID BARU</span><h1>SPMB MTs Unggulan Inayatur Rohman</h1><p>Informasi penerimaan murid baru.</p></section><section class=\"section\"><div id=\"spmbPublic\"><p class=\"muted\">Memuat informasi pendaftaran...</p></div></section>", "kontak": "<section class=\"page-hero\"><span class=\"eyebrow\">HUBUNGI KAMI</span><h1>Kontak Madrasah</h1><p>Informasi MTs Unggulan Inayatur Rohman.</p></section><section class=\"section contact-section\"><div><h2>MTs Unggulan Inayatur Rohman</h2><p>Jember, Jawa Timur</p><p>Silakan hubungi pihak madrasah untuk informasi lebih lanjut.</p></div><div class=\"contact-box\"><b>Informasi Madrasah</b><p>Alamat: Jember</p><p>Kontak: tambahkan nomor resmi madrasah</p><p>Email: tambahkan email resmi madrasah</p></div></section>"};
const PAGE_LABELS={"index":"Beranda","profil":"Profil","visi-misi":"Visi & Misi","kelembagaan":"Kelembagaan","asesmen":"Asesmen","informasi":"Informasi","kontak":"Kontak","spmb":"SPMB"};

function ensureHomepageSections(){
 const main=$('#sitePageMain');if(!main)return;
 let welcome=main.querySelector('#welcomeSection')||main.querySelector('.welcome-section');
 if(welcome){welcome.id='welcomeSection';const h=welcome.querySelector('h2');if(h)h.id='welcomeHeading';const img=welcome.querySelector('img');if(img)img.id='welcomeImage';const heading=welcome.querySelector('h3');if(heading)heading.id='welcomeNamePublic';const paragraph=welcome.querySelector('p');if(paragraph)paragraph.id='welcomeTextPublic';}
 let stats=main.querySelector('#statisticsSection')||main.querySelector('.stats-section');if(stats){stats.id='statisticsSection';const grid=stats.querySelector('.stats-grid');if(grid)grid.id='homeStatistics';}
 let news=main.querySelector('#newsSection')||main.querySelector('.news-section');if(news){news.id='newsSection';const grid=news.querySelector('.news-grid');if(grid)grid.id='homeNews';}
 let gallery=main.querySelector('#gallerySection')||main.querySelector('.gallery-section');if(gallery){gallery.id='gallerySection';const grid=gallery.querySelector('.gallery-grid');if(grid)grid.id='homeGallery';}
 const template=document.createElement('template');template.innerHTML=PAGE_DEFAULTS.index;
 ['welcomeSection','statisticsSection','newsSection','gallerySection'].forEach(id=>{if(!main.querySelector('#'+id)){const node=template.content.querySelector('#'+id);if(node)main.append(node.cloneNode(true));}});
 if(!main.querySelector('.spmb-banner')){const banner=template.content.querySelector('.spmb-banner');if(banner)main.append(banner.cloneNode(true));}
}

(async()=>{const main=$('#sitePageMain');if(!main||!window.supabaseClient)return;const file=location.pathname.split('/').pop()||'index.html';const key=file.replace(/\.html?$/i,'')||'index';const {data,error}=await window.supabaseClient.from('page_contents').select('content,is_published').eq('page_name',key).maybeSingle();if(!error&&data?.is_published&&data.content)main.innerHTML=data.content;if(key==='index')ensureHomepageSections();
 if(key==='informasi'&&!main.querySelector('#newsPublic')){const el=document.createElement('div');el.id='newsPublic';el.className='news-grid';main.append(el);}
 if(key==='spmb'&&!main.querySelector('#spmbPublic')){const el=document.createElement('div');el.id='spmbPublic';el.className='spmb-detail';main.append(el);}
 if(typeof renderHomeDynamic==='function')renderHomeDynamic();})();

const pageKey=document.body.dataset.protectedPage;
if(pageKey){const logged=current();if(!logged){write(K.session,null);location.replace('login.html?next='+encodeURIComponent(pageKey+'.html'));return;}const savedPages=read('mtsir_site_pages_v1',{});const main=$('#sitePageMain');if(main&&savedPages[pageKey])main.innerHTML=savedPages[pageKey];
  const hdrLogin=$('.header-login');if(hdrLogin){hdrLogin.textContent=logged.name+' · '+logged.role.toUpperCase();hdrLogin.href='dashboard.html';}
  const nav=$('#mainNav');if(nav&&!nav.querySelector('[data-portal-logout]')){const a=document.createElement('a');a.href='dashboard.html';a.textContent='Dashboard';nav.append(a);}
}
function publicDocs(cat,id){const el=$('#'+id);if(!el)return;const a=docs.filter(d=>d.category===cat);el.innerHTML=a.length?a.map(d=>`<article class="doc-card"><span class="doc-type">${cat.toUpperCase()}</span><h4>${esc(d.title)}</h4><p>${esc(d.description)}</p><small>${esc(d.fileName||'Tanpa lampiran')} · ${esc(d.date)}</small>${d.dataUrl?`<p><a class="small-btn" href="${d.dataUrl}" download="${esc(d.fileName)}">Unduh</a></p>`:''}</article>`).join(''):'<p class="muted">Belum ada dokumen.</p>'}
publicDocs('pkkm','pkkmPublic');
async function loadPublicAssessments(){const el=$('#assessmentPublic');if(!el)return;el.innerHTML='<p class="muted">Memuat dokumen asesmen...</p>';const c=window.supabaseClient;if(!c){el.innerHTML='<p class="form-message">Koneksi database belum tersedia.</p>';return;}const {data,error}=await c.from('assessments').select('id,title,description,file_name,storage_path,created_at,is_published').eq('is_published',true).order('created_at',{ascending:false});if(error){el.innerHTML=`<p class="form-message">Gagal memuat dokumen: ${esc(error.message)}</p>`;return;}if(!data?.length){el.innerHTML='<p class="muted">Belum ada dokumen asesmen yang diterbitkan.</p>';return;}el.innerHTML=(await Promise.all(data.map(async x=>{let url='';if(x.storage_path){const signed=await c.storage.from('dokumen-asesmen').createSignedUrl(x.storage_path,3600);url=signed.error?'':signed.data?.signedUrl||'';}return `<article class="doc-card"><span class="doc-type">ASESMEN</span><h4>${esc(x.title)}</h4><p>${esc(x.description||'')}</p><small>${esc(x.file_name||'Dokumen')}</small>${url?`<p><a class="small-btn" href="${esc(url)}" target="_blank" rel="noopener">Buka / Unduh Dokumen</a></p>`:''}</article>`}))).join('')}
loadPublicAssessments();
async function saveAssessmentToSupabase(file,title,description,publish,existingId=null){const c=window.supabaseClient;if(!c)throw new Error('Koneksi Supabase belum tersedia.');const {data:auth,error:authError}=await c.auth.getUser();if(authError||!auth.user)throw new Error('Sesi login tidak ditemukan. Silakan login kembali.');let storagePath=null;if(file){const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');storagePath=`${auth.user.id}/${Date.now()}_${safe}`;const {error}=await c.storage.from('dokumen-asesmen').upload(storagePath,file,{upsert:false});if(error)throw error;}const payload={title,description,is_published:publish,created_by:auth.user.id};if(file){payload.file_name=file.name;payload.storage_path=storagePath;}const result=existingId?await c.from('assessments').update(payload).eq('id',existingId).select().single():await c.from('assessments').insert(payload).select().single();if(result.error){if(storagePath)await c.storage.from('dokumen-asesmen').remove([storagePath]);throw result.error;}return result.data;}

async function renderHomeDynamic(){
 const c=window.supabaseClient;if(!c)return;
 const welcomeEl=$('#welcomeTextPublic');
 if(welcomeEl){const {data}=await c.from('site_settings').select('setting_value').eq('setting_key','welcome').maybeSingle();const w=data?.setting_value||{};if($('#welcomeNamePublic'))$('#welcomeNamePublic').textContent=w.name||'Kepala Madrasah';if($('#welcomeHeading'))$('#welcomeHeading').textContent=w.title||'Sambutan Kepala Madrasah';welcomeEl.textContent=w.message||welcomeEl.textContent;if(w.image_url&&$('#welcomeImage'))$('#welcomeImage').src=w.image_url;}
 const statsEl=$('#homeStatistics');if(statsEl){const {data,error}=await c.from('school_statistics').select('*').order('sort_order');if(!error&&data?.length)statsEl.innerHTML=data.map(x=>`<article class="stat-card"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></article>`).join('');}
 const newsTargets=[$('#homeNews'),$('#newsPublic')].filter(Boolean);
 for(const el of newsTargets){const {data,error}=await c.from('news_posts').select('*').eq('is_published',true).order('created_at',{ascending:false}).limit(el.id==='homeNews'?3:30);if(error)continue;el.innerHTML=data?.length?data.map(x=>`<article class="news-card">${x.image_url?`<img src="${esc(x.image_url)}" alt="${esc(x.title)}">`:''}<div><small>BERITA MADRASAH</small><h3>${esc(x.title)}</h3><p>${esc(x.summary||x.body||'')}</p></div></article>`).join(''):'<p class="muted">Belum ada berita atau pengumuman.</p>';}
 const galleryEl=$('#homeGallery');if(galleryEl){const {data,error}=await c.from('gallery_items').select('*').order('created_at',{ascending:false}).limit(8);if(!error)galleryEl.innerHTML=data?.length?data.map(x=>`<figure class="gallery-item"><img src="${esc(x.image_url)}" alt="${esc(x.title)}"><figcaption>${esc(x.title)}</figcaption></figure>`).join(''):'<p class="muted">Belum ada dokumentasi kegiatan.</p>';}
 const spmbEl=$('#spmbPublic');if(spmbEl){const {data}=await c.from('spmb_info').select('*').eq('id',1).maybeSingle();if(data)spmbEl.innerHTML=`<article class="spmb-detail"><h2>${esc(data.title)}</h2><p>${esc(data.description||'')}</p><p><b>Periode pendaftaran:</b> ${esc(data.registration_period||'-')}</p><h3>Persyaratan</h3><p>${esc(data.requirements||'-').replace(/\n/g,'<br>')}</p><p><b>Kontak:</b> ${esc(data.contact||'-')}</p><p><b>Status:</b> ${data.is_open?'Pendaftaran sedang dibuka':'Informasi pendaftaran'}</p></article>`;}
}


const login = $('#loginForm');

if (login) {
    login.addEventListener('submit', async (e) => {
        e.preventDefault();

        const rawIdentity = $('#username').value.trim();
        const identity = rawIdentity.includes('@') ? rawIdentity : `${rawIdentity.toLowerCase()}@akun.mtsir.sch.id`;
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
                    .select('id, username, full_name, role, grade')
                    .eq('id', data.user.id)
                    .single();

            if (profileError || !profile) {
                await window.supabaseClient.auth.signOut();
                throw new Error('Profil pengguna tidak ditemukan.');
            }

            // Menyesuaikan data sesi dengan dashboard lama
            const user = {
                username: profile.username || data.user.email,
                name: profile.full_name,
                role: profile.role,
                grade: profile.grade || null,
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
                name: user.name,
                grade: user.grade,
                userId: data.user.id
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
if(!admin){$$('[data-admin-only]').forEach(x=>x.classList.add('hidden'))}if(student){$$('[data-staff-only]').forEach(x=>x.classList.add('hidden'));$('#taskPanelTitle').textContent='Tugas untuk Kelas '+(u.grade||'belum diatur');$('#taskPanelHint').textContent='Pilih tugas dan unggah jawaban sebelum batas waktu.';$('#submissionTitle').textContent='Jawaban Saya';$('#submissionHint').textContent='Kamu hanya dapat melihat dan mengelola jawaban milikmu sendiri.'}else{$('#showTaskForm')?.classList.remove('hidden');$('#taskPanelTitle').textContent='Pengelolaan Tugas';$('#taskPanelHint').textContent='Admin dan guru dapat membuat tugas untuk kelas VII, VIII, atau IX.';$('#submissionTitle').textContent='Pengumpulan Jawaban Siswa';$('#submissionHint').textContent='Guru dan Admin dapat memantau jawaban yang dikumpulkan siswa.'}
function renderDocs(){const el=$('#pkkmManage');if(el){const a=docs.filter(d=>d.category==='pkkm');el.innerHTML=a.length?a.map(d=>`<div class="manage-item"><div><b>${esc(d.title)}</b><br><small>${esc(d.fileName||'Tanpa lampiran')} · ${esc(d.date)}</small></div><div class="manage-actions"><button class="small-btn" data-edit-doc="${d.id}">Edit</button><button class="delete-btn" data-delete-doc="${d.id}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada dokumen.</p>';}loadAssessmentManage();}
async function loadAssessmentManage(){const el=$('#assessmentManage');if(!el)return;el.innerHTML='<p class="muted">Memuat dokumen asesmen...</p>';const {data,error}=await window.supabaseClient.from('assessments').select('*').order('created_at',{ascending:false});if(error){el.innerHTML=`<p class="form-message">Gagal memuat: ${esc(error.message)}</p>`;return;}window.assessmentRows=data||[];el.innerHTML=window.assessmentRows.length?window.assessmentRows.map(d=>`<div class="manage-item"><div><b>${esc(d.title)}</b><br><small>${esc(d.file_name||'Tanpa lampiran')} · ${d.is_published?'Terbit':'Draft'}</small></div><div class="manage-actions"><button type="button" class="small-btn" data-assessment-edit="${esc(d.id)}">Edit</button>${admin?`<button type="button" class="delete-btn" data-assessment-delete="${esc(d.id)}">Hapus</button>`:'' }</div></div>`).join(''):'<p class="muted">Belum ada dokumen asesmen.</p>';}
async function renderUsers(){const el=$('#userList');if(!el)return;el.innerHTML='<p class="muted">Memuat akun dari Supabase...</p>';const {data,error}=await window.supabaseClient.from('profiles').select('id,username,full_name,role,grade').in('role',['guru','siswa']).order('full_name');if(error){el.innerHTML=`<p class="form-message">Gagal memuat akun: ${esc(error.message)}</p>`;return;}const rows=data||[];el.innerHTML=rows.map(x=>`<div class="manage-item"><div><b>${esc(x.full_name||'Tanpa nama')}</b><br><small>${esc(x.username||'')} · ${String(x.role||'').toUpperCase()} ${x.grade?'· Kelas '+esc(x.grade):''} · Terdaftar di Supabase</small></div></div>`).join('')||'<p>Belum ada akun guru/siswa.</p>'}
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
async function renderTasks(){const el=$('#taskList');if(!el)return;el.innerHTML='<p class="muted">Memuat tugas...</p>';const {data,error}=await window.supabaseClient.from('school_tasks').select('*').order('created_at',{ascending:false});if(error){el.innerHTML=`<p class="form-message">Gagal memuat tugas: ${esc(error.message)}</p>`;return;}tasks=(data||[]).map(t=>({id:t.id,title:t.title,subject:t.subject,grade:t.grade,deadline:t.deadline,description:t.description,allowReplace:t.allow_replace,createdBy:t.created_by}));const list=tasks.filter(t=>!student||String(t.grade)===String(u.grade));if(!list.length){el.innerHTML='<p class="muted">Belum ada tugas untuk kelas ini.</p>';return;}const cards=await Promise.all(list.map(async t=>{const own=subs.find(x=>x.taskId===t.id&&x.userId===session()?.userId);const closed=Date.now()>new Date(t.deadline).getTime();let link='';if(own?.storagePath){const {data:signed}=await window.supabaseClient.storage.from('pengumpulan-tugas').createSignedUrl(own.storagePath,3600);if(signed?.signedUrl)link=`<a class="small-btn" href="${esc(signed.signedUrl)}" target="_blank" rel="noopener">Lihat jawaban</a>`;}return `<article class="doc-card"><span class="doc-type">${esc(t.subject)} · KELAS ${esc(t.grade)}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p><p><b>Batas:</b> ${esc(new Date(t.deadline).toLocaleString('id-ID'))}</p>${student?`<p><b>Status:</b> ${own?'Sudah dikumpulkan':'Belum dikumpulkan'}${closed?' · Waktu habis':''}</p>${own?`<p>${link} ${!closed&&t.allowReplace?`<button type="button" class="delete-btn" data-sub-delete="${esc(own.id)}">Hapus jawaban</button>`:''}</p>`:''}${!closed&&(!own||t.allowReplace)?`<form class="student-upload" data-task-upload="${esc(t.id)}"><label>Unggah jawaban (PDF, Word, atau gambar; maks. 5 MB)</label><input type="file" name="answer" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" required><button class="btn btn-primary" type="submit">${own?'Ganti Jawaban':'Kirim Jawaban'}</button><p class="form-message"></p></form>`:''}`:`<p><b>Pengumpulan:</b> ${subs.filter(x=>x.taskId===t.id).length} jawaban</p><div class="manage-actions"><button class="small-btn" data-task-edit="${esc(t.id)}">Edit</button><button class="delete-btn" data-task-delete="${esc(t.id)}">Hapus</button></div>`}</article>`}));el.innerHTML=cards.join('')}
async function renderSubs(){const el=$('#submissionList');if(!el)return;el.innerHTML='<p class="muted">Memuat jawaban siswa...</p>';const {data,error}=await window.supabaseClient.from('task_submissions').select('*').order('submitted_at',{ascending:false});if(error){el.innerHTML=`<p class="form-message">Gagal memuat pengumpulan: ${esc(error.message)}</p>`;return;}subs=(data||[]).map(x=>({id:x.id,taskId:x.task_id,userId:x.student_id,username:x.student_email||x.student_id,fileName:x.file_name,storagePath:x.storage_path,date:x.submitted_at}));const list=subs.filter(x=>student?x.userId===session()?.userId:true);const rows=await Promise.all(list.map(async x=>{const task=tasks.find(t=>t.id===x.taskId);const {data:signed}=await window.supabaseClient.storage.from('pengumpulan-tugas').createSignedUrl(x.storagePath,3600);return `<div class="manage-item"><div><b>${esc(task?.title||'Tugas dihapus')}</b><br><small>${esc(x.username)} · ${esc(x.fileName)} · ${esc(x.date?new Date(x.date).toLocaleString('id-ID'):'')}</small></div><div class="manage-actions">${signed?.signedUrl?`<a class="small-btn" href="${esc(signed.signedUrl)}" target="_blank" rel="noopener">Unduh</a>`:''}${!student?`<button class="delete-btn" data-sub-delete="${esc(x.id)}">Hapus</button>`:''}</div></div>`}));el.innerHTML=rows.length?rows.join(''):'<p class="muted">Belum ada jawaban yang dikumpulkan.</p>'}
async function loadTaskData(){await renderTasks();await renderSubs();await renderTasks()}
renderDocs();
renderUsers();
if (staff) renderLessons();
loadTaskData();

// Editor halaman hanya ditampilkan untuk Admin

if (admin && $('#pageEditor')) {
  const select = $('#pageSelect');
  const editor = $('#pageEditor');
  const message = $('#pageEditorMessage');
  const fileInput = $('#pageImageFile');
  const imageButton = $('#addPageImage');

  const bucket = 'foto-madrasah';

  async function loadPage() {
    const key = select.value;
    message.textContent = 'Memuat halaman...';

    const { data, error } = await window.supabaseClient
      .from('page_contents')
      .select('page_name,title,content,image_url,is_published')
      .eq('page_name', key)
      .maybeSingle();

    if (error) {
      message.textContent = 'Gagal memuat halaman: ' + error.message;
      return;
    }

    editor.innerHTML =
      data?.content ||
      PAGE_DEFAULTS[key] ||
      '<p>Mulai menulis isi halaman.</p>';

    message.textContent = data
      ? 'Isi halaman berhasil dimuat.'
      : 'Menggunakan isi halaman awal.';
  }

  select.addEventListener('change', loadPage);

  // Membuka pilihan foto
  imageButton.addEventListener('click', () => {
    fileInput.click();
  });

  // Mengunggah foto ke Supabase Storage
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar.');
      fileInput.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran foto maksimal 5 MB.');
      fileInput.value = '';
      return;
    }

    message.textContent = 'Mengunggah foto...';

    const extension = file.name.split('.').pop().toLowerCase();
    const fileName =
      select.value + '/' + Date.now() + '.' + extension;

    const { error: uploadError } =
      await window.supabaseClient.storage
        .from(bucket)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

    if (uploadError) {
      message.textContent =
        'Gagal mengunggah foto: ' + uploadError.message;
      fileInput.value = '';
      return;
    }

    const { data } = window.supabaseClient.storage
      .from(bucket)
      .getPublicUrl(fileName);

    const imageUrl = data.publicUrl;

    editor.focus();
    document.execCommand(
      'insertHTML',
      false,
      `<p><img src="${imageUrl}" alt="Foto kegiatan madrasah" style="max-width:100%;height:auto;"></p>`
    );

    message.textContent = 'Foto berhasil diunggah dan ditambahkan ke editor.';
    fileInput.value = '';
  });

  // Menyimpan isi halaman
  $('#savePageContent').addEventListener('click', async () => {
    const key = select.value;
    message.textContent = 'Menyimpan halaman...';

    const { error } = await window.supabaseClient
      .from('page_contents')
      .upsert({
        page_name: key,
        title: PAGE_LABELS[key],
        content: editor.innerHTML,
        is_published: true,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'page_name'
      });

    if (error) {
      message.textContent =
        'Gagal menyimpan: ' + error.message;
      return;
    }

    message.textContent =
      'Halaman ' + PAGE_LABELS[key] +
      ' berhasil disimpan dan diterbitkan.';
  });

  // Mengembalikan isi awal
  $('#resetPageContent').addEventListener('click', async () => {
    const key = select.value;

    if (!confirm('Kembalikan halaman ini ke isi awal?')) {
      return;
    }

    editor.innerHTML =
      PAGE_DEFAULTS[key] ||
      '<p>Mulai menulis isi halaman.</p>';

    message.textContent = 'Menyimpan isi awal...';

    const { error } = await window.supabaseClient
      .from('page_contents')
      .upsert({
        page_name: key,
        title: PAGE_LABELS[key],
        content: editor.innerHTML,
        is_published: true,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'page_name'
      });

    message.textContent = error
      ? 'Gagal memulihkan: ' + error.message
      : 'Isi awal berhasil dipulihkan.';
  });
  // Format teks
  $$('#pagesPanel [data-format]').forEach(button => {
    button.addEventListener('click', () => {
      editor.focus();
      document.execCommand(
      button.dataset.format,
        false,
        null
      );
    });
  });

  loadPage();
}
$('#newRole')?.addEventListener('change',()=>$('#studentGradeWrap')?.classList.toggle('hidden',$('#newRole').value!=='siswa'));
$('#showTaskForm')?.addEventListener('click',()=>$('#taskFormPanel').classList.toggle('hidden'));$('#cancelTask')?.addEventListener('click',()=>{$('#taskForm').reset();$('#taskId').value='';$('#taskFormPanel').classList.add('hidden')});
$('#taskForm')?.addEventListener('submit',async e=>{e.preventDefault();const msg=$('#taskMessage');msg.textContent='Menyimpan tugas...';const id=$('#taskId').value;const payload={title:$('#taskTitle').value.trim(),subject:$('#taskSubject').value,grade:$('#taskGrade').value,deadline:new Date($('#taskDeadline').value).toISOString(),description:$('#taskDescription').value.trim(),allow_replace:$('#taskAllowReplace').checked};let result;if(id)result=await window.supabaseClient.from('school_tasks').update(payload).eq('id',id);else{const {data,error}=await window.supabaseClient.auth.getUser();if(error||!data.user){msg.textContent='Sesi login tidak ditemukan.';return;}payload.created_by=data.user.id;result=await window.supabaseClient.from('school_tasks').insert(payload);}if(result.error){msg.textContent='Gagal menyimpan tugas: '+result.error.message;return;}$('#taskForm').reset();$('#taskId').value='';$('#taskFormPanel').classList.add('hidden');msg.textContent='Tugas berhasil disimpan.';await loadTaskData();});
$('#userForm')?.addEventListener('submit',async e=>{e.preventDefault();const msg=$('#userMessage');const username=$('#newUsername').value.trim().toLowerCase(),name=$('#newName').value.trim(),password=$('#newPassword').value,roleNew=$('#newRole').value,grade=roleNew==='siswa'?$('#newGrade').value:null;if(!/^[a-z0-9._-]{3,30}$/.test(username)){msg.textContent='Username harus 3–30 karakter dan hanya boleh berisi huruf kecil, angka, titik, garis bawah, atau tanda hubung.';return;}if(!password||password.length<8){msg.textContent='Kata sandi wajib diisi minimal 8 karakter.';return;}if(roleNew==='siswa'&&!['VII','VIII','IX'].includes(grade)){msg.textContent='Pilih kelas siswa yang benar.';return;}const button=$('#userForm button[type=submit]');button.disabled=true;msg.textContent='Membuat akun di Supabase Authentication...';try{const {data,error}=await window.supabaseClient.functions.invoke('admin-create-user',{body:{username,name,password,role:roleNew,grade}});if(error)throw error;if(!data?.success)throw new Error(data?.error||'Akun tidak berhasil dibuat.');$('#userForm').reset();$('#userOld').value='';$('#studentGradeWrap').classList.add('hidden');msg.textContent=`Akun ${username} berhasil dibuat di Supabase. Login siswa menggunakan username dan kata sandi yang diberikan admin.`;await renderUsers();}catch(err){let detail=err?.message||'Periksa koneksi dan konfigurasi fungsi backend.';try{const response=err?.context;if(response&&typeof response.clone==='function'){const body=await response.clone().json();if(body?.error)detail=body.error;}}catch(_parseError){}msg.textContent='Gagal membuat akun: '+detail;}finally{button.disabled=false;}});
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

  // Admin dan guru dapat mengelola dokumen PKKM melalui Supabase.

  if (file && file.size > 2 * 1024 * 1024) {
    msg.textContent = 'Ukuran file maksimal 2 MB.';
    return;
  }

  // Asesmen memakai tabel dan bucket khusus, tidak menggunakan bucket E-Learning.
  if(cat==='asesmen'){
    if(!id&&!file){msg.textContent='Silakan pilih file dokumen.';return;}
    msg.textContent='Sedang menyimpan dokumen asesmen...';
    try{await saveAssessmentToSupabase(file,title,description,true,id||null);msg.textContent='Dokumen Asesmen berhasil disimpan dan diterbitkan.';$('#uploadForm').reset();$('#docEditId').value='';$('#docFile').required=true;$('#uploadPanel').classList.add('hidden');await loadAssessmentManage();await loadPublicAssessments();}
    catch(error){console.error(error);msg.textContent='Gagal menyimpan: '+error.message;}
    return;
  }

  // PKKM disimpan permanen ke Supabase Storage dan tabel pkkm_documents.
  if (cat === 'pkkm') {
    if (!id && !file) { msg.textContent = 'Silakan pilih file dokumen.'; return; }
    msg.textContent = 'Sedang menyimpan dokumen PKKM...';
    try {
      if (typeof window.__savePkkmDocument !== 'function') throw new Error('Modul penyimpanan PKKM belum siap. Muat ulang halaman.');
      await window.__savePkkmDocument({id, title, description, file});
      msg.textContent = 'Dokumen PKKM berhasil disimpan dan diterbitkan.';
      $('#uploadForm').reset(); $('#docEditId').value = ''; $('#docFile').required = true;
      $('#uploadPanel').classList.add('hidden');
    } catch (error) { msg.textContent = 'Gagal menyimpan PKKM: ' + error.message; }
    return;
  }

});

$('#logoutBtn')?.addEventListener('click',()=>{if(!confirm('Apakah Anda yakin ingin keluar dari akun ini?'))return;localStorage.removeItem(K.session);location.href='login.html'});
dash.addEventListener('submit',async e=>{const form=e.target.closest('[data-task-upload]');if(!form)return;e.preventDefault();const task=tasks.find(t=>String(t.id)===String(form.dataset.taskUpload));const file=form.querySelector('input[type=file]').files[0],msg=form.querySelector('.form-message');if(!task||!student)return;if(Date.now()>new Date(task.deadline).getTime()){msg.textContent='Batas pengumpulan sudah lewat.';return;}if(!file){msg.textContent='Pilih file jawaban terlebih dahulu.';return;}if(file.size>5*1024*1024){msg.textContent='Ukuran file maksimal 5 MB.';return;}const existing=subs.find(x=>x.taskId===task.id&&x.userId===session()?.userId);if(existing&&!task.allowReplace){msg.textContent='Penggantian jawaban tidak diizinkan.';return;}msg.textContent='Mengunggah jawaban...';try{const {data:authData,error:authError}=await window.supabaseClient.auth.getUser();if(authError||!authData.user)throw new Error('Sesi login tidak ditemukan. Silakan login kembali.');const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_'),storagePath=`${authData.user.id}/${task.id}/${Date.now()}_${safe}`;const {error:uploadError}=await window.supabaseClient.storage.from('pengumpulan-tugas').upload(storagePath,file,{upsert:false});if(uploadError)throw uploadError;const payload={task_id:task.id,student_id:authData.user.id,student_email:authData.user.email,file_name:file.name,storage_path:storagePath};const result=existing?await window.supabaseClient.from('task_submissions').update(payload).eq('id',existing.id):await window.supabaseClient.from('task_submissions').insert(payload);if(result.error){await window.supabaseClient.storage.from('pengumpulan-tugas').remove([storagePath]);throw result.error;}if(existing?.storagePath)await window.supabaseClient.storage.from('pengumpulan-tugas').remove([existing.storagePath]);msg.textContent='Jawaban berhasil dikumpulkan.';await loadTaskData();activate('tasks');}catch(error){msg.textContent='Gagal mengumpulkan jawaban: '+error.message;}});
$('#taskList')?.addEventListener('click',async e=>{const subDel=e.target.closest('[data-sub-delete]');if(subDel){const item=subs.find(x=>String(x.id)===subDel.dataset.subDelete);if(item&&confirm('Hapus jawaban yang sudah dikirim?')){if(item.storagePath)await window.supabaseClient.storage.from('pengumpulan-tugas').remove([item.storagePath]);const {error}=await window.supabaseClient.from('task_submissions').delete().eq('id',item.id);if(error)alert(error.message);else await loadTaskData();}return;}const edit=e.target.closest('[data-task-edit]'),del=e.target.closest('[data-task-delete]');if(edit){const t=tasks.find(x=>String(x.id)===edit.dataset.taskEdit);if(!t)return;$('#taskId').value=t.id;$('#taskTitle').value=t.title;$('#taskSubject').value=t.subject;$('#taskGrade').value=t.grade;$('#taskDeadline').value=new Date(t.deadline).toISOString().slice(0,16);$('#taskDescription').value=t.description;$('#taskAllowReplace').checked=!!t.allowReplace;$('#taskFormPanel').classList.remove('hidden');$('#taskForm').scrollIntoView({behavior:'smooth'});}if(del){if(!confirm('Hapus tugas ini beserta data pengumpulannya?'))return;const related=subs.filter(x=>x.taskId===del.dataset.taskDelete);for(const x of related){if(x.storagePath)await window.supabaseClient.storage.from('pengumpulan-tugas').remove([x.storagePath]);}const {error}=await window.supabaseClient.from('school_tasks').delete().eq('id',del.dataset.taskDelete);if(error)alert('Gagal menghapus tugas: '+error.message);else await loadTaskData();}});
$('#assessmentManage')?.addEventListener('click',async e=>{const edit=e.target.closest('[data-assessment-edit]'),del=e.target.closest('[data-assessment-delete]');if(edit){const item=(window.assessmentRows||[]).find(x=>String(x.id)===edit.dataset.assessmentEdit);if(!item)return;$('#docCategory').value='asesmen';$('#docEditId').value=item.id;$('#docTitle').value=item.title||'';$('#docDescription').value=item.description||'';$('#docFile').required=false;$('#uploadPanel').classList.remove('hidden');$('#uploadPanel').scrollIntoView({behavior:'smooth'});}if(del){const item=(window.assessmentRows||[]).find(x=>String(x.id)===del.dataset.assessmentDelete);if(!item||!confirm('Hapus dokumen asesmen ini?'))return;if(item.storage_path)await window.supabaseClient.storage.from('dokumen-asesmen').remove([item.storage_path]);const {error}=await window.supabaseClient.from('assessments').delete().eq('id',item.id);if(error)alert('Gagal menghapus: '+error.message);else{await loadAssessmentManage();await loadPublicAssessments();}}});
$('#submissionList')?.addEventListener('click',async e=>{const btn=e.target.closest('[data-sub-delete]');if(!btn)return;const item=subs.find(x=>String(x.id)===btn.dataset.subDelete);if(!item)return;if(!confirm('Hapus berkas jawaban ini?'))return;if(item.storagePath)await window.supabaseClient.storage.from('pengumpulan-tugas').remove([item.storagePath]);const {error}=await window.supabaseClient.from('task_submissions').delete().eq('id',item.id);if(error)alert('Gagal menghapus jawaban: '+error.message);else await loadTaskData();});
// Tombol pengelolaan pada dashboard. Siswa hanya dapat menghapus submission miliknya.


async function uploadHomeImage(file,folder){
 if(!file)return null;if(!file.type.startsWith('image/'))throw new Error('Pilih file gambar.');
 if(file.size>5*1024*1024)throw new Error('Ukuran gambar maksimal 5 MB.');
 const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_'),path=`${folder}/${Date.now()}_${safe}`;
 const {error}=await window.supabaseClient.storage.from('foto-madrasah').upload(path,file,{upsert:false});
 if(error)throw error;return window.supabaseClient.storage.from('foto-madrasah').getPublicUrl(path).data.publicUrl;
}
async function loadHomeManager(){
 const c=window.supabaseClient;
 const {data:w}=await c.from('site_settings').select('setting_value').eq('setting_key','welcome').maybeSingle();
 const v=w?.setting_value||{};$('#welcomeName').value=v.name||'';$('#welcomeTitle').value=v.title||'';$('#welcomeText').value=v.message||'';
 const {data:stats}=await c.from('school_statistics').select('*');
 (stats||[]).forEach(x=>{const map={students:'statStudents',teachers:'statTeachers',classes:'statClasses',graduates:'statGraduates'};if(map[x.stat_key])$('#'+map[x.stat_key]).value=x.value;});
 const {data:sp}=await c.from('spmb_info').select('*').eq('id',1).maybeSingle();
 if(sp){$('#spmbTitle').value=sp.title||'';$('#spmbDescription').value=sp.description||'';$('#spmbPeriod').value=sp.registration_period||'';$('#spmbRequirements').value=sp.requirements||'';$('#spmbContact').value=sp.contact||'';$('#spmbOpen').checked=!!sp.is_open;}
 await loadNewsManager();await loadGalleryManager();
}
async function loadNewsManager(){const el=$('#newsManage');if(!el)return;const {data,error}=await window.supabaseClient.from('news_posts').select('*').order('created_at',{ascending:false});if(error){el.textContent='Gagal memuat berita: '+error.message;return;}window.newsRows=data||[];el.innerHTML=window.newsRows.length?window.newsRows.map(x=>`<div class="manage-item"><div><b>${esc(x.title)}</b><br><small>${x.is_published?'Terbit':'Draft'}</small></div><div class="manage-actions"><button class="small-btn" data-news-edit="${esc(x.id)}">Edit</button><button class="delete-btn" data-news-delete="${esc(x.id)}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada berita.</p>';}
async function loadGalleryManager(){const el=$('#galleryManage');if(!el)return;const {data,error}=await window.supabaseClient.from('gallery_items').select('*').order('created_at',{ascending:false});if(error){el.textContent='Gagal memuat galeri: '+error.message;return;}window.galleryRows=data||[];el.innerHTML=window.galleryRows.length?window.galleryRows.map(x=>`<div class="manage-item"><div><b>${esc(x.title)}</b><br><small>${esc(x.image_url)}</small></div><div class="manage-actions"><button class="small-btn" data-gallery-edit="${esc(x.id)}">Edit</button><button class="delete-btn" data-gallery-delete="${esc(x.id)}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada foto galeri.</p>';}
$('#saveWelcome')?.addEventListener('click',async()=>{const msg=$('#welcomeMessage');msg.textContent='Menyimpan sambutan...';try{const file=$('#welcomePhoto').files[0];const old=await window.supabaseClient.from('site_settings').select('setting_value').eq('setting_key','welcome').maybeSingle();const image_url=file?await uploadHomeImage(file,'sambutan'):old.data?.setting_value?.image_url||'';const value={name:$('#welcomeName').value.trim(),title:$('#welcomeTitle').value.trim(),message:$('#welcomeText').value.trim(),image_url};const {error}=await window.supabaseClient.from('site_settings').upsert({setting_key:'welcome',setting_value:value,updated_at:new Date().toISOString()},{onConflict:'setting_key'});if(error)throw error;msg.textContent='Sambutan berhasil disimpan.';await renderHomeDynamic();}catch(e){msg.textContent='Gagal menyimpan: '+e.message;}});
$('#saveStats')?.addEventListener('click',async()=>{const msg=$('#statsMessage');msg.textContent='Menyimpan statistik...';const labels={students:['Jumlah Siswa','statStudents'],teachers:['Guru dan Tenaga Kependidikan','statTeachers'],classes:['Rombongan Belajar','statClasses'],graduates:['Jumlah Lulusan','statGraduates']};const rows=Object.entries(labels).map(([stat_key,[label,id]],i)=>({stat_key,label,value:$('#'+id).value||'0',sort_order:i}));const {error}=await window.supabaseClient.from('school_statistics').upsert(rows,{onConflict:'stat_key'});msg.textContent=error?'Gagal menyimpan: '+error.message:'Data statistik berhasil disimpan.';if(!error)await renderHomeDynamic();});
$('#saveNews')?.addEventListener('click',async()=>{const msg=$('#newsMessage');msg.textContent='Menyimpan berita...';try{const id=$('#newsId').value,file=$('#newsPhoto').files[0],old=(window.newsRows||[]).find(x=>x.id===id);const image_url=file?await uploadHomeImage(file,'berita'):old?.image_url||null;const payload={title:$('#newsTitle').value.trim(),summary:$('#newsSummary').value.trim(),body:$('#newsBody').value.trim(),image_url,is_published:$('#newsPublished').checked};const result=id?await window.supabaseClient.from('news_posts').update(payload).eq('id',id):await window.supabaseClient.from('news_posts').insert(payload);if(result.error)throw result.error;$('#newsId').value='';$('#newsTitle').value='';$('#newsSummary').value='';$('#newsBody').value='';$('#newsPhoto').value='';msg.textContent='Berita berhasil disimpan.';await loadNewsManager();await renderHomeDynamic();}catch(e){msg.textContent='Gagal menyimpan berita: '+e.message;}});
$('#cancelNews')?.addEventListener('click',()=>{$('#newsId').value='';$('#newsTitle').value='';$('#newsSummary').value='';$('#newsBody').value='';$('#newsPhoto').value='';$('#newsMessage').textContent='Mode edit dibatalkan.';});
$('#newsManage')?.addEventListener('click',async e=>{const edit=e.target.closest('[data-news-edit]'),del=e.target.closest('[data-news-delete]');if(edit){const x=(window.newsRows||[]).find(n=>n.id===edit.dataset.newsEdit);if(!x)return;$('#newsId').value=x.id;$('#newsTitle').value=x.title;$('#newsSummary').value=x.summary||'';$('#newsBody').value=x.body||'';$('#newsPublished').checked=!!x.is_published;$('#newsMessage').textContent='Mode edit berita.';}if(del){const x=(window.newsRows||[]).find(n=>n.id===del.dataset.newsDelete);if(!x||!confirm('Hapus berita ini?'))return;const {error}=await window.supabaseClient.from('news_posts').delete().eq('id',x.id);if(error)alert(error.message);else{await loadNewsManager();await renderHomeDynamic();}}});
$('#saveGallery')?.addEventListener('click',async()=>{const msg=$('#galleryMessage');msg.textContent='Menyimpan foto...';try{const id=$('#galleryId').value,file=$('#galleryPhoto').files[0],old=(window.galleryRows||[]).find(x=>x.id===id);if(!id&&!file)throw new Error('Pilih foto terlebih dahulu.');const image_url=file?await uploadHomeImage(file,'galeri'):old?.image_url;const payload={title:$('#galleryTitle').value.trim(),description:$('#galleryDescription').value.trim(),image_url};const result=id?await window.supabaseClient.from('gallery_items').update(payload).eq('id',id):await window.supabaseClient.from('gallery_items').insert(payload);if(result.error)throw result.error;$('#galleryId').value='';$('#galleryTitle').value='';$('#galleryDescription').value='';$('#galleryPhoto').value='';msg.textContent='Galeri berhasil disimpan.';await loadGalleryManager();await renderHomeDynamic();}catch(e){msg.textContent='Gagal menyimpan galeri: '+e.message;}});
$('#galleryManage')?.addEventListener('click',async e=>{const edit=e.target.closest('[data-gallery-edit]'),del=e.target.closest('[data-gallery-delete]');if(edit){const x=(window.galleryRows||[]).find(n=>n.id===edit.dataset.galleryEdit);if(!x)return;$('#galleryId').value=x.id;$('#galleryTitle').value=x.title||'';$('#galleryDescription').value=x.description||'';$('#galleryMessage').textContent='Mode edit. Pilih foto baru jika ingin mengganti foto lama.';}if(del){const x=(window.galleryRows||[]).find(n=>n.id===del.dataset.galleryDelete);if(!x||!confirm('Hapus foto galeri ini?'))return;const {error}=await window.supabaseClient.from('gallery_items').delete().eq('id',x.id);if(error)alert(error.message);else{await loadGalleryManager();await renderHomeDynamic();}}});
$('#saveSpmb')?.addEventListener('click',async()=>{const msg=$('#spmbMessage');msg.textContent='Menyimpan informasi SPMB...';const payload={id:1,title:$('#spmbTitle').value.trim(),description:$('#spmbDescription').value.trim(),registration_period:$('#spmbPeriod').value.trim(),requirements:$('#spmbRequirements').value.trim(),contact:$('#spmbContact').value.trim(),is_open:$('#spmbOpen').checked,updated_at:new Date().toISOString()};const {error}=await window.supabaseClient.from('spmb_info').upsert(payload,{onConflict:'id'});msg.textContent=error?'Gagal menyimpan: '+error.message:'Informasi SPMB berhasil disimpan.';if(!error)await renderHomeDynamic();});
if(admin)loadHomeManager();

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
  

    })();
}
})();
