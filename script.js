/* ==============================================================================
   NOVASPHERE SPACE - JAVASCRIPT
   ============================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const missionSelect = document.getElementById('missionSelect');
  const classBtns = document.querySelectorAll('.class-btn');
  const minusPax = document.getElementById('minusPax');
  const plusPax = document.getElementById('plusPax');
  const paxCount = document.getElementById('paxCount');
  const sumBase = document.getElementById('sumBase');
  const sumPax = document.getElementById('sumPax');
  const finalTotal = document.getElementById('finalTotal');
  const destCards = document.querySelectorAll('.dest-card');

  let pax = 1;
  let cabinMult = 1.0;

  function recalculate() {
    const basePrice = parseInt(missionSelect.value, 10);
    const total = Math.round(basePrice * cabinMult * pax);

    sumBase.textContent = `$${basePrice.toLocaleString()}`;
    sumPax.textContent = `${pax} ${pax > 1 ? 'Astronauts' : 'Guest'}`;
    finalTotal.textContent = `$${total.toLocaleString()}`;
  }

  if (missionSelect) {
    missionSelect.addEventListener('change', recalculate);
  }

  classBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      classBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cabinMult = parseFloat(btn.getAttribute('data-mult'));
      recalculate();
    });
  });

  if (minusPax && plusPax && paxCount) {
    minusPax.addEventListener('click', () => {
      if (pax > 1) {
        pax--;
        paxCount.textContent = pax;
        recalculate();
      }
    });
    plusPax.addEventListener('click', () => {
      if (pax < 8) {
        pax++;
        paxCount.textContent = pax;
        recalculate();
      }
    });
  }

  destCards.forEach(card => {
    card.addEventListener('click', () => {
      destCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const p = card.getAttribute('data-price');
      missionSelect.value = p;
      recalculate();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  recalculate();

  // --- Cosmic 3D Starfield Warp Flight Canvas ---
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const stars = [];
    const count = 160;
    for (let i = 0; i < count; i++) {
      stars.push({
        x: (Math.random() - 0.5) * w * 2,
        y: (Math.random() - 0.5) * h * 2,
        z: Math.random() * w,
        pz: 0
      });
      stars[i].pz = stars[i].z;
    }

    function animateSpace() {
      ctx.fillStyle = 'rgba(3, 4, 10, 0.25)';
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      stars.forEach(s => {
        s.z -= 2.5;
        if (s.z <= 0) {
          s.z = w;
          s.x = (Math.random() - 0.5) * w * 2;
          s.y = (Math.random() - 0.5) * h * 2;
          s.pz = s.z;
        }

        const k = 180 / s.z;
        const px = s.x * k + cx;
        const py = s.y * k + cy;

        const pk = 180 / s.pz;
        const prevX = s.x * pk + cx;
        const prevY = s.y * pk + cy;
        s.pz = s.z;

        if (px >= 0 && px <= w && py >= 0 && py <= h) {
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(px, py);
          ctx.strokeStyle = `rgba(56, 189, 248, ${Math.min(1, (1 - s.z / w) * 1.4)})`;
          ctx.lineWidth = Math.min(2.5, (1 - s.z / w) * 3);
          ctx.stroke();
        }
      });

      requestAnimationFrame(animateSpace);
    }
    animateSpace();
  }
});