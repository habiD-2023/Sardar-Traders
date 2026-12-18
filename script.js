/* Sardar Traders — site script (menu, filters, enquiry list, English/Urdu toggle) */
document.querySelectorAll('option').forEach(o=>o.setAttribute('value',o.value)); // keep English values when text is translated

const UR={
"Your trusted stop for everyday essentials":"روزمرہ ضروریات کے لیے آپ کا قابلِ اعتماد ٹھکانہ",
"Quality goods. Straightforward service.":"معیاری مال۔ سیدھی سادی خدمت۔",
"SARDAR":"سردار","TRADERS":"ٹریڈرز","ESSENTIALS, EVERY DAY.":"روزمرہ ضروریات، ہر روز۔",
"Home":"ہوم","Our products":"ہماری مصنوعات","About us":"ہمارے بارے میں","Contact":"رابطہ","Explore products":"مصنوعات دیکھیں",
"YOUR EVERYDAY GOODS PARTNER":"روزمرہ اشیاء میں آپ کا ساتھی",
"Good essentials.":"اچھی اشیاء۔","Good people.":"اچھے لوگ۔","Good business.":"اچھا کاروبار۔",
"From the kitchen shelf to the daily essentials list, find the products you rely on — all in one trusted place.":"باورچی خانے کی الماری سے روزمرہ کی فہرست تک، جن چیزوں پر آپ بھروسا کرتے ہیں وہ سب ایک ہی قابلِ اعتماد جگہ پر۔",
"Discover our range":"ہماری پوری رینج دیکھیں","Get to know us":"ہمارے بارے میں جانیں",
"A dependable choice for everyday buyers":"روزمرہ خریداروں کے لیے ایک بھروسے مند انتخاب",
"01 / DAILY PANTRY":"01 / روزمرہ راشن","Made for the everyday":"روزمرہ کے لیے بنایا گیا",
"Thoughtful everyday selection":"سوچ سمجھ کر چنا گیا روزمرہ انتخاب","FLOUR · OIL · TEA · MORE":"آٹا · تیل · چائے · اور بہت کچھ",
"SCROLL TO EXPLORE":"نیچے جا کر دیکھیں","BUILT ON TRUST":"بھروسے پر قائم",
"Everyday essentials":"روزمرہ ضروریات","The goods people need, day after day.":"وہ اشیاء جن کی لوگوں کو ہر روز ضرورت ہوتی ہے۔",
"Buyer-first service":"خریدار کو اوّلیت","Helpful, straightforward and personal.":"مددگار، سیدھی اور ذاتی توجہ کے ساتھ۔",
"A practical selection":"کارآمد انتخاب","A useful range in one convenient place.":"ایک ہی آسان جگہ پر کارآمد رینج۔",
"WHAT WE OFFER":"ہم کیا پیش کرتے ہیں","Stock up on the":"اچھی چیزوں کا","good stuff.":"ذخیرہ کریں۔",
"A considered range of everyday products for homes, shops and buyers. Browse the categories and tell us what you need.":"گھروں، دکانوں اور خریداروں کے لیے روزمرہ مصنوعات کی سوچی سمجھی رینج۔ زمرے دیکھیں اور ہمیں بتائیں کہ آپ کو کیا چاہیے۔",
"Enquire about products":"مصنوعات کے بارے میں پوچھیں","BROWSE THE RANGE":"رینج دیکھیں",
"All products":"تمام مصنوعات","Pantry":"راشن","Dairy":"ڈیری","Feed & grain":"چارہ اور اناج",
"Flours":"آٹا","Everyday flour for daily cooking and baking.":"روزمرہ پکانے اور بیکنگ کے لیے آٹا۔","THE PANTRY STAPLE":"راشن کی بنیادی چیز",
"Cooking oils":"کوکنگ آئل","Cooking oils for everyday kitchen needs.":"باورچی خانے کی روزمرہ ضروریات کے لیے کوکنگ آئل۔","KITCHEN ESSENTIAL":"باورچی خانے کی ضرورت",
"Tea":"چائے","A familiar favourite for a proper cup.":"ایک جانی پہچانی پسند، بہترین پیالی کے لیے۔","A DAILY MOMENT":"روزمرہ کا ایک خوشگوار لمحہ",
"Kal":"کھل","A practical option for feed and grain requirements.":"چارے اور اناج کی ضروریات کے لیے ایک عملی انتخاب۔","GRAIN & FEED":"اناج اور چارہ",
"Chokar":"چوکر","Wheat bran for regular feed needs.":"روزمرہ چارے کی ضروریات کے لیے گندم کا چوکر۔","A USEFUL DAILY SUPPLY":"روزمرہ کی کارآمد فراہمی",
"Milk packs":"دودھ کے پیک","Convenient milk packs for everyday use.":"روزمرہ استعمال کے لیے آسان دودھ کے پیک۔","DAILY DAIRY ESSENTIAL":"روزانہ کی ڈیری ضرورت",
"NEED SOMETHING ELSE?":"کچھ اور چاہیے؟","Ask us about availability and product details.":"دستیابی اور مصنوعات کی تفصیلات ہم سے پوچھیں۔","Talk to our team":"ہماری ٹیم سے بات کریں",
"SARDAR TRADERS · EVERYDAY ESSENTIALS ·":"سردار ٹریڈرز · روزمرہ ضروریات ·","EST. WITH PURPOSE":"مقصد کے ساتھ قائم",
"THE SIMPLE THINGS":"سادہ چیزیں،","DONE WITH CARE.":"پوری توجہ کے ساتھ۔","A LITTLE ABOUT US":"ہمارے بارے میں کچھ",
"Business is built":"کاروبار کی بنیاد","on":"","trust.":"بھروسا ہے۔",
"At Sardar Traders, we believe buying everyday essentials should feel simple. We bring together useful household and daily-need products, with a focus on making it easier for buyers to find what they are looking for.":"سردار ٹریڈرز میں ہمارا ماننا ہے کہ روزمرہ ضروریات کی خریداری آسان ہونی چاہیے۔ ہم گھریلو اور روزمرہ کی کارآمد مصنوعات ایک جگہ جمع کرتے ہیں تاکہ خریدار کو اپنی مطلوبہ چیز آسانی سے مل جائے۔",
"Whether you're buying for home or sourcing for your business, we're here to help you make your next order straightforward.":"چاہے آپ گھر کے لیے خرید رہے ہوں یا اپنے کاروبار کے لیے، ہم آپ کا اگلا آرڈر آسان بنانے کے لیے حاضر ہیں۔",
"Let's talk business":"آئیے کاروبار کی بات کریں",
"GET IN TOUCH":"رابطہ کریں","Need a product?":"کوئی پروڈکٹ چاہیے؟","Let's talk.":"بات کرتے ہیں۔",
"Tell us what you're looking for. Ask about availability, sizes or your next order — we'll be happy to hear from you.":"ہمیں بتائیں کہ آپ کو کیا چاہیے۔ دستیابی، سائز یا اپنے اگلے آرڈر کے بارے میں پوچھیں — ہمیں آپ سے بات کر کے خوشی ہوگی۔",
"YOUR INQUIRY":"آپ کا سوال","Let's find what you need.":"آئیے آپ کی مطلوبہ چیز تلاش کریں۔",
"Send an enquiry":"انکوائری بھیجیں","WE'LL TAKE IT FROM HERE":"آگے ہم سنبھال لیں گے",
"Your name":"آپ کا نام","How should we address you?":"ہم آپ کو کس نام سے مخاطب کریں؟",
"What are you interested in?":"آپ کو کس چیز میں دلچسپی ہے؟","Choose a product":"پروڈکٹ منتخب کریں",
"Multiple products":"ایک سے زیادہ مصنوعات","Other / Not sure":"کچھ اور / یقین نہیں",
"Your message":"آپ کا پیغام","Tell us a little about what you need...":"ہمیں مختصراً بتائیں کہ آپ کو کیا چاہیے...",
"Prepare enquiry":"انکوائری تیار کریں",
"This demo prepares a message you can copy. Add your business phone or WhatsApp details before publishing.":"یہ ڈیمو آپ کے لیے ایک پیغام تیار کرتا ہے جسے آپ کاپی کر سکتے ہیں۔ شائع کرنے سے پہلے اپنے کاروبار کا فون یا واٹس ایپ نمبر شامل کریں۔",
"GOOD ESSENTIALS. GOOD PEOPLE.":"اچھی اشیاء۔ اچھے لوگ۔","BACK TO TOP ↑":"اوپر جائیں ↑",
"Sardar Traders. All rights reserved.":"سردار ٹریڈرز۔ جملہ حقوق محفوظ ہیں۔",
"items selected":"منتخب اشیاء","View enquiry":"انکوائری دیکھیں",
"YOUR SELECTION":"آپ کا انتخاب","Your enquiry list":"آپ کی انکوائری فہرست",
"These are the products you'd like to ask us about.":"یہ وہ مصنوعات ہیں جن کے بارے میں آپ ہم سے پوچھنا چاہتے ہیں۔",
"Copy enquiry":"انکوائری کاپی کریں","Clear list":"فہرست صاف کریں","Remove":"ہٹائیں",
"Enquiry copied. You can now paste it into your preferred messaging app.":"انکوائری کاپی ہو گئی۔ اب اسے اپنی پسندیدہ میسجنگ ایپ میں پیسٹ کریں۔",
"Your enquiry has been copied. Paste it into WhatsApp, SMS or email to send.":"آپ کی انکوائری کاپی ہو گئی ہے۔ بھیجنے کے لیے اسے واٹس ایپ، ایس ایم ایس یا ای میل میں پیسٹ کریں۔",
"Sardar Traders home":"سردار ٹریڈرز ہوم","Open navigation":"نیویگیشن کھولیں","Main navigation":"مرکزی نیویگیشن","Close":"بند کریں","Language":"زبان","Our approach":"ہمارا طریقہ","Filter products":"مصنوعات فلٹر کریں",
"Bag of flour":"آٹے کا تھیلا","Bottle of cooking oil":"کوکنگ آئل کی بوتل","Tin of tea":"چائے کا ڈبہ","Sack of kal":"کھل کی بوری","Sack of chokar":"چوکر کی بوری","Milk pack":"دودھ کا پیک"
};
const TITLE_UR="سردار ٹریڈرز — روزمرہ ضروریات، احتیاط سے منتخب";
const DESC_UR="سردار ٹریڈرز — روزمرہ ضروریات: آٹا، کوکنگ آئل، چائے، کھل، چوکر اور دودھ کے پیک۔";

const norm=s=>s.replace(/\s+/g,' ').trim();
const textStore=new WeakMap(),attrStore=new WeakMap();
const meta=document.querySelector('meta[name="description"]');
const EN_TITLE=document.title,EN_DESC=meta?meta.content:'';
let lang='en';
const t=s=>lang==='ur'&&UR[s]!==undefined?UR[s]:s;

function translateStatic(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{
    if(!textStore.has(n)){const k=norm(n.nodeValue);if(!(k in UR))return;textStore.set(n,{k,orig:n.nodeValue})}
    const o=textStore.get(n);
    n.nodeValue=lang==='ur'?o.orig.replace(/\S(?:[\s\S]*\S)?/,()=>UR[o.k]):o.orig;
  });
  document.querySelectorAll('[placeholder],[aria-label],[alt]').forEach(el=>{
    const saved=attrStore.get(el)||{};
    ['placeholder','aria-label','alt'].forEach(a=>{
      if(!el.hasAttribute(a))return;
      if(!(a in saved)){if(!(el.getAttribute(a) in UR))return;saved[a]=el.getAttribute(a)}
      el.setAttribute(a,lang==='ur'?UR[saved[a]]:saved[a]);
    });
    attrStore.set(el,saved);
  });
}

const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
function closeNav(){nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeNav));
document.getElementById('year').textContent=new Date().getFullYear();

const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.product-card')];
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(item=>item.classList.toggle('active',item===button));const sel=button.dataset.filter;cards.forEach(card=>card.classList.toggle('hidden',sel!=='all'&&card.dataset.category!==sel))}));

// photos that fail to load (or are not uploaded yet) fall back to a neutral label
document.querySelectorAll('.photo img').forEach(img=>{if(img.complete&&img.naturalWidth===0)img.parentNode.classList.add('no-photo')});

const selected=new Set();
const dock=document.getElementById('inquiry-dock');
const count=document.getElementById('inquiry-count');
const modal=document.getElementById('inquiry-modal');
const list=document.getElementById('selected-list');
function refreshSelection(){
  count.textContent=selected.size;dock.classList.toggle('visible',selected.size>0);
  document.querySelectorAll('.add-inquiry').forEach(btn=>{
    const active=selected.has(btn.dataset.product);
    btn.classList.toggle('added',active);btn.textContent=active?'✓':'+';btn.setAttribute('aria-pressed',String(active));
    btn.setAttribute('aria-label',lang==='ur'?t(btn.dataset.product)+' کو انکوائری میں شامل کریں':'Add '+btn.dataset.product+' to inquiry');
  });
  list.innerHTML='';
  [...selected].forEach(product=>{
    const li=document.createElement('li'),name=document.createElement('span'),remove=document.createElement('button');
    name.textContent=t(product);remove.className='remove-item';remove.textContent=t('Remove');
    remove.addEventListener('click',()=>{selected.delete(product);refreshSelection()});
    li.append(name,remove);list.append(li);
  });
}
document.querySelectorAll('.add-inquiry').forEach(button=>button.addEventListener('click',()=>{const p=button.dataset.product;if(selected.has(p))selected.delete(p);else selected.add(p);refreshSelection()}));
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.getElementById('modal-close').focus()}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.getElementById('view-inquiry').addEventListener('click',openModal);
document.getElementById('modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeModal();closeNav()}});
document.getElementById('clear-selection').addEventListener('click',()=>{selected.clear();refreshSelection();closeModal()});

document.getElementById('copy-inquiry').addEventListener('click',async()=>{
  const items=[...selected].map(p=>'• '+t(p)).join('\n');
  const text=lang==='ur'
    ?'السلام علیکم سردار ٹریڈرز،\nمجھے ان مصنوعات کے بارے میں معلومات درکار ہیں:\n'+items+'\nبراہِ کرم دستیابی اور تفصیلات بتائیں۔ شکریہ۔'
    :'Hello Sardar Traders, I would like to enquire about:\n'+items+'\nPlease share availability and details. Thank you.';
  const status=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText(text);status.textContent=t('Enquiry copied. You can now paste it into your preferred messaging app.')}catch{status.textContent=text}
});
document.getElementById('inquiry-form').addEventListener('submit',async event=>{
  event.preventDefault();
  const d=new FormData(event.currentTarget),ur=lang==='ur';
  const product=d.get('interest')?t(d.get('interest')):(ur?'بتایا نہیں گیا':'Not specified');
  const msg=d.get('message')||(ur?'براہِ کرم مجھ سے مزید تفصیلات کے لیے رابطہ کریں۔':'Please contact me with more details.');
  const message=ur
    ?`السلام علیکم سردار ٹریڈرز،\nمیرا نام ${d.get('name')} ہے۔\nپروڈکٹ: ${product}\nپیغام: ${msg}`
    :`Hello Sardar Traders,\nMy name is ${d.get('name')}.\nProduct: ${product}.\nMessage: ${msg}`;
  const result=document.getElementById('form-result');
  try{await navigator.clipboard.writeText(message);result.textContent=t('Your enquiry has been copied. Paste it into WhatsApp, SMS or email to send.')}catch{result.textContent=message}
});

function setLang(next,save){
  lang=next;
  const root=document.documentElement;root.lang=lang;root.dir=lang==='ur'?'rtl':'ltr';
  translateStatic();
  document.title=lang==='ur'?TITLE_UR:EN_TITLE;
  if(meta)meta.content=lang==='ur'?DESC_UR:EN_DESC;
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  document.getElementById('copy-status').textContent='';document.getElementById('form-result').textContent='';
  refreshSelection();
  if(save){try{localStorage.setItem('st-lang',lang)}catch{}}
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang,true)));
let startLang='en';
try{startLang=localStorage.getItem('st-lang')||(/^ur/i.test(navigator.language)?'ur':'en')}catch{}
setLang(startLang==='ur'?'ur':'en',false);
