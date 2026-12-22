// Site Mel São José - script.js V2.26
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btn.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('aberto');
  btn.setAttribute('aria-expanded', false);
}));
document.getElementById('ano').textContent = new Date().getFullYear();

// Sombra no topo ao rolar
const topo = document.getElementById('topo');
const aoRolar = () => topo.classList.toggle('rolou', window.scrollY > 10);
aoRolar(); window.addEventListener('scroll', aoRolar, {passive:true});

// Filtros de produtos
document.querySelectorAll('.filtro').forEach(f => f.addEventListener('click', () => {
  document.querySelectorAll('.filtro').forEach(x => { x.classList.remove('ativo'); x.setAttribute('aria-pressed','false'); });
  f.classList.add('ativo'); f.setAttribute('aria-pressed','true');
  const alvo = f.dataset.filtro;
  document.querySelectorAll('#grade-produtos .card').forEach(c => {
    c.hidden = !(alvo === 'todos' || c.dataset.cat === alvo);
  });
}));

// Animação de entrada
const itens = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); }
  }), {threshold: .12});
  itens.forEach(i => io.observe(i));
} else { itens.forEach(i => i.classList.add('visivel')); }

// Galeria dos produtos: tamanho + frente/verso
document.querySelectorAll('.galeria-ctl').forEach(ctl => {
  const card = ctl.closest('.card');
  const img = card.querySelector('.foto-card img');
  const nome = ctl.dataset.nome;
  const tams = [...ctl.querySelectorAll('.g-tam .g-bt')];
  const lados = [...ctl.querySelectorAll('.g-lado .g-bt')];
  let tam = tams.find(b => b.getAttribute('aria-pressed') === 'true') || tams[0];
  let lado = 'f';
  const mostrar = () => {
    const temVerso = !!tam.dataset.v;
    if (!temVerso) lado = 'f';
    const vb = lados.find(b => b.dataset.lado === 'v');
    vb.disabled = !temVerso;
    img.src = tam.dataset[lado];
    img.width = tam.dataset[lado + 'w'];
    img.height = tam.dataset[lado + 'h'];
    img.alt = nome + ', ' + tam.textContent + ' (' + (lado === 'f' ? 'frente' : 'verso') + ')';
    tams.forEach(b => b.setAttribute('aria-pressed', b === tam));
    lados.forEach(b => b.setAttribute('aria-pressed', b.dataset.lado === lado));
  };
  tams.forEach(b => b.addEventListener('click', () => { tam = b; mostrar(); }));
  lados.forEach(b => b.addEventListener('click', () => { if (!b.disabled) { lado = b.dataset.lado; mostrar(); } }));
  ctl.hidden = false;
  mostrar();
});

// Ampliar foto
const dlg = document.getElementById('zoom-dlg');
if (dlg && dlg.showModal) {
  document.querySelectorAll('.zoom').forEach(z => z.addEventListener('click', () => {
    const i = z.querySelector('img');
    const g = dlg.querySelector('img');
    g.src = i.src; g.alt = i.alt;
    dlg.showModal();
  }));
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('zoom-fechar')) dlg.close(); });
}

// Botão flutuante do WhatsApp: lista com os dois contatos (sem JS, abre direto o Douglas)
const zapBtn = document.querySelector('.zap-flutuante');
const zapLista = document.getElementById('zap-lista');
if (zapBtn && zapLista) {
  const fechar = () => { zapLista.hidden = true; zapBtn.setAttribute('aria-expanded', 'false'); };
  zapBtn.addEventListener('click', e => {
    e.preventDefault();
    const abrir = zapLista.hidden;
    zapLista.hidden = !abrir;
    zapBtn.setAttribute('aria-expanded', String(abrir));
  });
  document.addEventListener('click', e => { if (!zapLista.hidden && !e.target.closest('.zap-caixa')) fechar(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !zapLista.hidden) { fechar(); zapBtn.focus(); } });
}

// Avisos temporários (V2.15): lê avisos.json e mostra só os que estão dentro de inicio..fim (data de Brasília)
(() => {
  const area = document.getElementById('avisos');
  if (!area) return;
  const hoje = new Date().toLocaleDateString('sv-SE', {timeZone: 'America/Sao_Paulo'}); // AAAA-MM-DD
  const dispensados = (() => { try { return JSON.parse(sessionStorage.getItem('avisosOff') || '[]'); } catch (e) { return []; } })();
  fetch('avisos.json', {cache: 'no-cache'})
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => {
      (d.avisos || []).filter(a => a.inicio <= hoje && hoje <= a.fim && !dispensados.includes(a.id)).forEach(a => {
        const el = document.createElement('div');
        el.className = 'aviso';
        const tit = document.createElement('strong'); tit.textContent = a.titulo + ':';
        const txt = document.createElement('span'); txt.textContent = a.texto;
        el.append(tit, ' ', txt);
        // V2.26: aviso com "link" (página do próprio site, ex.: recall.html) abre a página; senão, abre a imagem
        const linkOk = typeof a.link === 'string' && /^(?![a-z][a-z0-9+.-]*:|\/\/)[\w\-./#?=&%]+$/i.test(a.link);
        if (linkOk) {
          const lk = document.createElement('a');
          lk.className = 'aviso-bt'; lk.textContent = a.botao || 'Ver comunicado';
          // na própria página inicial, "index.html#produtos" vira só "#produtos" (rola sem recarregar)
          const m = a.link.match(/^(?:\.\/)?(?:index\.html)?(#[\w-]+)$/);
          const naInicial = /\/(index\.html)?$/.test(location.pathname);
          lk.href = (m && naInicial) ? m[1] : a.link;
          el.append(lk);
        } else if (a.imagem && dlg && dlg.showModal) {
          const bt = document.createElement('button');
          bt.type = 'button'; bt.className = 'aviso-bt'; bt.textContent = a.botao || 'Ver comunicado';
          bt.addEventListener('click', () => {
            const g = dlg.querySelector('img');
            g.src = a.imagem; g.alt = a.imagem_alt || a.titulo;
            dlg.showModal();
          });
          el.append(bt);
        }
        const x = document.createElement('button');
        x.type = 'button'; x.className = 'aviso-x'; x.setAttribute('aria-label', 'Fechar aviso'); x.textContent = '×';
        x.addEventListener('click', () => {
          el.remove(); if (!area.children.length) area.hidden = true;
          try { dispensados.push(a.id); sessionStorage.setItem('avisosOff', JSON.stringify(dispensados)); } catch (e) {}
        });
        el.append(x);
        area.append(el);
      });
      area.hidden = !area.children.length;
      // V2.26: as faixas entram depois do carregamento e empurram a página; se o endereço tem #seção, rola de novo até ela
      if (area.children.length && location.hash.length > 1) {
        const alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (alvo) requestAnimationFrame(() => alvo.scrollIntoView({behavior: 'auto'}));
      }
    })
    .catch(() => {});
})();
