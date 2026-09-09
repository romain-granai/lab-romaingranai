document.addEventListener('DOMContentLoaded', () => {
  const body = document.querySelector('body');
  const projectViewMode = 'regular'; // 'regular' or 'swiper'
  let activeScript = null;
  let navIsOpen = body.classList.contains('nav-is-open');
  let swiperInstance = null;
  let sliderIsOpen = false;
  let gridMode = 'text';
  let projectLinks;
  let grid = null;
  let homeContainer = null;
  let homeController = null;
  let prepareGridMedia = () => Promise.resolve();
  const homeCleanups = [];
  const activeFilters = new Set();
  const projectDataCache = new Map();
  const switchGridBtn = document.querySelector('.nav-btn--switch');
  const colorModeBtn = document.querySelector('.nav-btn--color-mode');

  function moveAttributeToData(element, attribute) {
    const value = element.getAttribute(attribute);
    const dataAttribute = `data-${attribute}`;

    if (value) {
      if (!element.hasAttribute(dataAttribute)) element.setAttribute(dataAttribute, value);
      element.removeAttribute(attribute);
    }
  }

  function restoreDataAttribute(element, attribute) {
    const dataAttribute = `data-${attribute}`;
    const value = element.getAttribute(dataAttribute);

    if (!value) return false;

    element.setAttribute(attribute, value);
    element.removeAttribute(dataAttribute);
    return true;
  }

  function getMediaElements(root) {
    if (!root) return [];

    const media = [];
    if (root.matches?.('img, video')) media.push(root);
    root.querySelectorAll?.('img, video').forEach(item => media.push(item));
    return media;
  }

  function deferMedia(root) {
    getMediaElements(root).forEach(media => {
      if (media instanceof HTMLImageElement) {
        media.loading = 'lazy';
        media.decoding = 'async';

        const picture = media.closest('picture');
        picture?.querySelectorAll('source').forEach(source => {
          moveAttributeToData(source, 'srcset');
          moveAttributeToData(source, 'sizes');
        });

        moveAttributeToData(media, 'srcset');
        moveAttributeToData(media, 'sizes');

        const src = media.getAttribute('src');
        if (src && !src.startsWith('data:')) moveAttributeToData(media, 'src');
        return;
      }

      if (media.hasAttribute('autoplay') || media.autoplay) {
        media.setAttribute('data-autoplay', 'true');
      }

      media.autoplay = false;
      media.removeAttribute('autoplay');
      media.preload = 'none';
      media.setAttribute('loading', 'lazy');
      media.playsInline = true;
      media.setAttribute('playsinline', '');
      media.setAttribute('webkit-playsinline', '');
      moveAttributeToData(media, 'poster');
      moveAttributeToData(media, 'src');
      media.querySelectorAll('source').forEach(source => moveAttributeToData(source, 'src'));
    });

    root?.querySelectorAll?.('iframe').forEach(iframe => {
      iframe.loading = 'lazy';
    });
  }

  function hydrateMedia(media) {
    if (media instanceof HTMLImageElement) {
      const picture = media.closest('picture');
      picture?.querySelectorAll('source').forEach(source => {
        restoreDataAttribute(source, 'sizes');
        restoreDataAttribute(source, 'srcset');
      });

      restoreDataAttribute(media, 'sizes');
      restoreDataAttribute(media, 'srcset');
      restoreDataAttribute(media, 'src');
      return;
    }

    let changed = restoreDataAttribute(media, 'poster');
    media.querySelectorAll('source').forEach(source => {
      changed = restoreDataAttribute(source, 'src') || changed;
    });
    changed = restoreDataAttribute(media, 'src') || changed;

    if (changed) media.load();
  }

  function releaseVideo(video) {
    video.pause();
    moveAttributeToData(video, 'src');
    video.querySelectorAll('source').forEach(source => moveAttributeToData(source, 'src'));
    video.load();
  }

  function isNearElement(element, root, margin = 0) {
    const rect = element.getBoundingClientRect();
    const rootRect = root.getBoundingClientRect();

    return rect.bottom >= rootRect.top - margin
      && rect.top <= rootRect.bottom + margin
      && rect.right >= rootRect.left - margin
      && rect.left <= rootRect.right + margin;
  }

  async function getProjectData(url, signal) {
    const cacheKey = normalizeUrl(url);
    if (projectDataCache.has(cacheKey)) return projectDataCache.get(cacheKey);

    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Failed to load JSON: ${response.status}`);

    const data = await response.json();
    projectDataCache.set(cacheKey, data);
    return data;
  }

  function normalizeUrl(url) {
    try {
      const u = new URL(url, window.location.origin);
      return (u.origin + u.pathname).replace(/\/+$/, '') + u.search;
    } catch {
      return url;
    }
  }

  function isSamePage(href) {
    if (!href) return false;
    return normalizeUrl(href) === normalizeUrl(window.location.href);
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.closest('#wpadminbar')) return;

    if (isSamePage(a.href)) {
      // Ensure nav active state updates even when navigation is prevented
      try {
        updateNavActiveState(a.href);
      } catch (err) {
        // ignore if function not available yet
      }
      e.preventDefault();
      return;
    }
  }, true);

  const setNavText = (rel, text, scramble = false) => {
    const targets = document.querySelectorAll(`[data-rel="${rel}"] span`);
    if (scramble) {
      gsap.to(targets, {
        duration: .6,
        ease: 'power2.out',
        scrambleText: { text, chars: ' abcdefghijklmnopqrstuvwxyz' },
        onUpdate: positionBigNav,
        onComplete: positionBigNav
      });
    } else {
      targets.forEach(el => el.textContent = text);
      positionBigNav();
    }
  };

  nav();
  filters();

  // Ensure nav active state is applied on initial load (covers reloads
  // where elements may be rendered slightly after DOMContentLoaded).
  try {
    updateNavActiveState(window.location.href);
  } catch (err) {
    // function may not be defined yet in some execution orders
  }
  window.addEventListener('load', () => {
    try {
      updateNavActiveState(window.location.href);
    } catch (err) { }
  });

  document.addEventListener('pointerenter', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || a.classList.contains('grid-gallery__link') || a.closest('#wpadminbar') || isSamePage(a.href)) return;

    const url = new URL(a.href);

    if (url.origin !== location.origin) return;

    addRule(url.href);
  }, true);

  switchGridBtn?.addEventListener('click', () => {
    if (!grid || switchGridBtn.disabled || switchGridBtn.classList.contains('is-disabled')) return;

    const activeGrid = grid;

    gsap.to(activeGrid, {
      autoAlpha: 0, duration: .5,
      onComplete: async () => {
        if (activeGrid !== grid || !activeGrid.isConnected) return;

        activeGrid.classList.toggle('grid-gallery--text');
        activeGrid.classList.toggle('grid-gallery--media');

        gridMode = activeGrid.classList.contains('grid-gallery--text') ? 'text' : 'media';
        setNavText('media-view', gridMode === 'media' ? 'Text View' : 'Media View', true);

        if (gridMode === 'media') {
          await prepareGridMedia();
          if (activeGrid !== grid || !activeGrid.isConnected) return;
          gsap.set(activeGrid, { autoAlpha: .001 });
          void activeGrid.offsetWidth;
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        } else {
          prepareGridMedia();
        }

        gsap.to(activeGrid, { autoAlpha: 1, duration: .5 });
      }
    });
  });

  colorModeBtn?.addEventListener('click', () => {
    body.classList.toggle('color-mode-light');
    body.classList.toggle('color-mode-dark');
    setNavText('light-mode', body.classList.contains('color-mode-dark') ? 'Light Mode' : 'Dark Mode', true);
  });

  initBarba();

  function addHomeCleanup(cleanup) {
    homeCleanups.push(cleanup);
  }

  function initHome(container, playIntro = false) {
    destroyHome();

    homeContainer = container;
    homeController = new AbortController();
    grid = container.querySelector('.grid-gallery');

    if (!grid) return;

    gridMode = grid.classList.contains('grid-gallery--text') ? 'text' : 'media';
    setNavText('media-view', gridMode === 'media' ? 'Text View' : 'Media View', false);
    preview();

    if (playIntro) return intro();

    body.classList.add('site-is-ready');
    gsap.set('.site-title', { display: 'none' });
    gridGallery();
    projectView();
  }

  function destroyHome() {
    homeController?.abort();
    homeController = null;

    while (homeCleanups.length) {
      try {
        homeCleanups.pop()();
      } catch (error) {
        reportError(error);
      }
    }

    if (swiperInstance) {
      swiperInstance.destroy(true, true);
      swiperInstance = null;
    }

    sliderIsOpen = false;
    body.classList.remove('is-scrolling');
    prepareGridMedia = () => Promise.resolve();
    projectLinks = null;
    grid = null;
    homeContainer = null;
  }

  function showPageImmediately() {
    body.classList.add('site-is-ready');
    gsap.set('.site-title', { display: 'none' });
    gsap.set('.curtain', { autoAlpha: 0, display: 'none' });
  }

  function initBarba() {
    const initialContainer = document.querySelector('[data-barba="container"]');
    const initialNamespace = initialContainer?.dataset.barbaNamespace;

    updateNavActiveState(window.location.href);
    updateNavDisabledState(initialNamespace);

    if (typeof barba === 'undefined') {
      if (initialNamespace === 'home') {
        initHome(initialContainer, true);
      } else {
        showPageImmediately();
      }
      return;
    }

    barba.init({
      timeout: 10000,
      preventRunning: true,
      requestError: (trigger, action, url, response) => {
        console.warn(`[Barba] Request error on ${url}:`, response);
      },
      prevent: ({ el, href }) => {
        if (isSamePage(href)) return true;
        return Boolean(el?.closest?.('.grid-gallery__link, #wpadminbar'));
      },
      transitions: [{
        name: 'curtain',
        once({ next }) {
          const initialPage = next?.container ? next : {
            container: initialContainer,
            namespace: initialContainer?.dataset.barbaNamespace,
            url: { href: window.location.href }
          };

          updateNavActiveState(window.location.href);
          updateNavDisabledState(initialPage.namespace);

          if (initialPage.namespace === 'home') {
            body.classList.add('nav-is-open');
            navIsOpen = true;
            return initHome(initialPage.container, true);
          }

          body.classList.remove('nav-is-open');
          navIsOpen = false;
          showPageImmediately();
        },
        leave({ current, next }) {
          gsap.set('.curtain', { display: 'block' });

          return gsap.to('.curtain', {
            autoAlpha: 1,
            duration: .4,
            ease: 'power2.in',
            onComplete: () => {
              if (current?.namespace === 'home' && next?.namespace !== 'home') {
                body.classList.remove('nav-is-open');
                navIsOpen = false;
              }
            }
          });
        },
        async afterLeave({ current }) {
          if (current.namespace === 'home') {
            await destroyHome(); // kill JS state first, while the node's still attached and queryable
          }
          current.container.remove(); // then physically remove it from the DOM
        },
        async beforeEnter({ next }) {
          window.scrollTo(0, 0);
          if (next.namespace === 'home') {
            body.classList.add('nav-is-open');
            navIsOpen = true;
            await initHome(next.container); // make initHome return a Promise so Barba actually waits for setup to finish before revealing it
          }
        },
        enter({ next }) {
          return gsap.to('.curtain', {
            autoAlpha: 0,
            duration: .4,
            ease: 'power2.out',
            delay: .75,
            onStart: () => {
              updateNavActiveState(next.url.href);
              updateNavDisabledState(next.namespace);
            },
            onComplete: () => gsap.set('.curtain', { display: 'none' })
          });
        }
      }]
    });
  }

  function preview() {
    const previewElement = homeContainer?.querySelector('.preview');
    if (!previewElement) return;

    const previewText = homeContainer.querySelector('.preview-text');
    deferMedia(previewElement);

    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
      previewElement.hidden = true;
      if (previewText) previewText.hidden = true;
      return;
    }

    const listItems = homeContainer.querySelectorAll('.grid-gallery__link');
    const mediaItems = [...previewElement.children];
    const staggerConfig = { each: .025, from: 'random', grid: [9, 16] };

    // Generate one mask per media item
    const defs = homeContainer.querySelector('.svg-mask defs');
    if (!defs) return;

    const itemRects = [];

    mediaItems.forEach((media, i) => {

      const maskId = `gridMask_${i}`;
      const mask = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
      mask.setAttribute('id', maskId);
      mask.setAttribute('maskUnits', 'objectBoundingBox');
      mask.setAttribute('maskContentUnits', 'objectBoundingBox');

      const base = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      base.setAttribute('x', '0'); base.setAttribute('y', '0');
      base.setAttribute('width', '1'); base.setAttribute('height', '1');
      base.setAttribute('fill', 'black');
      mask.appendChild(base);

      const rects = [];
      for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 16; col++) {
          const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          r.setAttribute('x', (col / 16).toFixed(6));
          r.setAttribute('y', (row / 9).toFixed(6));
          r.setAttribute('width', (1 / 16).toFixed(6));
          r.setAttribute('height', (1 / 9).toFixed(6));
          r.setAttribute('stroke-width', '0.005');
          gsap.set(r, { fill: 'black', stroke: 'black' });
          mask.appendChild(r);
          rects.push(r);
        }
      }

      defs.appendChild(mask);
      itemRects.push(rects);

      media.style.maskImage = `url(#${maskId})`;
      media.style.display = 'none';
    });

    // Per-item state — tween reference + deferred hide flag
    const state = Array.from(mediaItems).map(() => ({ tween: null, pendingHide: false }));
    let activeIndex = null;

    function showItem(i) {
      const s = state[i];
      const media = mediaItems[i];
      const isVideo = media instanceof HTMLVideoElement;

      // Cancel any deferred hide, kill any running tween (could be a mid-hide)
      s.pendingHide = false;
      if (s.tween) { s.tween.kill(); s.tween = null; }

      hydrateMedia(media);
      media.style.display = 'block';
      if (isVideo) media.play().catch(() => { });

      s.tween = gsap.fromTo(itemRects[i],
        { fill: 'black', stroke: 'black' },
        {
          fill: 'white', stroke: 'white',
          duration: 0.1, ease: 'power2.inOut', stagger: staggerConfig,
          onComplete: () => {
            s.tween = null;
            // User left during the show — trigger hide now that show is done
            if (s.pendingHide) {
              s.pendingHide = false;
              hideItem(i);
            }
          }
        }
      );
    }

    function hideItem(i) {
      const s = state[i];
      const isVideo = mediaItems[i] instanceof HTMLVideoElement;

      // Show still running — defer hide to its onComplete
      if (s.tween && s.tween.isActive()) {
        s.pendingHide = true;
        return;
      }

      if (s.tween) { s.tween.kill(); s.tween = null; }

      // Animate from current rect state so interrupted shows don't flash
      s.tween = gsap.to(itemRects[i], {
        fill: 'black', stroke: 'black',
        duration: 0, ease: 'power2.inOut', stagger: staggerConfig,
        onComplete: () => {
          s.tween = null;
          mediaItems[i].style.display = 'none';
          if (isVideo) mediaItems[i].pause();
          // Reset rects for next show
          gsap.set(itemRects[i], { fill: 'black', stroke: 'black' });
        }
      });
    }

    const gridWrapper = homeContainer.querySelector('.grid-gallery__content-wrapper');
    const signal = homeController.signal;

    gridWrapper.addEventListener('mouseover', (e) => {
      const link = e.target.closest('.grid-gallery__link');
      // Only trigger logic if the project has a media type assigned
      if (!link || !link.getAttribute('data-type')) return;

      // Get the index of the item within its specific container clone
      const item = link.closest('.grid-gallery__item');
      const i = Array.from(item.parentNode.children).indexOf(item);

      // Verify that this index has corresponding media state
      if (!state[i]) return;

      activeIndex = i;

      if (gridMode != 'text') {
        // Media Mode: Show title in bottom bar
        const title = item.querySelector('.grid-gallery__item__title').textContent;
        gsap.to(previewText, {
          ease: 'none',
          duration: .5,
          scrambleText: { text: title, chars: ' abcdefghijklmnopqrstuvwxyz', speed: .1 }
        });
      } else {
        // Text Mode: Show media preview
        if (activeIndex !== null && activeIndex !== i) hideItem(activeIndex);
        showItem(i);
      }
    }, { signal });

    gridWrapper.addEventListener('mouseout', (e) => {
      const link = e.target.closest('.grid-gallery__link');
      if (!link || activeIndex === null || !link.getAttribute('data-type')) return;

      if (gridMode != 'text') {
        // Media Mode: Hide title
        gsap.to(previewText, {
          ease: 'none',
          duration: .5,
          scrambleText: { text: '', chars: ' abcdefghijklmnopqrstuvwxyz', speed: .1 }
        });
      } else {
        // Text Mode: Hide media preview
        hideItem(activeIndex);
      }
      activeIndex = null;
    }, { signal });

    addHomeCleanup(() => {
      state.forEach(item => item.tween?.kill());
      gsap.killTweensOf(previewText);
      mediaItems.forEach(media => {
        if (media instanceof HTMLVideoElement) media.pause();
      });
    });
  };

  function intro() {
    const scrollContent = homeContainer?.querySelector('.grid-gallery__scroll-content');
    if (!scrollContent) return;

    var gridItems = scrollContent.querySelectorAll('.grid-gallery__item');

    gsap.set('.big-nav-item > span', { display: 'block' });

    var introAnim = gsap.timeline({ paused: true,
      onComplete:()=>{
        gsap.set('.big-nav-item span', {clearProps: 'all'});
        body.classList.add('site-is-ready');
      }
     });

    var introSplit = SplitText.create('.site-title', {
      type: 'chars'
    });

    introAnim.set('.site-title', { autoAlpha: 1 })
      .from(introSplit.chars, { autoAlpha: 0, stagger: { each: .05, from: 'start' }, duration: .2 })
      .to(introSplit.chars, { autoAlpha: 0, stagger: { each: .05, from: 'start' }, duration: .2, delay: 0 })
      .add(introGridAnim, '>-.5') // ANIM THE GRID
      .to('.curtain', { autoAlpha: 0, display: 'none' }, '-=.5')
      .set('.site-title', { display: 'none' })
      .from('.topbar__site-title, .nav-trigger', {x: -50, scale: .9, autoAlpha: 0, stagger: -.025, duration: .75, ease: 'expo.inOut'}, '+=2')
      .from('.big-nav-item > span', { yPercent: 100, autoAlpha: 0, stagger: .075, duration: 1, ease: CustomEase.create("custom", "M0,0 C0.144,0 0.21,-0.019 0.328,0.502 0.349,0.595 0.382,0.77 0.445,0.864 0.52,0.975 0.704,1 1,1 ") }, '<');

    addHomeCleanup(() => {
      introAnim.kill();
      introSplit.revert();
    });

    // Helper function to split text into individual <span> elements


    // function introGridAnim() {
    //   let animFinished = 0;

    //   if (gridMode === 'text') {
    //     for (let i = 0; i < gridItems.length; i++) {
    //       const item = gridItems[i];

    //       const itemTitle = item.querySelector('.grid-gallery__item__title');
    //       const itemStacks = item.querySelector('.grid-gallery__item__stacks');
    //       const itemYear = item.querySelector('.grid-gallery__item__year');
    //       const itemGeo = item.querySelector('.grid-gallery__item__geo');

    //       // Block-scoped SplitText instances per iteration
    //       const titleSplit = itemTitle ? new SplitText(itemTitle, { type: 'chars' }) : null;
    //       const stacksSplit = itemStacks ? new SplitText(itemStacks, { type: 'chars' }) : null;
    //       const yearSplit = itemYear ? new SplitText(itemYear, { type: 'chars' }) : null;
    //       const geoSplit = itemGeo ? new SplitText(itemGeo, { type: 'chars' }) : null;

    //       const splits = [titleSplit, stacksSplit, yearSplit, geoSplit].filter(Boolean);
    //       const chars = splits.flatMap(s => s.chars || []);

    //       if (chars.length > 0) {
    //         gsap.set(chars, { opacity: 0 });
    //       }

    //       const row = Math.floor(i / 5);
    //       const col = i % 5;
    //       const d = minkowskiDistance(0, 0, row, col, 1);

    //       const itemShow = gsap.timeline({
    //         paused: true,
    //         delay: d / 10 + i / 30,
    //         onComplete: () => {
    //           // Reverts SplitText back to standard text for THIS specific item
    //           splits.forEach(s => s.revert());

    //           animFinished++;
    //           if (animFinished === gridItems.length) {
    //             finishGridAnim();
    //           }
    //         }
    //       });

    //       if (itemTitle) {
    //         itemShow.to(itemTitle, { '--reveal': 1, duration: 0.4, ease: 'power3.inOut' })
    //           .set(itemTitle, { '--transform-origin': 'bottom right' })
    //           .to(itemTitle, { '--reveal': 0, duration: 0.3, ease: 'power3.inOut' });
    //         if (titleSplit?.chars?.length) {
    //           itemShow.to(titleSplit.chars, { opacity: 1, duration: 0.05, stagger: 0.02, ease: 'power3.out' }, '-=.2');
    //         }
    //       }

    //       if (itemStacks) {
    //         itemShow.to(itemStacks, { '--reveal': 1, duration: 0.4, ease: 'power3.inOut' }, '-=0.7')
    //           .set(itemStacks, { '--transform-origin': 'bottom right' })
    //           .to(itemStacks, { '--reveal': 0, duration: 0.3, ease: 'power3.inOut' });
    //         if (stacksSplit?.chars?.length) {
    //           itemShow.to(stacksSplit.chars, { opacity: 1, duration: 0.05, stagger: 0.02, ease: 'power3.out' }, '-=.2');
    //         }
    //       }

    //       if (itemYear) {
    //         itemShow.to(itemYear, { '--reveal': 1, duration: 0.4, ease: 'power3.inOut' }, '-=0.7')
    //           .set(itemYear, { '--transform-origin': 'bottom right' })
    //           .to(itemYear, { '--reveal': 0, duration: 0.3, ease: 'power3.inOut' });
    //         if (yearSplit?.chars?.length) {
    //           itemShow.to(yearSplit.chars, { opacity: 1, duration: 0.05, stagger: 0.02, ease: 'power3.out' }, '-=.2');
    //         }
    //       }

    //       if (itemGeo) {
    //         itemShow.to(itemGeo, { '--reveal': 1, duration: 0.4, ease: 'power3.inOut' }, '-=0.7')
    //           .set(itemGeo, { '--transform-origin': 'bottom right' })
    //           .to(itemGeo, { '--reveal': 0, duration: 0.3, ease: 'power3.inOut' });
    //         if (geoSplit?.chars?.length) {
    //           itemShow.to(geoSplit.chars, { opacity: 1, duration: 0.05, stagger: 0.02, ease: 'power3.out' }, '-=.2');
    //         }
    //       }

    //       itemShow.play();
    //     }
    //   } else {
    //     for (let i = 0; i < gridItems.length; i++) {
    //       const item = gridItems[i];
    //       const link = item.querySelector('.grid-gallery__link');
    //       const media = item.querySelector('img') || item.querySelector('video');

    //       const row = Math.floor(i / 5);
    //       const col = i % 5;
    //       const d = minkowskiDistance(0, 0, row, col, 1);

    //       const itemShow = gsap.timeline({
    //         paused: true,
    //         delay: d / 10 + i / 20,
    //         onComplete: () => {
    //           animFinished++;
    //           if (animFinished === gridItems.length) {
    //             finishGridAnim();
    //           }
    //         }
    //       });

    //       itemShow.to(link, { '--bottom-right-clip-pos': 1, duration: .75, ease: 'expo.inOut' })
    //         .to(link, { '--bottom-left-clip-pos': 1, duration: .75, ease: 'expo.inOut' }, '-=.73')
    //         .fromTo(media, { scale: 1.3 }, { scale: 1, duration: 4, ease: 'expo.out' }, '-=.75');

    //       itemShow.play();
    //     }
    //   }

    //   function finishGridAnim() {
    //     console.log('ALL FINISHED');
    //     gridGallery();
    //     projectSlider();

    //     // gsap.set('.logo, .nav-trigger', { autoAlpha: 1 });

    //     // const logoEl = document.querySelector('.logo a');
    //     // const navEl = document.querySelector('.nav-trigger');

    //     // if (logoEl) logoEl.textContent = 'lab.romaingranai.xyz';
    //     // if (navEl) navEl.textContent = 'MENU';

    //     // const logoSplit = logoEl ? new SplitText(logoEl, { type: 'chars' }) : null;
    //     // const navSplit = navEl ? new SplitText(navEl, { type: 'chars' }) : null;

    //     // const headerSplits = [logoSplit, navSplit].filter(Boolean);
    //     // const headerChars = headerSplits.flatMap(s => s.chars || []);

    //     // if (headerChars.length > 0) {
    //     //   gsap.set(headerChars, { opacity: 0 });
    //     // }

    //     // if (logoSplit?.chars?.length) {
    //     //   gsap.to(logoSplit.chars, { opacity: 1, duration: 0.1, stagger: 0.03, ease: 'power2.out' });
    //     // }

    //     // if (navSplit?.chars?.length) {
    //     //   gsap.to(navSplit.chars, {
    //     //     opacity: 1,
    //     //     duration: 0.1,
    //     //     stagger: 0.04,
    //     //     ease: 'power2.out',
    //     //     onComplete: () => headerSplits.forEach(s => s.revert())
    //     //   });
    //     // } else {
    //     //   headerSplits.forEach(s => s.revert());
    //     // }
    //   }
    // }

    function introGridAnim() {

      var animFinished = 0;
      if(gridMode == 'text'){
        for (var i = 0; i < gridItems.length; i++) {

        var item = gridItems[i];

        var itemTitle = item.querySelector('.grid-gallery__item__title');
        var itemStacks = item.querySelector('.grid-gallery__item__stacks');
        var itemYear = item.querySelector('.grid-gallery__item__year');
        var itemGeo = item.querySelector('.grid-gallery__item__geo');

        var itemTitleTxt = itemTitle.textContent;
        var itemStacksTxt = itemStacks.textContent;
        var itemYearTxt = itemYear.textContent;
        var itemGeoTxt = itemGeo.textContent;

        var durationDivider = 25;

        var itemTitleDuration = itemTitleTxt.length / durationDivider;
        var itemStacksDuration = itemStacksTxt.length / durationDivider;
        var itemYearDuration = itemYearTxt.length / durationDivider;
        var itemGeoDuration = itemGeoTxt.length / durationDivider;


        const row = Math.floor(i / 5);
        const col = i % 5;

        var d = minkowskiDistance(0, 0, row, col, 1);

        const itemShow = gsap.timeline({
          paused: true, delay: d/5 + i/20,
          onComplete: () => {
            animFinished++;

            if (animFinished == gridItems.length) {
              console.log('ALL FINISHED');
              gridGallery();
              projectView();

              // gsap.set('.logo, .nav-trigger', { autoAlpha: 1 });

              // gsap.fromTo('.logo a',
              //   { scrambleText: { text: '' } },
              //   { ease: 'power2.out', duration: 1, scrambleText: { text: 'lab.romaingranai.xyz', chars: ' abcdefghijklmnopqrstuvwxyz' } });
              // gsap.fromTo('.nav-trigger',
              //   { scrambleText: { text: '    ' } },
              //   { ease: 'power2.out', duration: 1, scrambleText: { text: 'MENU', chars: ' abcdefghijklmnopqrstuvwxyz' } });

            }
          }
        });

        addHomeCleanup(() => itemShow.kill());

        itemShow.fromTo(itemTitle,
          { scrambleText: { text: '' } },
          { ease: "power2.out", duration: itemTitleDuration, scrambleText: { text: itemTitle.textContent, chars: ' abcdefghijklmnopqrstuvwxyz' } })
          .fromTo(itemStacks,
            { scrambleText: { text: '' } },
            { ease: "power2.out", duration: itemStacksDuration, scrambleText: { text: itemStacks.textContent, chars: ' abcdefghijklmnopqrstuvwxyz' } }, '-=.3')
          .fromTo(itemYear,
            { scrambleText: { text: '' } },
            { ease: "power2.out", duration: itemYearDuration, scrambleText: { text: itemYear.textContent, chars: ' 0123456789' } }, '-=.3')
          .fromTo(itemGeo,
            { scrambleText: { text: '' } },
            { ease: "power2.out", duration: itemGeoDuration, scrambleText: { text: itemGeo.textContent, chars: ' 0123456789' } }, '-=.3');

        itemShow.play();

        }
      } else {

        for (var i = 0; i < gridItems.length; i++) {
          var item = gridItems[i];
          var link = item.querySelector('.grid-gallery__link');
          var media = item.querySelector('img') || item.querySelector('video');


          const row = Math.floor(i / 5);
          const col = i % 5;

          var d = minkowskiDistance(0, 0, row, col, 1);

          const itemShow = gsap.timeline({
            paused: true, delay: d/10 + i/20,
            onComplete: () => {
              animFinished++;

              if (animFinished == gridItems.length) {
                console.log('ALL FINISHED');
                gridGallery();
                projectView();

                gsap.set('.logo, .nav-trigger', { autoAlpha: 1 });

                gsap.fromTo('.logo a',
                  { scrambleText: { text: '' } },
                  { ease: 'power2.out', duration: 1, scrambleText: { text: 'lab.romaingranai.xyz', chars: ' abcdefghijklmnopqrstuvwxyz' } });
                gsap.fromTo('.nav-trigger',
                  { scrambleText: { text: '    ' } },
                  { ease: 'power2.out', duration: 1, scrambleText: { text: 'MENU', chars: ' abcdefghijklmnopqrstuvwxyz' } });

              }
            }
          });

          addHomeCleanup(() => itemShow.kill());

          itemShow.to(link, {'--bottom-right-clip-pos': 1, duration: .75, ease: 'expo.inOut'})
                  .to(link, {'--bottom-left-clip-pos': 1, duration: .75, ease: 'expo.inOut'}, '-=.73')
                  .fromTo(media, {scale: 1.3}, {scale: 1, duration: 4, ease: 'expo.out'}, '-=.75');

          itemShow.play();

        }
      }

    };

    return introAnim.play();

  };

  function gridGallery() {
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;

    const gridElement = homeContainer?.querySelector('.grid-gallery');
    const gridWrapper = homeContainer?.querySelector('.grid-gallery__content-wrapper');
    const contentEl = homeContainer?.querySelector('.grid-gallery__scroll-content');

    if (!gridElement || !gridWrapper || !contentEl) return;

    deferMedia(contentEl);

    let allGridItems = [];

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { signal: homeController.signal });

    // Function to calculate normalized distance from center for every item
    // const updateItemPositions = () => {
    //   const sw = window.innerWidth;
    //   const sh = window.innerHeight;
    //   const screenCenterX = sw / 2;
    //   const screenCenterY = sh / 2;

    //   for (let i = 0; i < allGridItems.length; i++) {
    //     const item = allGridItems[i];
    //     const rect = item.getBoundingClientRect();

    //     // Performance optimization: skip items that are not visible in the viewport
    //     if (
    //       rect.bottom < 0 ||
    //       rect.top > sh ||
    //       rect.right < 0 ||
    //       rect.left > sw
    //     ) {
    //       continue;
    //     }

    //     const itemCenterX = rect.left + rect.width / 2;
    //     const itemCenterY = rect.top + rect.height / 2;

    //     const nx = (itemCenterX - screenCenterX) / screenCenterX;
    //     const ny = (itemCenterY - screenCenterY) / screenCenterY;

    //     const cx = (itemCenterX - mouseX) / screenCenterX;
    //     const cy = (itemCenterY - mouseY) / screenCenterY;

    //     item.style.setProperty('--dist-from-center-x', nx.toFixed(3));
    //     item.style.setProperty('--dist-from-center-y', ny.toFixed(3));
    //     item.style.setProperty('--dist-from-cursor-x', cx.toFixed(3));
    //     item.style.setProperty('--dist-from-cursor-y', cy.toFixed(3));
    //   }
    // };

    gridElement.classList.remove('grid-gallery--not-ready');

    // baseline so transforms work predictably
    gsap.set(gridElement, {
      position: 'relative',
      overflow: 'hidden',
      touchAction: 'none'
    });

    gsap.set(gridWrapper, {
      position: 'absolute',
      willChange: 'transform',
      x: 0,
      y: 0
    });

    gsap.set(contentEl, {
      position: 'absolute',
      x: 0,
      y: 0
    });

    let contentWidth = contentEl.offsetWidth;
    let contentHeight = contentEl.offsetHeight;

    let xScroll = 0;
    let yScroll = 0;

    const isTouch =
      ('ontouchstart' in window) ||
      window.matchMedia('(pointer:coarse)').matches;

    // use transforms for smooth perf
    const quickSetX = gsap.quickSetter(gridWrapper, 'x', 'px');
    const quickSetY = gsap.quickSetter(gridWrapper, 'y', 'px');

    const updateSizes = () => {
      viewportWidth = window.innerWidth;
      viewportHeight = window.innerHeight;
      contentWidth = contentEl.offsetWidth;
      contentHeight = contentEl.offsetHeight;

      // position the 3x3 clones with transforms
      const clones = gridWrapper.querySelectorAll(
        '.grid-gallery__scroll-content'
      );

      clones.forEach((clone, i) => {
        const posX = (i % 3) * contentWidth;
        const posY = Math.floor(i / 3) * contentHeight;

        gsap.set(clone, {
          position: 'absolute',
          x: posX,
          y: posY
        });
      });

      // keep current scroll wrapped to new sizes
      xScroll = gsap.utils.wrap(0, contentWidth, xScroll);
      yScroll = gsap.utils.wrap(0, contentHeight, yScroll);

      quickSetX(-xScroll);
      quickSetY(-yScroll);
    };

    window.addEventListener('resize', updateSizes, { signal: homeController.signal });

    // ---- SCROLL: wheel/touch/scroll as before
    let isDragging = false;

    const observerConfig = {
      onChangeX(self) {
        if (isDragging) return;

        const dx = isTouch ? -self.deltaX * 1.25 : self.deltaX;

        xScroll = gsap.utils.wrap(
          0,
          contentWidth,
          xScroll + dx
        );

        quickSetX(-xScroll);
      },

      onChangeY(self) {
        if (isDragging) return;

        const dy = isTouch ? -self.deltaY * 1.25 : self.deltaY;

        yScroll = gsap.utils.wrap(
          0,
          contentHeight,
          yScroll + dy
        );

        quickSetY(-yScroll);
      },

      onChange() {
        if (navIsOpen) {
          // body.classList.remove('nav-is-open');
          // navIsOpen = false;
        }

        body.classList.add('is-scrolling');
      },

      onStop() {
        body.classList.remove('is-scrolling');
      },

      wheelSpeed: 0.75,
      scrollSpeed: 0.75,
      tolerance: 0.01
    };

    const touchObserver = Observer.create({ ...observerConfig, target: gridElement, type: 'touch' });
    const scrollObserver = Observer.create({ ...observerConfig, target: window, type: 'wheel,scroll' });

    window.gridGalleryObserver = touchObserver;
    window.gridGalleryScrollObserver = scrollObserver;

    // Initial layout
    updateSizes();

    // ---- DRAG: move same x/y (with inertia) using transforms
    const proxy = document.createElement('div');
    let lastX = 0;
    let lastY = 0;

    const draggable = Draggable.create(proxy, {
      type: 'x,y',
      trigger: gridElement,
      inertia: true,
      edgeResistance: 0.85,
      allowContextMenu: true,

      onPress() {
        isDragging = true;

        lastX = this.x;
        lastY = this.y;

        if (typeof closeInfoPopup === 'function') {
          closeInfoPopup();
        }
      },

      onDrag() {
        const dx = this.x - lastX;
        lastX = this.x;

        const dy = this.y - lastY;
        lastY = this.y;

        xScroll = gsap.utils.wrap(
          0,
          contentWidth,
          xScroll - dx
        );

        yScroll = gsap.utils.wrap(
          0,
          contentHeight,
          yScroll - dy
        );

        quickSetX(-xScroll);
        quickSetY(-yScroll);

        if (navIsOpen) {
          // body.classList.remove('nav-is-open');
          // navIsOpen = false;
        }

        body.classList.add('is-scrolling');
      },

      onRelease() {
        if (!this.isThrowing) {
          isDragging = false;
          body.classList.remove('is-scrolling');
        }
      },

      onThrowUpdate() {
        const dx = this.x - lastX;
        lastX = this.x;

        const dy = this.y - lastY;
        lastY = this.y;

        xScroll = gsap.utils.wrap(
          0,
          contentWidth,
          xScroll - dx
        );

        yScroll = gsap.utils.wrap(
          0,
          contentHeight,
          yScroll - dy
        );

        quickSetX(-xScroll);
        quickSetY(-yScroll);
      },

      onThrowComplete() {
        isDragging = false;
        body.classList.remove('is-scrolling');
      }
    })[0];

    // ---- Clone base tile to 3x3 using transforms
    const duplicateGrid = () => {
      const content = contentEl;
      const totalChildren = content.children.length;

      for (let i = 0; i < 8; i++) {
        const clone = content.cloneNode(true);

        Array.from(clone.children).forEach((child, index) => {
          const dataItemValue =
            (totalChildren + 1) +
            (i * totalChildren) +
            index;

          child.setAttribute('data-item', dataItemValue);
        });

        const posX = (i % 3) * contentWidth;
        const posY = Math.floor(i / 3) * contentHeight;

        gsap.set(clone, {
          position: 'absolute',
          x: posX,
          y: posY
        });

        gridWrapper.appendChild(clone);
      }

      // Update our cache to include all original items and all 8 clones
      allGridItems = gridWrapper.querySelectorAll(
        '.grid-gallery__item'
      );
    };

    duplicateGrid();

    const gridMedia = getMediaElements(gridWrapper);
    const gridVideos = gridMedia.filter(media => media instanceof HTMLVideoElement);
    const mediaIsAvailable = media => !media.closest('.grid-gallery__item--hidden');

    const gridLoadObserver = new IntersectionObserver(entries => {
      if (gridMode !== 'media') return;

      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && mediaIsAvailable(target)) hydrateMedia(target);
      });
    }, { root: gridElement, rootMargin: '300px', threshold: 0.01 });

    const gridPlaybackObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (gridMode === 'media' && isIntersecting && mediaIsAvailable(target)) {
          hydrateMedia(target);
          target.play().catch(() => { });
        } else {
          target.pause();
        }
      });
    }, { root: gridElement, threshold: 0.01 });

    gridMedia.forEach(media => gridLoadObserver.observe(media));
    gridVideos.forEach(video => gridPlaybackObserver.observe(video));

    const prepareThisGridMedia = () => {
      if (gridMode !== 'media') {
        gridVideos.forEach(video => video.pause());
        return Promise.resolve();
      }

      const visibleImages = [];

      gridMedia.forEach(media => {
        if (!mediaIsAvailable(media) || !isNearElement(media, gridElement, 300)) return;

        hydrateMedia(media);

        if (media instanceof HTMLImageElement && isNearElement(media, gridElement)) {
          visibleImages.push(media);
        } else if (media instanceof HTMLVideoElement && isNearElement(media, gridElement)) {
          media.play().catch(() => { });
        }
      });

      return Promise.all(visibleImages.map(image => image.decode().catch(() => { })));
    };

    prepareGridMedia = prepareThisGridMedia;
    prepareThisGridMedia();

    // Hook into the GSAP heartbeat to update variables on every frame
    // gsap.ticker.add(updateItemPositions);

    applyFilters();

    addHomeCleanup(() => {
      // gsap.ticker.remove(updateItemPositions);
      touchObserver.kill();
      scrollObserver.kill();
      draggable?.kill();
      gridLoadObserver.disconnect();
      gridPlaybackObserver.disconnect();
      gridVideos.forEach(video => video.pause());

      if (prepareGridMedia === prepareThisGridMedia) {
        prepareGridMedia = () => Promise.resolve();
      }

      if (window.gridGalleryObserver === touchObserver) window.gridGalleryObserver = null;
      if (window.gridGalleryScrollObserver === scrollObserver) window.gridGalleryScrollObserver = null;
    });
  }

  function projectView() {
    projectViewMode === 'swiper' ? projectSlider() : projectRegular();
  }

  function createProjectContent(html, className) {
    if (!html?.trim()) return null;

    const content = document.createElement('div');
    content.className = `project-content ${className}`;
    content.appendChild(document.createRange().createContextualFragment(html));
    deferMedia(content);
    return content;
  }

  function createProjectRegularContent(html, acf = {}) {
    const descriptionHtml = typeof html === 'string' ? html.trim() : '';
    const year = typeof acf?.time === 'string' ? acf.time.trim() : '';
    const stackItems = typeof acf?.stacks === 'string'
      ? acf.stacks.split(',').map(item => item.trim()).filter(Boolean)
      : [];
    const featuredOnLinks = (Array.isArray(acf?.featured_on) ? acf.featured_on : [])
      .map(row => row?.link)
      .filter(link => link && typeof link.url === 'string' && link.url.trim());
    const siteLink = acf?.link_to_site?.url ? acf.link_to_site : null;

    if (!descriptionHtml && !year && !stackItems.length && !featuredOnLinks.length && !siteLink) return null;

    const content = document.createElement('div');
    content.className = 'project-regular__content';

    const appendList = (className, title, items, renderItem) => {
      if (!items.length) return;

      const section = document.createElement('section');
      const heading = document.createElement('h2');
      const list = document.createElement('ul');
      section.className = className;
      heading.className = 'project-regular__meta-title';
      heading.textContent = title;
      list.className = 'project-regular__meta-list';

      items.forEach(item => {
        const listItem = document.createElement('li');
        renderItem(listItem, item);
        list.appendChild(listItem);
      });

      section.append(heading, list);
      content.appendChild(section);
    };

    if (descriptionHtml) {
      const description = document.createElement('div');
      description.className = 'project-regular__copy';
      description.appendChild(document.createRange().createContextualFragment(descriptionHtml));
      content.appendChild(description);
    }

    const renderLink = (item, link) => {
      const anchor = document.createElement('a');
      anchor.href = link.url.trim();
      anchor.textContent = link.title?.trim() || link.url.trim();
      if (link.target) anchor.target = link.target;
      if (link.target === '_blank') anchor.rel = 'noopener noreferrer';
      item.appendChild(anchor);
    };

    appendList('project-regular__year', 'Year', year ? [year] : [], (item, value) => {
      item.textContent = value;
    });

    appendList('project-regular__stacks', 'Stacks', stackItems, (item, stack) => {
      item.textContent = stack;
    });

    appendList('project-regular__featured', 'Featured on', featuredOnLinks, renderLink);
    appendList('project-regular__site-link', 'Link to site', siteLink ? [siteLink] : [], renderLink);

    deferMedia(content);
    return content;
  }

  function createImageSrcset(image) {
    const candidates = new Map();
    const addCandidate = (url, width) => {
      const candidateWidth = Number(width);
      if (url && candidateWidth > 0) candidates.set(candidateWidth, url);
    };

    Object.entries(image.sizes || {}).forEach(([name, url]) => {
      if (typeof url !== 'string' || /-(width|height)$/.test(name)) return;
      addCandidate(url, image.sizes[`${name}-width`]);
    });
    addCandidate(image.url, image.width);

    return [...candidates.entries()]
      .sort(([widthA], [widthB]) => widthA - widthB)
      .map(([width, url]) => `${url} ${width}w`)
      .join(', ');
  }

  function projectRegular() {
    projectLinks = homeContainer.querySelectorAll('.grid-gallery__link');

    const projectScreen = homeContainer.querySelector('.project-regular');
    if (!projectScreen) return;

    const projectGrid = projectScreen.querySelector('.project-regular__grid');
    const projectTitle = projectScreen.querySelector('.project-regular__title');
    const closeButton = projectScreen.querySelector('.project-regular__close');
    const signal = homeController.signal;
    const useNativeScroll = window.matchMedia('(pointer: coarse)').matches;
    const projectLenis = typeof Lenis === 'undefined' || useNativeScroll ? null : new Lenis({
      wrapper: projectScreen,
      content: projectGrid,
      autoRaf: true,
      overscroll: false,
      lerp: 0.5
    });
    let projectRequest = 0;
    let clearProjectTimer = null;
    const mediaLoadObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting || !projectScreen.classList.contains('project-regular--is-open')) return;

        hydrateMedia(target);
        if (target instanceof HTMLImageElement) mediaLoadObserver.unobserve(target);
      });
    }, { root: projectScreen, rootMargin: '400px 0px', threshold: 0.01 });

    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && projectScreen.classList.contains('project-regular--is-open')) {
          hydrateMedia(target);
          target.play().catch(() => { });
        } else {
          target.pause();
        }
      });
    }, { root: projectScreen, threshold: 0.1 });

    projectLenis?.stop();

    const hideProject = () => {
      const closeRequest = ++projectRequest;
      projectLenis?.stop();
      mediaLoadObserver.disconnect();
      videoObserver.disconnect();
      projectScreen.classList.remove('project-regular--is-open');
      projectScreen.setAttribute('aria-hidden', 'true');
      projectScreen.querySelectorAll('video').forEach(video => video.pause());
      window.gridGalleryScrollObserver?.enable();

      window.clearTimeout(clearProjectTimer);
      clearProjectTimer = window.setTimeout(() => {
        if (closeRequest !== projectRequest || projectScreen.classList.contains('project-regular--is-open')) return;

        projectGrid.querySelectorAll('video').forEach(releaseVideo);
        projectGrid.replaceChildren();
      }, 1000);
    };

    closeButton.addEventListener('click', hideProject, { signal });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && projectScreen.classList.contains('project-regular--is-open')) hideProject();
    }, { signal });

    projectLinks.forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        openProject(link.getAttribute('href'), link.getAttribute('title')).catch(reportError);
      }, { signal });
    });

    addHomeCleanup(() => {
      projectRequest++;
      window.clearTimeout(clearProjectTimer);
      projectLenis?.destroy();
      mediaLoadObserver.disconnect();
      videoObserver.disconnect();
      projectScreen.querySelectorAll('video').forEach(releaseVideo);
      window.gridGalleryScrollObserver?.enable();
    });

    function createProjectItem(item) {
      const projectItem = document.createElement('div');
      const size = ['one', 'half', 'third', 'quarter'].includes(item.size) ? item.size : 'half';
      projectItem.className = `project-regular__item project-regular__item--${size}`;
      if (item.aspect_ratio && !['unset', 'none'].includes(item.aspect_ratio)) {
        projectItem.classList.add(`project-regular__item--${item.aspect_ratio}`);
        if (item.media_size) projectItem.classList.add(`project-regular__item--${item.media_size}`);
        if (item.background_color) projectItem.style.setProperty('--bg-color', item.background_color);
      }
      if (item.mobile_scale && Number(item.mobile_scale) !== 1) projectItem.style.setProperty('--scale', item.mobile_scale);
      const mediaWrapper = document.createElement('div');
      mediaWrapper.className = 'project-regular__media';
      let media = null;

      if (item.is_video && item.video?.url) {
        const video = document.createElement('video');
        video.setAttribute('data-src', item.video.url);
        video.setAttribute('data-autoplay', 'true');
        video.setAttribute('loading', 'lazy');
        video.preload = 'none';
        if (item.video.width) video.width = item.video.width;
        if (item.video.height) video.height = item.video.height;
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        const poster = item.poster?.sizes?.large || item.poster?.url || item.video.poster;
        if (poster) video.setAttribute('data-poster', poster);
        media = video;
      } else if (item.image?.url) {
        const image = document.createElement('img');
        const fallbackSrc = item.image.sizes?.large || item.image.sizes?.medium_large || item.image.url;
        const srcset = createImageSrcset(item.image);
        const desktopSize = { one: '100vw', half: '50vw', third: '33vw', quarter: '25vw' }[size];

        image.setAttribute('data-src', fallbackSrc);
        if (srcset) image.setAttribute('data-srcset', srcset);
        image.setAttribute('data-sizes', `(max-width: 768px) calc(100vw - 20px), ${desktopSize}`);
        image.loading = 'lazy';
        image.decoding = 'async';
        image.alt = item.image.alt || '';
        if (item.image.width) image.width = item.image.width;
        if (item.image.height) image.height = item.image.height;
        media = image;
      }

      if (media) {
        const mediaFrame = document.createElement('div');
        const setMediaOrientation = () => {
          const mediaWidth = media instanceof HTMLVideoElement ? media.videoWidth || media.width : media.naturalWidth || media.width;
          const mediaHeight = media instanceof HTMLVideoElement ? media.videoHeight || media.height : media.naturalHeight || media.height;
          if (!mediaWidth || !mediaHeight) return false;

          mediaWrapper.classList.remove('project-regular__media--landscape', 'project-regular__media--portrait');
          mediaWrapper.classList.add(`project-regular__media--${mediaWidth >= mediaHeight ? 'landscape' : 'portrait'}`);
          return true;
        };

        if (!setMediaOrientation()) {
          media.addEventListener(media instanceof HTMLVideoElement ? 'loadedmetadata' : 'load', setMediaOrientation, { once: true });
        }
        mediaFrame.className = 'project-regular__frame';
        mediaWrapper.appendChild(media);
        mediaFrame.appendChild(mediaWrapper);
        projectItem.appendChild(mediaFrame);
      }

      if (item.more_info) {
        const info = document.createElement('div');
        info.className = 'project-regular__info';
        info.appendChild(document.createRange().createContextualFragment(item.more_info));
        deferMedia(info);
        projectItem.appendChild(info);
      }

      return projectItem;
    }

    async function openProject(url, title) {
      const request = ++projectRequest;
      window.clearTimeout(clearProjectTimer);
      const data = await getProjectData(url, signal);
      if (request !== projectRequest) return;

      projectTitle.textContent = title || '';
      const projectItems = (data.acf?.gallery || []).map(createProjectItem);
      const projectContent = createProjectRegularContent(data.content?.rendered, data.acf);
      if (projectContent) projectItems.push(projectContent);

      mediaLoadObserver.disconnect();
      videoObserver.disconnect();
      projectGrid.querySelectorAll('video').forEach(releaseVideo);
      projectGrid.replaceChildren(...projectItems);
      projectScreen.scrollTop = 0;
      projectScreen.classList.add('project-regular--is-open');
      projectScreen.setAttribute('aria-hidden', 'false');
      window.gridGalleryScrollObserver?.disable();
      projectLenis?.resize();
      projectLenis?.start();
      projectLenis?.scrollTo(0, { immediate: true });
      getMediaElements(projectGrid).forEach(media => mediaLoadObserver.observe(media));
      projectGrid.querySelectorAll('video[data-autoplay="true"]').forEach(video => videoObserver.observe(video));
    }
  }

  function projectSlider() {

    projectLinks = homeContainer.querySelectorAll('.grid-gallery__link');
    var sliderBackdrop = homeContainer.querySelector('.slider-backdrop');
    const swiperElement = homeContainer.querySelector('.swiper');
    const signal = homeController.signal;

    if (!sliderBackdrop || !swiperElement) return;

    // console.log(sliderIsOpen);

    var showSliderTl = gsap.timeline({
      paused: true,

      onStart: () => {
        gsap.set('.slider-screen', {
          display: 'flex',
          autoAlpha: 1,
          pointerEvents: 'auto'
        });
      },

      onComplete: () => {
        hideSliderTl.pause(0);
        sliderIsOpen = true;
      }
    });

    var hideSliderTl = gsap.timeline({
      paused: true,
      onComplete: () => {
        showSliderTl.pause(0);

        gsap.set('.slider-screen', {
          display: 'none',
          pointerEvents: 'none'
        });

        sliderIsOpen = false;
      }
    });

    window.addEventListener('mousemove', (e) => {
      // console.log(sliderIsOpen)
      // if(sliderIsOpen){
      var x = e.clientX;
      var y = e.clientY;
      // console.log(e);
      gsap.to('.close-cursor', { '--x': x, '--y': y, duration: .15, ease: 'power1.out' });
      // }
    }, { signal });


    showSliderTl.to('.slider-backdrop', { duration: 1, autoAlpha: 1, '--blur': 5, ease: 'expo.out' }, 'showSliderScreen')
      // .from('.swiper-wrapper', {duration: 1, yPercent: 5, ease: 'expo.out'}, 'showSliderScreen+=.2')
      .to('.swiper-wrapper', { duration: 1, autoAlpha: 1, ease: 'expo.out' }, 'showSliderScreen+=.2');

    hideSliderTl.to('.slider-backdrop', { autoAlpha: 0, '--blur': 0, ease: 'expo.out' }, 'hideSliderScreen')
      .to('.swiper-wrapper', { autoAlpha: 0, ease: 'expo.out' }, 'hideSliderScreen')
      .to('.slider-screen', { autoAlpha: 0, display: 'none', ease: 'expo.out' }, 'hideSliderScreen');

    sliderBackdrop.addEventListener('click', () => {
      hideSliderTl.play();
    }, { signal });

    projectLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        var itemUrl = link.getAttribute('href');
        // console.log(itemUrl);

        theSlider(itemUrl).catch(reportError);

      }, { signal });
    });

    addHomeCleanup(() => {
      showSliderTl.kill();
      hideSliderTl.kill();
    });

    function createSlide(item) {
      const slideIsVideo = item.is_video;
      const slideMoreInfo = item.more_info;

      // console.log(slideIsVideo)

      const slide = document.createElement('div');
      slide.className = 'swiper-slide slide';

      if (!slideIsVideo) { //is an image
        const slideImgUrl = item.image.url;
        const slideImgWidth = item.image.width;
        const slideImgHeight = item.image.height;

        const img = document.createElement('img');
        img.className = 'slider__img swiper-lazy';
        img.setAttribute('data-src', slideImgUrl);
        img.setAttribute('src', slideImgUrl);
        img.setAttribute('width', slideImgWidth);
        img.setAttribute('height', slideImgHeight);

        slide.appendChild(img);

      } else { //is a video

        const vidUrl = item.video.url;
        const vidWidth = item.video.width;
        const vidHeight = item.video.height;

        const vid = document.createElement('video');
        const vidSrc = document.createElement('source');
        vid.className = 'slider__vid';
        vid.setAttribute('width', vidWidth);
        vid.setAttribute('height', vidHeight);
        vid.setAttribute('autoplay', '');
        vid.muted = true;
        vid.setAttribute('muted', '');
        vid.setAttribute('loop', '');
        vid.setAttribute('playsinline', '');
        vid.setAttribute('webkit-playsinline', '');
        vidSrc.setAttribute('src', vidUrl);
        vidSrc.setAttribute('type', 'video/mp4');

        vid.appendChild(vidSrc);
        slide.appendChild(vid);
      }

      if (slideMoreInfo) {
        const moreInfoEl = document.createElement('div');
        moreInfoEl.className = 'slider__more-info slider__more-info--is-hidden';

        const moreInfoBtn = document.createElement('button');
        moreInfoBtn.className = 'slider__more-info-btn';
        const moreInfoBtnLabel = document.createTextNode('Info');
        moreInfoBtn.appendChild(moreInfoBtnLabel);

        // Convert HTML string to real DOM nodes (handles multiple elements)
        const fragment = document.createRange().createContextualFragment(slideMoreInfo);
        moreInfoEl.appendChild(fragment);

        slide.appendChild(moreInfoEl);
        slide.appendChild(moreInfoBtn);
      }

      return slide;

    }

    async function theSlider(url) {

      const data = await getProjectData(url, signal);

      // console.log(data.acf);

      const wrapper = homeContainer.querySelector('.swiper-wrapper');
      wrapper.innerHTML = '';

      (data.acf?.gallery || []).forEach(item => {
        wrapper.appendChild(createSlide(item));
      });

      const projectContent = createProjectContent(data.content?.rendered, 'swiper-slide slide slide--content');
      if (projectContent) wrapper.appendChild(projectContent);

      // (Re)initialize swiper
      if (swiperInstance) {
        swiperInstance.destroy(true, true);
        swiperInstance = null;
      }

      swiperInstance = new Swiper(swiperElement, {
        // direction: 'horizontal',
        loop: false,
        spaceBetween: 15,
        slidesPerView: 'auto',
        speed: 1000,
        // centeredSlides: true,
        slidesOffsetBefore: 15,
        slidesOffsetAfter: 15,
        // freeMode: true,
        grabCursor: true,
        // centeredSlides: true,
        lazy: { loadPrevNext: true, loadOnTransitionStart: true },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        on: {
          lazyImageReady(swiper, slideEl, imageEl) {
            const ds = imageEl.getAttribute('data-srcset');
            if (ds) imageEl.setAttribute('srcset', ds);
          }
        }
      });

      gsap.set('.slider-backdrop, .swiper-wrapper', {
        autoAlpha: 0
      });

      showSliderTl.restart();
    }

  };

  function positionBigNav() {
    document.querySelectorAll('.big-nav-item').forEach(button => {
      const fakeTarget = document.querySelector(`.big-nav-fake [data-rel="${button.dataset.rel}"]`);
      if (fakeTarget) {
        const { top, left } = fakeTarget.getBoundingClientRect();
        gsap.set(button, { position: 'fixed', top, left });
      }
    });
  }

  function updateNavActiveState(targetUrl = window.location.href) {
    const normalizedTarget = normalizeUrl(targetUrl);
    const bigNavLinks = document.querySelectorAll('a.big-nav-item');
    const fakeNavButtons = document.querySelectorAll('.big-nav-fake button[data-rel]');

    let activeRel = null;

    bigNavLinks.forEach(link => {
      const isActive = normalizeUrl(link.href) === normalizedTarget;
      link.classList.toggle('is-active', isActive);
      if (isActive && link.dataset.rel) {
        activeRel = link.dataset.rel;
      }
    });

    fakeNavButtons.forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.rel === activeRel);
    });

    document.querySelectorAll('.topbar__menu a').forEach(link => {
      link.classList.toggle('is-active', normalizeUrl(link.href) === normalizedTarget);
    });

    positionBigNav();
  }

  function updateNavDisabledState(namespace) {
    const isHome = namespace === 'home';
    const itemsToToggle = document.querySelectorAll('.big-nav-item[data-filter], .nav-btn--switch');

    itemsToToggle.forEach(item => {
      item.classList.toggle('is-disabled', !isHome);
      if (item instanceof HTMLButtonElement || item instanceof HTMLInputElement) {
        item.disabled = !isHome;
      }
      if (!isHome) {
        item.setAttribute('aria-disabled', 'true');
        item.setAttribute('tabindex', '-1');
      } else {
        item.removeAttribute('aria-disabled');
        item.removeAttribute('tabindex');
      }
    });

    document.querySelectorAll('.big-nav-fake button[data-filter], .big-nav-fake button[data-rel="media-view"]').forEach(item => {
      item.classList.toggle('is-disabled', !isHome);
    });
  }

  function nav() {
    const navTrigger = document.querySelector('.nav-trigger');
    const nav = document.querySelector('.topbar__nav');

    positionBigNav();
    window.addEventListener('resize', positionBigNav);

    navTrigger?.addEventListener('click', () => {
      if (!navIsOpen) {
        gsap.set(nav, { display: 'flex' });
        void nav.offsetHeight; // force reflow: commits display:flex + OLD clip-path as a real rendered frame
      }
      body.classList.toggle('nav-is-open');
      navIsOpen = !navIsOpen;
    });

    nav?.addEventListener('transitionend', (event) => {
      if (event.propertyName !== 'clip-path') return;
      if (!navIsOpen) gsap.set(nav, { display: 'none' });
    });
  }

  function filters() {
    const filterButtons = document.querySelectorAll('.topbar__filters button, .big-nav-item[data-filter]');
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (button.disabled || button.classList.contains('is-disabled')) return;
        const filter = button.dataset.filter;
        const wasActive = activeFilters.has(filter);

        activeFilters.clear();
        if (!wasActive) activeFilters.add(filter);

        filterButtons.forEach(filterButton => {
          filterButton.classList.toggle('is-active', activeFilters.has(filterButton.dataset.filter));
        });
        applyFilters();
      });
    });
  }

  function applyFilters() {
    homeContainer?.querySelectorAll('.grid-gallery__item').forEach((item) => {
      const itemTypes = (item.dataset.type || '[]').slice(1, -1).split(',').map(type => type.trim());
      const matches = activeFilters.size === 0 || itemTypes.some(type => activeFilters.has(type));
      item.classList.toggle('grid-gallery__item--hidden', !matches);
    });

    prepareGridMedia();
  }

  function reportError(error) {
    if (error?.name !== 'AbortError') console.error(error);
  }

  function minkowskiDistance(x1, y1, x2, y2, p) {
    return Math.pow(Math.abs(x2 - x1) ** p + Math.abs(y2 - y1) ** p, 1 / p);
  };

  function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  function addRule(url) {
    if (activeScript) activeScript.remove();

    const script = document.createElement('script');
    script.type = 'speculationrules';
    script.textContent = JSON.stringify({
      prerender: [{
        source: 'list',
        urls: [url]
      }]
    });

    document.head.appendChild(script);
    activeScript = script;
  };

});
