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

  // Active link in nav (for in-page anchors only)
  const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  function setActive(){
    if(!sections.length) return;
    const y = window.scrollY + 160;
    let current = sections[0];
    sections.forEach(s => { if(s.offsetTop <= y) current = s; });
    if(current) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
  }
  if(sections.length){
    window.addEventListener('scroll', setActive, {passive:true});
    setActive();
  }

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
})();
