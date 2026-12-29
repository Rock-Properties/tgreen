{
  const track = document.querySelector('.viewer ul');
  const count = document.getElementById('count');
  const days = [...document.querySelectorAll('.days a')];
  const total = track.children.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0;

  const numberOf = link => +link.getAttribute('href').replace('#slide-', '') - 1;

  const show = i => {
    at = i;
    count.textContent = `${i + 1} / ${total}`;
    const day = days.findLast(a => numberOf(a) <= i);
    days.forEach(a => a.classList.toggle('on', a === day));
  };

  const go = i => {
    i = Math.max(0, Math.min(total - 1, i));
    const near = Math.abs(i - at) === 1 && !calm;
    track.scrollTo({ left: i * track.clientWidth, behavior: near ? 'smooth' : 'instant' });
    show(i);
  };

  track.addEventListener('scrollend', () => show(Math.round(track.scrollLeft / track.clientWidth)));
  addEventListener('resize', () => track.scrollTo({ left: at * track.clientWidth, behavior: 'instant' }));
  document.getElementById('prev').addEventListener('click', () => go(at - 1));
  document.getElementById('next').addEventListener('click', () => go(at + 1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
  });
  document.querySelectorAll('a[href^="#slide-"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    go(numberOf(a));
    if (!a.closest('.slides')) document.getElementById('slides').scrollIntoView();
  }));
  const start = /^#slide-(\d+)$/.exec(location.hash);
  if (start) go(+start[1] - 1);
}
