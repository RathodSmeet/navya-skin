/* Navya Skin: all theme JavaScript written for this project.
   Each section adds one custom element below, under its own heading. */

/* ===== shared ===== */
// Runs the callback once, when the visitor first moves, scrolls, taps or presses a key.
// Work that waits for this doesn't slow the page down while it loads.
function onFirstAction(callback, signal) {
  const waiting = new AbortController();
  signal.addEventListener('abort', () => waiting.abort());
  ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'keydown'].forEach((name) => {
    window.addEventListener(
      name,
      (event) => {
        // Browsers send a move of their own while a page loads, with no distance in it
        if (name === 'pointermove' && event.movementX === 0 && event.movementY === 0) {
          return;
        }
        waiting.abort();
        callback(event);
      },
      { signal: waiting.signal, passive: true }
    );
  });
}

/* ===== custom-account ===== */
// The account icon starts as a plain link. Shopify's account menu, which loads a lot of scripts, replaces it later.
if (!customElements.get('custom-account')) {
  customElements.define(
    'custom-account',
    class CustomAccount extends HTMLElement {
      connectedCallback() {
        this.controller = new AbortController();
        onFirstAction((event) => this.load(event), this.controller.signal);
      }

      disconnectedCallback() {
        this.controller?.abort();
      }

      async load(event) {
        // The first action is a tap on the icon itself: let the link open the account page
        if (event.target instanceof Node && this.contains(event.target) && event.type !== 'pointermove') {
          return;
        }
        const template = this.querySelector('template');
        await customElements.whenDefined('shopify-account');
        const link = this.querySelector('a');
        if (!template || !link || !this.isConnected) {
          return;
        }
        const hadFocus = link === document.activeElement;
        link.replaceWith(template.content.cloneNode(true));
        if (hadFocus) {
          this.querySelector('shopify-account')?.focus();
        }
      }
    }
  );
}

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

        // The slides start changing after the visitor first moves, scrolls, taps or presses a key.
        // Until then the other pictures aren't loaded and the page can finish loading undisturbed.
        onFirstAction(() => this.start(), signal);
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

/* ===== custom-animation-saver ===== */
// Pauses the animations in sections that are off the screen
if (!customElements.get('custom-animation-saver')) {
  customElements.define(
    'custom-animation-saver',
    class CustomAnimationSaver extends HTMLElement {
      connectedCallback() {
        this.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => entry.target.classList.toggle('nv-off-screen', !entry.isIntersecting));
          },
          { rootMargin: '150px 0px' }
        );
        document.querySelectorAll('.shopify-section').forEach((section) => this.observer.observe(section));
        this.onSectionLoad = (event) => this.observer.observe(event.target);
        document.addEventListener('shopify:section:load', this.onSectionLoad);
      }

      disconnectedCallback() {
        this.observer?.disconnect();
        document.removeEventListener('shopify:section:load', this.onSectionLoad);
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
        this.onToggle = () => this.setPlaying(this.classList.contains('is-paused'));
        this.toggle?.addEventListener('click', this.onToggle);
        this.setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      }

      disconnectedCallback() {
        this.toggle?.removeEventListener('click', this.onToggle);
      }

      setPlaying(isPlaying) {
        this.classList.toggle('is-playing', isPlaying);
        this.classList.toggle('is-paused', !isPlaying);
        if (this.toggle) {
          this.toggle.textContent = isPlaying ? this.toggle.dataset.pauseLabel : this.toggle.dataset.playLabel;
        }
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

/* ===== custom-skin-moods ===== */
if (!customElements.get('custom-skin-moods')) {
  customElements.define(
    'custom-skin-moods',
    class CustomSkinMoods extends HTMLElement {
      connectedCallback() {
        this.panels = Array.from(this.querySelectorAll('.nv-mood'));
        if (!this.panels.length) {
          return;
        }

        this.controller = new AbortController();
        const { signal } = this.controller;
        this.panels.forEach((panel) => {
          panel.querySelector('.nv-mood__button')?.addEventListener('click', () => this.onClick(panel), { signal });
        });
        this.addEventListener('shopify:block:select', (event) => this.open(event.target), { signal });
        this.open(this.panels.find((panel) => panel.classList.contains('is-open')) || this.panels[0]);
      }

      disconnectedCallback() {
        this.controller?.abort();
      }

      // On phones, closing a panel above moves the page. This keeps the tapped panel where it was.
      onClick(panel) {
        // offsetTop ignores the entry animation, which would throw off the measurement
        const before = panel.offsetTop;
        this.open(panel);
        const moved = panel.offsetTop - before;
        if (moved !== 0) {
          window.scrollBy({ top: moved, behavior: 'instant' });
        }
      }

      // One panel is always open, so the open panel's button is marked as unavailable
      open(selected) {
        if (!this.panels.includes(selected)) {
          return;
        }
        this.panels.forEach((panel) => {
          const isOpen = panel === selected;
          const button = panel.querySelector('.nv-mood__button');
          panel.classList.toggle('is-open', isOpen);
          button?.setAttribute('aria-expanded', String(isOpen));
          button?.setAttribute('aria-disabled', String(isOpen));
        });
      }
    }
  );
}

/* ===== custom-header ===== */
if (!customElements.get('custom-header')) {
  customElements.define(
    'custom-header',
    class CustomHeader extends HTMLElement {
      connectedCallback() {
        this.toggle = this.querySelector('.nv-header__toggle');
        this.menu = this.querySelector('.nv-header__mobile');
        this.controller = new AbortController();
        const { signal } = this.controller;

        this.toggle?.addEventListener('click', () => this.setOpen(!this.classList.contains('is-open')), { signal });
        this.menu?.addEventListener(
          'click',
          (event) => {
            if (event.target.closest('a')) {
              this.setOpen(false);
            }
          },
          { signal }
        );
        this.querySelectorAll('.nv-header__more').forEach((details) => this.openOnHover(details, signal));
        this.addEventListener('keyup', (event) => this.onKeyup(event), { signal });
        document.addEventListener('keyup', (event) => event.key === 'Escape' && this.closeSubmenus(), { signal });
        document.addEventListener('click', (event) => this.onOutsideClick(event), { signal });
      }

      disconnectedCallback() {
        this.controller?.abort();
        clearTimeout(this.closeTimer);
      }

      // Mouse only. Touch and keyboard keep the normal press to open and close.
      openOnHover(details, signal) {
        details.addEventListener(
          'pointerenter',
          (event) => {
            if (event.pointerType !== 'mouse') {
              return;
            }
            clearTimeout(this.closeTimer);
            if (!details.open) {
              this.closeSubmenus();
              details.open = true;
              this.hoveredMenu = details;
            }
          },
          { signal }
        );
        details.addEventListener(
          'pointerleave',
          (event) => {
            if (event.pointerType !== 'mouse' || this.hoveredMenu !== details) {
              return;
            }
            clearTimeout(this.closeTimer);
            this.closeTimer = setTimeout(() => {
              // Someone is moving through the links with the keyboard
              if (!details.querySelector('.nv-header__sub :focus-visible')) {
                this.closeSubmenus();
              }
            }, 200);
          },
          { signal }
        );
        // A mouse click on the title would close the menu that hovering has just opened. A key press has detail 0.
        details.querySelector('summary')?.addEventListener(
          'click',
          (event) => {
            if (this.hoveredMenu === details && details.open && event.detail > 0) {
              event.preventDefault();
            }
          },
          { signal }
        );
      }

      setOpen(isOpen) {
        this.classList.toggle('is-open', isOpen);
        this.toggle?.setAttribute('aria-expanded', String(isOpen));
      }

      closeSubmenus() {
        clearTimeout(this.closeTimer);
        this.hoveredMenu = null;
        this.querySelectorAll('.nv-header__more[open]').forEach((details) => details.removeAttribute('open'));
      }

      onKeyup(event) {
        if (event.key !== 'Escape') {
          return;
        }
        const openSubmenu = event.target.closest('.nv-header__more[open]');
        this.closeSubmenus();
        openSubmenu?.querySelector('summary')?.focus();
        if (this.classList.contains('is-open')) {
          this.setOpen(false);
          this.toggle?.focus();
        }
      }

      onOutsideClick(event) {
        if (!event.target.closest('.nv-header__more')) {
          this.closeSubmenus();
        }
        if (!this.contains(event.target)) {
          this.setOpen(false);
        }
      }
    }
  );
}

/* ===== custom-ingredient-bubbles ===== */
if (!customElements.get('custom-ingredient-bubbles')) {
  customElements.define(
    'custom-ingredient-bubbles',
    class CustomIngredientBubbles extends HTMLElement {
      connectedCallback() {
        this.bubbles = Array.from(this.querySelectorAll('.nv-ing__bubble'));
        this.cards = Array.from(this.querySelectorAll('.nv-ing__card'));
        this.controller = new AbortController();
        const { signal } = this.controller;
        this.bubbles.forEach((bubble, index) => {
          bubble.addEventListener('click', () => this.show(index), { signal });
        });
      }

      disconnectedCallback() {
        this.controller?.abort();
      }

      show(selected) {
        this.bubbles.forEach((bubble, index) => bubble.setAttribute('aria-pressed', String(index === selected)));
        this.cards.forEach((card, index) => card.classList.toggle('is-open', index === selected));
      }
    }
  );
}

/* ===== custom-squish-slider ===== */
if (!customElements.get('custom-squish-slider')) {
  customElements.define(
    'custom-squish-slider',
    class CustomSquishSlider extends HTMLElement {
      connectedCallback() {
        this.range = this.querySelector('.nv-squish__range');
        this.onInput = () => this.update();
        this.range?.addEventListener('input', this.onInput);
        this.update();
      }

      disconnectedCallback() {
        this.range?.removeEventListener('input', this.onInput);
      }

      update() {
        if (!this.range) {
          return;
        }
        const position = Number(this.range.value);
        this.style.setProperty('--position', `${position}%`);
        this.style.setProperty('--roll', `${(position - Number(this.dataset.start)) * 5}deg`);
        this.range.setAttribute('aria-valuetext', `${position}% ${this.dataset.valueText}`);
      }
    }
  );
}

/* ===== custom-product-stage ===== */
if (!customElements.get('custom-product-stage')) {
  customElements.define(
    'custom-product-stage',
    class CustomProductStage extends HTMLElement {
      connectedCallback() {
        this.frame = this.querySelector('.nv-stage__frame');
        this.views = Array.from(this.querySelectorAll('.nv-stage__view'));
        this.thumbs = Array.from(this.querySelectorAll('.nv-stage__thumb'));
        this.addButton = this.querySelector('.nv-stage__add');
        this.bar = this.querySelector('.nv-stage__bar');
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.controller = new AbortController();
        const { signal } = this.controller;

        this.thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => this.show(index), { signal }));
        if (window.matchMedia('(pointer: fine)').matches) {
          this.frame?.addEventListener('pointermove', (event) => this.onPointerMove(event), { signal });
        }
        this.unsubscribers = [
          subscribe(PUB_SUB_EVENTS.variantChange, (event) => this.onVariantChange(event)),
          subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => this.onCartUpdate(event)),
        ];
        this.watchAddButton();
      }

      disconnectedCallback() {
        this.controller?.abort();
        this.observer?.disconnect();
        clearTimeout(this.addedTimer);
        cancelAnimationFrame(this.pointerFrame);
        this.unsubscribers?.forEach((unsubscribe) => unsubscribe());
      }

      show(selected) {
        this.views.forEach((view, index) => view.classList.toggle('is-active', index === selected));
        this.thumbs.forEach((thumb, index) => thumb.setAttribute('aria-pressed', String(index === selected)));
      }

      onPointerMove(event) {
        if (this.reducedMotion.matches) {
          return;
        }
        cancelAnimationFrame(this.pointerFrame);
        this.pointerFrame = requestAnimationFrame(() => {
          const { left, top, width, height } = this.frame.getBoundingClientRect();
          this.frame.style.setProperty('--pointer-x', (((event.clientX - left) / width) * 2 - 1).toFixed(3));
          this.frame.style.setProperty('--pointer-y', (((event.clientY - top) / height) * 2 - 1).toFixed(3));
        });
      }

      // The sticky bar shows only while the main button is out of view
      watchAddButton() {
        if (!this.bar || !this.addButton) {
          return;
        }
        this.observer = new IntersectionObserver(([entry]) => {
          const isPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          this.bar.classList.toggle('is-shown', isPast);
          this.bar.toggleAttribute('inert', !isPast);
        });
        this.observer.observe(this.addButton);
      }

      onVariantChange({ data }) {
        if (!data || !this.querySelector(`[data-section="${data.sectionId}"]`)) {
          return;
        }
        const { html, variant } = data;
        const mediaId = variant?.featured_media?.id;
        const index = this.views.findIndex((view) => mediaId && view.dataset.mediaId === String(mediaId));
        if (index > -1) {
          this.show(index);
        }
        const option = this.bar?.querySelector('[data-bar-option]');
        const price = this.bar?.querySelector('[data-bar-price]');
        const newPrice = html.querySelector('.nv-stage__amount');
        const barButton = this.bar?.querySelector('button');
        if (option && variant) {
          option.textContent = variant.title;
        }
        if (price && newPrice) {
          price.textContent = newPrice.textContent;
        }
        if (barButton) {
          barButton.disabled = !variant?.available;
          barButton.textContent = variant?.available ? window.variantStrings.addToCart : window.variantStrings.soldOut;
        }
      }

      onCartUpdate(event) {
        const variantId = this.querySelector('.product-variant-id')?.value;
        if (event?.source !== 'product-form' || String(event.productVariantId) !== variantId) {
          return;
        }
        const label = this.addButton?.querySelector('span');
        if (!label) {
          return;
        }
        clearTimeout(this.addedTimer);
        label.textContent = this.addButton.dataset.added;
        this.addButton.classList.add('is-added');
        this.addedTimer = setTimeout(() => {
          label.textContent = window.variantStrings.addToCart;
          this.addButton.classList.remove('is-added');
        }, 1300);
        if (!this.reducedMotion.matches) {
          this.throwConfetti();
        }
      }

      throwConfetti() {
        const colors = ['pink', 'blue', 'lime', 'orange', 'sky', 'white'];
        const total = 18;
        const holder = this.addButton.parentElement;
        Array.from({ length: total }, (_, index) => index).forEach((index) => {
          const angle = (index / total) * Math.PI * 2;
          const distance = 110 + (index % 3) * 46;
          const bit = document.createElement('i');
          bit.className = 'nv-confetti';
          bit.setAttribute('aria-hidden', 'true');
          bit.style.background = `var(--color-${colors[index % colors.length]})`;
          bit.style.setProperty('--fly-x', `${Math.cos(angle) * distance * 1.4}px`);
          bit.style.setProperty('--fly-y', `${Math.sin(angle) * distance}px`);
          bit.addEventListener('animationend', () => bit.remove(), { once: true });
          holder.prepend(bit);
        });
      }
    }
  );
}

/* ===== custom-cart-progress ===== */
if (!customElements.get('custom-cart-progress')) {
  customElements.define(
    'custom-cart-progress',
    class CustomCartProgress extends HTMLElement {
      connectedCallback() {
        this.unsubscribe = subscribe(PUB_SUB_EVENTS.cartUpdate, () => this.refresh());
      }

      disconnectedCallback() {
        this.unsubscribe?.();
      }

      async refresh() {
        try {
          const response = await fetch(`${window.routes.cart_url}?section_id=${this.dataset.section}`);
          if (!response.ok) {
            return;
          }
          const html = new DOMParser().parseFromString(await response.text(), 'text/html');
          this.innerHTML = html.querySelector('custom-cart-progress')?.innerHTML ?? '';
        } catch {
          // The bar keeps its last text. The cart itself has already been updated.
        }
      }
    }
  );
}
