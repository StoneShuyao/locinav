// The same scene is pre-rendered in two layouts, so playback needs no WebGL.
(() => {
  const root = document.querySelector('#teaser');
  const film = root.querySelector('video');
  const controls = root.querySelector('.playback');
  const chapters = root.querySelector('.chapters');
  const toggle = controls.querySelector('button');
  const seek = controls.querySelector('input');
  const time = controls.querySelector('.time');
  const format = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
  const mobile = matchMedia('(max-width: 780px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  let visible = true;
  let scrubbing = false;

  function updateToggle() {
    const action = film.paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', action + ' animation');
    toggle.title = action;
    toggle.classList.toggle('playing', !film.paused);
  }
  function syncPlayback() {
    if (playing && visible && !scrubbing) {
      film.play().catch(() => updateToggle());
    } else {
      film.pause();
    }
  }
  function selectLayout() {
    const position = film.currentTime;
    const base = mobile.matches ? 'assets/teaser-mobile' : 'assets/teaser';
    film.poster = base + '.webp';
    film.onloadedmetadata = () => {
      seek.max = film.duration;
      time.textContent = format(position) + ' / ' + format(film.duration);
      controls.hidden = chapters.hidden = false;
      if (position) film.currentTime = position;
      syncPlayback();
    };
    film.src = base + '.mp4';
  }
  film.controls = false;
  film.addEventListener('play', updateToggle);
  film.addEventListener('pause', updateToggle);
  film.addEventListener('timeupdate', () => {
    if (!Number.isFinite(film.duration)) return;
    if (!scrubbing) seek.value = film.currentTime;
    time.textContent = format(film.currentTime) + ' / ' + format(film.duration);
    seek.setAttribute('aria-valuetext', film.currentTime.toFixed(1) + ' seconds');
  });
  film.addEventListener('error', () => { controls.hidden = chapters.hidden = true; });
  chapters.addEventListener('click', event => {
    const chapter = event.target.closest('button');
    if (!chapter) return;
    film.currentTime = Number(chapter.dataset.time);
    playing = true;
    syncPlayback();
  });
  toggle.addEventListener('click', () => {
    playing = film.paused;
    syncPlayback();
  });
  seek.addEventListener('input', () => {
    scrubbing = true;
    film.pause();
    film.currentTime = Number(seek.value);
  });
  seek.addEventListener('change', () => {
    scrubbing = false;
    syncPlayback();
  });
  mobile.addEventListener('change', selectLayout);
  reduced.addEventListener('change', () => {
    playing = !reduced.matches;
    syncPlayback();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }).observe(film);
  }
  updateToggle();
  selectLayout();
})();
