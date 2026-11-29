// Himanshu Kolankar — Portfolio: menu, copy-email, year, scroll reveal. No tracking, no libraries.
(function () {
  document.documentElement.classList.add('js');

  // Scroll reveal: fade cards and sections up as they enter view.
  var revealEls = document.querySelectorAll('.project, .service-list li, .faq details, .about-grid, .skills-grid > div, .demo, .help-card, .process-steps li, .process-need > div, .trust-list li, .project-compact, .pillar-card, .hero-photo');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Menu';
      }
    });
  }

  var copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'official.himanshukolankar30@gmail.com';
      var done = function () {
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = 'Copy email'; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, done);
      } else {
        done();
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Contact form: free FormSubmit endpoint, messages go to Himanshu's email.
  // First submission triggers a one-time confirmation email to him; after he
  // confirms once, every message lands in his inbox.
  var form = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      if (formStatus) { formStatus.hidden = false; formStatus.className = 'form-status'; formStatus.textContent = ''; }
      var data = new FormData(form);
      data.append('_subject', 'New portfolio enquiry');
      data.append('_template', 'table');
      fetch('https://formsubmit.co/ajax/official.himanshukolankar30@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data
      }).then(function (res) {
        if (!res.ok) throw new Error('send failed');
        form.reset();
        if (formStatus) { formStatus.className = 'form-status ok'; formStatus.textContent = 'Message sent — thank you! I will reply soon.'; }
      }).catch(function () {
        if (formStatus) { formStatus.className = 'form-status err'; formStatus.textContent = 'Could not send right now — please email me directly at official.himanshukolankar30@gmail.com.'; }
      }).finally(function () {
        btn.disabled = false;
        btn.textContent = 'Send message';
      });
    });
  }

  // Featured build demo: step through the n8n workflow.
  var demoSteps = document.querySelectorAll('.demo-step');
  var demoLine = document.getElementById('demoLine');
  var demoSheet = document.getElementById('demoSheet');
  var stepText = [
    'The call ends. The voice agent has the caller\u2019s details \u2014 name, interest, timing.',
    'A webhook sends those details straight to n8n \u2014 no manual copying.',
    'The n8n AI agent reads the details and decides: qualified, delaying, or not interested.',
    'Qualified leads land in Google Sheets automatically. Delaying leads go to a follow-up Sheet; not-interested contacts are dropped.'
  ];
  if (demoSteps.length && demoLine) {
    demoSteps.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = parseInt(btn.getAttribute('data-step'), 10);
        demoSteps.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        demoLine.textContent = stepText[i];
        if (demoSheet) demoSheet.hidden = (i !== 3);
      });
    });
  }
})();
