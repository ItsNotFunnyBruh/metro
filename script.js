const canvas = document.getElementById("particles");
      const ctx = canvas.getContext("2d");
      function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      const particles = [];
      for (let i = 0; i < 140; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -Math.random() * 0.45 - 0.1,
          size: Math.random() * 2.5 + 0.5,
          alpha: Math.random() * 0.4 + 0.05,
          life: Math.random(),
        });
      }
      function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.003;
          if (p.life <= 0 || p.y < -10) {
            p.x = Math.random() * canvas.width;
            p.y = canvas.height + 10;
            p.life = 1;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,160,80,${p.alpha * p.life})`;
          ctx.fill();
        });
        requestAnimationFrame(animateParticles);
      }
      animateParticles();

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
          });
        },
        { threshold: 0.08 },
      );
      document
        .querySelectorAll(".reveal, .timeline-item")
        .forEach((el) => obs.observe(el));

      const statObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const fill = e.target;
              const w = fill.style.width;
              fill.style.width = "0%";
              setTimeout(() => {
                fill.style.width = w;
              }, 100);
            }
          });
        },
        { threshold: 0.5 },
      );
      document
        .querySelectorAll(".stat-fill")
        .forEach((s) => statObs.observe(s));

      window.addEventListener("scroll", () => {
        const scrolled = window.scrollY;
        const hero = document.querySelector(".hero-content");
        if (hero && scrolled < window.innerHeight) {
          hero.style.transform = `translateY(${scrolled * 0.3}px)`;
          hero.style.opacity = 1 - scrolled / (window.innerHeight * 0.7);
        }
      });

      const glow = document.createElement("div");
      glow.style.cssText =
        "position:fixed;pointer-events:none;z-index:9998;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(200,134,10,0.05) 0%,transparent 70%);transform:translate(-50%,-50%)";
      document.body.appendChild(glow);
      document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      });

      document.querySelectorAll(".hero-year").forEach((btn) => {
        btn.addEventListener("click", () =>
          document
            .getElementById("books")
            .scrollIntoView({ behavior: "smooth" }),
        );
      });

      function randomFlicker() {
        const els = document.querySelectorAll(".fact-number, .book-title");
        if (els.length) {
          const el = els[Math.floor(Math.random() * els.length)];
          el.style.opacity = "0.3";
          setTimeout(() => {
            el.style.opacity = "";
          }, 80);
          setTimeout(() => {
            el.style.opacity = "0.5";
          }, 140);
          setTimeout(() => {
            el.style.opacity = "";
          }, 200);
        }
        setTimeout(randomFlicker, Math.random() * 7000 + 3000);
      }
      setTimeout(randomFlicker, 5000);