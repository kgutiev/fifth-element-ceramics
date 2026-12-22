'use strict';

const SELECTORS = '.fade-in-up, .fade-in, .scale-in';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let observer = null;

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;
  return rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
}

function markVisible(el) {
  el.classList.add('visible');
  if (observer) observer.unobserve(el);
}

function processElements(scope) {
  const elements = scope.querySelectorAll(SELECTORS);

  if (reducedMotion) {
    elements.forEach(markVisible);
    return;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 0px 0px' }
    );
  }

  elements.forEach((el) => {
    if (el.classList.contains('visible')) return;
    if (isInViewport(el)) {
      markVisible(el);
    } else {
      observer.observe(el);
    }
  });
}

function observeAnimatedElements(root) {
  const scope = root || document;

  processElements(scope);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      processElements(scope);
    });
  });

  if (root) {
    setTimeout(() => {
      scope.querySelectorAll(SELECTORS).forEach((el) => {
        if (!el.classList.contains('visible')) markVisible(el);
      });
    }, 500);
  }
}

function initAutoplayVideos() {
  const videos = document.querySelectorAll('.process-showcase-video, .about-showcase-video, .cta-video');
  if (!videos.length) return;

  const startVideo = (video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.loop = true;
    video.playsInline = true;

    // Defer downloading large videos until the viewer approaches their section.
    if (!video.dataset.mediaRequested) {
      const source = video.querySelector('source[data-src]');
      if (source) {
        source.src = source.dataset.src;
        source.removeAttribute('data-src');
        video.dataset.mediaRequested = 'true';
        video.load();
      }
    }
    const promise = video.play();
    if (promise && typeof promise.catch === 'function') promise.catch(() => {});
  };

  const mediaObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startVideo(entry.target);
        });
      }, { rootMargin: '500px 0px', threshold: 0 })
    : null;

  videos.forEach((video) => {
    video.removeAttribute('controls');
    if (mediaObserver) mediaObserver.observe(video);
    else startVideo(video);
  });

  const resumeVisible = () => {
    if (document.hidden) return;
    videos.forEach((video) => {
      if (isInViewport(video)) startVideo(video);
    });
  };
  document.addEventListener('visibilitychange', resumeVisible);
  window.addEventListener('pageshow', resumeVisible);
}

function init() {
  initAutoplayVideos();
  document.documentElement.classList.add('js-anim');
  observeAnimatedElements();
}

const SiteAnimations = {
  observe: observeAnimatedElements,
  reveal: observeAnimatedElements
};

if (typeof window !== 'undefined') {
  window.SiteAnimations = SiteAnimations;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
