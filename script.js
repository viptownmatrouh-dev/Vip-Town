/* ═══════════════════════════════════════════════════
   VIP TOWN - JavaScript Engine
   Particles, Counters, Carousels, Scroll Effects
═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Sticky Header ───
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ─── Mobile Menu Toggle ───
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  mobileToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  // Mobile Dropdown Toggle
  document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const btn = dropdown.querySelector('.nav-drop-btn');
    btn?.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        dropdown.classList.toggle('open');
      }
    });
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-links a:not(.nav-drop-btn)').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navLinks?.classList.remove('active');
        const icon = mobileToggle?.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-times');
        }
      }
    });
  });

  // ─── Particles Background ───
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
        this.opacity = Math.random() * 0.5 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.fill();
      }
    }

    function initParticles() {
      resizeCanvas();
      particles = [];
      const count = Math.min(100, Math.floor((canvas.width * canvas.height) / 8000));
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    }

    function connectParticles() {
      const maxDist = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      connectParticles();
      animationId = requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animationId);
      initParticles();
      animateParticles();
    });
  }

  // ─── Animated Counters ───
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000;
      const start = performance.now();

      function updateCount(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        
        counter.textContent = current.toLocaleString() + '+';
        
        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target.toLocaleString() + '+';
        }
      }

      requestAnimationFrame(updateCount);
    });

    countersAnimated = true;
  }

  // ─── Scroll Reveal / Intersection Observer ───
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Trigger counters if stats section
        if (entry.target.closest('.stats-section')) {
          animateCounters();
        }
        
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Also observe stats section directly
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  // ─── Portfolio Gallery Slideshow ───
  let galleryIndex = 0;
  let galleryTimer;
  const slides = document.querySelectorAll('.gallery-slide');
  const dots = document.querySelectorAll('.gallery-dot');

  function showSlide(n) {
    if (slides.length === 0) return;
    
    if (n >= slides.length) galleryIndex = 0;
    if (n < 0) galleryIndex = slides.length - 1;

    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    slides[galleryIndex]?.classList.add('active');
    dots[galleryIndex]?.classList.add('active');

    clearInterval(galleryTimer);
    startGalleryAutoplay();
  }

  window.moveGallery = function(dir) {
    galleryIndex += dir;
    showSlide(galleryIndex);
  };

  window.currentGallerySlide = function(n) {
    galleryIndex = n;
    showSlide(galleryIndex);
  };

  function startGalleryAutoplay() {
    galleryTimer = setInterval(() => {
      galleryIndex++;
      showSlide(galleryIndex);
    }, 4000);
  }

  if (slides.length > 0) {
    startGalleryAutoplay();
  }

  // ─── Testimonials Slider ───
  let testimonialIndex = 0;
  const testimonials = document.querySelectorAll('.testimonial-item');
  
  function showTestimonial(n) {
    if (testimonials.length === 0) return;
    
    if (n >= testimonials.length) testimonialIndex = 0;
    if (n < 0) testimonialIndex = testimonials.length - 1;

    testimonials.forEach(t => t.classList.remove('active'));
    testimonials[testimonialIndex]?.classList.add('active');
  }

  window.nextTestimonial = function() {
    testimonialIndex++;
    showTestimonial(testimonialIndex);
  };

  window.prevTestimonial = function() {
    testimonialIndex--;
    showTestimonial(testimonialIndex);
  };

  // Auto-rotate testimonials
  if (testimonials.length > 0) {
    setInterval(() => {
      testimonialIndex++;
      showTestimonial(testimonialIndex);
    }, 6000);
  }

  // ─── Ad Rotation ───
  function startAdRotation(containerId, interval) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const adSlides = container.querySelectorAll('.ad-slide');
    if (adSlides.length < 2) return;
    
    let currentIndex = 0;
    setInterval(() => {
      adSlides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % adSlides.length;
      adSlides[currentIndex].classList.add('active');
    }, interval);
  }

  startAdRotation('ad-top', 2500);
  startAdRotation('ad-bottom', 2500);

  // ─── Back to Top Button ───
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('visible', window.scrollY > 500);
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ─── Smooth Scroll for Navigation ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header?.offsetHeight || 80;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // ─── Service Request Form ───
  window.submitServiceForm = function(e) {
    e.preventDefault();

    const form = document.getElementById('serviceRequestForm');
    const formSuccess = document.getElementById('formSuccess');

    const clientName = document.getElementById('clientName').value;
    const clientPhone = document.getElementById('clientPhone').value;
    const clientEmail = document.getElementById('clientEmail').value || 'لم يتم تحديده';
    const serviceType = document.getElementById('serviceType').value;
    const projectDetails = document.getElementById('projectDetails').value;

    const formData = new FormData();
    formData.append('name', clientName);
    formData.append('phone', clientPhone);
    formData.append('email', clientEmail);
    formData.append('service', serviceType);
    formData.append('details', projectDetails);
    formData.append('_subject', 'طلب خدمة جديد من ' + clientName + ' - ' + serviceType);
    formData.append('_template', 'table');

    fetch('https://formsubmit.co/ajax/78f5572be1c3e4f6d911d325d84d5964', {
      method: 'POST',
      body: formData
    })
      .then(response => response.json())
      .then(data => {
        form.style.display = 'none';
        formSuccess.style.display = 'block';
      })
      .catch(error => {
        const emailBody = `طلب خدمة جديد\n\nالاسم: ${clientName}\nالهاتف: ${clientPhone}\nالبريد: ${clientEmail}\nالخدمة: ${serviceType}\n\nالتفاصيل:\n${projectDetails}`;
        const mailtoLink = 'mailto:viptownmatrouh@gmail.com?subject=' +
          encodeURIComponent('طلب خدمة جديد: ' + serviceType) +
          '&body=' + encodeURIComponent(emailBody);
        window.location.href = mailtoLink;
        form.style.display = 'none';
        formSuccess.style.display = 'block';
      });
  };

});
