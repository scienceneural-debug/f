// shared age-gate + petals for all pages
function enterSite() {
  document.getElementById('agegate').classList.add('hidden');
  document.getElementById('site').classList.remove('hidden');
  try { localStorage.setItem('flurikitsu_age_ok', '1'); } catch (e) {}
  startPetals();
}

// returning visitors skip the gate
try {
  if (localStorage.getItem('flurikitsu_age_ok') === '1') {
    document.getElementById('agegate').classList.add('hidden');
    document.getElementById('site').classList.remove('hidden');
    window.addEventListener('load', startPetals);
  }
} catch (e) {}

// gentle falling petals
function startPetals() {
  const petals = ['🌸','🌷','🌹','💐','🌼'];
  setInterval(() => {
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = petals[Math.floor(Math.random() * petals.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 6) + 's';
    p.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 12000);
  }, 900);
}
