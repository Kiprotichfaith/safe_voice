document.addEventListener('DOMContentLoaded', function() {
  // 1. Mobile Navigation
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  menuToggle.addEventListener('click', function() {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', !isExpanded);
    navLinks.classList.toggle('active');
    
    // Animate hamburger icon
    this.classList.toggle('open');
  });

  // 2. Dropdown Interactions
  const dropdownTriggers = document.querySelectorAll('.has-dropdown > a');
  
  dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const dropdown = this.nextElementSibling;
        dropdown.classList.toggle('active');
        
        // Rotate caret
        this.classList.toggle('dropdown-open');
      }
    });
  });

  // 3. Smooth Scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // 4. Animated Stats Counter
  const animateValue = (obj, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      obj.textContent = Math.floor(progress * (end - start) + start);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNumber = entry.target;
        const target = +statNumber.getAttribute('data-count');
        animateValue(statNumber, 0, target, 2000);
        statsObserver.unobserve(statNumber);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-number').forEach(stat => {
    statsObserver.observe(stat);
  });

  // 5. Emergency Contact Hover Effects
  const emergencyCards = document.querySelectorAll('.emergency-card');
  
  emergencyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.emergency-icon i');
      icon.style.transform = 'scale(1.1)';
    });
    
    card.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.emergency-icon i');
      icon.style.transform = 'scale(1)';
    });
  });
});