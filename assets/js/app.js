document.addEventListener('DOMContentLoaded', () => {
  let swiperInstance = null;
  var sliderIsOpen = false;
  var projectLinks;

  intro();
  
  function intro(){

    var gridItems = document.querySelector('.grid-gallery__scroll-content').querySelectorAll('.grid-gallery__item');
    var introAnim = gsap.timeline({paused: true});

    var introSplit  = SplitText.create('.site-title', {
      type: 'chars'
    });
  
    introAnim .set('.site-title', {autoAlpha: 1})
              .from(introSplit.chars, {autoAlpha: 0, stagger: {each: .05, from: 'start'}, duration: .2})
              .to(introSplit.chars, {autoAlpha: 0, stagger: {each: .05, from: 'start'}, duration: .2, delay: 0})
              .add(introGridAnim, '>-.5') // ANIM THE GRID
              .to('.curtain', {autoAlpha: 0, display: 'none'}, '-=.5')
              .set('.site-title', {display: 'none'});
    
              introAnim.play();

    function introGridAnim(){
      
      var animFinished = 0;

      for(var i=0; i<gridItems.length; i++){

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

        var itemShow = gsap.timeline({paused: true, delay: d/5, 
          onComplete: ()=>{
            animFinished++;

            if(animFinished == gridItems.length){
              console.log('ALL FINISHED');
              gridGallery();
              projectSlider();

              gsap.fromTo('.logo a', 
                    {scrambleText:{text: ''}}, 
                    {ease: 'power2.out', duration: 1, scrambleText:{text:'lab.romaingranai.xyz', chars:' abcdefghijklmnopqrstuvwxyz'}});
              gsap.fromTo('.nav-trigger', 
                    {scrambleText:{text: '    '}}, 
                    {ease: 'power2.out', duration: 1, scrambleText:{text:'MENU', chars:' abcdefghijklmnopqrstuvwxyz'}});

            }
          }
        });

        itemShow  .fromTo(itemTitle, 
                    {scrambleText:{text: ''}}, 
                    {ease: "power2.out", duration: itemTitleDuration, scrambleText:{text:itemTitle.textContent, chars:' abcdefghijklmnopqrstuvwxyz'}})
                  .fromTo(itemStacks, 
                    {scrambleText:{text: ''}}, 
                    {ease: "power2.out", duration: itemStacksDuration, scrambleText:{text:itemStacks.textContent, chars:' abcdefghijklmnopqrstuvwxyz'}}, '-=.3')
                  .fromTo(itemYear, 
                    {scrambleText:{text: ''}}, 
                    {ease: "power2.out", duration: itemYearDuration, scrambleText:{text:itemYear.textContent, chars:' 0123456789'}}, '-=.3')
                  .fromTo(itemGeo, 
                    {scrambleText:{text: ''}}, 
                    {ease: "power2.out", duration: itemGeoDuration, scrambleText:{text:itemGeo.textContent, chars:' 0123456789'}}, '-=.3');

        itemShow.play();

      }
      
    };

  };

  function gridGallery() {
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;

    const grid        = document.querySelector('.grid-gallery');
    const gridWrapper = document.querySelector('.grid-gallery__content-wrapper');
    const contentEl   = document.querySelector('.grid-gallery__scroll-content');

    grid.classList.remove('grid-gallery--not-ready');

    if (!grid || !gridWrapper || !contentEl) return;

    // baseline so transforms work predictably
    gsap.set(grid,        { position: 'relative', overflow: 'hidden', touchAction: 'none' });
    gsap.set(gridWrapper, { position: 'absolute', willChange: 'transform', x: 0, y: 0 });
    gsap.set(contentEl,   { position: 'absolute', x: 0, y: 0 });

    let contentWidth  = contentEl.offsetWidth;
    let contentHeight = contentEl.offsetHeight;

    let xScroll = 0;
    let yScroll = 0;

    const isTouch = ('ontouchstart' in window) || window.matchMedia('(pointer:coarse)').matches;

    // use transforms for smooth perf
    const quickSetX = gsap.quickSetter(gridWrapper, 'x', 'px');
    const quickSetY = gsap.quickSetter(gridWrapper, 'y', 'px');

    const updateSizes = () => {
      viewportWidth  = window.innerWidth;
      viewportHeight = window.innerHeight;
      contentWidth   = contentEl.offsetWidth;
      contentHeight  = contentEl.offsetHeight;

      // position the 3x3 clones with transforms
      const clones = gridWrapper.querySelectorAll('.grid-gallery__scroll-content');
      clones.forEach((clone, i) => {
        const posX = (i % 3) * contentWidth;
        const posY = Math.floor(i / 3) * contentHeight;
        gsap.set(clone, { position: 'absolute', x: posX, y: posY });
      });

      // keep current scroll wrapped to new sizes
      xScroll = gsap.utils.wrap(0, contentWidth,  xScroll);
      yScroll = gsap.utils.wrap(0, contentHeight, yScroll);
      quickSetX(-xScroll);
      quickSetY(-yScroll);
    };

    window.addEventListener('resize', updateSizes);

    // ---- SCROLL: wheel/touch/scroll as before
    let isDragging = false; // gate Observer while actively dragging
    window.gridGalleryObserver = Observer.create({
      target: grid,
      type: 'touch,wheel,scroll',
      onChangeX(self) {
        if (isDragging) return;
        const dx = isTouch ? -self.deltaX * 1.25 : self.deltaX;
        xScroll = gsap.utils.wrap(0, contentWidth, xScroll + dx);
        quickSetX(-xScroll);
      },
      onChangeY(self) {
        if (isDragging) return;
        const dy = isTouch ? -self.deltaY * 1.25 : self.deltaY;
        yScroll = gsap.utils.wrap(0, contentHeight, yScroll + dy);
        quickSetY(-yScroll);
      },
      onChange() {
        // gridWrapper.classList.add('optimized');
        if (typeof closeInfoPopup === 'function') closeInfoPopup();
      },
      onStop() {
        // gridWrapper.classList.remove('optimized');
      },
      wheelSpeed: 0.75,
      scrollSpeed: 0.75,
      tolerance: 0.01,
      // preventDefault: true,
    });

    // Initial layout
    updateSizes();

    // ---- DRAG: move same x/y (with inertia) using transforms
    const proxy = document.createElement('div'); // Draggable transforms this, not the DOM you see
    let lastX = 0, lastY = 0;

    Draggable.create(proxy, {
      type: 'x,y',
      trigger: grid,
      inertia: true,
      edgeResistance: 0.85,
      allowContextMenu: true,
      onPress() {
        isDragging = true;
        lastX = this.x;
        lastY = this.y;
        // gridWrapper.classList.add('optimized');
        if (typeof closeInfoPopup === 'function') closeInfoPopup();
      },
      onDrag() {
        const dx = this.x - lastX; lastX = this.x;
        const dy = this.y - lastY; lastY = this.y;

        // subtract so content follows your finger (since we set wrapper to -scroll)
        xScroll = gsap.utils.wrap(0, contentWidth,  xScroll - dx);
        yScroll = gsap.utils.wrap(0, contentHeight, yScroll - dy);

        quickSetX(-xScroll);
        quickSetY(-yScroll);
      },
      onThrowUpdate() {
        const dx = this.x - lastX; lastX = this.x;
        const dy = this.y - lastY; lastY = this.y;

        xScroll = gsap.utils.wrap(0, contentWidth,  xScroll - dx);
        yScroll = gsap.utils.wrap(0, contentHeight, yScroll - dy);

        quickSetX(-xScroll);
        quickSetY(-yScroll);
      },
      // onRelease() { gridWrapper.classList.remove('optimized'); },
      onThrowComplete() { isDragging = false; }
    });

    // ---- Clone base tile to 3x3 using transforms
    const duplicateGrid = () => {
      const content = contentEl;
      const totalChildren = content.children.length;

      for (let i = 0; i < 8; i++) {
        const clone = content.cloneNode(true);

        Array.from(clone.children).forEach((child, index) => {
          const dataItemValue = (totalChildren + 1) + (i * totalChildren) + index;
          child.setAttribute('data-item', dataItemValue);
        });

        const posX = (i % 3) * contentWidth;
        const posY = Math.floor(i / 3) * contentHeight;

        gsap.set(clone, { position: 'absolute', x: posX, y: posY });
        gridWrapper.appendChild(clone);
      }
    };

    duplicateGrid();
  };

  function projectSlider(){
    
    projectLinks = document.querySelectorAll('.grid-gallery__link');
    var sliderBackdrop = document.querySelector('.slider-backdrop');

    // console.log(sliderIsOpen);

    var showSliderTl = gsap.timeline({paused: true, 
      onStart: ()=>{
        gsap.set('.slider-screen', {display: 'flex'}, 'showSliderScreen')
      },
      onComplete: ()=>{
        hideSliderTl.pause(0);
        sliderIsOpen = true;
      }
    });
    var hideSliderTl = gsap.timeline({paused: true, 
      onComplete: ()=>{
        showSliderTl.pause(0);
        gsap.set('.slider-screen, .slider-backdrop, .swiper-wrapper', {clearProps: 'all'});
        sliderIsOpen = false;
      }
    });

    window.addEventListener('mousemove', (e) => {
      // console.log(sliderIsOpen)
      // if(sliderIsOpen){
        var x = e.clientX;
        var y = e.clientY;
        // console.log(e);
        gsap.to('.close-cursor', {'--x': x, '--y': y, duration: .15, ease: 'power1.out'});
      // }
    });
    

    showSliderTl.to('.slider-backdrop', {duration: 1, autoAlpha: 1, '--blur': 5, ease: 'expo.out'}, 'showSliderScreen')
                // .from('.swiper-wrapper', {duration: 1, yPercent: 5, ease: 'expo.out'}, 'showSliderScreen+=.2')
                .to('.swiper-wrapper', {duration: 1, autoAlpha: 1, ease: 'expo.out'}, 'showSliderScreen+=.2');

    hideSliderTl.to('.slider-backdrop', {autoAlpha: 0, '--blur': 0, ease: 'expo.out'}, 'hideSliderScreen')
                .to('.swiper-wrapper', {autoAlpha: 0, ease: 'expo.out'}, 'hideSliderScreen')
                .to('.slider-screen', {autoAlpha: 0, display: 'none', ease: 'expo.out'}, 'hideSliderScreen');

    sliderBackdrop.addEventListener('click', ()=>{
      hideSliderTl.play();
    });

    projectLinks.forEach(link=>{
      link.addEventListener('click', (e)=>{
        e.preventDefault();

        var itemUrl = link.getAttribute('href');
        // console.log(itemUrl);

        theSlider(itemUrl);

      })
    });

    function createSlide(item){
      const slideIsVideo = item.is_video;
      const slideImgUrl = item.image.url;
      const slideImgWidth = item.image.width;
      const slideImgHeight = item.image.width;
      const slideMoreInfo = item.more_info;

      // console.log(slideIsVideo)

      const slide = document.createElement('div');
      slide.className = 'swiper-slide slide';

      if(!slideIsVideo){ //is an image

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

    async function theSlider(url){

      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(`Failed to load JSON: ${res.status}`);
      const data = await res.json();

      // console.log(data.acf);

      const wrapper = document.querySelector('.swiper-wrapper');
      wrapper.innerHTML = '';

      data.acf.gallery.forEach(item => {
        wrapper.appendChild(createSlide(item));
      });

      // (Re)initialize swiper
      if (swiperInstance) {
        swiperInstance.destroy(true, true);
        swiperInstance = null;
      }

      swiperInstance = new Swiper('.swiper', {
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

      showSliderTl.play();
    }

  }  

  function minkowskiDistance(x1, y1, x2, y2, p) {
    return Math.pow(Math.abs(x2 - x1) ** p + Math.abs(y2 - y1) ** p, 1 / p);
  };


});