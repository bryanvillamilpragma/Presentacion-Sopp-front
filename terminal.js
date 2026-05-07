const cmdEl = document.getElementById('cmd');
const curEl = document.getElementById('cur');
const outputEl = document.getElementById('output');
const replayBtn = document.getElementById('replayBtn');

const SKILLS = [
  {
    section: 'React', items: [
      { pkg: 'pragma', name: 'react-security' },
      { pkg: 'pragma', name: 'vercel-react-best-practices' },
    ]
  },
  {
    section: 'Tailwind CSS', items: [
      { pkg: 'giuseppe-trisciuoglio', name: 'tailwind-css-patterns' },
      { pkg: 'pragma', name: 'tailwind-best-practices' },
    ]
  },
  {
    section: 'TypeScript', items: [
      { pkg: 'wshobson', name: 'typescript-advanced-types' },
      { pkg: 'pragma', name: 'typescript-best-practices' },
    ]
  },
  {
    section: 'Frontend', items: [
      { pkg: 'anthropics', name: 'frontend-design' },
      { pkg: 'addyosmani', name: 'accessibility' },
      { pkg: 'pragma', name: 'web-design-guidelines' },
      { pkg: 'pragma', name: 'frontend-performance' },
      { pkg: 'pragma', name: 'frontend-security' },
      { pkg: 'pragma', name: 'superdesign' },
    ]
  },
];

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function addLine(html, extraClass = '') {
  const el = document.createElement('span');
  el.className = 'line ' + extraClass;
  el.innerHTML = html;
  outputEl.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
  return el;
}

function addBlank() {
  addLine('&nbsp;', 'c-dim');
}

async function typeCmd(text) {
  cmdEl.textContent = '';
  curEl.style.display = 'inline-block';
  for (let i = 0; i < text.length; i++) {
    cmdEl.textContent += text[i];
    await sleep(55 + Math.random() * 45);
  }
  await sleep(320);
  curEl.style.display = 'none';
}

async function startAnimation() {
  outputEl.innerHTML = '';
  cmdEl.textContent = '';
  curEl.style.display = 'none';
  replayBtn.style.display = 'none';

  await sleep(400);
  await typeCmd('npx sopp-front');
  await sleep(200);

  const asciiRows = [
    { text: '                   ━━ SOPP-Front ━━                   ', cls: 'ascii-sub' },
    { text: '██████╗ ██████╗  █████╗  ██████╗ ███╗   ███╗ █████╗  ', cls: 'ascii' },
    { text: '██╔══██╗██╔══██╗██╔══██╗██╔════╝ ████╗ ████║██╔══██╗ ', cls: 'ascii' },
    { text: '██████╔╝██████╔╝███████║██║  ███╗██╔████╔██║███████║ ', cls: 'ascii' },
    { text: '██╔═══╝ ██╔══██╗██╔══██║██║   ██║██║╚██╔╝██║██╔══██║ ', cls: 'ascii' },
    { text: '██║     ██║  ██║██║  ██║╚██████╔╝██║ ╚═╝ ██║██║  ██║ ', cls: 'ascii' },
    { text: '╚═════╝ ╚═════╝ ╚═════╝  ╚═════╝ ╚═╝     ╚═╝╚═════╝ ', cls: 'ascii' },
    { text: '  Auto-install the best AI skills for your project · v0.4.0', cls: 'ascii-sub' },
  ];

  addBlank();
  for (const row of asciiRows) {
    addLine(row.text, row.cls);
    await sleep(50);
  }
  await sleep(300);

  addBlank();
  addLine('<span class="c-muted">  🔐 Autenticando con tu cuenta Pragma...</span>');
  await sleep(950);
  addLine('<span class="c-success">  ✓  Sesión activa: desarrollador@pragma.com.co</span>');
  await sleep(500);

  addBlank();
  addLine('<span class="c-muted">  🔍 Escaneando proyecto (package.json, tsconfig, configs)...</span>');
  await sleep(820);
  addLine('<span class="c-info">  ◆  Stack detectado:</span>');
  await sleep(200);
  addLine('<span class="c-white">     ✔ React&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;✔ Tailwind CSS&nbsp;&nbsp;✔ TypeScript</span>');
  await sleep(100);
  addLine('<span class="c-white">     ✔ Vite&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;✔ Node.js&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;✔ Vitest</span>');
  await sleep(650);

  addBlank();
  let total = 0;
  for (const g of SKILLS) total += g.items.length;
  addLine(`<span class="c-info">  ◆ </span><span class="c-white">Select skills to install </span><span class="c-dim">(${total} found)</span>`);
  await sleep(400);

  const allNames = [];

  for (const group of SKILLS) {
    addBlank();
    addLine(`<span class="section-label">  ${group.section}</span>`);
    await sleep(120);

    for (const item of group.items) {
      const row = document.createElement('div');
      row.className = 'skill-row';
      row.innerHTML = `
        <span style="width:20px"></span>
        <span class="cb checked" id="cb_${item.name}"></span>
        <span class="skill-pkg">${item.pkg} &rsaquo;</span>
        <span class="skill-name">${item.name}</span>
        <span class="skill-status" id="st_${item.name}"></span>
      `;
      outputEl.appendChild(row);
      requestAnimationFrame(() => requestAnimationFrame(() => row.classList.add('show')));
      allNames.push(item.name);
      await sleep(85);
    }
  }

  await sleep(500);
  addBlank();
  const hintEl = addLine('<span class="c-dim">  (space) toggle · (a) all · (↵) confirm</span>');
  await sleep(1800);
  hintEl.style.opacity = '0';
  await sleep(300);

  addBlank();
  addLine('<span class="c-warn">  ⚡ Instalando skills seleccionadas...</span>');
  await sleep(500);

  for (const name of allNames) {
    const st = document.getElementById('st_' + name);
    const cb = document.getElementById('cb_' + name);
    if (st) { st.className = 'skill-status s-installing'; st.textContent = 'installing...'; }
    await sleep(190 + Math.random() * 130);
    if (st) { st.className = 'skill-status s-done'; st.textContent = '✓'; }
    if (cb) cb.className = 'cb checked';
    await sleep(55);
  }

  await sleep(450);
  addBlank();
  addLine(`<span class="c-success">  ✔  ${allNames.length} skills installed in 3.1s</span>`);
  await sleep(200);
  addLine('<span class="c-dim">  Symlinks creados → .cursor/skills · .claude/skills · .vscode</span>');
  await sleep(200);
  addLine('<span class="c-dim">  CLAUDE.md actualizado</span>');
  await sleep(500);
  addBlank();
  addLine('<span class="c-purple">  ✨ Listo. Ve a tu IDE y pídele que actúe — ya sabe cómo.</span>');
  await sleep(600);

  replayBtn.style.display = 'block';
}

startAnimation();
