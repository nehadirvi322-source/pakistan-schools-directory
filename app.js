'use strict';

const $ = (id) => document.getElementById(id);
const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
const dictionary = {
 en: {
  directory:'Find Schools',admin:'Super Admin',freeTag:'FREE PRIVATE SCHOOL DIRECTORY',heroTitle:'Find the right school in Pakistan.',heroText:'Explore private schools by province, district and tehsil. Compare campuses, then choose with confidence.',wholePakistan:'All Pakistan',freeForever:'Free to search',bilingual:'English & Urdu',schoolName:'School name',searchSchool:'Search schools…',province:'Province / territory',district:'District',tehsil:'Tehsil',country:'Country',maps:'Google Maps location',allProvinces:'All provinces',allDistricts:'All districts',allTehsils:'All tehsils',clearFilters:'Clear filters',explore:'Explore private schools',verifiedOnly:'Only published campuses appear',adminArea:'SCHOOL MANAGEMENT',adminDashboard:'Super Admin dashboard',adminIntro:'Manage private schools and campuses with your authorized account.',signOut:'Sign out',connectTitle:'Connect to your Supabase project',connectExpl:'Enter your project URL and its public publishable key. Never enter secret or service-role keys here.',connect:'Connect',adminSignIn:'Administrator sign in',signInDesc:'Use the Supabase Authentication account you created for SchoolsBridge.ai.',connection:'Connection settings',email:'Email',password:'Password',signIn:'Sign in',schools:'Schools',campuses:'Campuses',published:'Published campuses',manageSchools:'Manage schools',manageCampuses:'Manage campuses',addSchool:'+ Add school',addCampus:'+ Add campus',accessCheck:'Administrator access check',retry:'Try again',footerText:'A free directory of private schools in Pakistan',noResults:'No matching published campuses found.',noPublished:'No published campuses yet. Your private test campus will not appear here.',connectPreview:'Preview mode: connect your public Supabase key to load live listings.',demo:'SAMPLE LISTING — not public data',recordLabel:'Private school',locationUnknown:'Location not available',count:'published campus(es)',save:'Save',cancel:'Cancel',nameEn:'School name (English)',nameUr:'School name (Urdu)',website:'Website (optional)',campusName:'Campus name',chooseSchool:'Choose a school',chooseArea:'Choose an area',createSchool:'Create school',editSchool:'Edit school',createCampus:'Create campus',publish:'Publish',unpublish:'Unpublish',edit:'Edit',passwordError:'Please enter an email and password.',loginSuccess:'Signed in. Checking administrator permission…',schoolSaved:'School saved.',campusSaved:'Campus saved.',campusUpdated:'Campus status updated.',publishConfirm:'Publish this campus to the public directory?',unpublishConfirm:'Hide this campus from the public directory?',setupSaved:'Connection saved in this browser. Please sign in as administrator.',unauthorized:'This account is not permitted to manage the directory.',permissionError:'Cannot verify administrator access. In Supabase Data API settings, expose the is_super_admin function, then retry. Do not disable RLS.',loaded:'Showing live published campuses from Supabase.',manageHint:'Use Save to create records; publish a campus only when its details have been checked.'
 },
 ur: {
  directory:'اسکول تلاش کریں',admin:'سپر ایڈمن',freeTag:'مفت نجی اسکول ڈائریکٹری',heroTitle:'پاکستان میں اپنے بچوں کے لیے مناسب اسکول تلاش کریں۔',heroText:'صوبے، ضلع اور تحصیل کے مطابق نجی اسکول تلاش کریں اور اسکول کیمپس کا موازنہ کریں۔',wholePakistan:'پورا پاکستان',freeForever:'تلاش بالکل مفت',bilingual:'اردو اور انگریزی',schoolName:'اسکول کا نام',searchSchool:'اسکول تلاش کریں…',province:'صوبہ / علاقہ',district:'ضلع',tehsil:'تحصیل',country:'ملک',maps:'گوگل میپس کا مقام',allProvinces:'تمام صوبے',allDistricts:'تمام اضلاع',allTehsils:'تمام تحصیلیں',clearFilters:'فلٹر صاف کریں',explore:'نجی اسکول دریافت کریں',verifiedOnly:'صرف شائع شدہ کیمپس دکھائے جاتے ہیں',adminArea:'اسکول مینجمنٹ',adminDashboard:'سپر ایڈمن ڈیش بورڈ',adminIntro:'اپنے مجاز اکاؤنٹ سے اسکولوں اور کیمپس کا انتظام کریں۔',signOut:'لاگ آؤٹ',connectTitle:'Supabase پراجیکٹ سے منسلک کریں',connectExpl:'اپنا پراجیکٹ URL اور پبلش ایبل کی درج کریں۔ خفیہ کی ہرگز درج نہ کریں۔',connect:'منسلک کریں',adminSignIn:'ایڈمن سائن اِن',signInDesc:'اپنا SchoolsBridge.ai Supabase اکاؤنٹ استعمال کریں۔',connection:'کنکشن سیٹنگز',email:'ای میل',password:'پاس ورڈ',signIn:'سائن اِن',schools:'اسکول',campuses:'کیمپس',published:'شائع شدہ کیمپس',manageSchools:'اسکول مینجمنٹ',manageCampuses:'کیمپس مینجمنٹ',addSchool:'+ اسکول شامل کریں',addCampus:'+ کیمپس شامل کریں',accessCheck:'ایڈمن رسائی کی جانچ',retry:'دوبارہ کوشش کریں',footerText:'پاکستان میں نجی اسکولوں کی مفت ڈائریکٹری',noResults:'کوئی شائع شدہ کیمپس نہیں ملا۔',noPublished:'ابھی کوئی شائع شدہ کیمپس موجود نہیں۔ آپ کا ٹیسٹ کیمپس عوام کو نظر نہیں آئے گا۔',connectPreview:'پیش نظارہ: اصل ریکارڈ دکھانے کے لیے Supabase سے منسلک کریں۔',demo:'صرف نمونہ — اصل پبلک ریکارڈ نہیں',recordLabel:'نجی اسکول',locationUnknown:'مقام دستیاب نہیں',count:'شائع شدہ کیمپس',save:'محفوظ کریں',cancel:'منسوخ کریں',nameEn:'اسکول کا نام (انگریزی)',nameUr:'اسکول کا نام (اردو)',website:'ویب سائٹ (اختیاری)',campusName:'کیمپس کا نام',chooseSchool:'اسکول منتخب کریں',chooseArea:'علاقہ منتخب کریں',createSchool:'اسکول بنائیں',editSchool:'اسکول تبدیل کریں',createCampus:'کیمپس بنائیں',publish:'شائع کریں',unpublish:'چھپائیں',edit:'تبدیل کریں',passwordError:'ای میل اور پاس ورڈ درج کریں۔',loginSuccess:'سائن اِن ہو گیا۔ ایڈمن اجازت چیک ہو رہی ہے…',schoolSaved:'اسکول محفوظ ہو گیا۔',campusSaved:'کیمپس محفوظ ہو گیا۔',campusUpdated:'کیمپس کی حیثیت اپ ڈیٹ ہو گئی۔',publishConfirm:'کیا آپ یہ کیمپس عوامی ڈائریکٹری پر شائع کرنا چاہتے ہیں؟',unpublishConfirm:'کیا آپ یہ کیمپس عوام سے چھپانا چاہتے ہیں؟',setupSaved:'کنکشن اس براؤزر میں محفوظ ہو گیا۔ اب ایڈمن کے طور پر سائن اِن کریں۔',unauthorized:'اس اکاؤنٹ کو ڈائریکٹری میں تبدیلی کی اجازت نہیں ہے۔',permissionError:'ایڈمن اجازت کی تصدیق نہیں ہو سکی۔ Supabase Data API میں is_super_admin فنکشن کو ایکسپوز کریں، RLS بند نہ کریں۔',loaded:'Supabase سے شائع شدہ کیمپس دکھائے جا رہے ہیں۔',manageHint:'کیمپس شائع کرنے سے پہلے اس کی تمام معلومات چیک کریں۔'
 }
};
// Campus-specific classification. Independent from schools.school_type, which stores 'private'.
Object.assign(dictionary.en, {
 schoolType:'School Type', allSchoolTypes:'All school types', selectSchoolType:'Select school type',
 coEducation:'Co-education', boysOnly:'Boys Only', girlsOnly:'Girls Only',
 unverifiedType:'Not yet verified', chatWhatsapp:'WhatsApp us'
});
Object.assign(dictionary.ur, {
 schoolType:'اسکول کی نوعیت', allSchoolTypes:'تمام اقسام کے اسکول', selectSchoolType:'اسکول کی نوعیت منتخب کریں',
 coEducation:'مخلوط تعلیم', boysOnly:'صرف لڑکوں کے لیے', girlsOnly:'صرف لڑکیوں کے لیے',
 unverifiedType:'ابھی تصدیق نہیں ہوئی', chatWhatsapp:'واٹس ایپ پر رابطہ کریں'
});
const SCHOOL_TYPES = ['co_education','boys','girls'];
function schoolTypeLabel(value){
 return value==='co_education'?t('coEducation'):value==='boys'?t('boysOnly'):value==='girls'?t('girlsOnly'):t('unverifiedType');
}
function schoolTypeOptions(selected='',required=false){
 return '<option value=""'+(required?' disabled':'')+(selected?'':' selected')+'>'+escapeHTML(t('selectSchoolType'))+'</option>'+SCHOOL_TYPES.map(value=>'<option value="'+value+'"'+(selected===value?' selected':'')+'>'+escapeHTML(schoolTypeLabel(value))+'</option>').join('');
}
function populateSchoolTypeFilter(){
 const select=$('schoolTypeFilter');if(!select)return;
 const old=select.value;
 select.innerHTML='<option value="">'+escapeHTML(t('allSchoolTypes'))+'</option>'+SCHOOL_TYPES.map(value=>'<option value="'+value+'">'+escapeHTML(schoolTypeLabel(value))+'</option>').join('');
 if(SCHOOL_TYPES.includes(old))select.value=old;
}
function initializeEnhancements(){
 // Create the public School Type filter without altering the existing index.html structure.
 const tehsilLabel=$('tehsilFilter')?.closest('label');
 if(tehsilLabel&&!$('schoolTypeFilter')){
  const label=document.createElement('label');
  label.id='schoolTypeFilterField';
  label.innerHTML='<span data-i18n="schoolType">School Type</span><select id="schoolTypeFilter" aria-label="School Type"></select>';
  tehsilLabel.insertAdjacentElement('afterend',label);
 }
 // The WhatsApp contact goes to SchoolsBridge.ai, never to a campus's private phone.
 if(!$('schoolsbridgeWhatsapp')){
  const chat=document.createElement('a');
  chat.id='schoolsbridgeWhatsapp';
  chat.className='sb-whatsapp-float';
  chat.href='https://wa.me/923450977866?text='+encodeURIComponent('Hello SchoolsBridge.ai, I am looking for a school for my child. Could you please help me?');
  chat.target='_blank';chat.rel='noopener noreferrer';
  chat.setAttribute('aria-label','Contact SchoolsBridge.ai on WhatsApp');
  chat.innerHTML='<span aria-hidden="true" class="sb-whatsapp-symbol">☎</span><span data-i18n="chatWhatsapp">WhatsApp us</span>';
  document.body.appendChild(chat);
  const style=document.createElement('style');
  style.textContent='.sb-whatsapp-float{position:fixed;right:18px;bottom:20px;z-index:900;display:inline-flex;align-items:center;gap:9px;background:#188b4a;color:#fff!important;border-radius:999px;padding:12px 17px;text-decoration:none!important;font-size:14px;font-weight:700;box-shadow:0 5px 18px #0003;max-width:calc(100vw - 36px)}.sb-whatsapp-float:hover,.sb-whatsapp-float:focus-visible{background:#126d3a;color:#fff!important}.sb-whatsapp-float[hidden]{display:none!important}.sb-whatsapp-symbol{border:2px solid currentColor;border-radius:50%;width:25px;height:25px;display:inline-flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0}body.rtl .sb-whatsapp-float{right:auto;left:18px}@media(max-width:500px){.sb-whatsapp-float{padding:10px 13px;font-size:13px}}';
  document.head.appendChild(style);
 }
}
const IS_ADMIN_PAGE = /(?:^|\/)admin\.html$/i.test(window.location.pathname);
const state = { lang: 'en', view:'directory', config: {}, userToken: null, publicCampuses:[], publicCatalog:{provinces:[],districts:[],tehsils:[]}, schools:[], campuses:[], areas:[], provinces:[], districts:[], cities:[], tehsils:[], locales:[], connected:false, isAdmin:false };
const t = (key) => dictionary[state.lang][key] || dictionary.en[key] || key;
const asString = (x) => String(x ?? '');
function setStatus(id,text,kind='') { const el=$(id); el.textContent=text;el.className='status'+(kind?' '+kind:''); }
function localRead(){try {return JSON.parse(localStorage.getItem('schoolshub_connection')||'{}')} catch {return {}}}
function localWrite(obj){try {localStorage.setItem('schoolshub_connection',JSON.stringify(obj));return true} catch{return false}}
function currentConfig(){const bundled=window.SCHOOLSHUB_CONFIG||{};const saved=localRead();return {supabaseUrl:saved.supabaseUrl||bundled.supabaseUrl||'',publishableKey:saved.publishableKey||bundled.publishableKey||''}}
function validSetup(){return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(state.config.supabaseUrl||'') && /^sb_publishable_[a-zA-Z0-9_-]+$/.test(state.config.publishableKey||'')}
function updateLabels(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ur'?'rtl':'ltr';document.body.classList.toggle('rtl',state.lang==='ur');document.querySelectorAll('[data-i18n]').forEach(el=>{const value=el.getAttribute('data-i18n');if(dictionary[state.lang][value])el.textContent=t(value)});document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));populateSchoolTypeFilter();sbSearchOptions();$('languageButton').textContent=state.lang==='en'?'اردو':'English';renderPublic();if(state.isAdmin)renderAdmin();}
function switchView(view){if(view==='admin'&&!IS_ADMIN_PAGE){window.location.assign('admin.html');return;}if(view==='directory'&&IS_ADMIN_PAGE){window.location.assign('./');return;}state.view=view;$('directoryView').hidden=view!=='directory';$('adminView').hidden=view!=='admin';$('navDirectory').classList.toggle('active',view==='directory');$('navAdmin').classList.toggle('active',view==='admin');if($('schoolsbridgeWhatsapp'))$('schoolsbridgeWhatsapp').hidden=view!=='directory';window.scrollTo(0,0);if(view==='admin')showAdminState();}
async function request(path,{method='GET',body,authenticated=false,prefer}={}){
 if(!validSetup())throw Error('Project URL or publishable key missing.');
 const headers={apikey:state.config.publishableKey};
 if(authenticated){if(!state.userToken)throw Error('Not signed in.');headers.Authorization='Bearer '+state.userToken;}
 if(body!==undefined)headers['Content-Type']='application/json';
 if(prefer)headers.Prefer=prefer;
 const result=await fetch(state.config.supabaseUrl.replace(/\/$/,'')+path,{method,headers,body:body!==undefined?JSON.stringify(body):undefined});
 let responseText=await result.text(),value;
 try{value=responseText?JSON.parse(responseText):null}catch{value=responseText}
 if(!result.ok){const message=value && typeof value==='object'?(value.message||value.msg||value.error_description||value.error||JSON.stringify(value)):String(value);const error=Error(message||'HTTP '+result.status);error.status=result.status;throw error;}
 return value;
}
async function uploadCampusPhoto(campusId, file) {
  if (!state.isAdmin || !state.userToken) {
    throw new Error('Administrator sign-in required.');
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please choose a JPG, PNG or WebP image.');
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Photo must be smaller than 5 MB.');
  }

  const extension = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp'
  }[file.type];

  const path = `campuses/${campusId}/${crypto.randomUUID()}.${extension}`;

  const baseUrl = state.config.supabaseUrl.replace(/\/$/, '');

  const response = await fetch(
    `${baseUrl}/storage/v1/object/school-photos/${path}`,
    {
      method: 'POST',
      headers: {
        apikey: state.config.publishableKey,
        Authorization: `Bearer ${state.userToken}`,
        'Content-Type': file.type,
        'x-upsert': 'false'
      },
      body: file
    }
  );

  if (!response.ok) {
    throw new Error('Photo upload failed: ' + await response.text());
  }

  return `${baseUrl}/storage/v1/object/public/school-photos/${path}`;
}
function friendlyError(error){return (error?.message||String(error||'Unknown error')).slice(0,350)}
function localizedName(item,nameKey='name',urKey='name_ur'){return state.lang==='ur'&&item?.[urKey]?item[urKey]:item?.[nameKey]||''}
function validatedMapsUrl(raw){
 try {
  const url=new URL(String(raw||''));
  const host=url.hostname.toLowerCase();
  if(url.protocol!=='https:')return '';
  if(host==='maps.app.goo.gl'||host==='goo.gl'||host==='maps.google.com')return url.href;
  if((host==='google.com'||host==='www.google.com')&&url.pathname.startsWith('/maps'))return url.href;
  if(/^((www|maps)\.)?google\.[a-z.]+$/.test(host)&&url.pathname.startsWith('/maps'))return url.href;
  return '';
 }catch {return ''}
}
function normalizeCampus(row){
 const legacyArea=row.areas||{},legacyCity=legacyArea.cities||{},legacyDistrict=legacyCity.districts||{},legacyProvince=legacyDistrict.provinces||{};
 const tehsil=row.tehsils||{},district=tehsil.districts||{},province=district.provinces||{};
 // district_id is used for territory-level campuses where a tehsil is not required.
 // Older campus records still fall back to their tehsil or legacy area location.
 const directDistrict=row.districts||{},directProvince=directDistrict.provinces||{};
 const school=row.schools||{};
 return {id:row.id,schoolId:row.school_id,isPartner:row.is_partner===true,school:localizedName(school),englishName:school.name||'',urduName:school.name_ur||'',campus:row.campus_name||'',province:province.name||directProvince.name||legacyProvince.name||'',district:district.name||directDistrict.name||legacyDistrict.name||'',tehsil:tehsil.name||'',legacyArea:legacyArea.name||'',legacyCity:legacyCity.name||'',google_maps_url:validatedMapsUrl(row.google_maps_url),website:school.website||'',logo_url:school.logo_url||'',school_type:SCHOOL_TYPES.includes(row.school_type)?row.school_type:'',is_published:row.is_published===true};
}
// Public location filters use the reference tables, not the published campus list.
// This makes provinces/districts/tehsils available even when no campuses are published.
async function loadPublicCatalogTable(table,columns){
 const pageSize=500, all=[];
 for(let offset=0;offset<20000;offset+=pageSize){
  const page=await request('/rest/v1/'+table+'?select='+columns+'&order=name.asc&limit='+pageSize+'&offset='+offset);
  if(!Array.isArray(page))throw Error('Unexpected response when reading '+table+'.');
  all.push(...page);
  if(page.length<pageSize)return all;
 }
 throw Error('Location list is unexpectedly large.');
}
async function loadPublic(){
 if(!validSetup()){
  state.connected=false;state.publicCampuses=[];featuredItems=[];featuredError='';featuredRequest++;
  state.publicCatalog={provinces:[],districts:[],tehsils:[]};
  setStatus('publicNotice',t('connectPreview'));populateFilters();renderPublic();return;
 }
 setStatus('publicNotice',state.lang==='en'?'Loading school locations and published campuses…':'مقامات اور شائع شدہ کیمپس لوڈ ہو رہے ہیں…');
 // Load published campuses and geographic reference data separately so one issue
 // doesn't silently erase the other type of result.
 const results=await Promise.allSettled([
  request('/rest/v1/campuses?select=id,campus_name,school_id,is_published,is_partner,school_type,google_maps_url,schools(name,name_ur,website,logo_url),districts(name,provinces(name)),tehsils(name,districts(name,provinces(name))),areas(name,cities(name,districts(name,provinces(name))))&is_published=eq.true&limit=1000'),
  loadPublicCatalogTable('provinces','id,name'),
  loadPublicCatalogTable('districts','id,name,province_id'),
  loadPublicCatalogTable('tehsils','id,name,district_id')
 ]);
 const messages=[];
 if(results[0].status==='fulfilled'){
  state.publicCampuses=(results[0].value||[]).map(normalizeCampus);
 }else{
  state.publicCampuses=[];
  messages.push('Could not load published schools: '+friendlyError(results[0].reason));
 }
 const [provinces,districts,tehsils]=results.slice(1).map((result,i)=>{
  if(result.status==='fulfilled')return result.value||[];
  messages.push('Could not load '+['provinces','districts','tehsils'][i]+': '+friendlyError(result.reason));
  return [];
 });
 state.publicCatalog={provinces,districts,tehsils};
 if(!provinces.length){
  messages.push('No public province records returned. Check the SELECT policy for provinces in Supabase; do not disable RLS.');
 }
 state.connected=results[0].status==='fulfilled';
 populateFilters();
 setStatus('publicNotice',messages.length?messages.join(' | '):t('loaded'),messages.length?'error':'ok');
 renderPublic();
 if($('sbFeatured'))void loadFeatured();
 void sbLoadSearchProfiles();
  void sbLoadGeo();
}
function unique(list){return [...new Set(list.filter(Boolean))].sort((a,b)=>a.localeCompare(b));}
function populateSelect(el,items,label){const old=el.value;el.innerHTML='<option value="">'+escapeHTML(label)+'</option>'+items.map(value=>'<option value="'+escapeHTML(value)+'">'+escapeHTML(value)+'</option>').join('');if(items.includes(old))el.value=old;}
function populateFilters(){
 // Cascade strictly from province -> district -> tehsil.
 // No district options until a province is selected, and no tehsil options
 // until a district within that province is selected.
 const catalog=state.publicCatalog;
 const provinceSelect=$('provinceFilter'),districtSelect=$('districtFilter'),tehsilSelect=$('tehsilFilter');
 populateSelect(provinceSelect,unique(catalog.provinces.map(p=>p.name)),t('allProvinces'));
 const selectedProvince=provinceSelect.value;
 const provinceIds=new Set(catalog.provinces.filter(p=>p.name===selectedProvince).map(p=>p.id));
 const matchingDistricts=selectedProvince?catalog.districts.filter(d=>provinceIds.has(d.province_id)):[];
 populateSelect(districtSelect,unique(matchingDistricts.map(d=>d.name)),
  selectedProvince?t('allDistricts'):(state.lang==='ur'?'پہلے صوبہ منتخب کریں':'Select a province first'));
 districtSelect.disabled=!selectedProvince||matchingDistricts.length===0;
 if(districtSelect.disabled)districtSelect.value='';

 const selectedDistrict=districtSelect.disabled?'':districtSelect.value;
 const districtIds=new Set(matchingDistricts.filter(d=>d.name===selectedDistrict).map(d=>d.id));
 const matchingTehsils=selectedDistrict?catalog.tehsils.filter(th=>districtIds.has(th.district_id)):[];
 populateSelect(tehsilSelect,unique(matchingTehsils.map(th=>th.name)),
  selectedDistrict?t('allTehsils'):(state.lang==='ur'?'پہلے ضلع منتخب کریں':'Select a district first'));
 // Islamabad Capital Territory is selected at district level in this directory.
 const territoryOnly=selectedProvince==='Islamabad Capital Territory';
 const tehsilLabel=tehsilSelect.closest('label');
 if(tehsilLabel)tehsilLabel.hidden=territoryOnly;
 tehsilSelect.disabled=territoryOnly||!selectedDistrict||matchingTehsils.length===0;
 if(tehsilSelect.disabled)tehsilSelect.value='';
}

function renderPublic(){
 sb4Render();
 renderFeatured();
 const cards=$('schoolCards');if(!cards)return;
 if(!validSetup()){
  $('searchCount').textContent='';
  cards.innerHTML='<article class="schoolcard"><span class="tag">'+escapeHTML(t('demo'))+'</span><h3>Pakistan Model School</h3><p>Pakistan · Khyber Pakhtunkhwa · Peshawar</p><p class="small">Preview only — not published data.</p></article>';
  return;
 }
 const q=$('nameFilter').value.trim().toLocaleLowerCase(),p=$('provinceFilter').value,d=$('districtFilter').value,th=$('tehsilFilter').value,st=$('schoolTypeFilter')?.value||'';
 const matched=sbGeoResults(sbSmartExtra(sbAdvancedResults(state.publicCampuses.filter(x=>(!q||[x.school,x.englishName,x.urduName,x.campus].some(v=>asString(v).toLocaleLowerCase().includes(q)))&&(!p||x.province===p)&&(!d||x.district===d)&&(!th||x.tehsil===th)&&(!st||x.school_type===st)))));
 $('searchCount').textContent=matched.length+' '+t('count');
 cards.innerHTML=matched.length?matched.map(x=>{
  const place=[x.tehsil||x.legacyArea||x.legacyCity,x.district,x.province,'Pakistan'].filter(Boolean).join(' · ');
  const siteLink=x.website&&/^https?:\/\//i.test(x.website)?'<p class="small"><a rel="noopener noreferrer" target="_blank" href="'+escapeHTML(x.website)+'">School website</a></p>':'';
  const mapLink=x.google_maps_url?'<p><a class="maplink" rel="noopener noreferrer" target="_blank" href="'+escapeHTML(x.google_maps_url)+'">📍 View on Google Maps</a></p>':'';
  const detailLink='<p><a class="actionbtn" href="profile.html?campus='+encodeURIComponent(x.id)+'&lang='+encodeURIComponent(state.lang)+'">'+escapeHTML(state.lang==='ur'?'مکمل اسکول پروفائل دیکھیں':'View full school profile')+'</a></p>';
  const typeLine=x.school_type?'<p class="small">'+escapeHTML(t('schoolType'))+': '+escapeHTML(schoolTypeLabel(x.school_type))+'</p>':'';
  return '<article class="schoolcard"><span class="tag">'+escapeHTML(t('recordLabel'))+'</span><h3>'+schoolLogoMarkup(x.logo_url)+escapeHTML(x.school||x.englishName)+'</h3><p><strong>'+escapeHTML(x.campus||'Main campus')+'</strong></p><p>📍 '+escapeHTML(place)+'</p>'+typeLine+sbDistanceMarkup(x)+detailLink+mapLink+siteLink+'</article>';
 }).join(''):'<div class="empty">'+escapeHTML(state.publicCampuses.length?t('noResults'):t('noPublished'))+'</div>';
 sbRenderGeo(matched);sbSmartStatus();
}
function showAdminState(){const configured=validSetup();$('setupPanel').hidden=configured;$('loginPanel').hidden=!configured||!!state.userToken;$('adminData').hidden=!state.isAdmin;$('blockedPanel').hidden=true;$('adminSignOut').hidden=!state.userToken;if(!configured){$('setupUrl').value=state.config.supabaseUrl||'https://xmzrevedabfoehqrfi.supabase.co';$('setupKey').value=state.config.publishableKey||'';}else if(state.userToken&&!state.isAdmin){$('loginPanel').hidden=true;checkAdminAccess();}}
async function signIn(email,password){
 setStatus('loginMessage',t('loginSuccess'));
 const result=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});
 if(!result.access_token)throw Error('No session token received.');
 state.userToken=result.access_token;state.isAdmin=false;
 await checkAdminAccess();
}
async function checkAdminAccess(){
 $('loginPanel').hidden=true;$('blockedPanel').hidden=true;$('adminData').hidden=true;$('adminSignOut').hidden=false;
 try {
  const permitted=await request('/rest/v1/rpc/is_super_admin',{method:'POST',body:{},authenticated:true});
  if(permitted!==true){$('blockedPanel').hidden=false;$('blockedText').textContent=t('unauthorized');return;}
  state.isAdmin=true;await loadAdmin();$('adminData').hidden=false;
 }catch(error){state.isAdmin=false;$('blockedPanel').hidden=false;$('blockedText').textContent=t('permissionError')+' Details: '+friendlyError(error);}
}
// Fetch every accessible row, even when PostgREST caps individual responses.
async function loadAdminTable(table,columns,order){
 const rows=[],seen=new Set(),pageSize=250;
 const token=state.userToken;
 for(let offset=0;;){
  if(!state.isAdmin||state.userToken!==token)throw Error('Administrator session changed.');
  const page=await request('/rest/v1/'+table+'?select='+columns+'&order='+order+'&limit='+pageSize+'&offset='+offset,{authenticated:true});
  if(!Array.isArray(page))throw Error('Unexpected response for '+table);
  if(!page.length)return rows;
  for(const row of page){
   if(!row.id||seen.has(row.id))throw Error('Repeated or missing record ID while loading '+table+'. Refresh and retry.');
   seen.add(row.id);rows.push(row);
  }
  offset+=page.length;
 }
}
const adminPages={school:{page:0,query:''},campus:{page:0,query:'',status:''}};
const adminPageSize=25;
function adminPageRows(kind,rows){
 const p=adminPages[kind],isCampus=kind==='campus';
 const list=$(isCampus?'campusManagement':'schoolManagement');
 if(!list)return [];
 let toolbar=$('sbAdminPaging'+kind);
 if(!toolbar){
  toolbar=document.createElement('div');
  toolbar.id='sbAdminPaging'+kind;
  toolbar.style.cssText='display:grid;gap:10px;margin:14px 0';
  toolbar.innerHTML='<label><span data-paging-label></span><input type="search" data-paging-search></label>'
   +(isCampus?'<label><span data-paging-status-label></span><select data-paging-status><option value=""></option><option value="published"></option><option value="unpublished"></option></select></label>':'')
   +'<div class="formrow" style="flex-wrap:wrap"><button type="button" data-paging-prev></button><button type="button" data-paging-next></button><span class="secondary" aria-live="polite" data-paging-info></span></div>';
  list.before(toolbar);
  toolbar.querySelector('[data-paging-search]').oninput=e=>{p.query=e.target.value;p.page=0;renderAdmin()};
  const select=toolbar.querySelector('[data-paging-status]');
  if(select)select.onchange=e=>{p.status=e.target.value;p.page=0;renderAdmin()};
  toolbar.querySelector('[data-paging-prev]').onclick=()=>{p.page--;renderAdmin()};
  toolbar.querySelector('[data-paging-next]').onclick=()=>{p.page++;renderAdmin()};
 }
 const q=p.query.trim().toLowerCase();
 const schools=new Map(state.schools.map(r=>[r.id,r])),areas=new Map(state.areas.map(r=>[r.id,r])),districts=new Map(state.districts.map(r=>[r.id,r])),tehsils=new Map(state.tehsils.map(r=>[r.id,r]));
 const matched=rows.filter(r=>{
  if(isCampus&&p.status&&((r.is_published===true)!==(p.status==='published')))return false;
  const school=schools.get(r.school_id),area=areas.get(r.area_id);
  const fields=isCampus?[r.campus_name,r.emis_number,r.address,school?.name,school?.name_ur,area?.name,area?.location,districts.get(r.district_id)?.name,tehsils.get(r.tehsil_id)?.name]:[r.name,r.name_ur,r.website];
  return !q||fields.some(v=>String(v??'').toLowerCase().includes(q));
 });
 const maxPage=Math.max(0,Math.ceil(matched.length/adminPageSize)-1);
 p.page=Math.max(0,Math.min(maxPage,p.page));
 const offset=p.page*adminPageSize;
 const ur=state.lang==='ur';
 toolbar.querySelector('[data-paging-label]').textContent=ur?'تلاش کریں':isCampus?'Search campus, school, EMIS or location':'Search school name or website';
 const input=toolbar.querySelector('[data-paging-search]');if(input.value!==p.query)input.value=p.query;
 const select=toolbar.querySelector('[data-paging-status]');
 if(select){
  toolbar.querySelector('[data-paging-status-label]').textContent=ur?'اشاعت کی حالت':'Publication status';
  [ur?'تمام':'All statuses',ur?'شائع شدہ':'Published',ur?'غیر شائع شدہ':'Unpublished'].forEach((v,i)=>select.options[i].textContent=v);
  select.value=p.status;
 }
 const prev=toolbar.querySelector('[data-paging-prev]'),next=toolbar.querySelector('[data-paging-next]');
 prev.textContent=ur?'پچھلا':'Previous';next.textContent=ur?'اگلا':'Next';
 prev.disabled=p.page===0;next.disabled=p.page>=maxPage;
 toolbar.querySelector('[data-paging-info]').textContent=(matched.length?offset+1:0)+'–'+Math.min(offset+adminPageSize,matched.length)+(ur?' از ':' of ')+matched.length;
 return matched.slice(offset,offset+adminPageSize);
}
async function loadAdmin(){
 const [schools,campuses,areas,provinces,districts,tehsils]=await Promise.all([
  loadAdminTable('schools','id,name,name_ur,website,school_type,logo_url','name.asc,id.asc'),
  loadAdminTable('campuses','id,school_id,area_id,tehsil_id,district_id,google_maps_url,campus_name,is_published,school_type,featured_rank,is_verified,is_partner,emis_number,address','created_at.desc,id.asc'),
  loadAdminTable('areas','id,name,cities(id,name,districts(id,name,provinces(id,name)))','name.asc,id.asc'),
  loadAdminTable('provinces','id,name','name.asc,id.asc'),
  loadAdminTable('districts','id,name,province_id','name.asc,id.asc'),
  loadAdminTable('tehsils','id,name,district_id','name.asc,id.asc')
 ]);
 state.schools=schools||[];state.campuses=campuses||[];
 state.provinces=provinces||[];state.districts=districts||[];state.tehsils=tehsils||[];
 state.areas=(areas||[]).map(x=>({
  id:x.id,name:x.name,cityName:x.cities?.name||'',
  location:[x.cities?.name,x.cities?.districts?.name,x.cities?.districts?.provinces?.name].filter(Boolean).join(' · ')
 }));
 renderAdmin();
}
function renderAdmin(){
 if(!state.isAdmin)return;
 $('schoolMetric').textContent=state.schools.length;
 $('campusMetric').textContent=state.campuses.length;
 $('publishedMetric').textContent=state.campuses.filter(x=>x.is_published===true).length;
 const schoolRows=adminPageRows('school',state.schools),campusRows=adminPageRows('campus',state.campuses);
 $('schoolManagement').innerHTML=schoolRows.length?schoolRows.map(s=>'<div class="dataitem"><strong>'+escapeHTML(localizedName(s))+'</strong><p>'+escapeHTML(s.website||'')+'</p><div class="actions"><button class="actionbtn" type="button" data-action="edit-school" data-id="'+escapeHTML(s.id)+'">'+escapeHTML(t('edit'))+'</button></div></div>').join(''):'<div class="secondary">No matching schools.</div>';
 $('campusManagement').innerHTML=campusRows.length?campusRows.map(c=>{
  const school=state.schools.find(s=>s.id===c.school_id),th=state.tehsils.find(t=>t.id===c.tehsil_id),legacy=state.areas.find(a=>a.id===c.area_id);
  const district=state.districts.find(d=>d.id===(th?.district_id||c.district_id)),province=state.provinces.find(p=>p.id===district?.province_id);
  const place=legacy?[legacy.name,legacy.location].filter(Boolean).join(' · '):th?[th.name,district?.name,province?.name].filter(Boolean).join(' · '):district?[district.name,province?.name].filter(Boolean).join(' · '):'Location not set';
  return '<div class="dataitem"><strong>'+escapeHTML(c.campus_name||'Main campus')+'</strong><p>'+escapeHTML(school?.name||'School')+' · '+escapeHTML(place)+'</p><p class="small">'+escapeHTML(t('schoolType'))+': '+escapeHTML(schoolTypeLabel(c.school_type))+'</p><span class="tag">'+(c.is_published?'Published':'Unpublished')+'</span><div class="actions"><button class="actionbtn '+(c.is_published?'warning':'')+'" type="button" data-action="toggle-campus" data-id="'+escapeHTML(c.id)+'">'+escapeHTML(c.is_published?t('unpublish'):t('publish'))+'</button> <button class="actionbtn" type="button" data-action="edit-campus-profile" data-id="'+escapeHTML(c.id)+'">'+escapeHTML(state.lang==='ur'?'تفصیلی پروفائل':'Edit profile')+'</button> <button class="actionbtn" type="button" data-action="manage-reviews" data-id="'+escapeHTML(c.id)+'">Manage reviews</button></div></div>';
 }).join(''):'<div class="secondary">No matching campuses.</div>';
 addFeaturedAdminButtons();
}
function showModal(title,body){$('modalTitle').textContent=title;$('modalBody').innerHTML=body;$('modalOverlay').hidden=false;}
function closeModal(){$('modalOverlay').hidden=true;$('modalBody').innerHTML='';}
function schoolLogoMarkup(raw){try{const u=new URL(raw);if(u.protocol!=='https:')return '';return '<img alt="" loading="lazy" style="width:64px;height:64px;object-fit:contain;vertical-align:middle;margin-inline-end:12px;background:white;border-radius:8px" src="'+escapeHTML(u.href)+'">';}catch{return '';}}
function validateLogo(file){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||!file.size||file.size>2097152)throw Error('Choose a PNG, JPG or WebP image up to 2 MB.');}
async function uploadSchoolLogo(file){if(!state.isAdmin||!state.userToken)throw Error('Administrator sign-in required.');validateLogo(file);const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[file.type],path='logos/'+crypto.randomUUID()+'.'+ext,base=state.config.supabaseUrl.replace(/\/$/,'');const response=await fetch(base+'/storage/v1/object/school-logos/'+path,{method:'POST',headers:{apikey:state.config.publishableKey,Authorization:'Bearer '+state.userToken,'Content-Type':file.type,'x-upsert':'false'},body:file});if(!response.ok)throw Error('Logo upload failed: '+await response.text());return base+'/storage/v1/object/public/school-logos/'+path;}
function schoolForm(school){const edit=!!school;showModal(edit?t('editSchool'):t('createSchool'),'<form id="schoolEditForm" class="formgrid"><label><span>'+t('nameEn')+'</span><input name="name" maxlength="250" required value="'+escapeHTML(school?.name||'')+'" /></label><label><span>'+t('nameUr')+'</span><input name="name_ur" maxlength="250" value="'+escapeHTML(school?.name_ur||'')+'" /></label><label class="full"><span>'+t('website')+'</span><input name="website" type="url" placeholder="https://example.com" value="'+escapeHTML(school?.website||'')+'" /></label><div class="full" id="logoEditor"><strong>'+(state.lang==='ur'?'اسکول کا لوگو':'School logo')+'</strong><div id="logoPreview" style="margin:10px 0"></div><label><span>PNG / JPG / WebP (max 2 MB)</span><input id="schoolLogoFile" type="file" accept="image/png,image/jpeg,image/webp"></label><label><span>'+(state.lang==='ur'?'لوگو ہٹائیں':'Remove current logo')+'</span><input type="checkbox" id="removeSchoolLogo"></label></div><div class="full formrow"><button class="primary" type="submit">'+t('save')+'</button><button class="outlined" id="cancelSchool" type="button">'+t('cancel')+'</button></div><div class="full status" id="schoolFormStatus"></div></form>');$('cancelSchool').onclick=closeModal;const form=$('schoolEditForm'),fileInput=$('schoolLogoFile'),remove=$('removeSchoolLogo'),preview=$('logoPreview');function showLogo(){preview.replaceChildren();const file=fileInput.files[0];if(remove.checked)return;if(file){try{validateLogo(file);const img=document.createElement('img');img.style.cssText='width:96px;height:96px;object-fit:contain';const reader=new FileReader();reader.onload=()=>{if(fileInput.files[0]===file&&!remove.checked){img.src=reader.result;preview.replaceChildren(img);}};reader.readAsDataURL(file);}catch(e){setStatus('schoolFormStatus',e.message,'error');}}else{preview.innerHTML=schoolLogoMarkup(school?.logo_url);}}fileInput.onchange=()=>{remove.checked=false;showLogo();};remove.onchange=()=>{if(remove.checked)fileInput.value='';showLogo();};showLogo();$('schoolEditForm').onsubmit=async (event)=>{event.preventDefault();const data=new FormData(event.currentTarget);const payload={name:String(data.get('name')||'').trim(),name_ur:String(data.get('name_ur')||'').trim()||null,website:String(data.get('website')||'').trim()||null};const submit=form.querySelector('button[type=submit]');submit.disabled=true;try {if(!payload.name)throw Error('School name is required.');const file=fileInput.files[0];if(file){payload.logo_url=await uploadSchoolLogo(file);}else if(remove.checked){payload.logo_url=null;}await request('/rest/v1/schools'+(edit?'?id=eq.'+encodeURIComponent(school.id):''),{method:edit?'PATCH':'POST',body:edit?payload:{...payload,school_type:'private'},authenticated:true,prefer:'return=minimal'});if($('schoolEditForm')===form)closeModal();await loadAdmin();await loadPublic();setStatus('adminMessage',t('schoolSaved'),'ok');}catch(error){if($('schoolEditForm')===form)setStatus('schoolFormStatus',friendlyError(error),'error');else setStatus('adminMessage',friendlyError(error),'error');}finally{submit.disabled=false;}};}
function readFeePlan(raw){
 const text=String(raw||'');
 try{const v=JSON.parse(text);if(v&&v.format==='schoolsbridge-fees-v1'&&Array.isArray(v.rows)&&Array.isArray(v.additional))return {legacy:String(v.legacy||''),rows:v.rows,additional:v.additional,offers:String(v.offers||''),video:String(v.video||'')};}catch{}
 return {legacy:text,rows:[],additional:[],offers:'',video:''};
}

function parseSchoolVideo(raw){
 const u=new URL(raw);if(u.protocol!=='https:'||u.username||u.password)throw Error('Use a valid HTTPS video link.');
 const host=u.hostname.toLowerCase();let id='';
 if(host==='youtu.be')id=u.pathname.split('/')[1];
 else if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host))id=u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)\/?$/)?.[1];
 if(id&&/^[A-Za-z0-9_-]{11}$/.test(id))return {url:'https://www.youtube.com/watch?v='+id,id};
 if(/\.(mp4|webm)$/i.test(u.pathname))return {url:u.href,id:''};
 throw Error('Use a YouTube link or a direct HTTPS MP4/WebM link.');
}
async function uploadCampusVideo(campusId,file){
 if(!state.isAdmin||!state.userToken)throw Error('Administrator sign-in required.');
 const ext={'video/mp4':'mp4','video/webm':'webm'}[file.type];
 if(!ext||!file.size||file.size>52428800)throw Error('Choose an MP4 or WebM video up to 50 MB.');
 const base=state.config.supabaseUrl.replace(/\/$/,'');
 const path='campuses/'+encodeURIComponent(campusId)+'/'+crypto.randomUUID()+'.'+ext;
 const response=await fetch(base+'/storage/v1/object/school-videos/'+path,{method:'POST',headers:{apikey:state.config.publishableKey,Authorization:'Bearer '+state.userToken,'Content-Type':file.type,'x-upsert':'false'},body:file});
 if(!response.ok)throw Error('Video upload failed: '+await response.text());
 return base+'/storage/v1/object/public/school-videos/'+path;
}
async function campusProfileForm(campus){
 if(!campus||!state.isAdmin)return;
 const fields=[
  ['introduction','Introduction',4],['vision','Vision',3],['mission','Mission',3],['goals','Goals',3],
  ['curriculum','Curriculum / education system',2],['grades_offered','Grade levels',2],
  ['instruction_languages','Languages of instruction',2],['accreditation','Accreditations (verified only)',2],
  ['admissions_process','Admissions process',3],['tuition_fee','Tuition information (verified only)',2],
  ['registration_fee','Registration fee (verified only)',2],['school_hours','School hours',2],
  ['facilities','Facilities (one per line)',3],['transport_info','Transport',2],
  ['extracurricular','Extracurricular activities',2],['street_address','Street address',2],
  ['gallery_urls','Campus photo URLs (one HTTPS URL per line, with permission)',4],
 ['events_text','Events',3]
 ];
 let existing={};
 try{
  const rows=await request('/rest/v1/campus_profiles?select=*&campus_id=eq.'+encodeURIComponent(campus.id)+'&limit=1',{authenticated:true});
  existing=Array.isArray(rows)?(rows[0]||{}):{};
 }catch(error){setStatus('adminMessage','Profile details are not ready yet. First run the supplied Supabase migration. '+friendlyError(error),'error');return;}
 const feePlan=readFeePlan(existing.tuition_fee);
 const inputs=fields.map(([key,label,rows])=>'<label class="full"><span>'+escapeHTML(label)+'</span><textarea name="'+key+'" rows="'+rows+'" maxlength="10000" style="width:100%;resize:vertical;border:1px solid #cddde9;border-radius:10px;padding:12px;font:inherit;color:#163447">'+escapeHTML((key==='tuition_fee'?feePlan.legacy:existing[key])||'')+'</textarea></label>').join('');
  const geoEditor='<div class="full"><h3>Campus map location</h3><p class="secondary">Enter the verified campus coordinates from Google Maps (right-click the exact school location and copy latitude and longitude). Leave both blank if unknown. Only published campus coordinates are used in public search.</p></div><label>Latitude<input name="sb_latitude" type="number" min="-90" max="90" step="any" value="'+escapeHTML(String(existing.latitude??''))+'"></label><label>Longitude<input name="sb_longitude" type="number" min="-180" max="180" step="any" value="'+escapeHTML(String(existing.longitude??''))+'"></label>';
 const feeEditor = `<div class="full"><h3>Grade-wise fees (PKR)</h3><p>Enter verified amounts only. Monthly and annual amounts must be entered separately. Leave unknown discounts blank.</p><div id="feeRows"></div><button type="button" id="addFeeRow">+ Add Grade Fee</button><h3>Additional fees</h3><div id="extraRows"></div><button type="button" id="addExtraRow">+ Add Additional Fee</button><label style="display:block;margin-top:12px">Verified offers (one per line)<textarea id="feeOffers" rows="3" style="width:100%"></textarea></label></div><div class="full"><h3>School video</h3><p>Upload an approved MP4/WebM video (max 50 MB), or paste a YouTube or direct video link. Uploaded videos are public. Clear the link and save to remove the video.</p><label>Video link<input id="campusVideo" type="url" style="width:100%"></label><label>Upload or replace video<input id="campusVideoFile" type="file" accept="video/mp4,video/webm" style="width:100%"></label><button type="button" id="clearCampusVideo">Remove video</button></div>`;
 const faqEditor = '<div class="full"><h3>Frequently Asked Questions</h3><div id="faqItems"></div><button type="button" id="addFaqItem">+ Add Question</button></div>';
 const photoEditor = `
  <div class="full">
    <h3>Campus Photos</h3>
    <p>Select photos directly from your computer (JPG, PNG or WebP, maximum 5 MB each).</p>
    <div id="campusPhotoItems"></div>
    <button type="button" id="addCampusPhoto">
      + Add Photo
    </button>
  </div>
`;
 showModal('Edit campus profile — '+campus.campus_name,
 '<form class="formgrid" id="campusProfileEditForm"><p class="full secondary">Only verified information should be published. School phone numbers are never displayed on the public profile. Parent reviews will require separate moderation.</p><label class="full"><span>'+escapeHTML(t('schoolType'))+'</span><select name="school_type">'+schoolTypeOptions(campus.school_type||'')+'</select></label>'+geoEditor+inputs+feeEditor+photoEditor+faqEditor+
 '<div class="full formrow"><button class="primary" type="submit">Save profile details</button><button id="cancelCampusProfile" type="button">Cancel</button></div><div class="full status" id="campusProfileStatus"></div></form>');
 $('cancelCampusProfile').onclick=closeModal;
 function addPricingRow(container, values, isExtra){
  const row=document.createElement('div');row.style.cssText='border:1px solid #cddde9;border-radius:10px;padding:12px;margin:8px 0;display:grid;gap:8px';
  const keys=isExtra?[['name','Charge name','text'],['amount','Amount (PKR)','number'],['period','Payment frequency','text']]:[['grade','Grade / class','text'],['period','Fee period','select'],['original','Original fee (PKR)','number'],['discounted','Discounted fee (optional, PKR)','number']];
  for(const [key,label,type] of keys){const wrap=document.createElement('label');wrap.textContent=label;const input=document.createElement(type==='select'?'select':'input');if(type==='select'){for(const v of ['monthly','annual','term']){const o=document.createElement('option');o.value=v;o.textContent=v;input.append(o);}}else{input.type=type;if(type==='number'){input.min='0';input.step='1';}}input.dataset.feeKey=key;input.style.cssText='display:block;width:100%;padding:8px';input.value=values[key]??(type==='select'?'monthly':'');wrap.append(input);row.append(wrap);}
  const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.onclick=()=>row.remove();row.append(remove);$(container).append(row);
 }
 $('addFeeRow').onclick=()=>addPricingRow('feeRows',{},false);
 $('addExtraRow').onclick=()=>addPricingRow('extraRows',{},true);
 feePlan.rows.forEach(v=>addPricingRow('feeRows',v,false));feePlan.additional.forEach(v=>addPricingRow('extraRows',v,true));$('feeOffers').value=feePlan.offers;$('campusVideo').value=existing.video_url===null||existing.video_url===undefined?feePlan.video:existing.video_url; $('clearCampusVideo').onclick=()=>{$('campusVideo').value='';$('campusVideoFile').value='';};

 $('addCampusPhoto').onclick = () => {
  const box = document.createElement('div');
  box.className = 'campus-photo-item';
  box.style.cssText = 'border:1px solid #cddde9;border-radius:12px;padding:16px;margin:12px 0;';

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/jpeg,image/png,image/webp';
  input.className = 'campus-photo-file';

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'Remove Photo';
  remove.onclick = () => box.remove();

  box.appendChild(input);
  box.appendChild(remove);
  $('campusPhotoItems').appendChild(box);
};
 $('addFaqItem').onclick = () => {
  const box = document.createElement('div');
  box.className = 'faq-item';
  box.style.cssText = 'border:1px solid #cddde9;border-radius:12px;padding:16px;margin:12px 0;';

  const question = document.createElement('textarea');
  question.className = 'faq-question';
  question.placeholder = 'Enter question';
  question.rows = 2;

  const answer = document.createElement('textarea');
  answer.className = 'faq-answer';
  answer.placeholder = 'Enter answer';
  answer.rows = 3;

  [question, answer].forEach(field => {
    field.style.cssText = 'display:block;width:100%;margin:8px 0;padding:10px;';
    box.appendChild(field);
  });

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.textContent = 'Remove Question';
  remove.onclick = () => box.remove();
  box.appendChild(remove);

  $('faqItems').appendChild(box);
};
const savedFaqText = String(existing.faq_text || '').replace(/\r\n?/g, '\n').trim();
const savedFaqPairs = savedFaqText ? savedFaqText.split(/\n\s*\n(?=Q:[ \t])/i) : [];
const legacyFaqEntries = [];
savedFaqPairs.forEach(entry => {
  const match = entry.match(/^Q:[ \t]*([\s\S]+?)\nA:[ \t]*([\s\S]*)$/i);
  if (!match || !match[1].trim() || !match[2].trim()) { legacyFaqEntries.push(entry); return; }
  $('addFaqItem').click();
  const box = $('faqItems').lastElementChild;
  box.querySelector('.faq-question').value = match[1].trim();
  box.querySelector('.faq-answer').value = match[2].trim();
});
if (legacyFaqEntries.length) {
  const label = document.createElement('label');
  label.textContent = 'Existing unstructured FAQ text (edit or clear to remove)';
  const input = document.createElement('textarea');
  input.id = 'legacyFaqText';
  input.rows = 4;
  input.style.cssText = 'display:block;width:100%;margin:8px 0;padding:10px;';
  input.value = legacyFaqEntries.join('\n\n');
  label.appendChild(input);
  $('faqItems').before(label);
}
 $('campusProfileEditForm').onsubmit=async e=>{
  e.preventDefault();
  const form=e.currentTarget;const data=new FormData(form);
  const chosenType=String(data.get('school_type')||'');
  if(chosenType&&!SCHOOL_TYPES.includes(chosenType)){setStatus('campusProfileStatus','Please choose a valid school type.','error');return;}
  const payload={campus_id:campus.id,updated_at:new Date().toISOString()};
  const lat=String(data.get('sb_latitude')??'').trim(),lng=String(data.get('sb_longitude')??'').trim();
  if((lat||lng)&&(!lat||!lng||!sbValidCoords(lat,lng))){setStatus('campusProfileStatus','Enter both valid coordinates, or leave both blank.','error');return;}
  if(Object.hasOwn(existing,'latitude')||lat||lng){payload.latitude=lat?Number(lat):null;payload.longitude=lng?Number(lng):null;}
  fields.forEach(([key])=>{payload[key]=String(data.get(key)||'').trim()||null});
  const collectPricing=id=>[...$(id).children].map(row=>Object.fromEntries([...row.querySelectorAll('[data-fee-key]')].map(el=>[el.dataset.feeKey,el.value.trim()])));
  const rows=collectPricing('feeRows').filter(v=>v.grade||v.original||v.discounted);
  const additional=collectPricing('extraRows').filter(v=>v.name||v.amount||v.period);
  const validAmount=v=>v!==''&&/^\d+$/.test(v)&&Number.isSafeInteger(Number(v));
  if(rows.some(v=>!v.grade||!validAmount(v.original)||!['monthly','annual','term'].includes(v.period)||(v.discounted!==''&&(!validAmount(v.discounted)||Number(v.discounted)>Number(v.original))))||additional.some(v=>!v.name||!validAmount(v.amount)||!v.period)){setStatus('campusProfileStatus','Complete fee rows and enter valid PKR amounts. Discounts cannot exceed original fees.','error');return;}
  let video=$('campusVideo').value.trim();
  const videoFile=$('campusVideoFile').files[0];
  try{if(videoFile){if(!['video/mp4','video/webm'].includes(videoFile.type)||!videoFile.size||videoFile.size>52428800)throw Error('Choose MP4 or WebM up to 50 MB.');}else if(video)video=parseSchoolVideo(video).url;}catch(error){setStatus('campusProfileStatus',error.message,'error');return;}
  payload.video_url=video||null;
  const offers=$('feeOffers').value.trim();
  const feeData={format:'schoolsbridge-fees-v1',legacy:payload.tuition_fee||'',rows,additional,offers,video:''};
  payload.tuition_fee=(rows.length||additional.length||offers)?JSON.stringify(feeData):payload.tuition_fee;
  if((payload.tuition_fee||'').length>10000){setStatus('campusProfileStatus','Fee information exceeds 10,000 characters. Shorten the entries.','error');return;}
  const faqPairs = [...document.querySelectorAll('#faqItems .faq-item')]
    .map(box => ({
      question: box.querySelector('.faq-question').value.trim(),
      answer: box.querySelector('.faq-answer').value.trim()
    }));
  if (faqPairs.some(item => Boolean(item.question) !== Boolean(item.answer))) {
    setStatus('campusProfileStatus','Please complete both the question and answer, or remove the incomplete question.','error');return;
  }
  const legacyText = $('legacyFaqText')?.value.trim() || '';
  payload.faq_text = [legacyText, ...faqPairs.filter(item => item.question && item.answer)
    .map(item => `Q: ${item.question}\nA: ${item.answer}`)].filter(Boolean).join('\n\n') || null;
  const urls=(payload.gallery_urls||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(urls.some(x=>!/^https:\/\//i.test(x))){setStatus('campusProfileStatus','Use HTTPS links for campus photos.','error');return;}
  const submit=form.querySelector('button[type="submit"]');submit.disabled=true;
  try{
   if(videoFile){setStatus('campusProfileStatus','Uploading video…','');payload.video_url=await uploadCampusVideo(campus.id,videoFile);}
const photoFiles = [...document.querySelectorAll('#campusPhotoItems .campus-photo-file')]
  .flatMap(input => Array.from(input.files || []));

if (photoFiles.length > 0) {
  const uploadedUrls = [];

  for (const file of photoFiles) {
    const url = await uploadCampusPhoto(campus.id, file);
    uploadedUrls.push(url);
  }

  payload.gallery_urls = [...urls, ...uploadedUrls].join('\n');
}

   await request('/rest/v1/campus_profiles?on_conflict=campus_id',{method:'POST',body:payload,authenticated:true,prefer:'resolution=merge-duplicates,return=minimal'});
   if(chosenType!==(campus.school_type||'')){
    await request('/rest/v1/campuses?id=eq.'+encodeURIComponent(campus.id),{method:'PATCH',body:{school_type:chosenType||null},authenticated:true,prefer:'return=minimal'});
   }
   closeModal();await loadAdmin();await loadPublic();setStatus('adminMessage','Campus profile saved. School Type updated if changed.','ok');
  }catch(error){setStatus('campusProfileStatus','Could not save: '+friendlyError(error),'error');}finally{submit.disabled=false;}
 };
}

function campusForm(){
 if(!state.schools.length){setStatus('adminMessage','Add a school before creating a campus.','error');return;}
 const labels=state.lang==='ur'?{province:'صوبہ منتخب کریں',district:'ضلع منتخب کریں',tehsil:'تحصیل منتخب کریں'}:{province:'Choose a province',district:'Choose a district',tehsil:'Choose a tehsil'};
 const schoolOptions='<option value="">'+escapeHTML(t('chooseSchool'))+'</option>'+state.schools.map(s=>'<option value="'+escapeHTML(s.id)+'">'+escapeHTML(localizedName(s))+'</option>').join('');
 showModal(t('createCampus'),
  '<form id="campusEditForm" class="formgrid">'+
  '<label class="full"><span>'+escapeHTML(t('chooseSchool'))+'</span><select id="campusSchool" name="school_id" required>'+schoolOptions+'</select></label>'+
  '<label><span>'+escapeHTML(t('country'))+'</span><input value="Pakistan" readonly /></label>'+
  '<label><span>'+escapeHTML(t('province'))+'</span><select id="campusProvince" required></select></label>'+
  '<label><span>'+escapeHTML(t('district'))+'</span><select id="campusDistrict" required disabled></select></label>'+
  '<label id="campusTehsilField"><span>'+escapeHTML(t('tehsil'))+'</span><select id="campusTehsil" required disabled></select></label>'+
  '<label class="full"><span>'+escapeHTML(t('maps'))+'</span><input name="google_maps_url" type="url" required placeholder="https://maps.app.goo.gl/..." /></label>'+
  '<label class="full"><span>'+escapeHTML(t('campusName'))+'</span><input name="campus_name" maxlength="250" placeholder="Main Campus" required /></label>'+
  '<label class="full"><span>'+escapeHTML(t('schoolType'))+'</span><select name="school_type" required>'+schoolTypeOptions('',true)+'</select></label>'+
  '<div class="full"><small id="campusLocationHint" class="secondary">'+escapeHTML(state.lang==='ur'?'ضلع منتخب کرنے کے بعد تحصیل منتخب کریں۔':'Select a district to see its tehsils. New campuses are unpublished until approved.')+'</small></div>'+
  '<div class="full formrow"><button class="primary" type="submit">'+escapeHTML(t('save'))+'</button><button class="outlined" id="cancelCampus" type="button">'+escapeHTML(t('cancel'))+'</button></div>'+
  '<div class="full status" id="campusFormStatus"></div></form>');
 $('cancelCampus').onclick=closeModal;
 const provinces=$('campusProvince'),districts=$('campusDistrict'),tehsils=$('campusTehsil');
 const districtOnly=()=>state.provinces.some(p=>p.id===provinces.value&&p.name==='Islamabad Capital Territory');
 const syncTehsilField=()=>{
  const hide=districtOnly();
  $('campusTehsilField').hidden=hide;
  tehsils.required=!hide;
  if(hide){tehsils.value='';tehsils.disabled=true;}
 };
 const showChoices=(select,items,placeholder,enabled=true)=>{
  items=[...items].sort((a,b)=>a.name.localeCompare(b.name));
  select.innerHTML='<option value="">'+escapeHTML(placeholder)+'</option>'+items.map(item=>'<option value="'+escapeHTML(item.id)+'">'+escapeHTML(item.name)+'</option>').join('');
  select.disabled=!enabled||items.length===0;
 };
 showChoices(provinces,state.provinces,labels.province);
 showChoices(districts,[],labels.district,false);
 showChoices(tehsils,[],labels.tehsil,false);
 provinces.onchange=()=>{
  showChoices(districts,state.districts.filter(d=>d.province_id===provinces.value),labels.district,!!provinces.value);
  showChoices(tehsils,[],labels.tehsil,false);
  syncTehsilField();
  $('campusLocationHint').textContent=districtOnly()
   ?(state.lang==='ur'?'اسلام آباد کے لیے صرف ضلع منتخب کریں؛ تحصیل کی ضرورت نہیں۔':'For Islamabad, select the district; no tehsil is required.')
   :(state.lang==='ur'?'ضلع منتخب کرنے کے بعد تحصیل منتخب کریں۔':'Select a district to see its tehsils.');
 };
 districts.onchange=()=>{
  const available=districtOnly()?[]:state.tehsils.filter(th=>th.district_id===districts.value);
  showChoices(tehsils,available,labels.tehsil,!!districts.value);
  syncTehsilField();
  $('campusLocationHint').textContent=districtOnly()
   ?(state.lang==='ur'?'اسلام آباد: صرف ضلع منتخب کریں اور گوگل میپس کا مقام درج کریں۔':'Islamabad: district only. Add the Google Maps location below.')
   :available.length?available.length+' tehsil(s) available.':'No tehsils registered for this district yet. Add them in Supabase first.';
 };
 $('campusEditForm').onsubmit=async(event)=>{
  event.preventDefault();
  const data=new FormData(event.currentTarget),mapUrl=validatedMapsUrl(data.get('google_maps_url'));
  const territoryOnly=districtOnly();
  const payload={school_id:String(data.get('school_id')||''),district_id:districts.value,tehsil_id:territoryOnly?null:(tehsils.value||null),google_maps_url:mapUrl,campus_name:String(data.get('campus_name')||'').trim(),school_type:String(data.get('school_type')||''),is_published:false};
  try {
   if(!state.schools.some(s=>s.id===payload.school_id))throw Error('Choose a school.');
   if(!state.districts.some(d=>d.id===payload.district_id&&d.province_id===provinces.value))throw Error('Select a province and district.');
   if(!territoryOnly){
    const th=state.tehsils.find(t=>t.id===payload.tehsil_id);
    if(!th||th.district_id!==districts.value)throw Error('Select a tehsil for this district.');
   }
   if(!mapUrl)throw Error('Please paste a valid HTTPS Google Maps share link.');
   if(!payload.campus_name)throw Error('Enter a campus name.');
   if(!SCHOOL_TYPES.includes(payload.school_type))throw Error('Choose a school type.');
   await request('/rest/v1/campuses',{method:'POST',body:payload,authenticated:true,prefer:'return=minimal'});
   closeModal();await loadAdmin();setStatus('adminMessage',t('campusSaved'),'ok');
  }catch(error){setStatus('campusFormStatus',friendlyError(error),'error');}
 };
}
async function toggleCampus(id){const campus=state.campuses.find(c=>c.id===id);if(!campus)return;const next=!campus.is_published;if(!window.confirm(t(next?'publishConfirm':'unpublishConfirm')))return;try{await request('/rest/v1/campuses?id=eq.'+encodeURIComponent(id),{method:'PATCH',body:{is_published:next},authenticated:true,prefer:'return=minimal'});await loadAdmin();await loadPublic();setStatus('adminMessage',t('campusUpdated'),'ok')}catch(error){setStatus('adminMessage',friendlyError(error),'error')}}
async function signOut(){const token=state.userToken;state.userToken=null;state.isAdmin=false;state.schools=[];state.campuses=[];state.areas=[];state.provinces=[];state.districts=[];state.cities=[];state.tehsils=[];try{if(token)await fetch(state.config.supabaseUrl.replace(/\/$/,'')+'/auth/v1/logout',{method:'POST',headers:{apikey:state.config.publishableKey,Authorization:'Bearer '+token}})}catch{}showAdminState();}


async function manageCampusReviews(campus,filter='pending',offset=0){
 if(!state.isAdmin)return;
 const token=state.userToken;
 showModal('Parent reviews — '+campus.campus_name,'<div id="reviewAdminPanel"><p>Loading reviews…</p></div>');
 const panel=$('reviewAdminPanel');
 try{
  const path='/rest/v1/school_reviews?select=id,parent_name,rating,review_text,status,created_at&campus_id=eq.'+encodeURIComponent(campus.id)+(filter==='all'?'':'&status=eq.'+filter)+'&order=created_at.desc,id.desc&limit=51&offset='+offset;
  const rows=await request(path,{authenticated:true});if(!panel.isConnected||token!==state.userToken)return;
  panel.innerHTML='<label>Review status <select id="reviewAdminFilter">'+['pending','approved','rejected','all'].map(x=>'<option value="'+x+'"'+(x===filter?' selected':'')+'>'+x+'</option>').join('')+'</select></label><p class="small">Approve genuine reviews, including critical feedback. Do not publish private information or abuse.</p><div id="reviewAdminList"></div><div class="actions"><button class="actionbtn" id="reviewAdminPrev" '+(offset===0?'disabled':'')+'>Previous</button><button class="actionbtn" id="reviewAdminNext" '+(rows.length<=50?'disabled':'')+'>Next</button></div><p id="reviewAdminMessage" role="status"></p>';
  $('reviewAdminFilter').onchange=e=>manageCampusReviews(campus,e.target.value,0);
  $('reviewAdminPrev').onclick=()=>manageCampusReviews(campus,filter,Math.max(0,offset-50));$('reviewAdminNext').onclick=()=>manageCampusReviews(campus,filter,offset+50);
  const list=$('reviewAdminList');list.innerHTML=rows.slice(0,50).map(r=>'<div class="dataitem"><strong>'+escapeHTML(r.parent_name)+' · '+Number(r.rating)+'/5</strong><p class="small">'+escapeHTML(r.status)+' · '+escapeHTML(new Date(r.created_at).toLocaleDateString())+'</p><p dir="auto" style="white-space:pre-wrap;overflow-wrap:anywhere">'+escapeHTML(r.review_text)+'</p><div class="actions">'+['approved','rejected','pending','delete'].filter(a=>a!==r.status).map(a=>'<button type="button" class="actionbtn" data-review-id="'+escapeHTML(r.id)+'" data-review-action="'+a+'">'+({approved:'Approve',rejected:'Reject',pending:'Return to pending',delete:'Delete'}[a])+'</button>').join(' ')+'</div></div>').join('')||'<p>No reviews in this category.</p>';
  list.onclick=async e=>{const b=e.target.closest('button[data-review-id]');if(!b||b.disabled||token!==state.userToken)return;const action=b.dataset.reviewAction;if(action==='delete'&&!confirm('Permanently delete this review?'))return;const controls=Array.from(list.querySelectorAll('button'));controls.forEach(x=>x.disabled=true);try{const target='/rest/v1/school_reviews?id=eq.'+encodeURIComponent(b.dataset.reviewId)+'&campus_id=eq.'+encodeURIComponent(campus.id);await request(target,action==='delete'?{method:'DELETE',authenticated:true,prefer:'return=minimal'}:{method:'PATCH',body:{status:action},authenticated:true,prefer:'return=minimal'});if(panel.isConnected&&token===state.userToken)manageCampusReviews(campus,filter,offset);}catch(err){if(panel.isConnected){$('reviewAdminMessage').textContent=friendlyError(err);controls.forEach(x=>x.disabled=false)}}};
 }catch(err){if(panel.isConnected)panel.textContent='Unable to load reviews: '+friendlyError(err);}
}


// Phase 2: featured schools; separate from ordinary school search.
let featuredItems=[], featuredError='', featuredRequest=0;
const sbText=(en,ur)=>state.lang==='ur'?ur:en;
function sbHttps(raw){try{const u=new URL(String(raw||'').trim());return u.protocol==='https:'?u.href:'';}catch{return '';}}
function sbShort(raw,max=125){const v=String(raw||'').replace(/\*\*/g,'').replace(/\s+/g,' ').trim();return v.length>max?v.slice(0,max-1)+'…':v;}
async function loadFeatured(){
 const generation=++featuredRequest;
 try{
  const raw=await request('/rest/v1/campuses?select=featured_rank,is_verified,is_partner,id,campus_name,school_id,is_published,school_type,google_maps_url,schools(name,name_ur,website,logo_url),districts(name,provinces(name)),tehsils(name,districts(name,provinces(name))),areas(name,cities(name,districts(name,provinces(name))))&is_published=eq.true&featured_rank=not.is.null&order=featured_rank.asc,id.asc&limit=24');
  const items=await Promise.all(raw.map(async row=>{
   const id=encodeURIComponent(row.id);
   const [profile,reviews]=await Promise.allSettled([
    request('/rest/v1/campus_profiles?select=curriculum,grades_offered,tuition_fee,gallery_urls&campus_id=eq.'+id+'&limit=1'),
    request('/rest/v1/rpc/sb_featured_review_summary',{method:'POST',body:{p_campus_id:row.id}})
   ]);
   return {row,profile:profile.status==='fulfilled'?(profile.value?.[0]||{}):{},rating:reviews.status==='fulfilled'?(reviews.value?.[0]||null):null};
  }));
  if(generation!==featuredRequest)return;
  featuredItems=items;featuredError='';renderFeatured();
 }catch(e){if(generation!==featuredRequest)return;featuredItems=[];featuredError=friendlyError(e);renderFeatured();}
}
function renderFeatured(){
 const section=$('sbFeatured'),track=$('sbFeaturedTrack');if(!section||!track)return;
 section.hidden=!featuredItems.length&&!featuredError;
 $('sbFeaturedStatus').textContent=featuredError?sbText('Featured schools are temporarily unavailable.','نمایاں اسکول فی الحال دستیاب نہیں ہیں۔'):'';
 track.innerHTML=featuredItems.map(({row,profile,rating})=>{
  const x=normalizeCampus(row),name=x.school||x.englishName||x.campus,place=[x.tehsil||x.legacyArea||x.legacyCity,x.district,x.province,'Pakistan'].filter(Boolean).join(' · ');
  const photo=String(profile.gallery_urls||'').split(/\r?\n/).map(sbHttps).find(Boolean),logo=sbHttps(x.logo_url);
  const rows=readFeePlan(profile.tuition_fee).rows;
  const periods=['monthly','annual','term'];
  const fees=periods.map(period=>{
   const values=rows.filter(r=>r.period===period).map(r=>r.discounted!==''&&r.discounted!=null?r.discounted:r.original).filter(v=>v!==''&&v!=null&&Number.isFinite(Number(v))&&Number(v)>=0).map(Number);
   if(!values.length)return '';
   const periodLabel={monthly:sbText('per month','ماہانہ'),annual:sbText('per year','سالانہ'),term:sbText('per term','فی ٹرم')}[period];
   return sbText('From ','کم از کم ')+'PKR '+Math.min(...values).toLocaleString('en-PK')+' / '+periodLabel;
  }).filter(Boolean);
  const tags=[row.is_verified===true?sbText('Verified','تصدیق شدہ'):'',row.is_partner===true?sbText('Partner school','شراکت دار اسکول'):'',x.school_type?schoolTypeLabel(x.school_type):''].filter(Boolean);
  const detail='profile.html?campus='+encodeURIComponent(x.id)+'&lang='+encodeURIComponent(state.lang);
  const contact='https://wa.me/923450977866?text='+encodeURIComponent('Hello SchoolsBridge.ai, I would like information about '+name+' — '+x.campus+'.');
  const reviewCount=Number(rating?.review_count||0),average=Number(rating?.average_rating);
  const ratingText=reviewCount>0&&Number.isFinite(average)?'★ '+average.toFixed(1)+' / 5 · '+reviewCount+' '+sbText('reviews','جائزے'):rating?sbText('No approved reviews yet','ابھی کوئی منظور شدہ جائزہ نہیں'):sbText('Ratings unavailable','درجہ بندی دستیاب نہیں');
  return '<article class="sb-featured-card"><div class="sb-featured-photo"><span>'+escapeHTML(sbText('Campus photo','کیمپس کی تصویر'))+'</span>'+(photo?'<img loading="lazy" alt="" src="'+escapeHTML(photo)+'">':'')+'</div><div class="sb-featured-info"><div class="sb-featured-name">'+(logo?'<img loading="lazy" alt="" src="'+escapeHTML(logo)+'">':'')+'<h3>'+escapeHTML(name)+'</h3></div>'+(x.campus&&x.campus!==name?'<p>'+escapeHTML(x.campus)+'</p>':'')+'<p>📍 '+escapeHTML(place)+'</p><div class="sb-featured-tags">'+tags.map(tg=>'<span class="tag">'+escapeHTML(tg)+'</span>').join('')+'</div><p>'+escapeHTML(sbText('Curriculum: ','نصاب: ')+ (sbShort(profile.curriculum)||sbText('Not listed','درج نہیں')))+'</p><p>'+escapeHTML(sbText('Grades: ','جماعتیں: ')+(sbShort(profile.grades_offered)||sbText('Not listed','درج نہیں')))+'</p><p style="color:#966000;font-weight:700">'+escapeHTML(ratingText)+'</p><div class="sb-featured-fee"><p><strong>'+escapeHTML(sbText('Tuition fees','تعلیمی فیس'))+'</strong></p>'+ (fees.length?fees.map(f=>'<p>'+escapeHTML(f)+'</p>').join(''):'<p>'+escapeHTML(sbText('Contact for fees','فیس کے لیے رابطہ کریں'))+'</p>')+'</div><div class="sb-featured-actions"><a class="maplink" href="'+detail+'">'+escapeHTML(sbText('View school','اسکول دیکھیں'))+'</a><a class="actionbtn" href="'+escapeHTML(contact)+'" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></article>';
 }).join('');
 track.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>img.remove(),{once:true}));
 const prev=$('sbFeaturedPrev'),next=$('sbFeaturedNext');
 prev.disabled=next.disabled=featuredItems.length<=1;
 const slide=direction=>track.scrollBy({left:direction*(state.lang==='ur'?-1:1)*((track.firstElementChild?.getBoundingClientRect().width||280)+18),behavior:'smooth'});
 prev.onclick=()=>slide(-1);next.onclick=()=>slide(1);
 prev.setAttribute('aria-label',sbText('Previous featured schools','پچھلے نمایاں اسکول'));
 next.setAttribute('aria-label',sbText('Next featured schools','اگلے نمایاں اسکول'));
}
function addFeaturedAdminButtons(){
 $('campusManagement').querySelectorAll('[data-action="edit-campus-profile"]').forEach(b=>{
  const c=state.campuses.find(x=>x.id===b.dataset.id);if(!c)return;
  const btn=document.createElement('button');btn.type='button';btn.className='actionbtn';btn.dataset.action='featured-settings';btn.dataset.id=c.id;
  btn.textContent=sbText('Featured settings','نمایاں ترتیبات')+(c.featured_rank!=null?' ★ '+c.featured_rank:'');
  b.parentElement.append(btn);
 });
}
function featuredSettings(c){
 if(!state.isAdmin||!state.userToken)return;
 showModal(sbText('Featured settings — ','نمایاں ترتیبات — ')+c.campus_name,`<form id="sbFeatureForm" class="formgrid">
 <p class="full secondary">${escapeHTML(sbText('Choose a display order (1 appears first). Only published campuses are displayed. Mark verification and partnership only when confirmed.','نمائش کی ترتیب منتخب کریں۔ صرف شائع شدہ کیمپس دکھائے جائیں گے۔ تصدیق اور شراکت داری صرف مستند معلومات پر منتخب کریں۔'))}</p>
 <label class="full" style="display:flex;flex-direction:row;align-items:center"><input type="checkbox" name="featured" style="width:22px;height:22px" ${c.featured_rank!=null?'checked':''}>${escapeHTML(sbText('Feature on homepage','ہوم پیج پر نمایاں کریں'))}</label>
 <label class="full">${escapeHTML(sbText('Display order (1–999)','نمائش کی ترتیب'))}<input type="number" name="rank" min="1" max="999" step="1" required value="${c.featured_rank??1}"></label>
 <label class="full" style="display:flex;flex-direction:row;align-items:center"><input type="checkbox" name="verified" style="width:22px;height:22px" ${c.is_verified?'checked':''}>${escapeHTML(sbText('Verified school','تصدیق شدہ اسکول'))}</label>
 <label class="full" style="display:flex;flex-direction:row;align-items:center"><input type="checkbox" name="partner" style="width:22px;height:22px" ${c.is_partner?'checked':''}>${escapeHTML(sbText('Confirmed partner school','تصدیق شدہ شراکت دار اسکول'))}</label>
 <div class="full formrow"><button class="primary" type="submit">${escapeHTML(t('save'))}</button><button id="sbFeatureCancel" type="button">${escapeHTML(t('cancel'))}</button></div><p class="full status" id="sbFeatureMessage"></p></form>`);
 $('sbFeatureCancel').onclick=closeModal;
 const form=$('sbFeatureForm');
 form.onsubmit=async e=>{
  e.preventDefault();const fd=new FormData(form),rank=Number(fd.get('rank')),enabled=fd.has('featured');
  if(enabled&&(!Number.isInteger(rank)||rank<1||rank>999))return;
  const submit=form.querySelector('button[type=submit]');submit.disabled=true;
  try{
   const updated=await request('/rest/v1/campuses?id=eq.'+encodeURIComponent(c.id),{method:'PATCH',body:{featured_rank:enabled?rank:null,is_verified:fd.has('verified'),is_partner:fd.has('partner')},authenticated:true,prefer:'return=representation'});
   if(!Array.isArray(updated)||updated.length!==1)throw Error('No campus updated. Check administrator permissions.');
   if($('sbFeatureForm')===form)closeModal();await loadAdmin();setStatus('adminMessage',sbText('Featured settings saved.','نمایاں ترتیبات محفوظ ہوگئیں۔'),'ok');
  }catch(err){if($('sbFeatureForm')===form)setStatus('sbFeatureMessage',friendlyError(err),'error');else setStatus('adminMessage',friendlyError(err),'error');}finally{submit.disabled=false;}
 };
}


// Phase 3A: public advanced search. Existing school profiles remain unchanged.
const sbAdvancedIds=['sbCurriculum','sbGrade','sbFacility','sbMinFee','sbMaxFee','sbSort'];
let sbSearchProfiles=new Map(),sbSearchRatings=new Map(),sbSearchGeneration=0;
let sbSearchReady=false,sbSearchFailed=false,sbRatingsLoading=false;
function sbSearchOptions(){
 const el=$('sbSort');if(!el)return;const old=el.value;
 const opts=[['','Default order','اصل ترتیب'],['name','Name A–Z','نام کے مطابق'],['feeAsc','Monthly fee: low to high','ماہانہ فیس: کم سے زیادہ'],['feeDesc','Monthly fee: high to low','ماہانہ فیس: زیادہ سے کم'],['rating','Highest parent rating','والدین کی بہترین درجہ بندی'],['distance','Nearest distance','قریب ترین فاصلہ']];
 el.innerHTML=opts.map(([v,en,ur])=>'<option value="'+v+'">'+escapeHTML(sbText(en,ur))+'</option>').join('');el.value=old;
}
function sbFeeValues(profile){
 return readFeePlan(profile?.tuition_fee).rows.filter(r=>r&&r.period==='monthly').map(r=>r.discounted!==''&&r.discounted!=null?r.discounted:r.original).filter(v=>v!==''&&v!=null&&Number.isFinite(Number(v))&&Number(v)>=0).map(Number);
}
function sbAdvancedResults(items){
 if(!$('sbAdvanced'))return items;
 const val=id=>$(id).value.trim(),norm=x=>String(x??'').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,' ').trim();
 const curr=norm(val('sbCurriculum')),grade=norm(val('sbGrade')),facility=norm(val('sbFacility')),lo=val('sbMinFee'),hi=val('sbMaxFee'),sort=val('sbSort');
 const active=!!(curr||grade||facility||lo||hi||sort.startsWith('fee'));
 const status=$('sbAdvancedStatus');
 if((lo&&(!Number.isFinite(+lo)||+lo<0))||(hi&&(!Number.isFinite(+hi)||+hi<0))||(lo&&hi&&+lo>+hi)){status.textContent=sbText('Enter a valid fee range.','درست فیس کی حد درج کریں۔');return [];}
 if(active&&!sbSearchReady){status.textContent=sbText('Loading profile details…','پروفائل کی معلومات لوڈ ہو رہی ہیں…');return [];}
 status.textContent=active&&sbSearchFailed?sbText('Some profile details could not be loaded; results may be incomplete.','کچھ پروفائل دستیاب نہیں؛ نتائج نامکمل ہو سکتے ہیں۔'):'';
 if(sort==='rating'&&sbRatingsLoading)status.textContent=sbText('Loading approved parent ratings…','منظور شدہ درجہ بندی لوڈ ہو رہی ہے…');
 const matches=(text,q)=>!q||norm(text).includes(q);
 const result=items.filter(x=>{
  const p=sbSearchProfiles.get(x.id);
  if(!matches(p?.curriculum,curr)||!matches(p?.grades_offered,grade)||!matches(p?.facilities,facility))return false;
  return !(lo||hi)||sbFeeValues(p).some(f=>(!lo||f>=+lo)&&(!hi||f<=+hi));
 });
 const fee=x=>{const values=sbFeeValues(sbSearchProfiles.get(x.id)).filter(f=>(!lo||f>=+lo)&&(!hi||f<=+hi));return values.length?Math.min(...values):null;};
 const rating=x=>{const r=sbSearchRatings.get(x.id);return Number(r?.review_count)>0&&Number.isFinite(Number(r?.average_rating))?Number(r.average_rating):null;};
 const compare=(a,b,desc)=>a==null?(b==null?0:1):b==null?-1:desc?b-a:a-b;
 if(sort==='name')result.sort((a,b)=>String(a.school||a.campus).localeCompare(String(b.school||b.campus)));
 if(sort.startsWith('fee'))result.sort((a,b)=>compare(fee(a),fee(b),sort==='feeDesc'));
 if(sort==='rating')result.sort((a,b)=>compare(rating(a),rating(b),true));
 return result;
}
async function sbLoadSearchProfiles(){
 if(!$('sbAdvanced'))return;
 const gen=++sbSearchGeneration;sbSearchProfiles=new Map();sbSearchRatings=new Map();sbSearchReady=false;sbSearchFailed=false;sbRatingsLoading=false;
 const ids=state.publicCampuses.map(x=>x.id);
 for(let i=0;i<ids.length;i+=50){
  try{
   const rows=await request('/rest/v1/campus_profiles?select=campus_id,curriculum,grades_offered,facilities,tuition_fee&campus_id=in.('+ids.slice(i,i+50).map(encodeURIComponent).join(',')+')&limit=50');
   if(gen!==sbSearchGeneration)return;
   for(const row of rows)sbSearchProfiles.set(row.campus_id,row);
  }catch{if(gen!==sbSearchGeneration)return;sbSearchFailed=true;}
 }
 if(gen!==sbSearchGeneration)return;sbSearchReady=true;renderPublic();
 if($('sbSort').value==='rating')void sbLoadRatings();
}
async function sbLoadRatings(){
 if(!$('sbAdvanced')||sbRatingsLoading)return;
 const gen=sbSearchGeneration;sbRatingsLoading=true;renderPublic();
 const ids=state.publicCampuses.map(x=>x.id).filter(id=>!sbSearchRatings.has(id));
 let failed=false;
 for(let i=0;i<ids.length;i+=8){
  const batch=ids.slice(i,i+8);
  const rows=await Promise.allSettled(batch.map(id=>request('/rest/v1/rpc/sb_featured_review_summary',{method:'POST',body:{p_campus_id:id}})));
  if(gen!==sbSearchGeneration)return;
  rows.forEach((r,j)=>{if(r.status==='fulfilled')sbSearchRatings.set(batch[j],r.value?.[0]||null);else failed=true;});
 }
 if(gen!==sbSearchGeneration)return;sbRatingsLoading=false;renderPublic();
 if(failed&&$('sbSort').value==='rating')$('sbAdvancedStatus').textContent=sbText('Some ratings could not be loaded.','کچھ درجہ بندی دستیاب نہیں۔');
}
function sbInitAdvanced(){
 if(!$('sbAdvanced'))return;
 sbSearchOptions();
 $('sbApply').onclick=()=>{if($('sbSort').value==='rating')void sbLoadRatings();renderPublic();$('schoolResults').scrollIntoView({behavior:'smooth'});};
 $('sbSort').onchange=()=>{if($('sbSort').value==='rating')void sbLoadRatings();renderPublic();};
 for(const id of sbAdvancedIds.slice(0,-1))$(id).onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('sbApply').click();}};
}


// Phase 3B: optional browser location and public campus map.
let sbGeoCoords=new Map(),sbGeoGeneration=0,sbGeoReady=false,sbGeoFailed=false;
let sbOrigin=null,sbMap=null,sbMapLayers=null,sbMapPromise=null,sbMapOpen=false,sbPicking=false,sbGeoMessage='',sbGeoMatches=[],sbGeoToken=0;
function sbValidCoords(lat,lng){
 return lat!==null&&lng!==null&&lat!==undefined&&lng!==undefined&&String(lat).trim()!==''&&String(lng).trim()!==''&&Number.isFinite(Number(lat))&&Number.isFinite(Number(lng))&&Math.abs(Number(lat))<=90&&Math.abs(Number(lng))<=180;
}
function sbDistance(a,b){
 const rad=x=>x*Math.PI/180;
 const q=Math.sin(rad(b[0]-a[0])/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(rad(b[1]-a[1])/2)**2;
 return 6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,q))));
}
function sbCampusDistance(x){const p=sbGeoCoords.get(x.id);return sbOrigin&&p?sbDistance(sbOrigin,p):null;}
function sbDistanceMarkup(x){const d=sbCampusDistance(x);return d===null?'':'<p class="small">'+escapeHTML(d.toFixed(1)+' km · '+sbText('straight-line distance','سیدھی لکیر کا فاصلہ'))+'</p>';}
function sbGeoResults(items){
 if(!$('sbNearMe'))return items;
 const distanceSort=$('sbSort')?.value==='distance';
 if(!sbOrigin)return items;
 const radius=Number($('sbRadius').value);
 const matched=items.filter(x=>{const d=sbCampusDistance(x);return d!==null&&d<=radius;});
 if(distanceSort)matched.sort((a,b)=>sbCampusDistance(a)-sbCampusDistance(b));
 return matched;
}
async function sbLoadGeo(){
 if(!$('sbNearMe'))return;
 const gen=++sbGeoGeneration;sbGeoReady=false;sbGeoFailed=false;sbGeoCoords=new Map();
 const ids=state.publicCampuses.map(x=>x.id);
 for(let i=0;i<ids.length;i+=50){
  try{
   const rows=await request('/rest/v1/campus_profiles?select=campus_id,latitude,longitude&campus_id=in.('+ids.slice(i,i+50).map(encodeURIComponent).join(',')+')&limit=50');
   if(gen!==sbGeoGeneration)return;
   for(const r of rows)if(sbValidCoords(r.latitude,r.longitude))sbGeoCoords.set(r.campus_id,[Number(r.latitude),Number(r.longitude)]);
  }catch{if(gen!==sbGeoGeneration)return;sbGeoFailed=true;}
 }
 if(gen!==sbGeoGeneration)return;sbGeoReady=true;renderPublic();
}
function sbResetGeo(){
 sbGeoToken++;sbOrigin=null;sbGeoMessage='';sbPicking=false;
 if($('sbPickPoint'))$('sbPickPoint').setAttribute('aria-pressed','false');
 if($('sbNearMe'))$('sbNearMe').disabled=false;
 if($('sbSort')?.value==='distance')$('sbSort').value='';
}
function sbSetOrigin(lat,lng){
 if(!sbValidCoords(lat,lng))return;
 sbOrigin=[Number(lat),Number(lng)];sbGeoMessage='';sbPicking=false;
 $('sbPickPoint').setAttribute('aria-pressed','false');
 if($('sbSort'))$('sbSort').value='distance';
 renderPublic();
 $('schoolResults').scrollIntoView({behavior:'smooth',block:'start'});
}
function sbGeoStatus(){
 const el=$('sbGeoStatus');if(!el)return;
 $('sbClearLocation').hidden=!sbOrigin;
 let msg='';
 if(sbGeoMessage==='pending')msg=sbText('Requesting your location…','آپ کا مقام معلوم کیا جا رہا ہے…');
 if(sbGeoMessage==='denied')msg=sbText('Location unavailable. Allow location access or choose a point on the map.','مقام دستیاب نہیں۔ اجازت دیں یا نقشے پر مقام منتخب کریں۔');
 if(sbGeoMessage==='unsupported')msg=sbText('Location is not supported. Choose a point on the map.','مقام دستیاب نہیں۔ نقشے پر مقام منتخب کریں۔');
 if(sbOrigin&&!sbGeoMessage)msg=sbText('Showing schools within ','اس فاصلے کے اندر اسکول: ')+$('sbRadius').value+' km. '+(sbGeoReady?'':sbText('Loading coordinates…','مختصات لوڈ ہو رہے ہیں…'));
 if(sbGeoFailed)msg+=' '+sbText('Some school coordinates could not be loaded.','کچھ اسکولوں کے مختصات لوڈ نہیں ہو سکے۔');
 if(sbOrigin&&sbGeoReady&&!sbGeoCoords.size)msg+=' '+sbText('No published schools have saved coordinates yet.','ابھی کسی شائع شدہ اسکول کے مختصات محفوظ نہیں ہیں۔');
 if(!sbOrigin&&$('sbSort')?.value==='distance')msg+=' '+sbText('Choose your location to sort by distance.','فاصلے کے مطابق ترتیب کے لیے مقام منتخب کریں۔');
 el.textContent=msg;
}
function sbLeaflet(){
 if(window.L)return Promise.resolve(window.L);
 if(sbMapPromise)return sbMapPromise;
 sbMapPromise=new Promise((resolve,reject)=>{
  const css=document.createElement('link');css.rel='stylesheet';css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';css.crossOrigin='anonymous';document.head.append(css);
  const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';script.crossOrigin='anonymous';
  script.onload=()=>window.L?resolve(window.L):reject(Error('Map library unavailable'));
  script.onerror=()=>reject(Error('Map library unavailable'));document.head.append(script);
 }).catch(e=>{sbMapPromise=null;throw e;});
 return sbMapPromise;
}
async function sbOpenMap(){
 sbMapOpen=true;$('sbMapPanel').hidden=false;$('sbShowMap').setAttribute('aria-expanded','true');
 $('schoolCards').hidden=true;
 $('sbMapStatus').textContent=sbText('Loading map…','نقشہ لوڈ ہو رہا ہے…');
 $('schoolResults').scrollIntoView({behavior:'smooth',block:'start'});
 try{
  const L=await sbLeaflet();if(!sbMapOpen)return;
  if(!sbMap){
   sbMap=L.map('sbMap',{minZoom:3,worldCopyJump:true}).setView([30.4,69.4],5);
   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).on('tileerror',()=>{$('sbMapStatus').textContent=sbText('Some map tiles failed to load. Try again or switch to list view.','نقشے کے کچھ حصے لوڈ نہیں ہوئے۔ فہرست دیکھیں یا دوبارہ کوشش کریں۔');}).addTo(sbMap);
   sbMapLayers=L.layerGroup().addTo(sbMap);
   sbMap.on('click',e=>{if(sbPicking){sbGeoToken++;$('sbNearMe').disabled=false;sbSetOrigin(e.latlng.lat,e.latlng.lng);}});
  }
  sbMap.invalidateSize();sbDrawMap(true);
 }catch{$('sbMapStatus').textContent=sbText('Map could not load. School list is still available.','نقشہ لوڈ نہیں ہوا۔ اسکولوں کی فہرست دستیاب ہے۔');$('schoolCards').hidden=false;}
}
function sbCloseMap(){
 sbMapOpen=false;sbPicking=false;$('sbPickPoint').setAttribute('aria-pressed','false');
 $('sbMapPanel').hidden=true;$('schoolCards').hidden=false;$('sbShowMap').setAttribute('aria-expanded','false');
}
function sbDrawMap(fit=false){
 if(!sbMapOpen||!sbMap||!sbMapLayers)return;
 const L=window.L;sbMapLayers.clearLayers();const points=[];
 for(const x of sbGeoMatches){
  const p=sbGeoCoords.get(x.id);if(!p)continue;points.push(p);
  const popup=document.createElement('div'),name=document.createElement('strong'),link=document.createElement('a');
  name.textContent=x.school||x.campus;link.textContent=sbText('View school profile','اسکول پروفائل دیکھیں');link.href='profile.html?campus='+encodeURIComponent(x.id)+'&lang='+encodeURIComponent(state.lang);
  popup.append(name,document.createElement('br'));
  const d=sbCampusDistance(x);if(d!==null){popup.append(document.createTextNode(d.toFixed(1)+' km'),document.createElement('br'));}
  popup.append(link);
  L.circleMarker(p,{radius:9,color:'#004773',weight:2,fillColor:'#00796f',fillOpacity:.9}).bindPopup(popup).addTo(sbMapLayers);
 }
 if(sbOrigin){
  L.circleMarker(sbOrigin,{radius:7,color:'#004773',fillColor:'#ffb21c',fillOpacity:1}).bindTooltip(sbText('Search location','تلاش کا مقام')).addTo(sbMapLayers);
  const ring=L.circle(sbOrigin,{radius:Number($('sbRadius').value)*1000,color:'#00796f',fillOpacity:.08}).addTo(sbMapLayers);
  if(fit)sbMap.fitBounds(ring.getBounds(),{padding:[15,15],maxZoom:14});
 }else if(fit&&points.length)sbMap.fitBounds(points,{padding:[30,30],maxZoom:14});else if(fit)sbMap.setView([30.4,69.4],5);
 $('sbMapStatus').textContent=sbPicking?sbText('Click the map to choose a search location.','تلاش کا مقام منتخب کرنے کے لیے نقشے پر کلک کریں۔'):points.length+' '+sbText('matching schools on map. Schools without coordinates are omitted.','مطابق اسکول نقشے پر ہیں۔ مختصات کے بغیر اسکول شامل نہیں۔');
}
function sbRenderGeo(items){
 if(!$('sbNearMe'))return;sbGeoMatches=items;sbGeoStatus();sbDrawMap(!sbPicking);
}
function sbInitGeo(){
 if(!$('sbNearMe'))return;
 $('sbNearMe').onclick=()=>{
  if(!navigator.geolocation){sbGeoMessage='unsupported';sbGeoStatus();return;}
  const token=++sbGeoToken;$('sbNearMe').disabled=true;sbGeoMessage='pending';sbGeoStatus();
  navigator.geolocation.getCurrentPosition(p=>{if(token!==sbGeoToken)return;$('sbNearMe').disabled=false;sbSetOrigin(p.coords.latitude,p.coords.longitude);},()=>{if(token!==sbGeoToken)return;$('sbNearMe').disabled=false;sbGeoMessage='denied';sbGeoStatus();},{enableHighAccuracy:false,timeout:12000,maximumAge:60000});
 };
 $('sbRadius').onchange=renderPublic;
 $('sbClearLocation').onclick=()=>{sbResetGeo();renderPublic();};
 $('sbShowMap').onclick=()=>{if(sbMapOpen)sbCloseMap();else void sbOpenMap();};
 $('sbListView').onclick=sbCloseMap;
 $('sbPickPoint').onclick=()=>{sbPicking=!sbPicking;$('sbPickPoint').setAttribute('aria-pressed',String(sbPicking));sbDrawMap(false);};
}


// Phase 3C: local, rule-based bilingual search; no external AI or API key.
function sbSmartNormalize(text){
 return String(text??'').normalize('NFKC').toLowerCase()
 .replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)))
 .replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064b-\u065f\u0670]/g,'')
 .replace(/[،]/g,',').replace(/\s+/g,' ').trim();
}
function sbSmartParse(text, locations=[]){
 let q=sbSmartNormalize(text), out={}, notes=[];
 const take=(key,choices)=>{
  for(const [pattern,value] of choices){if(pattern.test(q)){out[key]=value;q=q.replace(pattern,' ');return;}}
 };
 const amount='([0-9][0-9,]*(?:\\.[0-9]+)?)(?:\\s*(k|thousand|ہزار|لاکھ|lakh))?';
 const money=(n,u)=>Number(n.replace(/,/g,''))*(/^(k|thousand|ہزار)$/.test(u||'')?1000:/^(لاکھ|lakh)$/.test(u||'')?100000:1);
 const fee=(key,pattern,reverse=false)=>{
  const m=q.match(pattern);if(m){out[key]=money(m[1],m[2]);q=q.replace(m[0],' ');}
 };
 fee('max',new RegExp('(?:under|below|less than|up to|maximum|max|budget(?: of)?|at most)\\s*(?:pkr|rs\\.?|روپے)?\\s*'+amount+'(?![\\d,.])','i'));
 fee('min',new RegExp('(?:above|over|at least|minimum|min)\\s*(?:pkr|rs\\.?|روپے)?\\s*'+amount+'(?![\\d,.])','i'));
 if(out.max===undefined)fee('max',new RegExp(amount+'\\s*(?:روپے|روپیہ)?\\s*(?:سے کم|تک|سے زیادہ نہیں)'));
 if(out.min===undefined)fee('min',new RegExp(amount+'\\s*(?:روپے)?\\s*سے زیادہ'));
 take('curriculum',[[/\bcambridge\b|کیمبرج/g,'Cambridge'],[/\b(?:o[ -]?levels?)\b|او لیول/g,'O Level'],[/\b(?:a[ -]?levels?)\b|اے لیول/g,'A Level'],[/\bmatric(?:ulation)?\b|میٹرک/g,'Matric'],[/\bmontessori\b|مونٹیسوری/g,'Montessori'],[/\bib\b|آئی بی/g,'IB']]);
 const grade=q.match(/(?:\b(?:grade|class)\s*|جماعت\s*)(\d{1,2})(?!\d)/);
 if(grade){out.grade='Grade '+grade[1];q=q.replace(grade[0],' ');}
 take('grade',out.grade?[]:[[/\b(?:pre[ -]?nursery)\b|پری نرسری/g,'Pre-Nursery'],[/\bnursery\b|نرسری/g,'Nursery'],[/\bkindergarten\b|کنڈرگارٹن/g,'Kindergarten']]);
 take('type',[[/\bco[ -]?education(?:al)?\b|مخلوط تعلیم|مخلوط/g,'co_education'],[/\bgirls(?:\s+only)?\b|لڑکیوں کے لیے/g,'girls'],[/\bboys(?:\s+only)?\b|لڑکوں کے لیے/g,'boys']]);
 const facilities=[[/\blibrar(?:y|ies)\b|لائبریری/g,'library'],[/\bswimming pools?\b|سوئمنگ پول/g,'swimming pool'],[/\bscience lab(?:orator(?:y|ies)|s)?\b|سائنس لیب/g,'science lab'],[/\bcomputer lab(?:s|oratory)?\b|کمپیوٹر لیب/g,'computer lab'],[/\bplaygrounds?\b|کھیل کا میدان/g,'playground'],[/\btransport\b|ٹرانسپورٹ/g,'transport']];
 out.facilities=[];for(const [pat,v] of facilities){if(pat.test(q)){out.facilities.push(v);q=q.replace(pat,' ');}}
 const radius=q.match(/(\d+)\s*(?:km|kilometers?|کلومیٹر)/);
 if(radius){out.radius=Number(radius[1]);out.near=true;q=q.replace(radius[0],' ');}
 if(/\b(?:near me|nearby|closest|nearest)\b|میرے قریب|قریب ترین/.test(q)){out.near=true;q=q.replace(/\b(?:near me|nearby|closest|nearest)\b|میرے قریب|قریب ترین/g,' ');}
 take('sort',[[/\b(?:cheapest|lowest fees?|low cost)\b|سب سے کم فیس/g,'feeAsc'],[/\b(?:top rated|highest rated|best rated)\b|بہترین درجہ بندی/g,'rating']]);
 const aliases={'islamabad':['اسلام آباد'],'islamabad capital territory':['اسلام آباد کیپیٹل ٹیریٹری'],'lahore':['لاہور'],'karachi':['کراچی'],'peshawar':['پشاور'],'rawalpindi':['راولپنڈی'],'punjab':['پنجاب'],'sindh':['سندھ'],'khyber pakhtunkhwa':['خیبر پختونخوا','kpk'],'balochistan':['بلوچستان'],'quetta':['کوئٹہ'],'multan':['ملتان'],'faisalabad':['فیصل آباد']};
 const names=[...new Set(locations.filter(Boolean))].sort((a,b)=>b.length-a.length);
 const hits=[];
 for(const name of names){
  for(const alias of [sbSmartNormalize(name),...(aliases[sbSmartNormalize(name)]||[])]){
   const escaped=alias.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
   const pat=new RegExp('(^|[^\\p{L}\\p{N}])'+escaped+'(?=$|[^\\p{L}\\p{N}])','iu');
   if(pat.test(q)){hits.push(name);q=q.replace(pat,' ');break;}
  }
 }
 out.locations=hits;
 q=q.replace(/\b(?:find|show|search|looking|look|for|me|a|an|the|private|school|schools|with|within|in|at|and|of|monthly|tuition|fees?|pkr|rs|rupees|please|per month|i|want|need|good|best)\b/g,' ').replace(/اسکولوں|اسکول|سکول|تلاش کریں|تلاش|دکھائیں|نجی|ماہانہ|فیس|روپے|میں|کے لیے|کے ساتھ|اور|اچھے|بہترین|مجھے/g,' ').replace(/[?!.,:;]+/g,' ').replace(/\s+/g,' ').trim();
 out.remainder=q;
 return out;
}
let sbSmartCriteria=null;
function sbSmartExtra(items){
 if(!sbSmartCriteria)return items;
 const c=sbSmartCriteria;
 if(c.near&&!sbOrigin)return [];
 const norm=sbSmartNormalize;
 return items.filter(x=>{
  const location=[x.province,x.district,x.tehsil,x.legacyCity,x.legacyArea].map(norm);
  if(c.locations.some(v=>!location.includes(norm(v))))return false;
  const p=sbSearchProfiles.get(x.id);
  const grade=c.grade?.match(/^Grade (\d+)$/);
  if(grade){
   const n=grade[1], text=norm(p?.grades_offered);
   const roman=['','i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'][+n];
   const match=new RegExp('(?:grade|class|جماعت)\\s*'+n+'(?!\\d)');
   const range=[...text.matchAll(/(?:grades?|classes?|جماعت)\\s*(\\d+)\\s*(?:-|–|—|to|تا)\\s*(\\d+)/g)].some(m=>+n>=+m[1]&&+n<=+m[2]);
   const romans=roman&&[...text.matchAll(/(?:classes?|grades?)\\s+([ivx]+)\\s*(?:[-–—]|to)\\s*([ivx]+)/g)].some(m=>{const r=['','i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'];return r.indexOf(m[1])>0&&+n>=r.indexOf(m[1])&&+n<=r.indexOf(m[2]);});
   if(!match.test(text)&&!range&&!romans&&!(roman&&new RegExp('(?:class|grade)\\s+'+roman+'\\b').test(text)))return false;
  }
  if(c.facilities.some(v=>!norm(p?.facilities).includes(norm(v))))return false;
  if(c.remainder){const hay=[x.school,x.campus,x.englishName,x.urduName,...location,p?.curriculum,p?.grades_offered,p?.facilities].map(norm).join(' ');if(!c.remainder.split(' ').every(v=>hay.includes(v)))return false;}
  return true;
 });
}
function sbSmartStatus(){
 if($('sbSmartQuery'))$('sbSmartQuery').placeholder=sbText('Cambridge schools in Islamabad','اسلام آباد میں کیمبرج اسکول');
 const el=$('sbSmartStatus');if(!el||!sbSmartCriteria)return;
 const c=sbSmartCriteria, labels=[];
 if(c.locations.length)labels.push(c.locations.join(' / '));
 if(c.curriculum)labels.push(c.curriculum);
 if(c.grade)labels.push(c.grade);
 if(c.facilities.length)labels.push(c.facilities.join(', '));
 if(c.type)labels.push(schoolTypeLabel(c.type));
 if(c.min!==undefined)labels.push('PKR ≥ '+c.min.toLocaleString());
 if(c.max!==undefined)labels.push('PKR ≤ '+c.max.toLocaleString());
 if(c.near)labels.push($('sbRadius').value+' km');
 if(c.sort)labels.push($('sbSort').selectedOptions[0]?.textContent||c.sort);
 if(c.remainder)labels.push(sbText('Keywords: ','الفاظ: ')+c.remainder);
 el.textContent=sbText('Interpreted search: ','سمجھی گئی تلاش: ')+(labels.join(' · ')||sbText('All published schools','تمام شائع شدہ اسکول'))+
 (c.near&&!sbOrigin?sbText(' — Choose a location on the map or use Find schools near me.',' — نقشے پر مقام منتخب کریں یا میرے قریب اسکول تلاش کریں۔'):'')+
 (!sbSearchReady&&(c.grade||c.facilities.length||c.remainder)?sbText(' — Loading profile details…',' — پروفائل لوڈ ہو رہے ہیں…'):'');
}
function sbInitSmart(){
 if(!$('sbSmartForm'))return;
 $('sbSmartForm').onsubmit=e=>{
  e.preventDefault();
  const query=$('sbSmartQuery').value.trim();if(!query)return;
  if(!state.connected){$('sbSmartStatus').textContent=sbText('School data is not ready. Try again after it loads.','اسکولوں کی معلومات ابھی دستیاب نہیں۔');return;}
  const catalog=state.publicCatalog;
  const locations=[...catalog.provinces,...catalog.districts,...catalog.tehsils].map(x=>x.name).concat(state.publicCampuses.flatMap(x=>[x.province,x.district,x.tehsil,x.legacyCity,x.legacyArea]));
  const c=sbSmartParse(query,locations);
  if(c.radius!==undefined&&![5,10,20,50].includes(c.radius)){$('sbSmartStatus').textContent=sbText('Choose a supported radius: 5, 10, 20 or 50 km.','۵، ۱۰، ۲۰ یا ۵۰ کلومیٹر منتخب کریں۔');return;}
  if([c.min,c.max].some(v=>v!==undefined&&!Number.isFinite(v))||(c.min!==undefined&&c.max!==undefined&&c.min>c.max)){$('sbSmartStatus').textContent=sbText('Minimum fee exceeds maximum fee.','کم از کم فیس زیادہ سے زیادہ فیس سے بڑھ گئی ہے۔');return;}
  const origin=sbOrigin;
  $('clearFilters').click();
  sbSmartCriteria=c;
  if(c.near&&origin)sbOrigin=origin;
  if(c.radius!==undefined)$('sbRadius').value=String(c.radius);
  if(c.curriculum)$('sbCurriculum').value=c.curriculum;
  if(c.type)$('schoolTypeFilter').value=c.type;
  if(c.min!==undefined)$('sbMinFee').value=String(c.min);
  if(c.max!==undefined)$('sbMaxFee').value=String(c.max);
  if(c.sort||c.near)$('sbSort').value=c.sort||'distance';
  if(c.sort==='rating')void sbLoadRatings();
  $('sbSmartQuery').value=query;
  $('sbSmartClear').hidden=false;
  renderPublic();
  if(c.near&&!sbOrigin){void sbOpenMap().then(()=>{if(sbMapOpen&&sbMap&&!sbPicking)$('sbPickPoint').click();});}
  else $('schoolResults').scrollIntoView({behavior:'smooth',block:'start'});
 };
 $('sbSmartClear').onclick=()=>{$('clearFilters').click();};
 for(const b of document.querySelectorAll('[data-smart-query]'))b.onclick=()=>{$('sbSmartQuery').value=b.dataset.smartQuery;$('sbSmartForm').requestSubmit();};
}

// UI events
$('homeLink').onclick=()=>switchView('directory');$('navDirectory').onclick=()=>switchView('directory');$('navAdmin').onclick=()=>switchView('admin');$('languageButton').onclick=()=>{state.lang=state.lang==='en'?'ur':'en';updateLabels();populateFilters()};
$('nameFilter').oninput=renderPublic;
$('provinceFilter').onchange=()=>{$('districtFilter').value='';$('tehsilFilter').value='';populateFilters();renderPublic()};
$('districtFilter').onchange=()=>{$('tehsilFilter').value='';populateFilters();renderPublic()};
$('tehsilFilter').onchange=renderPublic;
if($('schoolTypeFilter'))$('schoolTypeFilter').onchange=renderPublic;
$('clearFilters').onclick=()=>{sbSmartCriteria=null;if($('sbSmartQuery')){$('sbSmartQuery').value='';$('sbSmartStatus').textContent='';$('sbSmartClear').hidden=true;}sbResetGeo();for(const id of sbAdvancedIds)if($(id))$(id).value='';$('nameFilter').value='';$('provinceFilter').value='';$('districtFilter').value='';$('tehsilFilter').value='';if($('schoolTypeFilter'))$('schoolTypeFilter').value='';populateFilters();renderPublic()};
$('configForm').onsubmit=async (event)=>{event.preventDefault();state.config={supabaseUrl:$('setupUrl').value.trim().replace(/\/$/,''),publishableKey:$('setupKey').value.trim()};if(!validSetup()){setStatus('configMessage','Enter a valid https://project.supabase.co URL and an sb_publishable_ key.','error');return;}localWrite(state.config);setStatus('configMessage',t('setupSaved'),'ok');await loadPublic();$('setupPanel').hidden=true;$('loginPanel').hidden=false;};
$('changeConnection').onclick=()=>{$('setupPanel').hidden=false;$('loginPanel').hidden=true;$('setupUrl').value=state.config.supabaseUrl;$('setupKey').value=state.config.publishableKey};
$('loginForm').onsubmit=async(event)=>{event.preventDefault();const email=$('loginEmail').value.trim(),password=$('loginPassword').value;if(!email||!password){setStatus('loginMessage',t('passwordError'),'error');return;}const button=$('loginButton');button.disabled=true;try{await signIn(email,password);$('loginPassword').value='';}catch(error){setStatus('loginMessage','Sign-in failed: '+friendlyError(error),'error');state.userToken=null;state.isAdmin=false;$('loginPanel').hidden=false;}finally{button.disabled=false}};
$('adminSignOut').onclick=signOut;$('blockedSignout').onclick=signOut;$('retryAdmin').onclick=checkAdminAccess;
$('addSchoolButton').onclick=()=>schoolForm(null);$('addCampusButton').onclick=campusForm;
$('schoolManagement').onclick=event=>{const button=event.target.closest('button[data-action]');if(button?.dataset.action==='edit-school'){const school=state.schools.find(s=>s.id===button.dataset.id);if(school)schoolForm(school)}};
$('campusManagement').onclick=event=>{const button=event.target.closest('button[data-action]');if(!button)return;if(button.dataset.action==='featured-settings'){const campus=state.campuses.find(c=>c.id===button.dataset.id);if(campus)featuredSettings(campus);return;}if(button.dataset.action==='manage-reviews'){const campus=state.campuses.find(c=>c.id===button.dataset.id);if(campus)manageCampusReviews(campus);}else if(button.dataset.action==='toggle-campus')toggleCampus(button.dataset.id);else if(button.dataset.action==='edit-campus-profile'){const campus=state.campuses.find(c=>c.id===button.dataset.id);if(campus)campusProfileForm(campus);}};
$('closeModal').onclick=closeModal;$('modalOverlay').onclick=event=>{if(event.target===$('modalOverlay'))closeModal()};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modalOverlay').hidden)closeModal()});

initializeEnhancements();sbInitAdvanced();sbInitGeo();sbInitSmart();state.config=currentConfig();updateLabels();$('setupUrl').value=state.config.supabaseUrl||'https://xmzrevedabfoehqrfi.supabase.co';$('setupKey').value=state.config.publishableKey||'';if(IS_ADMIN_PAGE){switchView('admin');}else{loadPublic();}

// Phase 4A: public statistics and confirmed partners; no private records or new database access.
function sb4Render(){
 const box=$('sb4PartnerList');if(!box)return;
 const ready=state.connected&&validSetup();
 const rows=ready?state.publicCampuses.filter(x=>x.is_published):[];
 const schools=new Set(rows.map(x=>x.schoolId).filter(Boolean));
 const partners=new Map();
 rows.filter(x=>x.isPartner&&x.schoolId).forEach(x=>{
   if(!partners.has(x.schoolId)||(!partners.get(x.schoolId).logo_url&&x.logo_url))partners.set(x.schoolId,x);
 });
 for(const [id,n] of [['sb4Schools',schools.size],['sb4Campuses',rows.length],['sb4Partners',partners.size]])$(id).textContent=ready?String(n):'—';
 $('sb4StatsStatus').textContent=ready?sbText('Counts reflect published records loaded from the directory'+(rows.length>=1000?' (up to 1,000 campuses).':'.'),'اعداد ڈائریکٹری سے حاصل کردہ شائع شدہ ریکارڈ کے مطابق ہیں'+(rows.length>=1000?' (زیادہ سے زیادہ ۱۰۰۰ کیمپس)۔':'۔')):sbText('Statistics are not available yet.','اعداد ابھی دستیاب نہیں ہیں۔');
 box.replaceChildren();
 for(const x of partners.values()){
   const a=document.createElement('a');a.className='sb4-partner';a.href='profile.html?campus='+encodeURIComponent(x.id)+'&lang='+encodeURIComponent(state.lang);
   const name=state.lang==='ur'?(x.urduName||x.englishName):(x.englishName||x.urduName);
   const logo=sbHttps(x.logo_url);
   if(logo){const img=document.createElement('img');img.src=logo;img.alt='';img.loading='lazy';img.addEventListener('error',()=>img.remove(),{once:true});a.append(img);}
   const label=document.createElement('span');label.textContent=name||x.campus;a.append(label);box.append(a);
 }
 $('sb4PartnerStatus').textContent=!ready?sbText('Partner information is temporarily unavailable.','شراکت داروں کی معلومات فی الحال دستیاب نہیں ہیں۔'):partners.size?'':sbText('No confirmed partner schools are currently published.','فی الحال کوئی تصدیق شدہ شراکت دار اسکول شائع نہیں ہے۔');
}

// Phase 4B: parent inquiries. Public site key only; never place a secret here.
const SB4B_SITE_KEY = '0x4AAAAAAGi_5Oll8lfrLTco';
// Structured child inquiry data uses the existing private message field.
// No new API fields, table grants, or changes to CAPTCHA are required.
const SB_CHILD_PREFIX='SB_CHILDREN_V1\n';
function sbChildOptions(){
 const grades=[['','Not specified','درج نہیں'],['Playgroup','Playgroup','پلے گروپ'],['Nursery','Nursery','نرسری'],['KG','Kindergarten / Prep','کنڈرگارٹن / پریپ'],...Array.from({length:12},(_,i)=>['Grade '+(i+1),'Grade '+(i+1),'جماعت '+(i+1)]),['O Level','O Level','او لیول'],['A Level','A Level','اے لیول'],['Not sure','Not sure','یقین نہیں']];
 const ages=[['','Select age (optional)','عمر منتخب کریں (اختیاری)'],['Under 2','Under 2','دو سال سے کم'],...Array.from({length:17},(_,i)=>[String(i+2),String(i+2),String(i+2)]),['19+','19+','19+']];
 const genders=[['','Prefer not to say','بتانا نہیں چاہتے'],['Boy','Boy','لڑکا'],['Girl','Girl','لڑکی'],['Other','Other','دیگر']];
 const curricula=[['','Not specified','درج نہیں'],['Matric','Matric / National curriculum','میٹرک / قومی نصاب'],['Cambridge','Cambridge','کیمبرج'],['IB','International Baccalaureate','آئی بی'],['Other','Other','دیگر'],['Not sure','Not sure','یقین نہیں']];
 return {grades,ages,genders,curricula};
}
function sbChildLabel(en,ur){
 const node=document.createElement('span');
 node.dataset.childEn=en;node.dataset.childUr=ur;node.textContent=sbText(en,ur);return node;
}
function sbChildFormInit(form){
 const container=$('sbChildren'),count=$('sbChildCount'),add=$('sbAddChild');
 if(!container||!count||!add)return null;
 const {grades,ages,genders,curricula}=sbChildOptions();
 const select=(field,options,required=false)=>{
  const el=document.createElement('select');el.dataset.childField=field;el.required=required;
  for(const [value,en,ur] of options){const op=document.createElement('option');op.value=value;op.dataset.childEn=en;op.dataset.childUr=ur;op.textContent=sbText(en,ur);el.append(op);}return el;
 };
 const label=(en,ur,control)=>{const el=document.createElement('label');el.append(sbChildLabel(en,ur),control);return el;};
 const addCard=()=>{
  const number=container.children.length+1;
  const card=document.createElement('fieldset');card.className='sb-child-card';
  const legend=document.createElement('legend');legend.append(sbChildLabel('Child '+number,'بچہ '+number));card.append(legend);
  const grid=document.createElement('div');grid.className='sb-child-grid';
  const name=document.createElement('input');name.type='text';name.maxLength=40;name.dir='auto';name.autocomplete='off';name.dataset.childField='first_name';
  grid.append(label('First name (optional)','پہلا نام (اختیاری)',name),
    label('Age (optional)','عمر (اختیاری)',select('age',ages)),
    label('Gender (optional)','جنس (اختیاری)',select('gender',genders)),
    label('Current grade (optional)','موجودہ جماعت (اختیاری)',select('current_grade',grades)),
    label('Required admission grade','مطلوبہ داخلہ جماعت',select('required_grade',grades.map(x=>x[0]?x:['','Select grade','جماعت منتخب کریں']),true)),
    label('Preferred curriculum (optional)','پسندیدہ نصاب (اختیاری)',select('curriculum',curricula)));
  const now=new Date().getFullYear();
  const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const urMonths=['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر'];
  grid.append(label('Admission month (optional)','داخلے کا مہینہ (اختیاری)',select('admission_month',[['','Month','مہینہ'],...months.map((m,i)=>[String(i+1).padStart(2,'0'),m,urMonths[i]])])),
   label('Admission year (optional)','داخلے کا سال (اختیاری)',select('admission_year',[['','Year','سال'],...Array.from({length:5},(_,i)=>[String(now+i),String(now+i),String(now+i)])])));
  card.append(grid);container.append(card);
 };
 const resize=n=>{n=Math.min(5,Math.max(1,Number(n)||1));while(container.children.length>n)container.lastElementChild.remove();while(container.children.length<n)addCard();count.value=String(n);add.disabled=n===5;};
 count.addEventListener('change',()=>resize(count.value));
 add.addEventListener('click',()=>{if(container.children.length<5){resize(container.children.length+1);container.lastElementChild.querySelector('input')?.focus();}});
 $('languageButton').addEventListener('click',()=>{container.querySelectorAll('[data-child-en]').forEach(el=>{el.textContent=sbText(el.dataset.childEn,el.dataset.childUr);});});
 resize(count.value);
 return {read:()=>Array.from(container.children,card=>Object.fromEntries(Array.from(card.querySelectorAll('[data-child-field]'),el=>[el.dataset.childField,el.value.trim()]))),reset:()=>{container.replaceChildren();resize(1);}};
}
function sbEncodeChildInquiry(children,message){
 const result=SB_CHILD_PREFIX+JSON.stringify({children,message:String(message||'').trim()});
 if(result.length>2000)throw Error('Child inquiry exceeds message limit');
 return result;
}
function sbDecodeChildInquiry(message){
 if(typeof message!=='string'||!message.startsWith(SB_CHILD_PREFIX))return null;
 try{const data=JSON.parse(message.slice(SB_CHILD_PREFIX.length));if(!Array.isArray(data.children)||data.children.length<1||data.children.length>5||!data.children.every(c=>c&&typeof c==='object'&&!Array.isArray(c))||typeof data.message!=='string')return null;return data;}catch{return null;}
}
function sbShowInquiryChildren(card,data){
 const title=document.createElement('h4');title.textContent=sbText('Child / student details','بچے / طالب علم کی معلومات')+' ('+data.children.length+')';card.append(title);
 for(const [i,child] of data.children.entries()){
  const box=document.createElement('section');box.style.cssText='border:1px solid #d9e9ed;border-radius:10px;padding:12px;margin:8px 0;background:#f8fbfd;overflow-wrap:anywhere';
  const h=document.createElement('strong');h.textContent=sbText('Child '+(i+1),'بچہ '+(i+1));box.append(h);
  for(const [key,en,ur] of [['first_name','First name','پہلا نام'],['age','Age','عمر'],['gender','Gender','جنس'],['current_grade','Current grade','موجودہ جماعت'],['required_grade','Required grade','مطلوبہ جماعت'],['curriculum','Curriculum','نصاب'],['admission_month','Admission month','داخلے کا مہینہ'],['admission_year','Admission year','داخلے کا سال']]){
   if(typeof child[key]!=='string'||!child[key])continue;
   const p=document.createElement('p');p.textContent=sbText(en,ur)+': '+child[key];box.append(p);
  }card.append(box);
 }
}

function sb4bInit(){
 const form=$('sbInquiryForm');
 if(form){
  const childForm=sbChildFormInit(form);
  let widget=null,token='',busy=false;
  const send=$('sbInquirySend');
  const msg=(en,ur,kind='')=>setStatus('sbInquiryStatus',sbText(en,ur),kind);
  const sync=()=>{send.disabled=busy||!token||!validSetup();};
  if(SB4B_SITE_KEY.startsWith('REPLACE_')){msg('Online inquiries are not available yet.','آن لائن درخواستیں ابھی دستیاب نہیں ہیں۔');return;}
  const script=document.createElement('script');script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';script.async=true;
  script.onload=()=>{try{widget=window.turnstile.render('#sbCaptcha',{sitekey:SB4B_SITE_KEY,callback:v=>{token=v;sync();},'expired-callback':()=>{token='';sync();},'error-callback':()=>{token='';sync();msg('Verification unavailable. Please reload.','تصدیق دستیاب نہیں۔ صفحہ دوبارہ کھولیں۔','error');}});}catch{msg('Verification unavailable.','تصدیق دستیاب نہیں۔','error');}};
  script.onerror=()=>msg('Verification unavailable. Please reload.','تصدیق دستیاب نہیں۔ صفحہ دوبارہ کھولیں۔','error');document.head.append(script);
  form.addEventListener('submit',async e=>{e.preventDefault();if(busy||!token||!validSetup())return;const body=Object.fromEntries(new FormData(form));
   if(childForm){
    try{const children=childForm.read();body.grade=children.map(c=>c.required_grade).join(', ');body.message=sbEncodeChildInquiry(children,body.message);}
    catch{msg('Please shorten the additional message or child names and retry.','اضافی پیغام یا نام مختصر کر کے دوبارہ کوشش کریں۔','error');return;}
   }
   busy=true;sync();body.captcha_token=token;
   try{const result=await request('/functions/v1/submit-parent-inquiry',{method:'POST',body});if(result?.success!==true)throw Error('Submission failed');form.reset();childForm?.reset();msg('Inquiry submitted successfully. Thank you!','درخواست کامیابی سے بھیج دی گئی۔ شکریہ!','ok');}
   catch{msg('Unable to submit. Please verify again and retry.','درخواست نہیں بھیجی جا سکی۔ دوبارہ تصدیق کریں۔','error');}
   finally{token='';busy=false;sync();if(widget!==null)window.turnstile.reset(widget);}
  });
 }
 const list=$('sbInquiryList');if(!list)return;
 const panel=$('adminData'),filter=$('sbInquiryFilter'),load=$('sbInquiryLoad');
 let version=0;
 const active=()=>state.isAdmin&&!!state.userToken&&!panel.hidden;
 const status=(en,ur,kind='')=>setStatus('sbAdminInquiryStatus',sbText(en,ur),kind);
 const states=[['new','New','نئی'],['contacted','Contacted','رابطہ ہوا'],['in_progress','In progress','جاری'],['closed','Closed','بند']];
 const clear=()=>{version++;list.replaceChildren();$('sbAdminInquiryStatus').textContent='';load.disabled=false;};
 new MutationObserver(()=>{if(!active())clear();}).observe(panel,{attributes:true,attributeFilter:['hidden']});
 for(const id of ['adminSignOut','blockedSignout'])$(id)?.addEventListener('click',clear);
 async function refresh(){
  if(!active()){clear();return;}const v=++version,session=state.userToken;load.disabled=true;list.replaceChildren();status('Loading…','لوڈ ہو رہا ہے…');
  const still=()=>v===version&&active()&&session===state.userToken;
  try{const rows=await request('/rest/v1/parent_inquiries?select=id,parent_name,phone,email,province,district,city,preferred_school,grade,budget,message,status,admin_notes,created_at&order=created_at.desc&limit=100'+(filter.value?'&status=eq.'+encodeURIComponent(filter.value):''),{authenticated:true});if(!still())return;
   status(rows.length?`${rows.length} inquiries loaded.`:'No inquiries found.',rows.length?`${rows.length} درخواستیں لوڈ ہوئیں۔`:'کوئی درخواست نہیں ملی۔');
   for(const r of rows){const card=document.createElement('article');card.className='dataitem';const heading=document.createElement('h3');heading.textContent=r.parent_name||'—';card.append(heading);
    const childData=sbDecodeChildInquiry(r.message);
    for(const [key,en,ur] of [['phone','Phone','فون'],['email','Email','ای میل'],['province','Province','صوبہ'],['district','District','ضلع'],['city','City','شہر'],['preferred_school','School','اسکول'],['grade','Grade','جماعت'],['budget','Budget (PKR)','بجٹ'],['message','Message','پیغام'],['created_at','Received','موصول']]){const value=key==='message'&&childData?childData.message:r[key];if(!value)continue;const line=document.createElement('p');line.textContent=sbText(en,ur)+': '+value;card.append(line);}
    if(childData)sbShowInquiryChildren(card,childData);
    const sl=document.createElement('label');sl.textContent=sbText('Status','حالت');const select=document.createElement('select');for(const [val,en,ur] of states){const opt=document.createElement('option');opt.value=val;opt.textContent=sbText(en,ur);select.append(opt);}select.value=r.status;sl.append(select);card.append(sl);
    const nl=document.createElement('label');nl.textContent=sbText('Private admin notes','نجی انتظامی نوٹس');const notes=document.createElement('textarea');notes.maxLength=4000;notes.value=r.admin_notes||'';nl.append(notes);card.append(nl);
    const actions=document.createElement('div');actions.className='formrow';const save=document.createElement('button');save.className='primary';save.type='button';save.textContent=sbText('Save changes','محفوظ کریں');const del=document.createElement('button');del.type='button';del.className='warning';del.textContent=sbText('Delete inquiry','درخواست حذف کریں');actions.append(save,del);card.append(actions);
    async function mutate(remove){if(!still())return;if(remove&&!confirm(sbText('Permanently delete this inquiry?','یہ درخواست مستقل حذف کریں؟')))return;save.disabled=del.disabled=true;try{const result=await request('/rest/v1/parent_inquiries?id=eq.'+encodeURIComponent(r.id),{method:remove?'DELETE':'PATCH',...(remove?{}:{body:{status:select.value,admin_notes:notes.value.trim()}}),authenticated:true,prefer:'return=representation'});if(!still())return;if(!Array.isArray(result)||result.length!==1)throw Error('No row changed');await refresh();}catch{if(still())status('Change failed. Refresh and try again.','تبدیلی ناکام۔ دوبارہ کوشش کریں۔','error');}finally{save.disabled=del.disabled=false;}}
    save.onclick=()=>mutate(false);del.onclick=()=>mutate(true);list.append(card);
   }
  }catch{if(still())status('Unable to load inquiries. Check administrator access.','درخواستیں لوڈ نہیں ہو سکیں۔ انتظامی رسائی چیک کریں۔','error');}finally{if(still())load.disabled=false;}
 }
 load.onclick=refresh;filter.onchange=refresh;
 $('languageButton').addEventListener('click',()=>{if(active()&&list.childElementCount)refresh();});
}
sb4bInit();
