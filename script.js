// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  
  // ========== MOBILE MENU TOGGLE ==========
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const navMenu = document.getElementById("navMenu");
  const body = document.body;

  function openMenu() {
    if (navMenu) {
      navMenu.classList.add("show-menu");
      body.style.overflow = "hidden";
    }
  }

  function closeMenu() {
    if (navMenu) {
      navMenu.classList.remove("show-menu");
      body.style.overflow = "";
    }
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener("click", openMenu);
  }
  
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener("click", closeMenu);
  }

  // Close menu when clicking on nav links (mobile)
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      if (navMenu && navMenu.classList.contains("show-menu")) {
        closeMenu();
      }
      
      // Smooth scroll to section
      const targetId = link.getAttribute("href");
      if (targetId && targetId !== "#") {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      }
    });
  });

  // ========== SMOOTH SCROLL FOR ALL ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const hash = this.getAttribute("href");
      if (hash === "#" || hash === "") return;
      
      const target = document.querySelector(hash);
      if (target && hash !== "#") {
        e.preventDefault();
        const yOffset = -70;
        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({
          top: y,
          behavior: "smooth"
        });
      }
    });
  });

  // ========== CONTACT FORM HANDLER ==========
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const inputs = contactForm.querySelectorAll("input, textarea");
      let isValid = true;
      
      inputs.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
        }
      });
      
      if (isValid) {
        alert("✨ Merci ! Votre message a été envoyé. Nous vous répondrons sous peu.");
        contactForm.reset();
      } else {
        alert("⚠️ Veuillez remplir tous les champs avant d'envoyer..");
      }
    });
  }

  // ========== CLOSE MOBILE MENU ON RESIZE ==========
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 768) {
        if (navMenu && navMenu.classList.contains("show-menu")) {
          closeMenu();
        }
        body.style.overflow = "";
      }
    }, 100);
  });



// ========== TESTIMONIALS SWIPER ==========
const testimonialSwiper = new Swiper('.testimonials-slider-container', {
  slidesPerView: 1,
  spaceBetween: 25,
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    640: {
      slidesPerView: 1.5,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 25,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});



  // ========== GALLERY SWIPER ==========
const gallerySwiper = new Swiper('.gallery-slider-container', {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
  },
});

  // ========== ACTIVE NAV LINK ON SCROLL ==========
  const sections = document.querySelectorAll("section");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });
    
    navItems.forEach(link => {
      link.classList.remove("active");
      const href = link.getAttribute("href").substring(1);
      if (href === current) {
        link.classList.add("active");
        link.style.color = "#f7c35c";
        link.style.borderBottomColor = "#f7c35c";
      } else {
        link.style.color = "";
        link.style.borderBottomColor = "";
      }
    });
  });
});