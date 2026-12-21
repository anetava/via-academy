const menu=document.querySelector('#menu-button'),nav=document.querySelector('#mobile-nav');
if(menu&&nav){menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.hidden=true}))}
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
const sh=document.querySelector('#schoolname'),text=document.querySelector('#poster-school');if(sh&&text){sh.addEventListener('input',()=>{text.textContent=sh.value.trim()||'Informační materiál pro žáky a rodiče'})}
const btn=document.querySelector('#print-poster');if(btn){btn.addEventListener('click',()=>{document.body.classList.add('poster-print');window.print();document.body.classList.remove('poster-print')})}

const currency = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'cs-CZ', {
  style: 'currency', currency: 'CZK', minimumFractionDigits: 0, maximumFractionDigits: 2
});
const currencyFractional = new Intl.NumberFormat(document.documentElement.lang === 'en' ? 'en-GB' : 'cs-CZ', {style:'currency', currency:'CZK', minimumFractionDigits:2, maximumFractionDigits:2});
const formatTuition = amount => (Number.isInteger(amount) ? currency : currencyFractional).format(amount);
const aidChoices = document.querySelectorAll('input[name="aid"]');
function updateTuition() {
  const selected = document.querySelector('input[name="aid"]:checked');
  if (!selected) return;
  const tuition = 19000;
  const grant = tuition * Number(selected.value) / 100;
  document.getElementById('tuition-final').textContent = formatTuition(tuition - grant);
  document.getElementById('tuition-aid').textContent = formatTuition(grant);
}
aidChoices.forEach(option => option.addEventListener('change', updateTuition));
if (aidChoices.length) window.addEventListener('pageshow', updateTuition);
if (menu && nav) {
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    nav.hidden = true;
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !nav.hidden) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.hidden && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 1041px)').addEventListener('change', closeMenu);
}
