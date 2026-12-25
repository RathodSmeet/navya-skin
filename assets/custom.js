/* Navya Skin: all theme JavaScript written for this project.
   Each section adds one custom element below, under its own heading. */

/* ===== custom-color-hero ===== */
if (!customElements.get('custom-color-hero')) {
  customElements.define(
    'custom-color-hero',
    class CustomColorHero extends HTMLElement {
      connectedCallback() {
        this.slides = Array.from(this.querySelectorAll('.nv-hero__slide'));
        this.picks = Array.from(this.querySelectorAll('.nv-hero__pick'));
        this.toggle = this.querySelector('.nv-hero__toggle');
        this.current = 0;
        this.playing = this.dataset.autoplay === 'true';
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

        // One signal removes every listener when the section is removed or reloaded
        this.controller = new AbortController();
        const { signal } = this.controller;

        this.picks.forEach((pick, index) => {
          pick.addEventListener(
            'click',
            () => {
              this.setPlaying(false);
              this.goTo(index);
            },
            { signal }
          );
        });
        this.toggle?.addEventListener('click', () => this.setPlaying(!this.playing), { signal });
        this.reducedMotion.addEventListener('change', () => this.restartTimer(), { signal });
        this.addEventListener('pointermove', (event) => this.onPointerMove(event), { signal });
        this.addEventListener('shopify:block:select', (event) => this.onBlockSelect(event), { signal });

        // Bring in the other slides once the page has loaded, so the first image comes first
        if (document.readyState === 'complete') {
          this.start();
        } else {
          window.addEventListener('load', () => this.start(), { signal, once: true });
        }
      }

      disconnectedCallback() {
        this.controller?.abort();
        clearInterval(this.timer);
        cancelAnimationFrame(this.frame);
      }

      start() {
        this.classList.add('is-ready');
        this.restartTimer();
      }

      restartTimer() {
        clearInterval(this.timer);
        if (!this.playing || this.slides.length < 2 || this.reducedMotion.matches) {
          return;
        }
        this.timer = setInterval(() => {
          if (!document.hidden) {
            this.goTo((this.current + 1) % this.slides.length);
          }
        }, Number(this.dataset.speed) * 1000);
      }

      setPlaying(playing) {
        this.playing = playing;
        if (this.toggle) {
          this.toggle.classList.toggle('is-paused', !playing);
          this.toggle.setAttribute(
            'aria-label',
            playing ? this.toggle.dataset.pauseLabel : this.toggle.dataset.playLabel
          );
        }
        this.restartTimer();
      }

      goTo(index) {
        if (index === this.current || !this.slides[index]) {
          return;
        }
        this.classList.add('is-ready');
        // Lets the browser place a slide that was hidden until now, so its circle can open
        this.slides[index].getBoundingClientRect();

        this.slides.forEach((slide, position) => {
          slide.classList.toggle('was-active', position === this.current);
          slide.classList.toggle('is-active', position === index);
          slide.querySelector('.nv-hero__image')?.classList.toggle('nv-pop', position === index);
        });
        this.picks.forEach((pick, position) => {
          if (position === index) {
            pick.setAttribute('aria-current', 'true');
          } else {
            pick.removeAttribute('aria-current');
          }
        });
        this.style.setProperty('--hero-text', this.slides[index].dataset.textColor);
        this.current = index;
      }

      onPointerMove(event) {
        if (!this.finePointer.matches || this.reducedMotion.matches) {
          return;
        }
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => {
          const box = this.getBoundingClientRect();
          this.style.setProperty('--pointer-x', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
          this.style.setProperty('--pointer-y', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
        });
      }

      // In the theme editor, clicking a slide in the sidebar shows it
      onBlockSelect(event) {
        this.setPlaying(false);
        this.goTo(this.slides.indexOf(event.target));
      }
    }
  );
}

/* ===== custom-marquee ===== */
if (!customElements.get('custom-marquee')) {
  customElements.define(
    'custom-marquee',
    class CustomMarquee extends HTMLElement {
      connectedCallback() {
        this.toggle = this.querySelector('.nv-marquee__toggle');
        this.onToggle = () => {
          const paused = this.classList.toggle('is-paused');
          this.toggle.textContent = paused ? this.toggle.dataset.playLabel : this.toggle.dataset.pauseLabel;
        };
        this.toggle?.addEventListener('click', this.onToggle);
      }

      disconnectedCallback() {
        this.toggle?.removeEventListener('click', this.onToggle);
      }
    }
  );
}

/* ===== custom-shelf-slider ===== */
if (!customElements.get('custom-shelf-slider')) {
  customElements.define(
    'custom-shelf-slider',
    class CustomShelfSlider extends HTMLElement {
      connectedCallback() {
        this.track = this.querySelector('.nv-shelf__track');
        this.items = Array.from(this.querySelectorAll('.nv-shelf__item'));
        this.arrowGroup = this.querySelector('.nv-shelf__arrows');
        this.arrows = Array.from(this.querySelectorAll('.nv-shelf__arrow'));
        if (!this.track || !this.arrowGroup) {
          return;
        }

        this.controller = new AbortController();
        const { signal } = this.controller;
        this.arrows.forEach((arrow) => {
          arrow.addEventListener('click', () => this.move(arrow), { signal });
        });
        this.track.addEventListener('scroll', () => this.queueUpdate(), { signal, passive: true });
        this.resizeObserver = new ResizeObserver(() => this.queueUpdate());
        this.resizeObserver.observe(this.track);
      }

      disconnectedCallback() {
        this.controller?.abort();
        this.resizeObserver?.disconnect();
        cancelAnimationFrame(this.frame);
      }

      move(arrow) {
        if (arrow.getAttribute('aria-disabled') === 'true') {
          return;
        }
        const step = this.items.length > 1 ? this.items[1].offsetLeft - this.items[0].offsetLeft : this.track.clientWidth;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.track.scrollBy({
          left: step * Number(arrow.dataset.direction),
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }

      queueUpdate() {
        cancelAnimationFrame(this.frame);
        this.frame = requestAnimationFrame(() => this.updateArrows());
      }

      updateArrows() {
        const { scrollLeft, scrollWidth, clientWidth } = this.track;
        const furthest = scrollWidth - clientWidth;
        this.arrowGroup.hidden = furthest <= 1;
        this.arrows.forEach((arrow) => {
          const isAtEnd = arrow.dataset.direction === '1' ? scrollLeft >= furthest - 1 : scrollLeft <= 1;
          arrow.setAttribute('aria-disabled', String(isAtEnd));
        });
      }
    }
  );
}
