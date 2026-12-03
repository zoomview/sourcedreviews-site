/*
 * Click-to-load YouTube facade.
 *
 * The thumbnail is served from this site. Nothing is requested from Google
 * until the reader presses the play button, at which point a single iframe
 * is created against youtube-nocookie.com with autoplay enabled.
 *
 * Loaded only on review pages that actually contain a facade - see
 * src/pages/reviews/[slug].astro.
 */
(function () {
  'use strict';

  var EMBED_BASE = 'https://www.youtube-nocookie.com/embed/';

  function buildIframe(facade) {
    var id = facade.getAttribute('data-video-id');
    if (!id) return null;

    var title =
      facade.getAttribute('data-video-title') || 'YouTube video player';

    var iframe = document.createElement('iframe');
    iframe.className = 'yt-facade__frame';
    iframe.src = EMBED_BASE + encodeURIComponent(id) + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute(
      'allow',
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
    );
    iframe.setAttribute('allowfullscreen', '');
    return iframe;
  }

  function activate(facade) {
    var iframe = buildIframe(facade);
    if (!iframe) return;
    var holder = facade.querySelector('.yt-facade__media');
    if (!holder) return;
    holder.innerHTML = '';
    holder.appendChild(iframe);
    facade.classList.add('is-playing');
  }

  function init() {
    var facades = document.querySelectorAll('.yt-facade');
    for (var i = 0; i < facades.length; i++) {
      (function (facade) {
        var button = facade.querySelector('.yt-facade__button');
        if (!button) return;
        button.addEventListener('click', function () {
          activate(facade);
        });
      })(facades[i]);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
