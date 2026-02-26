// ======================
// DOM ELEMENTS
// ======================
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobileMenu');
const closeMenu   = document.getElementById('closeMenu');
const menuOverlay = document.getElementById('menuOverlay');
const contactForm = document.getElementById('contactForm');

// ======================
// SUCCESS MESSAGE
// ======================
let successMessage = document.getElementById('success-message');

if (!successMessage && document.querySelector('.contact-form')) {
  successMessage = document.createElement('div');
  successMessage.id = 'success-message';
  successMessage.textContent = '✔ Your info has been sent successfully!';
  document.querySelector('.contact-form').appendChild(successMessage);
}

// ======================
// MOBILE MENU OPEN
// ======================
if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.add('active');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

// ======================
// MOBILE MENU CLOSE
// ======================
function closeMobileMenu() {
  mobileMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (closeMenu) closeMenu.addEventListener('click', closeMobileMenu);
if (menuOverlay) menuOverlay.addEventListener('click', closeMobileMenu);

// ======================
// SMOOTH SCROLL
// ======================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
      closeMobileMenu();
    }
  });
});

// ======================
// SOCIAL LINKS SIDEBAR
// ======================
if (mobileMenu && !mobileMenu.querySelector('.socials')) {
  const socialLinks = `
    <div class="socials">
      <a href="https://www.instagram.com/_mhq_tech_lab?igsh=MWlmamliMmIxcWowMQ%3D%3D&utm_source=qr" target="_blank"><i class="fab fa-instagram"></i></a>
      <a href="https://www.linkedin.com/in/mhq-tech-lab-1477bb34b/" target="_blank"><i class="fab fa-linkedin-in"></i></a>
    </div>
  `;
  mobileMenu.querySelector('ul')?.insertAdjacentHTML('afterend', socialLinks);
}

// ======================
// SECTION ANIMATIONS
// ======================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.hero, .about, .services, .projects').forEach(section => {
  section.classList.add('fade-in');
  observer.observe(section);
});

// ======================
// CONTACT FORM (FORMSPREE)
// ======================
if (contactForm) {
  contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        successMessage.classList.add('show');
        contactForm.reset();

        setTimeout(() => {
          successMessage.classList.remove('show');
        }, 4000);
      } else {
        alert("❌ Form submit failed. Try again.");
      }

    } catch (error) {
      alert("⚠️ Network error. Please check your internet.");
    }
  });
}
