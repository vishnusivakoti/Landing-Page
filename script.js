const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const dropdowns = document.querySelectorAll('.dropdown > a');

  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
  });

  // For dropdown toggle on mobile
  dropdowns.forEach(link => {
    link.addEventListener('click', (e) => {
      if(window.innerWidth <= 768){
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });
  
  let lastScrollY = window.scrollY;
  const appbar = document.querySelector('.appbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY) {
      // scrolling down → hide navbar
      appbar.classList.add('hide');
    } else {
      // scrolling up → show navbar
      appbar.classList.remove('hide');
    }
    lastScrollY = window.scrollY;
  });

  //Hero animation

  document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(
      ".card, .pill, .greeting, .subtext, .p1-row, .qa, .right-panel"
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // animate once
        }
      });
    }, { threshold: 0.2 });

    elements.forEach(el => observer.observe(el));
  });

  //promo animation
    const grid = document.querySelector('.promo-grid');
    const dots = document.querySelectorAll('.promo-dots .dot');

    grid.addEventListener('scroll', () => {
        const scrollLeft = grid.scrollLeft;
        const cardWidth = grid.querySelector('.promo').offsetWidth;
        const index = Math.round(scrollLeft / cardWidth);

        dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        });
    });

    //Recharge & bills
    document.addEventListener("DOMContentLoaded", () => {
    const services = document.querySelectorAll(".svc");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate");
        } else {
            // reset when leaving viewport → so it replays next scroll
            entry.target.classList.remove("animate");
        }
        });
    }, { threshold: 0.2 }); // 20% visible

    services.forEach(svc => observer.observe(svc)); 
    });

    //Sub-banners
    document.addEventListener("DOMContentLoaded", () => {
    const banners = document.querySelectorAll(".sub-banner");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate");   // animate in
        } else {
            entry.target.classList.remove("animate"); // reset when out (so it replays)
        }
        });
    }, { threshold: 0.3 }); // 30% visible

    banners.forEach(banner => observer.observe(banner));
    });


    //About
    document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector(".about");

    if (aboutSection) {
        const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            entry.target.classList.add("animate");   // fade in
            } else {
            entry.target.classList.remove("animate"); // reset
            }
        });
        }, { threshold: 0.2 }); // 20% visible to trigger

        observer.observe(aboutSection);
    }
    });

    //patner section
    document.addEventListener("DOMContentLoaded", () => {
    const partnerSection = document.querySelector(".partner-section");

    if (partnerSection) {
        const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            entry.target.classList.add("animate");   // zoom in
            } else {
            entry.target.classList.remove("animate"); // reset when out of view
            }
        });
        }, { threshold: 0.2 }); // trigger when 20% visible

        observer.observe(partnerSection);
    }
    });

    // patner form
    const modal = document.getElementById("partnerFormModal");
    const btn = document.getElementById("openForm");
    const span = document.getElementsByClassName("close")[0];

    // Open the modal
    btn.onclick = function() {
        modal.style.display = "block";
    }

    // Close the modal
    span.onclick = function() {
        modal.style.display = "none";
    }

    // Close if clicked outside the modal
    window.onclick = function(event) {
        if (event.target == modal) {
        modal.style.display = "none";
        }
    }

    // Handle form submission
    document.getElementById("partnerForm").addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Form submitted successfully!");
        modal.style.display = "none";
        this.reset();
    });

    document.querySelector(".add-money").addEventListener("click", function() {
    document.getElementById("partner-section").scrollIntoView({
        behavior: "smooth"
        });
    });
