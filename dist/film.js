// Plays the sample video while it is on screen. With reduced motion or data saving it waits for a click.
(() => {
  const films = document.querySelectorAll('[data-film]');
  if (!films.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData) return;
  const stopped = new WeakSet(), ours = new WeakSet();
  const watch = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !stopped.has(target)) target.play().catch(() => {});
      else if (!isIntersecting && !target.paused) { ours.add(target); target.pause(); }
    }
  }, { threshold: .45 });
  for (const film of films) {
    // If the visitor pauses it, it stays paused.
    film.addEventListener('pause', () => { if (!ours.delete(film)) stopped.add(film); });
    film.addEventListener('play', () => stopped.delete(film));
    watch.observe(film);
  }
})();
