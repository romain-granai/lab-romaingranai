(function ($, acf) {
  'use strict';

  if (!acf) return;

  var uploaderClass = 'lab-acf-has-video-preview';
  var readyClass = 'lab-acf-video-preview-is-ready';
  var previewSelector = '.lab-acf-video-preview';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var observer = null;

  if ('IntersectionObserver' in window && !reduceMotion) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;

        if (entry.isIntersecting) {
          var playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === 'function') {
            playAttempt.catch(function () {});
          }
        } else {
          video.pause();
        }
      });
    }, {
      rootMargin: '100px 0px',
      threshold: 0.15
    });
  }

  function isWebm(url, filename) {
    return /\.webm(?:[?#].*)?$/i.test(url || '') || /\.webm$/i.test(filename || '');
  }

  function removePreview($uploader) {
    var video = $uploader.find(previewSelector).get(0);

    if (video) {
      if (observer) observer.unobserve(video);
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.remove();
    }

    $uploader.removeClass(uploaderClass + ' ' + readyClass);
  }

  function addPreview($uploader, url, title) {
    var video = document.createElement('video');
    var $icon = $uploader.find('.file-icon').first();

    video.className = previewSelector.slice(1);
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('aria-hidden', 'true');
    video.setAttribute('data-preview-src', url);

    function revealPreview() {
      if (video.parentNode) $uploader.addClass(readyClass);
    }

    video.addEventListener('loadeddata', revealPreview);
    video.addEventListener('seeked', revealPreview);
    video.addEventListener('loadedmetadata', function () {
      if (video.readyState >= 2) {
        revealPreview();
        return;
      }

      try {
        video.currentTime = Number.isFinite(video.duration) && video.duration > 0.05 ? 0.05 : 0;
      } catch (error) {}
    });
    video.addEventListener('error', function () {
      if (video.parentNode) removePreview($uploader);
    });

    if (title) video.title = title;

    $uploader.addClass(uploaderClass);
    $icon.append(video);
    video.src = url;
    video.load();

    if (observer) observer.observe(video);
  }

  function syncPreview(field) {
    var $uploader = field.$('.acf-file-uploader').first();
    var $filename = $uploader.find('[data-name="filename"]').first();
    var url = $filename.attr('href') || '';
    var filename = $.trim($filename.text());
    var currentVideo = $uploader.find(previewSelector).get(0);

    if (!$uploader.hasClass('has-value') || !isWebm(url, filename)) {
      removePreview($uploader);
      return;
    }

    if (currentVideo && currentVideo.getAttribute('data-preview-src') === url) return;

    removePreview($uploader);
    addPreview($uploader, url, filename ? filename + ' preview' : 'Video preview');
  }

  function initializeField(field) {
    var $input = field.$('input[type="hidden"][data-name="id"]').first();

    $input
      .off('change.labAcfVideoPreview')
      .on('change.labAcfVideoPreview', function () {
        window.requestAnimationFrame(function () {
          syncPreview(field);
        });
      });

    syncPreview(field);
  }

  function destroyField(field) {
    removePreview(field.$('.acf-file-uploader').first());
  }

  acf.addAction('ready_field/type=file', initializeField);
  acf.addAction('append_field/type=file', initializeField);
  acf.addAction('remove_field/type=file', destroyField);
})(jQuery, window.acf);
