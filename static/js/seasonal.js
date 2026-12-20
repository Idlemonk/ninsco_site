/* Seasonal decorations: Dec 10 to Jan 10, every year */
(function () {
        const root = document.documentElement;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
        // Test switch: add ?festive=on or ?festive=off to any address
        const forced = new URLSearchParams(window.location.search).get('festive');
      
        // THE DATE RULE. Change these numbers to change the season.
        function isFestive(date) {
          const month = date.getMonth();   // 0 = January ... 11 = December
          const day = date.getDate();
          return (month === 11 && day >= 10) || (month === 0 && day <= 10);
        }
      
        let stopSnow = null;
      
        function startSnow() {
          const canvas = document.createElement('canvas');
          canvas.id = 'snow';
          canvas.setAttribute('aria-hidden', 'true');
          document.body.appendChild(canvas);
          const ctx = canvas.getContext('2d');
      
          const readColor = () =>
            getComputedStyle(root).getPropertyValue('--snow').trim() || '#ffffff';
          let color = readColor();
          let w = 0, h = 0, flakes = [], frameId;
      
          function makeFlake() {
            return {
              x: Math.random() * w, y: Math.random() * h,
              r: Math.random() * 2.6 + 0.8,        // size
              speed: Math.random() * 0.8 + 0.4,    // fall speed
              drift: Math.random() * 0.6 - 0.3,    // sideways push
              phase: Math.random() * Math.PI * 2,  // sway timing
              alpha: Math.random() * 0.5 + 0.4     // see-through amount
            };
          }
      
          function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
            const count = Math.min(140, Math.round(w / 12));   // fewer on phones
            flakes = Array.from({ length: count }, makeFlake);
          }
      
          function frame(time) {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = color;
            for (const f of flakes) {
              f.y += f.speed;
              f.x += f.drift + Math.sin(time / 1500 + f.phase) * 0.4;
              if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
              if (f.x > w + 5) f.x = -5;
              if (f.x < -5) f.x = w + 5;
              ctx.globalAlpha = f.alpha;
              ctx.beginPath();
              ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
              ctx.fill();
            }
            frameId = requestAnimationFrame(frame);
          }
      
          // When the visitor switches light/dark, change the snow colour too
          const observer = new MutationObserver(() => { color = readColor(); });
          observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      
          window.addEventListener('resize', resize);
          resize();
          frameId = requestAnimationFrame(frame);
      
          return function stop() {
            cancelAnimationFrame(frameId);
            window.removeEventListener('resize', resize);
            observer.disconnect();
            canvas.remove();
          };
        }
      
        function buildLights() {
          const box = document.querySelector('.festive-lights');
          if (box && !box.children.length) {
            for (let i = 0; i < 24; i++) box.appendChild(document.createElement('span'));
          }
        }
      
        function updateGreeting(date) {
          const isJanuary = date.getMonth() === 0;
          document.querySelectorAll('[data-greeting]').forEach(function (el) {
            el.hidden = (el.dataset.greeting === 'newyear') !== isJanuary;
          });
        }
      
        function check() {
          const now = new Date();
          const shouldBeOn = forced === 'on' ? true : forced === 'off' ? false : isFestive(now);
          const isOn = root.classList.contains('festive');
      
          if (shouldBeOn && !isOn) {
            root.classList.add('festive');
            buildLights();
            if (!reduceMotion) stopSnow = startSnow();
          } else if (!shouldBeOn && isOn) {
            root.classList.remove('festive');
            if (stopSnow) { stopSnow(); stopSnow = null; }
          }
          if (shouldBeOn) updateGreeting(now);
        }
      
        check();
        setInterval(check, 60000);   // re-check every minute
      })();
      