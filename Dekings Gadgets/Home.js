      /* ── CUSTOM CURSOR ─── */
      const cursor = document.getElementById("cursor");
      const ring = document.getElementById("cursor-ring");

      document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        setTimeout(() => {
          ring.style.left = e.clientX + "px";
          ring.style.top = e.clientY + "px";
        }, 60);
      });

      document.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          cursor.style.width = "20px";
          cursor.style.height = "20px";
          ring.style.width = "50px";
          ring.style.height = "50px";
          ring.style.borderColor = "rgba(139,92,246,0.9)";
        });
        el.addEventListener("mouseleave", () => {
          cursor.style.width = "10px";
          cursor.style.height = "10px";
          ring.style.width = "36px";
          ring.style.height = "36px";
          ring.style.borderColor = "rgba(139,92,246,0.6)";
        });
      });

      function countUp(el) {
        const target = parseInt(el.dataset.target);
        let current = 0;

        function step() {
          current = Math.min(current + Math.ceil(target / 60), target);
          el.textContent = current;
          if (current < target) requestAnimationFrame(step);
          else
            setTimeout(() => {
              current = 0;
              requestAnimationFrame(step);
            }, 2000);
        }

        requestAnimationFrame(step);
      }

      document.querySelectorAll(".num").forEach(countUp);

      /* ── MOBILE MENU ─── */
      function toggleMenu() {
        document.getElementById("mobileMenu").classList.toggle("open");
      }
      function closeMenu() {
        document.getElementById("mobileMenu").classList.remove("open");
      }

      /* ── SCROLL REVEAL ─── */
      const reveals = document.querySelectorAll(".reveal");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          });
        },
        { threshold: 0.12 },
      );

      reveals.forEach((el) => observer.observe(el));


      function flipCard(btn) {
  btn.closest('.product-card').classList.toggle('flipped');
}
      