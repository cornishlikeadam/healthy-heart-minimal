const options = new URLSearchParams(location.search);
if (options.get('state') === 'hover') document.documentElement.dataset.state = 'hover';
if (options.has('t') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const time = Number(options.get('t'));
  if (Number.isFinite(time) && time >= 0) {
    for (const animation of document.querySelector('.quiet-trace')?.getAnimations() ?? []) {
      animation.pause();
      animation.currentTime = time * 1000;
    }
  }
}
