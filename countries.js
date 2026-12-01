'use strict';
const country=document.getElementById('country');
function selectCountry(){
  document.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choice===country.value)));
  const active=country.value==='my';
  document.documentElement.dataset.country=country.value;
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelector('#pending h2').textContent=country.options[country.selectedIndex].text.split(' — ')[0]+' — Coming soon';
  document.getElementById('calculator').hidden=!active;
  document.getElementById('sgCalculator').hidden=country.value!=='sg';
  document.getElementById('idCalculator').hidden=country.value!=='id';
  const thailand=country.value==='th';
  document.getElementById('thCalculator').hidden=!thailand;
  document.getElementById('pending').hidden=active||country.value==='sg'||country.value==='id'||thailand;
  try{localStorage.setItem('retireasia-country',country.value)}catch(e){}
}
try{const saved=localStorage.getItem('retireasia-country');if([...country.options].some(o=>o.value===saved))country.value=saved}catch(e){}
country.onchange=selectCountry;selectCountry();
document.querySelectorAll('[data-choice]').forEach(b=>b.addEventListener('click',()=>{country.value=b.dataset.choice;selectCountry();const target=document.getElementById(country.value==='my'?'calculator':country.value==='sg'?'sgCalculator':country.value==='id'?'idCalculator':country.value==='th'?'thCalculator':'pending');target.scrollIntoView({behavior:'smooth',block:'start'})}));
