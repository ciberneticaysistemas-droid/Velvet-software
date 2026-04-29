(function(){
  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, {threshold: .12, rootMargin: '0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Active link in nav — handles BOTH page links (servicios.html, etc.) and in-page anchors (#contacto)
  const allNavLinks = [...document.querySelectorAll('.nav-links a')];
  const path = location.pathname.split('/').pop() || 'index.html';

  // Anchor links on the current page
  const anchorLinks = allNavLinks.filter(a => {
    const href = a.getAttribute('href') || '';
    return href.startsWith('#') || href.startsWith(path + '#');
  });
  const anchorSections = anchorLinks
    .map(a => {
      const href = a.getAttribute('href');
      const id = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function setActive(){
    // Clear all first
    allNavLinks.forEach(a => a.classList.remove('active'));

    // If there are in-page sections, find the one currently in view
    if(anchorSections.length){
      const y = window.scrollY + 160;
      let current = null;
      anchorSections.forEach(s => { if(s.offsetTop <= y) current = s; });
      if(current){
        const link = anchorLinks.find(a => (a.getAttribute('href') || '').endsWith('#' + current.id));
        if(link){ link.classList.add('active'); return; }
      }
    }

    // Otherwise highlight the link matching the current page filename
    const pageLink = allNavLinks.find(a => {
      const href = (a.getAttribute('href') || '').split('#')[0];
      return href === path || (path === 'index.html' && href === '');
    });
    if(pageLink) pageLink.classList.add('active');
  }
  window.addEventListener('scroll', setActive, {passive:true});
  setActive();

  // Contact form
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const msg = form.message.value.trim();
      if(!name || !email || !msg || !/.+@.+\..+/.test(email)){
        status.textContent = 'Revisa los campos antes de enviar.';
        status.style.color = '#d99';
        status.classList.add('show');
        return;
      }
      status.textContent = 'Mensaje recibido — te responderemos pronto.';
      status.style.color = '#a3c995';
      status.classList.add('show');
      form.reset();
      setTimeout(()=>status.classList.remove('show'), 5000);
    });
  }

  // Tree connector lines (page 3) - draw lines from trunk to each leaf
  const tree = document.querySelector('.tree');
  const treeSvg = document.querySelector('.tree-svg');
  if(tree && treeSvg){
    const draw = ()=>{
      const trunk = tree.querySelector('.tree-trunk-node');
      const leaves = tree.querySelectorAll('.value-leaf');
      if(!trunk || !leaves.length) return;
      const tr = tree.getBoundingClientRect();
      const cr = trunk.getBoundingClientRect();
      // trunk bottom-center
      const x1 = (cr.left + cr.right)/2 - tr.left;
      const y1 = cr.bottom - tr.top;
      treeSvg.setAttribute('viewBox', `0 0 ${tr.width} ${tr.height}`);
      treeSvg.style.width = tr.width + 'px';
      treeSvg.style.height = tr.height + 'px';
      let svgInner = '';
      leaves.forEach(leaf => {
        const lr = leaf.getBoundingClientRect();
        const x2 = (lr.left + lr.right)/2 - tr.left;
        const y2 = lr.top - tr.top;
        // smooth bezier curve
        const cy = (y1 + y2) / 2;
        svgInner += `<path d="M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}" 
                     fill="none" stroke="rgba(201,168,106,.35)" stroke-width="1" stroke-dasharray="3 4"/>`;
        svgInner += `<circle cx="${x2}" cy="${y2}" r="3" fill="rgba(201,168,106,.7)"/>`;
      });
      svgInner += `<circle cx="${x1}" cy="${y1}" r="4" fill="rgba(201,168,106,.9)"/>`;
      treeSvg.innerHTML = svgInner;
    };
    window.addEventListener('load', draw);
    window.addEventListener('resize', draw);
    setTimeout(draw, 200);
  }
  // Why items: keep open on touch/click for mobile
  document.querySelectorAll('.why-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.why-item.open').forEach(o => { if(o !== btn) o.classList.remove('open'); });
      btn.classList.toggle('open');
    });
  });
})();
