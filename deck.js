(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;

  const counterEl = document.getElementById('slideCounter');
  const progressEl = document.getElementById('progressBar');
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));
  const gridModal = document.getElementById('gridModal');
  const gridContainer = document.getElementById('gridContainer');

  function updateStageScale() {
    const stage = document.getElementById('deckStage');
    if (!stage) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight - 56;
    const scale = Math.min(vw / 1280, vh / 720);
    stage.style.transform = `scale(${Math.max(0.25, scale)})`;
  }

  function showSlide(index, pushHash = true) {
    current = Math.max(0, Math.min(total - 1, index));
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === current);
    });
    if (counterEl) {
      counterEl.textContent = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (progressEl) {
      progressEl.style.width = `${((current + 1) / total) * 100}%`;
    }
    const activeChapter = slides[current]?.dataset.chapter;
    chapterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.chapter === activeChapter);
    });
    if (pushHash) {
      history.replaceState(null, '', `#slide-${current + 1}`);
    }
  }

  function buildGrid() {
    if (!gridContainer || gridContainer.children.length > 0) return;
    slides.forEach((s, i) => {
      const card = document.createElement('button');
      card.className = 'grid-thumb';
      card.type = 'button';
      const title = s.dataset.title || `Slide ${i + 1}`;
      const chap = s.dataset.chapterLabel || '';
      card.innerHTML = `
        <span class="grid-thumb-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="grid-thumb-chap">${chap}</span>
        <span class="grid-thumb-title">${title}</span>
      `;
      card.addEventListener('click', () => {
        showSlide(i);
        toggleGrid(false);
      });
      gridContainer.appendChild(card);
    });
  }

  function toggleGrid(force) {
    if (!gridModal) return;
    buildGrid();
    const isOpen = typeof force === 'boolean' ? force : !gridModal.classList.contains('open');
    gridModal.classList.toggle('open', isOpen);
    if (isOpen) {
      Array.from(gridContainer.children).forEach((el, i) => {
        el.classList.toggle('current', i === current);
      });
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  document.getElementById('prevBtn')?.addEventListener('click', () => showSlide(current - 1));
  document.getElementById('nextBtn')?.addEventListener('click', () => showSlide(current + 1));
  document.getElementById('gridBtn')?.addEventListener('click', () => toggleGrid());
  document.getElementById('closeGridBtn')?.addEventListener('click', () => toggleGrid(false));
  document.getElementById('fsBtn')?.addEventListener('click', toggleFullscreen);

  chapterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSlide = parseInt(btn.dataset.start, 10);
      if (!Number.isNaN(targetSlide)) showSlide(targetSlide);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && gridModal?.classList.contains('open')) {
      toggleGrid(false);
      return;
    }
    if (gridModal?.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      showSlide(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      showSlide(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      showSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      showSlide(total - 1);
    } else if (e.key === 'g' || e.key === 'G') {
      e.preventDefault();
      toggleGrid();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  // Interactive mouse-tracking holographic foil tilt on showcase cards
  document.querySelectorAll('.tcg-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });
  });

  // Touch swipe support
  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      showSlide(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  window.addEventListener('resize', updateStageScale);

  const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
  const initial = hashMatch ? parseInt(hashMatch[1], 10) - 1 : 0;
  updateStageScale();
  showSlide(initial, false);

  // Expose helper for automated QA screenshots
  window.__goToSlide = (n) => showSlide(n, false);
})();
