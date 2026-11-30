'use strict';
const country = document.getElementById('country');
function selectCountry() {
  document.querySelectorAll('[data-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.choice === country.value)));
  const active = country.value === 'my'; const thailand = country.value === 'th';
  document.documentElement.dataset.country = country.value;
  const theme = document.querySelector('meta[name=theme-color]');
  if (theme) theme.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  const pendingHeading = document.querySelector('#pending h2');
  if (pendingHeading) pendingHeading.textContent = country.options[country.selectedIndex].text.split(' — ')[0] + ' — Coming soon';
  document.getElementById('calculator').hidden = !active;
  document.getElementById('sgCalculator').hidden = country.value !== 'sg';
  document.getElementById('idCalculator').hidden = country.value !== 'id';
  const thailandPanel = document.getElementById('thCalculator'); if (thailandPanel) thailandPanel.hidden = !thailand;
  document.getElementById('pending').hidden = active || country.value === 'sg' || country.value === 'id' || thailand;
  try { localStorage.setItem('retireasia-country', country.value); } catch (_) {}
}
try { const saved = localStorage.getItem('retireasia-country'); if ([...country.options].some(option => option.value === saved)) country.value = saved; } catch (_) {}
country.onchange = selectCountry; selectCountry();
document.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
  country.value = button.dataset.choice; selectCountry();
  const targets = { my:'calculator', sg:'sgCalculator', id:'idCalculator', th:'thCalculator' };
  const target = document.getElementById(targets[country.value] || 'pending');
  if (target) target.scrollIntoView({ behavior:'smooth', block:'start' });
}));
// Opaque-origin iframe: accept resize only from the exact Thailand iframe WindowProxy.
window.addEventListener('message', event => {
  const frame = document.getElementById('thailandFrame'); if (!frame || event.source !== frame.contentWindow) return;
  const data = event.data;
  if (!data || data.type !== 'retireasia:thailand-frame-height' || !Number.isFinite(data.height)) return;
  frame.style.height = `${Math.max(1400, Math.min(10000, Math.ceil(data.height)))}px`;
});
