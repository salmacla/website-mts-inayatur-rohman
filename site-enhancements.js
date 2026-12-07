/* Penyempurnaan konten publik dan pengelolaan beranda.
   Tidak mengubah alur autentikasi maupun modul E-Learning. */
(() => {
  const $ = (s, r=document) => r.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const client = () => window.supabaseClient;
  const BUCKET = 'foto-madrasah';
  async function signedDocumentUrl(bucket, path) {
    if (!path) return '';
    const { data, error } = await client().storage.from(bucket).createSignedUrl(path, 3600);
    return error ? '' : (data?.signedUrl || '');
  }

  async function uploadImage(file, folder) {
    if (!file) return null;
    if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar.');
    if (file.size > 5 * 1024 * 1024) throw new Error('Ukuran gambar maksimal 5 MB.');
    const user = await client().auth.getUser();
    if (!user.data?.user) throw new Error('Sesi login tidak ditemukan. Login kembali.');
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `${folder}/${Date.now()}_${safe}`;
    const {error} = await client().storage.from(BUCKET).upload(path, file, {upsert:false});
    if (error) throw error;
    return client().storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }

  function bindSlider() {
    const slider = $('.hero-slider');
    if (!slider || slider.dataset.bound === 'yes') return;
    slider.dataset.bound = 'yes';
    let current = 0, timer;
    const slides = () => [...slider.querySelectorAll('.hero-slide')];
    const dots = () => [...slider.querySelectorAll('.slider-dots button')];
    const show = n => {
      const all = slides(); if (!all.length) return;
      current = (n + all.length) % all.length;
      all.forEach((x,i)=>x.classList.toggle('active',i===current));
      dots().forEach((x,i)=>x.classList.toggle('active',i===current));
    };
    slider.addEventListener('click', e => {
      if (e.target.closest('.slider-next')) { show(current+1); restart(); }
      if (e.target.closest('.slider-prev')) { show(current-1); restart(); }
      const dot = e.target.closest('.slider-dots button');
      if (dot) { show(dots().indexOf(dot)); restart(); }
    });
    const restart = () => { clearInterval(timer); if (slides().length>1) timer=setInterval(()=>show(current+1),5000); };
    show(0); restart();
  }

  async function renderSlides() {
    const slider = $('.hero-slider');
    if (!slider || !client() || slider.dataset.loading==='yes' || slider.dataset.enhanced==='yes') return;
    slider.dataset.loading='yes';
    const {data,error} = await client().from('homepage_slides').select('*').eq('is_published',true).order('sort_order',{ascending:true});
    if (error || !data?.length) { slider.dataset.loading=''; slider.dataset.enhanced='yes'; bindSlider(); return; }
    slider.innerHTML = data.map((x,i)=>`
      <div class="hero-slide ${i===0?'active':''}" style="${x.image_url?`background-image:linear-gradient(90deg,rgba(12,55,35,.90),rgba(12,55,35,.48)),url('${esc(x.image_url)}');background-position:center;background-size:cover;`:''}">
       <div class="hero-content"><span class="eyebrow">${esc(x.kicker||'PORTAL DIGITAL MADRASAH')}</span>
       <h1>${esc(x.title||'MTs Unggulan Inayatur Rohman')}</h1><p>${esc(x.description||'')}</p>
       </div></div>`).join('') + `
      <button class="slider-prev" type="button" aria-label="Slide sebelumnya">❮</button>
      <button class="slider-next" type="button" aria-label="Slide berikutnya">❯</button>
      <div class="slider-dots">${data.map((x,i)=>`<button class="${i===0?'active':''}" type="button" aria-label="Slide ${i+1}"></button>`).join('')}</div>`;
    slider.dataset.loading=''; slider.dataset.enhanced='yes';
    bindSlider();
  }

  async function renderTaskHighlights() {
    let home = $('#homeAssessments');
    const page = $('#assessmentTasksPublic');
    if (!home && !page && /(^\/$|(^|\/)index\.html?$)/.test(location.pathname)) {
      const section=document.createElement('section');
      section.className='section soft-section';section.id='homeAssessmentSection';
      section.innerHTML='<div class="section-heading"><span class="eyebrow">ASESMEN & TUGAS</span><h2>Informasi Asesmen dan Tugas</h2><p>Dokumen asesmen dan informasi tugas terbaru dari madrasah.</p></div><h3>Dokumen Asesmen</h3><div class="document-grid" id="homeAssessmentDocs"></div><h3 style="margin-top:28px">Tugas Madrasah</h3><div class="document-grid" id="homeAssessments"></div><div class="center-button"><a class="btn btn-gold" href="asesmen.html">Lihat Semua Asesmen</a></div>';
      const main=$('#sitePageMain');const tiles=main?.querySelector('.tile-grid')?.closest('.section');
      if(tiles)main.insertBefore(section,tiles);else main?.append(section);
      home=$('#homeAssessments');
    }
    const taskTarget = home || page;
    if (!taskTarget || !client()) return;
    const section=taskTarget.closest('section');
    let assessmentTarget=$('#homeAssessmentDocs');
    if(home && !assessmentTarget && section){
      const heading=document.createElement('h3');heading.textContent='Dokumen Asesmen';
      assessmentTarget=document.createElement('div');assessmentTarget.id='homeAssessmentDocs';assessmentTarget.className='document-grid';
      section.insertBefore(assessmentTarget,taskTarget);
      section.insertBefore(heading,assessmentTarget);
      const taskHeading=document.createElement('h3');taskHeading.textContent='Tugas Madrasah';taskHeading.style.marginTop='28px';
      section.insertBefore(taskHeading,taskTarget);
    }
    if(assessmentTarget && assessmentTarget.dataset.loaded!=='yes' && assessmentTarget.dataset.loading!=='yes'){
      assessmentTarget.dataset.loading='yes';
      const {data:assessments,error:assessmentError}=await client().from('assessments').select('id,title,description,file_name,storage_path,created_at').eq('is_published',true).order('created_at',{ascending:false}).limit(6);
      if(assessmentError) assessmentTarget.innerHTML='<p class="muted">Dokumen asesmen belum dapat dimuat.</p>';
      else assessmentTarget.innerHTML=assessments?.length?(await Promise.all(assessments.map(async x=>{
        const url=await signedDocumentUrl('dokumen-asesmen',x.storage_path);
        return `<article class="doc-card"><span class="doc-type">ASESMEN</span><h3>${esc(x.title)}</h3><p>${esc(x.description||'')}</p>${url?`<p><a class="small-btn" href="${esc(url)}" target="_blank" rel="noopener">Buka / Unduh</a></p>`:''}</article>`;
      }))).join(''):'<p class="muted">Belum ada dokumen asesmen yang diterbitkan.</p>';
      assessmentTarget.dataset.loading='';assessmentTarget.dataset.loaded='yes';
    }
    if(taskTarget.dataset.loaded==='yes' || taskTarget.dataset.loading==='yes') return;
    taskTarget.dataset.loading='yes';
    const {data,error} = await client().from('school_tasks').select('id,title,subject,grade,deadline,description').order('created_at',{ascending:false}).limit(8);
    if (error) { taskTarget.innerHTML = `<p class="muted">Daftar tugas belum dapat dimuat.</p>`; taskTarget.dataset.loading=''; taskTarget.dataset.loaded='yes'; return; }
    taskTarget.innerHTML = data?.length ? data.map(t=>`<article class="doc-card"><span class="doc-type">${esc(t.subject||'TUGAS')} · KELAS ${esc(t.grade||'-')}</span><h3>${esc(t.title)}</h3><p>${esc(t.description||'')}</p><small>Batas pengumpulan: ${t.deadline?esc(new Date(t.deadline).toLocaleString('id-ID')):'Lihat dashboard'}</small><p><a class="small-btn" href="login.html">Masuk untuk melihat / mengumpulkan tugas</a></p></article>`).join('') : '<p class="muted">Belum ada tugas yang diterbitkan.</p>';
    taskTarget.dataset.loading=''; taskTarget.dataset.loaded='yes';
  }


  async function renderAssessmentsPublic() {
    const el=$('#assessmentPublic');
    if(!el || !client() || el.dataset.loaded==='yes' || el.dataset.loading==='yes') return;
    el.dataset.loading='yes';
    const {data,error}=await client().from('assessments').select('id,title,description,file_name,storage_path,created_at').eq('is_published',true).order('created_at',{ascending:false});
    if(error){el.innerHTML=`<p class="form-message">Gagal memuat dokumen asesmen: ${esc(error.message)}</p>`;}
    else el.innerHTML=data?.length?(await Promise.all(data.map(async x=>{
      const url=await signedDocumentUrl('dokumen-asesmen',x.storage_path);
      return `<article class="doc-card"><span class="doc-type">ASESMEN</span><h3>${esc(x.title)}</h3><p>${esc(x.description||'')}</p><small>${esc(x.file_name||'Dokumen')}</small>${url?`<p><a class="small-btn" href="${esc(url)}" target="_blank" rel="noopener">Buka / Unduh Dokumen</a></p>`:''}</article>`;
    }))).join(''):'<p class="muted">Belum ada dokumen asesmen yang diterbitkan.</p>';
    el.dataset.loading='';el.dataset.loaded='yes';
  }

  async function renderPkkmPublic() {
    const el = $('#pkkmPublic');
    if (!el || !client() || el.dataset.loaded==='yes' || el.dataset.loading==='yes') return;
    el.dataset.loading='yes';
    const {data,error} = await client().from('pkkm_documents').select('*').eq('is_published',true).order('created_at',{ascending:false});
    if (error) { el.innerHTML = `<p class="form-message">Dokumen PKKM belum dapat dimuat: ${esc(error.message)}</p>`; el.dataset.loading=''; el.dataset.loaded='yes'; return; }
    el.innerHTML = data?.length ? (await Promise.all(data.map(async x=>{
      const url=await signedDocumentUrl('dokumen-pkkm',x.storage_path);
      return `<article class="doc-card"><span class="doc-type">PKKM</span><h3>${esc(x.title)}</h3><p>${esc(x.description||'')}</p>${url?`<a class="small-btn" href="${esc(url)}" target="_blank" rel="noopener">Buka / Unduh Dokumen</a>`:''}</article>`;
    }))).join('') : '<p class="muted">Belum ada dokumen PKKM yang diterbitkan.</p>';
    el.dataset.loading=''; el.dataset.loaded='yes';
  }

  async function loadSlideManager() {
    const list=$('#heroSlideList'); if(!list || !client()) return;
    const {data,error}=await client().from('homepage_slides').select('*').order('sort_order',{ascending:true});
    if(error){list.textContent='Gagal memuat slider: '+error.message;return;}
    window.__homepageSlides=data||[];
    list.innerHTML=window.__homepageSlides.length?window.__homepageSlides.map(x=>`<div class="manage-item"><div><b>${esc(x.title)}</b><br><small>${x.is_published?'Tayang':'Draft'}</small></div><div class="manage-actions"><button type="button" class="small-btn" data-slide-edit="${esc(x.id)}">Edit</button><button type="button" class="delete-btn" data-slide-delete="${esc(x.id)}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada slide. Tambahkan slide pertama.</p>';
  }

  async function setupDashboard() {
    if (!$('.dashboard-page') || !client()) return;
    const {data:authData}=await client().auth.getUser();
    if(!authData?.user) return;
    const {data:profile}=await client().from('profiles').select('role').eq('id',authData.user.id).maybeSingle();
    if(!profile || profile.role!=='admin') return;
    const save=$('#saveHeroSlide'), list=$('#heroSlideList');
    if(!save || save.dataset.bound==='yes') return;
    save.dataset.bound='yes';
    await loadSlideManager();
    const reset=()=>{['heroSlideId','heroSlideKicker','heroSlideTitle','heroSlideDescription'].forEach(id=>{const e=$('#'+id);if(e)e.value='';});$('#heroSlidePhoto').value='';};
    $('#cancelHeroSlide')?.addEventListener('click',reset);
    save.addEventListener('click',async()=>{
      const msg=$('#heroSlideMessage');msg.textContent='Menyimpan slide...';save.disabled=true;
      try{
        const id=$('#heroSlideId').value, old=(window.__homepageSlides||[]).find(x=>String(x.id)===String(id));
        const file=$('#heroSlidePhoto').files[0];
        if(!id&&!file) throw new Error('Pilih foto untuk slide baru.');
        const image_url=file?await uploadImage(file,'slider'):old?.image_url;
        const payload={kicker:$('#heroSlideKicker').value.trim(),title:$('#heroSlideTitle').value.trim(),description:$('#heroSlideDescription').value.trim(),image_url,is_published:true,sort_order:old?.sort_order??(window.__homepageSlides||[]).length};
        const result=id?await client().from('homepage_slides').update(payload).eq('id',id):await client().from('homepage_slides').insert(payload);
        if(result.error) throw result.error;
        reset();msg.textContent='Slide berhasil disimpan dan diterbitkan.';await loadSlideManager();await renderSlides();
      }catch(e){msg.textContent='Gagal menyimpan: '+e.message;}finally{save.disabled=false;}
    });
    list?.addEventListener('click',async e=>{
      const edit=e.target.closest('[data-slide-edit]'),del=e.target.closest('[data-slide-delete]');
      if(edit){const x=(window.__homepageSlides||[]).find(a=>String(a.id)===edit.dataset.slideEdit);if(!x)return;$('#heroSlideId').value=x.id;$('#heroSlideKicker').value=x.kicker||'';$('#heroSlideTitle').value=x.title||'';$('#heroSlideDescription').value=x.description||'';$('#heroSlideMessage').textContent='Mode edit. Pilih foto baru jika ingin mengganti foto.';}
      if(del){const x=(window.__homepageSlides||[]).find(a=>String(a.id)===del.dataset.slideDelete);if(!x||!confirm('Hapus slide ini?'))return;const {error}=await client().from('homepage_slides').delete().eq('id',x.id);if(error)alert(error.message);else{await loadSlideManager();await renderSlides();}}
    });
  }


  async function loadPkkmManager() {
    const el=$('#pkkmManage'); if(!el || !client()) return;
    const {data,error}=await client().from('pkkm_documents').select('*').order('created_at',{ascending:false});
    if(error){el.innerHTML=`<p class="form-message">Gagal memuat PKKM: ${esc(error.message)}</p>`;return;}
    window.__pkkmRows=data||[];
    el.innerHTML=window.__pkkmRows.length?window.__pkkmRows.map(x=>`<div class="manage-item"><div><b>${esc(x.title)}</b><br><small>${esc(x.file_name||'Dokumen')} · ${x.is_published?'Terbit':'Draft'}</small></div><div class="manage-actions"><button type="button" class="small-btn" data-pkkm-edit="${esc(x.id)}">Edit</button><button type="button" class="delete-btn" data-pkkm-delete="${esc(x.id)}">Hapus</button></div></div>`).join(''):'<p class="muted">Belum ada dokumen PKKM.</p>';
  }
  document.addEventListener('click',async ev=>{
    const edit=ev.target.closest('[data-pkkm-edit]'),del=ev.target.closest('[data-pkkm-delete]');
    if(edit){const x=(window.__pkkmRows||[]).find(v=>String(v.id)===edit.dataset.pkkmEdit);if(!x)return;
      $('#docCategory').value='pkkm';$('#docEditId').value=x.id;$('#docTitle').value=x.title||'';$('#docDescription').value=x.description||'';$('#docFile').required=false;$('#uploadPanel').classList.remove('hidden');$('#uploadPanel').scrollIntoView({behavior:'smooth'});
    }
    if(del){const x=(window.__pkkmRows||[]).find(v=>String(v.id)===del.dataset.pkkmDelete);if(!x||!confirm('Hapus dokumen PKKM ini?'))return;
      if(x.storage_path)await client().storage.from('dokumen-pkkm').remove([x.storage_path]);
      const {error}=await client().from('pkkm_documents').delete().eq('id',x.id);if(error)alert(error.message);else{await loadPkkmManager();await renderPkkmPublic();}
    }
  });
  window.__savePkkmDocument = async ({id,title,description,file}) => {
    const auth=await client().auth.getUser(); if(!auth.data?.user)throw new Error('Sesi login tidak ditemukan.');
    let old=(window.__pkkmRows||[]).find(x=>String(x.id)===String(id));
    let storage_path=old?.storage_path||null, file_name=old?.file_name||null, uploaded=null;
    if(file){
      if(file.size>10*1024*1024)throw new Error('Ukuran file maksimal 10 MB.');
      const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
      uploaded=`${auth.data.user.id}/${Date.now()}_${safe}`;
      const {error}=await client().storage.from('dokumen-pkkm').upload(uploaded,file,{upsert:false});
      if(error)throw error; storage_path=uploaded; file_name=file.name;
    }
    const payload={title,description,storage_path,file_name,is_published:true,created_by:auth.data.user.id};
    const result=id?await client().from('pkkm_documents').update(payload).eq('id',id):await client().from('pkkm_documents').insert(payload);
    if(result.error){if(uploaded)await client().storage.from('dokumen-pkkm').remove([uploaded]);throw result.error;}
    await loadPkkmManager(); await renderPkkmPublic();
  };

  async function attemptMusicAutoplay() {
    const audio=$('#backgroundMusic'),button=$('#musicToggle');
    if(!audio)return;
    audio.loop=true;
    try { await audio.play(); if(button)button.textContent='⏸ Jeda Musik'; }
    catch(_) { if(button)button.textContent='▶ Putar Musik (ketuk untuk memulai)'; }
  }

  document.addEventListener('DOMContentLoaded', async()=>{
    await renderSlides();
    await renderTaskHighlights();
    await renderPkkmPublic();
    await renderAssessmentsPublic();
    await setupDashboard();
    await loadPkkmManager();
    attemptMusicAutoplay();
    // Re-render the slider after the main page content has been loaded.
    setTimeout(()=>{renderSlides();renderTaskHighlights();renderPkkmPublic();renderAssessmentsPublic();},900);
    const main=$('#sitePageMain');
    if(main && 'MutationObserver' in window){
      const observer=new MutationObserver(()=>{
        const slider=$('.hero-slider');
        if(slider && slider.dataset.enhanced!=='yes' && slider.dataset.loading!=='yes') renderSlides();
        if(!$('#homeAssessments') && !$('#assessmentTasksPublic')) renderTaskHighlights();
        if($('#pkkmPublic')) renderPkkmPublic();
        if($('#assessmentPublic')) renderAssessmentsPublic();
      });
      observer.observe(main,{childList:true,subtree:true});
    }
  });
})();
