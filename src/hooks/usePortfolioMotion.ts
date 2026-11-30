import { useEffect } from 'react';

/**
 * Global 60fps pointer-motion controller (zero React state re-renders):
 * - 3D tilt (3-4.5deg max) + directional spotlight reflection on glass cards
 * - Inner image parallax on .portrait-card
 * - Magnetic pull + cursor-responsive glow on .btn and .icon-btn
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function usePortfolioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    if (reducedMotion.matches || coarsePointer.matches) return;

    let activeCard: HTMLElement | null = null;
    let activeBtn: HTMLElement | null = null;
    let rafId = 0;
    let lastEvent: PointerEvent | null = null;

    const resetCard = (card: HTMLElement | null) => {
      if (!card) return;
      card.style.removeProperty('--tilt-rx');
      card.style.removeProperty('--tilt-ry');
      card.style.removeProperty('--spot-opacity');
      card.style.removeProperty('--img-tx');
      card.style.removeProperty('--img-ty');
      card.classList.remove('is-tilting');
    };

    const resetBtn = (btn: HTMLElement | null) => {
      if (!btn) return;
      btn.style.removeProperty('--mag-x');
      btn.style.removeProperty('--mag-y');
      btn.style.removeProperty('--btn-spot-opacity');
    };

    const updateFromPointer = () => {
      rafId = 0;
      const e = lastEvent;
      if (!e) return;

      const target = e.target as HTMLElement | null;

      // 1. Glass card 3D tilt + spotlight
      const card = target?.closest<HTMLElement>('.glass:not(.modal-dialog), .glass-subtle');
      if (card !== activeCard) {
        resetCard(activeCard);
        activeCard = card ?? null;
      }

      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const nx = Math.max(-0.5, Math.min(0.5, px - 0.5));
          const ny = Math.max(-0.5, Math.min(0.5, py - 0.5));

          // Subtle variation per card type (3-4.5 deg max)
          const isLarge = activeCard.matches('.portrait-card, .is-featured, .exp-card, .contact-panel, .about-aside');
          const maxTilt = isLarge ? 3.2 : 4.4;
          const rx = (-ny * 2 * maxTilt).toFixed(2);
          const ry = (nx * 2 * maxTilt).toFixed(2);

          activeCard.classList.add('is-tilting');
          activeCard.style.setProperty('--tilt-rx', `${rx}deg`);
          activeCard.style.setProperty('--tilt-ry', `${ry}deg`);
          activeCard.style.setProperty('--spot-x', `${(px * 100).toFixed(1)}%`);
          activeCard.style.setProperty('--spot-y', `${(py * 100).toFixed(1)}%`);
          activeCard.style.setProperty('--spot-opacity', '1');

          if (activeCard.classList.contains('portrait-card')) {
            activeCard.style.setProperty('--img-tx', `${(-nx * 10).toFixed(1)}px`);
            activeCard.style.setProperty('--img-ty', `${(-ny * 10).toFixed(1)}px`);
          }
        }
      }

      // 2. Magnetic button pull + cursor glow
      const btn = target?.closest<HTMLElement>('.btn, .icon-btn');
      if (btn !== activeBtn) {
        resetBtn(activeBtn);
        activeBtn = btn ?? null;
      }

      if (activeBtn) {
        const rect = activeBtn.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const mx = (px - 0.5) * 9;
          const my = (py - 0.5) * 7;

          activeBtn.style.setProperty('--mag-x', `${mx.toFixed(1)}px`);
          activeBtn.style.setProperty('--mag-y', `${my.toFixed(1)}px`);
          activeBtn.style.setProperty('--btn-spot-x', `${(px * 100).toFixed(1)}%`);
          activeBtn.style.setProperty('--btn-spot-y', `${(py * 100).toFixed(1)}%`);
          activeBtn.style.setProperty('--btn-spot-opacity', '1');
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromPointer);
      }
    };

    const onPointerLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      resetCard(activeCard);
      resetBtn(activeBtn);
      activeCard = null;
      activeBtn = null;
      lastEvent = null;
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      resetCard(activeCard);
      resetBtn(activeBtn);
    };
  }, []);
}
