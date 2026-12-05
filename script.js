const steps = {
  1: {
    title: "Predictive Empathy",
    icon: "fa-heart",
    quote: "Identifying friction before it becomes resistance.",
    bullets: [
      "Listening Loops & Sentiment Baselines",
      "Prosci/ADKAR Change Impact Assessments",
      "Role-Specific Workflow & Pain Point Mapping"
    ]
  },
  2: {
    title: "Practical AI Enablement",
    icon: "fa-wand-magic-sparkles",
    quote: "Turning AI curiosity into confident daily workflows.",
    bullets: [
      "Custom GenAI Agents & Reusable Prompt Skills",
      "AI Champions Networks & Promptathons (AI Hackathons)",
      "Modular SOPs That Cut Production Time Dramatically"
    ]
  },
  3: {
    title: "Clear Results",
    icon: "fa-chart-line",
    quote: "Connecting learning and comms directly to business outcomes.",
    bullets: [
      "Adoption Telemetry & Knowledge Hub Findability",
      "Ramp Speed, Succession Readiness & VOE Metrics",
      "Continuous Feedback & Post-Launch Iteration"
    ]
  }
};

function showStep(num) {
  const step = steps[num];
  const content = document.getElementById('step-inner');
  for (let i = 1; i <= 3; i++) {
    const container = document.getElementById('step-container-' + i);
    const mDesc = document.getElementById('mobile-desc-' + i);
    if (i === num) {
      if (container) {
        container.classList.add('border-pink-600', 'bg-white/10');
        container.classList.remove('border-white/10', 'bg-white/5');
      }
      if (mDesc) {
        mDesc.classList.remove('hidden');
        mDesc.innerHTML = `<p class="text-gray-300 text-sm mb-4 leading-relaxed italic">"${step.quote}"</p><ul class="space-y-2 text-pink-300 text-xs font-semibold">${step.bullets.map(b => `<li><i class="fas fa-check-circle"></i><span>${b}</span></li>`).join('')}</ul>`;
      }
    } else {
      if (container) {
        container.classList.remove('border-pink-600', 'bg-white/10');
        container.classList.add('border-white/10', 'bg-white/5');
      }
      if (mDesc) {
        mDesc.classList.add('hidden');
      }
    }
  }
  if (content) {
    content.style.opacity = '0';
    setTimeout(() => {
      content.innerHTML = `
        <div class="bg-pink-700 w-14 h-14 rounded-full flex items-center justify-center mb-6 shadow-xl">
          <i class="fas ${step.icon} text-xl text-white"></i>
        </div>
        <h3 class="text-3xl font-extrabold mb-4 uppercase tracking-tight">${step.title}</h3>
        <p class="text-lg text-gray-300 leading-relaxed mb-6 italic">"${step.quote}"</p>
        <ul class="space-y-3 text-pink-300 font-semibold text-base">
          ${step.bullets.map(b => `<li><i class="fas fa-check-circle"></i><span>${b}</span></li>`).join('')}
        </ul>
      `;
      content.style.opacity = '1';
    }, 150);
  }
}

// Reveal animations on scroll (fast trigger so lower sections never stay blank)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.02, rootMargin: '0px 0px -30px 0px' }
);

// Initialize components on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initGlobalElements();
  initZoomOverlay();
  initFeaturedVideo();
  initPhoneDemoLauncher();

  if (document.getElementById('step-inner')) {
    showStep(1);
  }

  document.querySelectorAll('.reveal').forEach((r) => observer.observe(r));
});

function initPhoneDemoLauncher() {
  const startBtn = document.getElementById('start-demo-btn');
  const overlay = document.getElementById('demo-overlay');
  const iframe = document.getElementById('demo-iframe');
  const mockup = document.getElementById('phone-mockup');
  const mockupWrapper = document.getElementById('phone-mockup-wrapper');
  const backdrop = document.getElementById('blur-backdrop');
  const closeBtn = document.getElementById('close-demo-btn');
  const placeholder = document.getElementById('mockup-placeholder');
  const globalHeader = document.getElementById('global-header');

  if (!startBtn || !overlay || !iframe || !mockup || !backdrop || !closeBtn) return;

  let isFullscreen = false;
  let isAnimating = false;

  function getFullscreenTarget() {
    const padding = 24;
    const maxH = Math.min(window.innerHeight - padding * 2, 880);
    const aspectRatio = 375 / 680;
    let targetH = maxH;
    let targetW = targetH * aspectRatio;

    if (targetW > window.innerWidth - padding * 2) {
      targetW = window.innerWidth - padding * 2;
      targetH = targetW / aspectRatio;
    }

    return {
      top: (window.innerHeight - targetH) / 2,
      left: (window.innerWidth - targetW) / 2,
      width: targetW,
      height: targetH
    };
  }

  function openDemo() {
    if (isFullscreen || isAnimating) return;
    isAnimating = true;
    isFullscreen = true;

    if (!iframe.src || iframe.src === 'about:blank' || iframe.src === window.location.href) {
      iframe.src = iframe.getAttribute('data-src');
    }

    const startRect = mockup.getBoundingClientRect();

    if (placeholder) {
      placeholder.style.width = startRect.width + 'px';
      placeholder.style.height = startRect.height + 'px';
      placeholder.classList.remove('hidden');
    }

    if (mockupWrapper) {
      mockupWrapper.style.zIndex = '101';
    }

    const headerBottom = globalHeader ? globalHeader.getBoundingClientRect().bottom : 80;
    if (globalHeader && startRect.top < headerBottom) {
      globalHeader.style.zIndex = '105';
    }

    mockup.style.position = 'fixed';
    mockup.style.top = startRect.top + 'px';
    mockup.style.left = startRect.left + 'px';
    mockup.style.width = startRect.width + 'px';
    mockup.style.height = startRect.height + 'px';
    mockup.style.margin = '0';
    mockup.style.maxWidth = 'none';
    mockup.style.maxHeight = 'none';
    mockup.style.minHeight = '0';
    mockup.style.transform = 'none';
    mockup.style.transition = 'none';
    mockup.style.zIndex = '101';

    backdrop.classList.remove('opacity-0', 'pointer-events-none');
    closeBtn.classList.remove('opacity-0', 'pointer-events-none');
    overlay.classList.add('opacity-0');
    overlay.style.pointerEvents = 'none';
    iframe.classList.remove('opacity-0');
    iframe.classList.add('z-[111]');
    document.body.style.overflow = 'hidden';

    mockup.offsetHeight;

    const target = getFullscreenTarget();
    const animDuration = 600;
    const easing = 'cubic-bezier(0.16, 1, 0.3, 1)';

    mockup.style.transition = `top ${animDuration}ms ${easing}, left ${animDuration}ms ${easing}, width ${animDuration}ms ${easing}, height ${animDuration}ms ${easing}, box-shadow ${animDuration}ms ease`;
    mockup.style.top = target.top + 'px';
    mockup.style.left = target.left + 'px';
    mockup.style.width = target.width + 'px';
    mockup.style.height = target.height + 'px';
    mockup.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5)';

    setTimeout(() => {
      isAnimating = false;
      if (globalHeader) {
        globalHeader.style.zIndex = '';
      }
    }, animDuration);
  }

  function closeDemo() {
    if (!isFullscreen || isAnimating) return;
    isAnimating = true;

    backdrop.classList.add('opacity-0', 'pointer-events-none');
    closeBtn.classList.add('opacity-0', 'pointer-events-none');

    overlay.classList.remove('opacity-0');
    overlay.style.pointerEvents = 'auto';
    iframe.classList.add('opacity-0');
    iframe.classList.remove('z-[111]');

    const returnRect = placeholder ? placeholder.getBoundingClientRect() : mockup.getBoundingClientRect();
    const animDuration = 500;

    const currentHeaderBottom = globalHeader ? globalHeader.getBoundingClientRect().bottom : 80;
    if (globalHeader && returnRect.top < currentHeaderBottom) {
      globalHeader.style.zIndex = '105';
    }
    const easing = 'cubic-bezier(0.25, 1, 0.5, 1)';

    mockup.style.transition = `top ${animDuration}ms ${easing}, left ${animDuration}ms ${easing}, width ${animDuration}ms ${easing}, height ${animDuration}ms ${easing}, box-shadow ${animDuration}ms ease`;
    mockup.style.top = returnRect.top + 'px';
    mockup.style.left = returnRect.left + 'px';
    mockup.style.width = returnRect.width + 'px';
    mockup.style.height = returnRect.height + 'px';
    mockup.style.boxShadow = '';

    const finalizeClose = () => {
      mockup.removeEventListener('transitionend', handleTransitionEnd);
      mockup.style.position = '';
      mockup.style.top = '';
      mockup.style.left = '';
      mockup.style.width = '';
      mockup.style.height = '';
      mockup.style.margin = '';
      mockup.style.maxWidth = '';
      mockup.style.maxHeight = '';
      mockup.style.minHeight = '';
      mockup.style.transform = '';
      mockup.style.zIndex = '';
      mockup.style.transition = '';
      mockup.style.boxShadow = '';

      if (mockupWrapper) mockupWrapper.style.zIndex = '';
      if (globalHeader) globalHeader.style.zIndex = '';
      if (placeholder) {
        placeholder.classList.add('hidden');
        placeholder.style.width = '';
        placeholder.style.height = '';
      }

      iframe.src = 'about:blank';
      document.body.style.overflow = '';
      isFullscreen = false;
      isAnimating = false;
    };

    const handleTransitionEnd = (e) => {
      if (e.target === mockup && (e.propertyName === 'top' || e.propertyName === 'height')) {
        finalizeClose();
      }
    };

    mockup.addEventListener('transitionend', handleTransitionEnd);
    setTimeout(() => {
      if (isAnimating) finalizeClose();
    }, animDuration + 50);
  }

  startBtn.addEventListener('click', openDemo);
  closeBtn.addEventListener('click', closeDemo);
  backdrop.addEventListener('click', closeDemo);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isFullscreen) closeDemo();
  });

  window.addEventListener('resize', () => {
    if (!isFullscreen || isAnimating) return;
    const target = getFullscreenTarget();
    mockup.style.transition = 'none';
    mockup.style.top = target.top + 'px';
    mockup.style.left = target.left + 'px';
    mockup.style.width = target.width + 'px';
    mockup.style.height = target.height + 'px';
  });
}

function initFeaturedVideo() {
  const video = document.getElementById('featured-motion-video');
  const icon = document.getElementById('video-toggle-icon');
  const label = document.getElementById('video-toggle-label');
  const btn = document.getElementById('video-toggle-btn');
  if (!video) return;

  // Respect prefers-reduced-motion while allowing manual playback
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
    if (icon) {
      icon.classList.remove('fa-pause');
      icon.classList.add('fa-play');
    }
    if (label) label.textContent = 'Play';
    if (btn) btn.setAttribute('aria-label', 'Play preview video');
  }
}

function togglePreviewVideo() {
  const video = document.getElementById('featured-motion-video');
  const icon = document.getElementById('video-toggle-icon');
  const label = document.getElementById('video-toggle-label');
  const btn = document.getElementById('video-toggle-btn');
  if (!video) return;

  if (video.paused) {
    video.play();
    if (icon) {
      icon.classList.remove('fa-play');
      icon.classList.add('fa-pause');
    }
    if (label) label.textContent = 'Pause';
    if (btn) btn.setAttribute('aria-label', 'Pause preview video');
  } else {
    video.pause();
    if (icon) {
      icon.classList.remove('fa-pause');
      icon.classList.add('fa-play');
    }
    if (label) label.textContent = 'Play';
    if (btn) btn.setAttribute('aria-label', 'Play preview video');
  }
}

function initGlobalElements() {
  let path = window.location.pathname;
  let page = path.split('/').pop() || 'index.html';
  if (page === '/') page = 'index.html';

  const isHome = page === 'index.html';

  // 1. Render Header
  const headerEl = document.getElementById('global-header');
  if (headerEl) {
    if (isHome) {
      headerEl.className = "fixed top-0 left-0 w-full z-[60] bg-white shadow-sm m-0 p-0";
    } else {
      headerEl.className = "fixed top-0 left-0 w-full z-[60] bg-pink-50/90 backdrop-blur-md shadow-sm m-0 p-0";
    }

    const homeClass = isHome ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";
    const portfolioClass = isHome ? "text-pink-700 hover:text-pink-500 font-bold" : "text-pink-500 font-bold";
    const overviewPrefix = isHome ? "" : "./";

    const dropdownNewsClass = page === "news-case-study.html" ? "bg-pink-50 text-pink-700 font-bold" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700";
    const dropdownCoachClass = page === "micro-learning.html" ? "bg-pink-50 text-pink-700 font-bold" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700";
    const dropdownSimClass = page === "micro-simulation-demo.html" ? "bg-pink-50 text-pink-700 font-bold" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700";
    const dropdownStacksClass = page === "the-stacks-demo.html" ? "bg-pink-50 text-pink-700 font-bold" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700";
    const dropdownWheelClass = page === "competency-wheel.html" ? "bg-pink-50 text-pink-700 font-bold" : "text-gray-700 hover:bg-pink-50 hover:text-pink-700";

    const mobileNewsClass = page === "news-case-study.html" ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";
    const mobileCoachClass = page === "micro-learning.html" ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";
    const mobileSimClass = page === "micro-simulation-demo.html" ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";
    const mobileStacksClass = page === "the-stacks-demo.html" ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";
    const mobileWheelClass = page === "competency-wheel.html" ? "text-pink-500 font-bold" : "text-pink-700 hover:text-pink-500 font-bold";

    headerEl.innerHTML = `
      <div class="trans-motif w-full m-0 p-0"></div>
      <nav class="grid grid-cols-2 items-center w-full px-6 md:px-12 py-3 relative">
        <div class="flex items-center font-extrabold text-xl tracking-tight text-pink-700 h-full">
          <a href="./" class="text-pink-700 hover:text-pink-500" style="text-decoration: none;">LILY MCKAY</a>
        </div>
        <div class="flex justify-end items-center h-full w-full">
          <div class="hidden md:flex gap-8 items-center font-bold text-[13px] tracking-widest text-gray-800">
            <a href="./" class="${homeClass} transition uppercase" style="text-decoration: none;">Home</a>

            <!-- Projects Dropdown -->
            <div class="relative group py-2">
              <a href="${overviewPrefix}#portfolio" class="flex items-center gap-1.5 ${portfolioClass} transition uppercase font-bold text-[13px] tracking-widest" style="text-decoration: none;">
                Projects <i class="fas fa-chevron-down text-[9px] transition-transform duration-300 group-hover:rotate-180"></i>
              </a>
              <div class="absolute top-full left-0 hidden group-hover:block pt-2 z-50">
                <div class="w-64 bg-white border border-gray-100 rounded-xl shadow-xl py-2">
                  <a href="micro-learning.html" class="block px-4 py-2 text-[11px] ${dropdownCoachClass} transition uppercase tracking-wider" style="text-decoration: none;">Acme Flux AI Coach</a>
                  <a href="https://mslilymckay.github.io/competency-wheel/" target="_blank" rel="noopener noreferrer" class="block px-4 py-2 text-[11px] ${dropdownWheelClass} transition uppercase tracking-wider" style="text-decoration: none;">Competency Explorer <i class="fas fa-arrow-up-right-from-square text-[9px] ml-1 opacity-60"></i></a>
                  <a href="news-case-study.html" class="block px-4 py-2 text-[11px] ${dropdownNewsClass} transition uppercase tracking-wider" style="text-decoration: none;">Newsfeed Workflow</a>
                  <a href="the-stacks-demo.html" class="block px-4 py-2 text-[11px] ${dropdownStacksClass} transition uppercase tracking-wider" style="text-decoration: none;">The Stacks</a>
                  <a href="micro-simulation-demo.html" class="block px-4 py-2 text-[11px] ${dropdownSimClass} transition uppercase tracking-wider" style="text-decoration: none;">Rapid Simulation Demo</a>
                </div>
              </div>
            </div>

            <a href="${overviewPrefix}#experience" class="text-pink-700 hover:text-pink-500 transition uppercase" style="text-decoration: none;">Experience</a>

            <a href="#contact" class="btn-tactile text-white px-6 py-2 rounded-lg uppercase" style="text-decoration: none;">Contact</a>
          </div>
          <button onclick="toggleMenu()" class="md:hidden flex items-center justify-center text-pink-700 focus:outline-none" aria-label="Toggle menu">
            <i id="menu-icon" class="fas fa-bars text-2xl leading-none m-0 p-0"></i>
          </button>
        </div>

        <!-- Mobile Hamburger Menu -->
        <div id="mobile-menu" class="hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 flex-col items-start px-6 py-8 space-y-6 md:hidden z-[70]">
          <a href="./" onclick="toggleMenu()" class="block w-full ${isHome ? 'text-pink-500 font-bold' : 'text-pink-700 hover:text-pink-500 font-bold'} text-lg tracking-widest uppercase" style="text-decoration: none;">Home</a>

          <div class="w-full space-y-2">
            <a href="${overviewPrefix}#portfolio" onclick="toggleMenu()" class="block w-full ${isHome ? 'text-gray-800 opacity-60' : 'text-pink-500'} font-bold text-xs uppercase tracking-wider" style="text-decoration: none;">Projects</a>
            <div class="pl-4 space-y-2 border-l-2 ${isHome ? 'border-pink-100' : 'border-pink-300'}">
              <a href="micro-learning.html" onclick="toggleMenu()" class="block w-full ${mobileCoachClass} text-base tracking-widest uppercase" style="text-decoration: none;">Acme Flux AI Coach</a>
              <a href="https://mslilymckay.github.io/competency-wheel/" target="_blank" rel="noopener noreferrer" onclick="toggleMenu()" class="block w-full ${mobileWheelClass} text-base tracking-widest uppercase" style="text-decoration: none;">Competency Explorer</a>
              <a href="news-case-study.html" onclick="toggleMenu()" class="block w-full ${mobileNewsClass} text-base tracking-widest uppercase" style="text-decoration: none;">Newsfeed Workflow</a>
              <a href="the-stacks-demo.html" onclick="toggleMenu()" class="block w-full ${mobileStacksClass} text-base tracking-widest uppercase" style="text-decoration: none;">The Stacks</a>
              <a href="micro-simulation-demo.html" onclick="toggleMenu()" class="block w-full ${mobileSimClass} text-base tracking-widest uppercase" style="text-decoration: none;">Rapid Simulation Demo</a>
            </div>
          </div>

          <a href="${overviewPrefix}#experience" onclick="toggleMenu()" class="block w-full text-pink-700 hover:text-pink-500 font-bold text-lg tracking-widest uppercase" style="text-decoration: none;">Experience</a>

          <a href="#contact" onclick="toggleMenu()" class="btn-tactile inline-block text-white px-8 py-3 rounded-lg font-bold text-lg tracking-widest uppercase mt-2" style="text-decoration: none;">Contact</a>
        </div>
      </nav>
    `;
  }

  // 2. Render Contact Section (Recruiter-focused + domain email)
  const contactEl = document.getElementById('global-contact');
  if (contactEl) {
    contactEl.innerHTML = `
      <section id="contact" class="bg-pink-50 py-24 md:py-28 px-6">
        <div class="max-w-4xl mx-auto text-center reveal">
          <h2 class="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">Let's Connect.</h2>
          <p class="text-lg md:text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed">
            Exploring senior individual contributor, manager, or principal roles in L&amp;D, Internal Communications, AI Enablement, and Sales Enablement in Austin, TX or US Remote.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
            <a href="mailto:lily@mslilymckay.com" class="btn-tactile inline-flex items-center justify-center text-white font-bold text-base px-8 py-4 rounded-lg" style="text-decoration: none;">
              <i class="fas fa-envelope mr-3"></i> lily@mslilymckay.com
            </a>
            <a href="https://www.linkedin.com/in/lilymorin" target="_blank" rel="noopener noreferrer" class="btn-tactile-secondary inline-flex items-center justify-center font-bold text-base px-8 py-4 rounded-lg" style="text-decoration: none;">
              <i class="fab fa-linkedin mr-3"></i> linkedin.com/in/lilymorin
            </a>
          </div>
        </div>
      </section>
      <div class="trans-motif"></div>
    `;
  }

  // 3. Render Footer & Back-to-Top Button
  const footerEl = document.getElementById('global-footer');
  if (footerEl) {
    const currentYear = new Date().getFullYear();
    footerEl.className = "bg-white py-10 px-6 border-t border-gray-100";
    footerEl.innerHTML = `
      <div class="text-center text-gray-500 text-xs font-bold uppercase tracking-[0.2em] flex flex-col sm:flex-row items-center justify-center gap-3 leading-relaxed">
        <span class="flex items-center gap-2"><i class="fas fa-copyright text-pink-400"></i> ${currentYear} Lily Morin McKay</span>
        <span class="hidden sm:inline text-pink-300">&bull;</span>
        <span class="flex items-center gap-2">Austin, TX <i class="fas fa-wand-magic-sparkles text-pink-400"></i></span>
      </div>

      <button id="backToTop" onclick="scrollToTop()" aria-label="Back to top" class="btn-tactile fixed bottom-8 right-8 text-white p-4 rounded-full z-50 flex items-center justify-center w-12 h-12">
        <i class="fas fa-chevron-up text-lg"></i>
      </button>
    `;
  }
}

function initZoomOverlay() {
  let overlay = document.getElementById('zoom-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'zoom-overlay';
    overlay.className = 'zoom-overlay';
    overlay.innerHTML = `
      <button class="zoom-close" aria-label="Close image zoom">&times;</button>
      <img src="" alt="Zoomed view" />
    `;
    document.body.appendChild(overlay);
  }

  const closeBtn = overlay.querySelector('.zoom-close');
  const zoomImg = overlay.querySelector('img');

  const closeZoom = () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', closeZoom);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeZoom();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeZoom();
    }
  });

  window.openZoom = (src) => {
    if (window.innerWidth >= 1024) {
      zoomImg.src = src;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };
}

function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('menu-icon');
  if (menu && icon) {
    menu.classList.toggle('hidden');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

let isScrolling;
window.addEventListener('scroll', () => {
  const btt = document.getElementById('backToTop');
  if (btt) {
    const sections = ['portfolio', 'experience', 'about', 'case-studies', 'stacks-case-study', 'case-study-assets', 'simulation-case-study'];
    const shouldShow = sections.some((sectionId) => {
      const section = document.getElementById(sectionId);
      return section && window.scrollY > section.offsetTop - 200;
    });

    if (shouldShow) {
      btt.classList.add('visible');
    } else {
      btt.classList.remove('visible');
    }
  }

  document.body.classList.add('is-scrolling');
  window.clearTimeout(isScrolling);
  isScrolling = setTimeout(() => {
    document.body.classList.remove('is-scrolling');
  }, 150);
}, { passive: true });

function scrollFilmstrip(direction) {
  const track = document.getElementById('filmstrip-track');
  if (!track) return;
  const card = track.querySelector('.filmstrip-card');
  const cardWidth = card ? card.offsetWidth : 380;
  const scrollAmount = (cardWidth + 32) * (direction === 'left' ? -1 : 1);
  track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}