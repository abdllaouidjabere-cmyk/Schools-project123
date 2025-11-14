// script.js - populates page with sample data from data.json embedded in the HTML
const raw = document.getElementById('data-json').textContent;
let DATA = {};
try {
  DATA = JSON.parse(raw);
} catch(e) {
  console.error('failed to parse data.json', e);
  DATA = {};
}

function createCard(item){
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <div style="display:flex; gap:12px; align-items:center">
      <img src="${item.avatar}" alt="" style="width:64px;height:64px;border-radius:10px;object-fit:cover">
      <div>
        <div class="title">${item.title}</div>
        <div class="meta">${item.category} · ${item.level}</div>
      </div>
    </div>
  `;
  return div;
}

function createProjectCard(p){
  const el = document.createElement('div');
  el.className = 'project';
  el.innerHTML = `
    <div class="thumb" style="background-image:url('${p.image}')"></div>
    <div class="pbody">
      <div class="pmeta"><span>${p.type}</span><span>${p.date}</span></div>
      <h4>${p.name}</h4>
      <p>${p.description}</p>
      <div style="margin-top:auto; display:flex; gap:8px; align-items:center">
        <a class="btn" href="#" onclick="event.preventDefault()">معاينة</a>
        <a class="btn btn-outline" href="#" onclick="event.preventDefault()">نسخ</a>
      </div>
    </div>
  `;
  return el;
}

function init(){
  const featured = document.getElementById('featuredCards');
  if(DATA.featured) {
    DATA.featured.forEach(f => featured.appendChild(createCard(f)));
  }
  const grid = document.getElementById('projectsGrid');
  if(DATA.projects){
    DATA.projects.forEach(p => grid.appendChild(createProjectCard(p)));
  }
  const stats = document.getElementById('statsList');
  if(DATA.stats){
    DATA.stats.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      stats.appendChild(li);
    });
  }
}

function handleForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  alert('شكراً، ' + (name || 'صديق') + '! هذه منصة تجريبية. لا يتم إرسال الرسائل فعلياً.');
}

document.addEventListener('DOMContentLoaded', init);