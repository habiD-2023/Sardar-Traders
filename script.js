const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')!=='true';menuToggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();

const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.product-card')];
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(item=>item.classList.toggle('active',item===button));const selected=button.dataset.filter;cards.forEach(card=>card.classList.toggle('hidden',selected!=='all'&&card.dataset.category!==selected))}));

const selected=new Set();
const dock=document.getElementById('inquiry-dock');
const count=document.getElementById('inquiry-count');
const modal=document.getElementById('inquiry-modal');
const list=document.getElementById('selected-list');
function refreshSelection(){count.textContent=selected.size;dock.classList.toggle('visible',selected.size>0);document.querySelectorAll('.add-inquiry').forEach(btn=>{const active=selected.has(btn.dataset.product);btn.classList.toggle('added',active);btn.textContent=active?'✓':'+';btn.setAttribute('aria-pressed',String(active))});list.innerHTML='';[...selected].forEach(product=>{const li=document.createElement('li');const name=document.createElement('span');name.textContent=product;const remove=document.createElement('button');remove.className='remove-item';remove.textContent='Remove';remove.addEventListener('click',()=>{selected.delete(product);refreshSelection()});li.append(name,remove);list.append(li)})}
document.querySelectorAll('.add-inquiry').forEach(button=>button.addEventListener('click',()=>{const product=button.dataset.product;if(selected.has(product))selected.delete(product);else selected.add(product);refreshSelection()}));
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.getElementById('modal-close').focus()}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
document.getElementById('view-inquiry').addEventListener('click',openModal);
document.getElementById('modal-close').addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeModal()});
document.getElementById('clear-selection').addEventListener('click',()=>{selected.clear();refreshSelection();closeModal()});
document.getElementById('copy-inquiry').addEventListener('click',async()=>{const text='Hello Sardar Traders, I would like to enquire about:\\n'+[...selected].map(item=>'• '+item).join('\\n')+'\\nPlease share availability and details. Thank you.';const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText(text);status.textContent='Enquiry copied. You can now paste it into your preferred messaging app.'}catch{status.textContent=text}});
document.getElementById('inquiry-form').addEventListener('submit',async event=>{event.preventDefault();const data=new FormData(event.currentTarget);const message=`Hello Sardar Traders,\\nMy name is ${data.get('name')}.\\nProduct: ${data.get('interest')||'Not specified'}.\\nMessage: ${data.get('message')||'Please contact me with more details.'}`;const result=document.getElementById('form-result');try{await navigator.clipboard.writeText(message);result.textContent='Your enquiry has been copied. Paste it into WhatsApp, SMS or email to send.'}catch{result.textContent=message}});
