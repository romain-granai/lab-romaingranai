document.addEventListener('DOMContentLoaded', () => {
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
              // .call(introGridAnim)
              .add(introGridAnim, '>-.5')
              .set('.curtain', {display: 'none'}, '-=.5')
              // .from(gridItems, {autoAlpha: 0, stagger: {
              //   grid: [5,5],
              //   from: 'start',
              //   // axis: 'x',
              //   each: .1
              // }, duration: 1
              // }, 'hide-big-title+=.25')
    


    introAnim.play();

    function introGridAnim(){
      
      var animFinished = 0;

      for(var i=0; i<gridItems.length; i++){

        var item = gridItems[i];
        
        var itemTitle = item.querySelector('.grid-gallery__item__title');
        var itemStacks = item.querySelector('.grid-gallery__item__stacks');
        var itemYear = item.querySelector('.grid-gallery__item__year');
        
        var itemShow = gsap.timeline({paused: true, delay: i/10, 
          onComplete: ()=>{
            animFinished++;

            if(animFinished == gridItems.length){
              console.log('ALL FINISHED');
              gridGallery();
            }
          }
        });

        // var itemTitleSplit = new SplitText(itemTitle, {type: 'chars'});
        // var itemStacksSplit = new SplitText(itemStacks, {type: 'chars'});
        // var itemYearSplit = new SplitText(itemYear, {type: 'chars'});

        // itemShow.from(itemTitleSplit.chars, {autoAlpha: 0, stagger: .05})
        //         .from(itemStacksSplit.chars, {autoAlpha: 0, stagger: .05}, '-=1')
        //         .from(itemYearSplit.chars, {autoAlpha: 0, stagger: .05});

        itemShow  .fromTo(itemTitle, {scrambleText:{text: ''}}, {scrambleText:{text:itemTitle.textContent, chars:' 0123456789'}})
                  .fromTo(itemStacks, {scrambleText:{text: ''}}, {scrambleText:{text:itemStacks.textContent, chars:' 0123456789'}})
                  .fromTo(itemYear, {scrambleText:{text: ''}}, {scrambleText:{text:itemYear.textContent, chars:' 0123456789'}});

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
        gridWrapper.classList.add('optimized');
        if (typeof closeInfoPopup === 'function') closeInfoPopup();
      },
      onStop() {
        gridWrapper.classList.remove('optimized');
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
        gridWrapper.classList.add('optimized');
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
      onRelease() { gridWrapper.classList.remove('optimized'); },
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


  // function gridGallery() {
  //   let viewportWidth = window.innerWidth;
  //   let viewportHeight = window.innerHeight;

  //   const grid        = document.querySelector('.grid-gallery');
  //   const gridWrapper = document.querySelector('.grid-gallery__content-wrapper');
  //   const contentEl   = document.querySelector('.grid-gallery__scroll-content');

  //   let contentWidth  = contentEl ? contentEl.offsetWidth  : 0; // jQuery .outerWidth()
  //   let contentHeight = contentEl ? contentEl.offsetHeight : 0; // jQuery .outerHeight()

  //   let xScroll = 0;
  //   let yScroll = 0;

  //   const isTouch = ('ontouchstart' in window) || window.matchMedia('(pointer:coarse)').matches;

  //   const updateSizes = () => {
  //     viewportWidth  = window.innerWidth;
  //     viewportHeight = window.innerHeight;
  //     contentWidth   = contentEl.offsetWidth;
  //     contentHeight  = contentEl.offsetHeight;

  //     // Reposition clones
  //     const clones = gridWrapper.querySelectorAll('.grid-gallery__scroll-content');
  //     clones.forEach((clone, i) => {
  //       const posX = (i % 3) * contentWidth;
  //       const posY = Math.floor(i / 3) * contentHeight;
  //       gsap.set(clone, { left: posX, top: posY, position: 'absolute' });
  //     });

  //     // keep current scroll wrapped to new sizes
  //     xScroll = gsap.utils.wrap(0, contentWidth,  xScroll);
  //     yScroll = gsap.utils.wrap(0, contentHeight, yScroll);
  //     quickSetX(-xScroll);
  //     quickSetY(-yScroll);
  //   };

  //   window.addEventListener('resize', updateSizes);

  //   const quickSetX = gsap.quickSetter(gridWrapper, 'left', 'px');
  //   const quickSetY = gsap.quickSetter(gridWrapper, 'top',  'px');

  //   // ---- SCROLL: wheel/touch/scroll keep working exactly as before
  //   let isDragging = false; // gate Observer while actively dragging
  //   window.gridGalleryObserver = Observer.create({
  //     target: grid,
  //     type: 'touch,wheel,scroll',
  //     onChangeX(self) {
  //       if (isDragging) return; // avoid double-handling during a drag
  //       const dx = isTouch ? -self.deltaX * 1.25 : self.deltaX;
  //       xScroll = gsap.utils.wrap(0, contentWidth, xScroll + dx);
  //       quickSetX(-xScroll);
  //     },
  //     onChangeY(self) {
  //       if (isDragging) return;
  //       const dy = isTouch ? -self.deltaY * 1.25 : self.deltaY;
  //       yScroll = gsap.utils.wrap(0, contentHeight, yScroll + dy);
  //       quickSetY(-yScroll);
  //     },
  //     onChange() {
  //       gridWrapper.classList.add('optimized');
  //       if (typeof closeInfoPopup === 'function') closeInfoPopup();
  //     },
  //     onStop() {
  //       gridWrapper.classList.remove('optimized');
  //     },
  //     wheelSpeed: 0.75,
  //     scrollSpeed: 0.75,
  //     tolerance: 0.01,
  //     // preventDefault: true,
  //   });

  //   // Initial layout
  //   updateSizes();

  //   // ---- DRAG: drag anywhere on the gallery to move the same x/y (with inertia)
  //   const proxy = document.createElement('div'); // keep DOM clean; Draggable transforms this
  //   let lastX = 0, lastY = 0;

  //   Draggable.create(proxy, {
  //     type: 'x,y',
  //     trigger: grid,
  //     inertia: true,
  //     edgeResistance: 0.85,
  //     onPress() {
  //       isDragging = true;
  //       lastX = this.x;
  //       lastY = this.y;
  //       gridWrapper.classList.add('optimized');
  //       if (typeof closeInfoPopup === 'function') closeInfoPopup();
  //     },
  //     onDrag() {
  //       const dx = this.x - lastX; lastX = this.x;
  //       const dy = this.y - lastY; lastY = this.y;

  //       // subtract so content follows your finger
  //       xScroll = gsap.utils.wrap(0, contentWidth,  xScroll - dx);
  //       yScroll = gsap.utils.wrap(0, contentHeight, yScroll - dy);

  //       quickSetX(-xScroll);
  //       quickSetY(-yScroll);
  //     },
  //     onThrowUpdate() {
  //       const dx = this.x - lastX; lastX = this.x;
  //       const dy = this.y - lastY; lastY = this.y;

  //       xScroll = gsap.utils.wrap(0, contentWidth,  xScroll - dx);
  //       yScroll = gsap.utils.wrap(0, contentHeight, yScroll - dy);

  //       quickSetX(-xScroll);
  //       quickSetY(-yScroll);
  //     },
  //     onRelease() { gridWrapper.classList.remove('optimized'); },
  //     onThrowComplete() { isDragging = false; }
  //   });


  //     // ---- Clone base tile to 3x3
  //     const duplicateGrid = () => {
  //       const content = contentEl;
  //       const totalChildren = content.children.length;

  //       for (let i = 0; i < 8; i++) {
  //         const clone = content.cloneNode(true);

  //         Array.from(clone.children).forEach((child, index) => {
  //           const dataItemValue = (totalChildren + 1) + (i * totalChildren) + index;
  //           child.setAttribute('data-item', dataItemValue);
  //         });

  //         const posX = (i % 3) * contentWidth;
  //         const posY = Math.floor(i / 3) * contentHeight;

  //         gsap.set(clone, { left: posX, top: posY, position: 'absolute' });
  //         gridWrapper.appendChild(clone);
  //       }
  //     };

  //     duplicateGrid();
  //   }


});