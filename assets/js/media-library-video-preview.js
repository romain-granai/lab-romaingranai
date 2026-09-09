(function (wp, window, document) {
  'use strict';

  if (!wp || !wp.media || !wp.media.view || !wp.media.view.Attachment) return;

  var Attachment = wp.media.view.Attachment;
  var prototype = Attachment.prototype;

  if (prototype.labWebmFramePreview) return;

  var originalRender = prototype.render;
  var originalRemove = prototype.remove;
  var originalDispose = prototype.dispose;
  var states = new WeakMap();
  var queue = [];
  var activeLoads = 0;
  var maxConcurrentLoads = 4;
  var readyClass = 'lab-media-webm-preview-is-ready';
  var observer = null;

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        observer.unobserve(entry.target);
        enqueue(states.get(entry.target));
      });
    }, {
      rootMargin: '150px 0px',
      threshold: 0.01
    });
  }

  function isWebm(model) {
    var mime = String(model.get('mime') || '').toLowerCase();
    var type = String(model.get('type') || '').toLowerCase();
    var subtype = String(model.get('subtype') || '').toLowerCase();
    var url = String(model.get('url') || '');
    var filename = String(model.get('filename') || '');

    return mime === 'video/webm' ||
      (type === 'video' && subtype === 'webm') ||
      /\.webm(?:[?#].*)?$/i.test(url) ||
      /\.webm$/i.test(filename);
  }

  function releaseVideo(state) {
    if (!state.video) return;

    state.video.pause();
    state.video.removeAttribute('src');
    state.video.load();
    state.video = null;
  }

  function releaseLoadSlot(state) {
    if (!state.loadSlotActive) return;

    state.loadSlotActive = false;
    activeLoads = Math.max(0, activeLoads - 1);
    drainQueue();
  }

  function finish(state, succeeded) {
    if (state.cancelled || state.finished) return;

    state.finished = true;
    window.clearTimeout(state.timeoutId);

    if (succeeded) state.element.classList.add(readyClass);

    releaseVideo(state);
    releaseLoadSlot(state);
  }

  function captureFrame(state) {
    var video = state.video;

    if (!video || state.cancelled || state.finished || video.readyState < 2) return;

    var sourceWidth = video.videoWidth;
    var sourceHeight = video.videoHeight;
    if (!sourceWidth || !sourceHeight) return;

    var scale = Math.min(1, 320 / Math.max(sourceWidth, sourceHeight));
    var width = Math.max(1, Math.round(sourceWidth * scale));
    var height = Math.max(1, Math.round(sourceHeight * scale));
    var context = state.canvas.getContext('2d');

    if (!context) {
      finish(state, false);
      return;
    }

    state.canvas.width = width;
    state.canvas.height = height;

    try {
      context.drawImage(video, 0, 0, width, height);
    } catch (error) {
      return;
    }

    finish(state, true);
  }

  function startLoad(state) {
    if (!state || state.cancelled || state.finished) {
      if (state) releaseLoadSlot(state);
      return;
    }

    var video = document.createElement('video');
    state.video = video;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    video.addEventListener('loadedmetadata', function () {
      if (state.cancelled || state.finished) return;

      var duration = video.duration;
      var seekTime = 0.05;

      if (window.isFinite(duration) && duration > 0) {
        seekTime = Math.min(seekTime, duration / 2);
      }

      try {
        video.currentTime = seekTime;
      } catch (error) {}

      var playAttempt = video.play();
      if (playAttempt && typeof playAttempt.catch === 'function') {
        playAttempt.catch(function () {});
      }
    });
    video.addEventListener('loadeddata', function () {
      window.requestAnimationFrame(function () {
        captureFrame(state);
      });
    });
    video.addEventListener('seeked', function () {
      window.requestAnimationFrame(function () {
        captureFrame(state);
      });
    });
    video.addEventListener('error', function () {
      finish(state, false);
    });

    state.timeoutId = window.setTimeout(function () {
      finish(state, false);
    }, 15000);

    video.src = state.url;
    video.load();
  }

  function drainQueue() {
    while (activeLoads < maxConcurrentLoads && queue.length) {
      var state = queue.shift();
      if (!state || state.cancelled || state.finished) continue;

      state.queued = false;
      state.loadSlotActive = true;
      activeLoads += 1;
      startLoad(state);
    }
  }

  function enqueue(state) {
    if (!state || state.cancelled || state.finished || state.queued || state.loadSlotActive) return;

    state.queued = true;
    queue.push(state);
    drainQueue();
  }

  function cleanup(view) {
    var state = states.get(view.el);
    if (!state) return;

    state.cancelled = true;
    window.clearTimeout(state.timeoutId);
    if (observer) observer.unobserve(view.el);
    view.el.classList.remove(readyClass);
    releaseVideo(state);
    releaseLoadSlot(state);
    states.delete(view.el);
    drainQueue();
  }

  function enhance(view) {
    if (!view.model || !isWebm(view.model)) return;

    var icon = view.el.querySelector('.attachment-preview .thumbnail .centered img.icon');
    var url = String(view.model.get('url') || '');
    if (!icon || !url) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'lab-media-webm-preview';
    canvas.setAttribute('aria-hidden', 'true');
    icon.parentNode.insertBefore(canvas, icon);

    var state = {
      canvas: canvas,
      cancelled: false,
      element: view.el,
      finished: false,
      loadSlotActive: false,
      queued: false,
      timeoutId: 0,
      url: url,
      video: null
    };

    states.set(view.el, state);

    if (observer) {
      observer.observe(view.el);
    } else {
      enqueue(state);
    }
  }

  prototype.render = function () {
    cleanup(this);
    var result = originalRender.apply(this, arguments);
    enhance(this);
    return result;
  };

  prototype.remove = function () {
    cleanup(this);
    return originalRemove.apply(this, arguments);
  };

  prototype.dispose = function () {
    cleanup(this);
    return originalDispose.apply(this, arguments);
  };

  prototype.labWebmFramePreview = true;
})(window.wp, window, document);
