document.querySelectorAll('.qa').forEach(el => {
  el.addEventListener('toggle', () => {
    if (el.open) document.querySelectorAll('.qa[open]').forEach(o => { if (o !== el) o.removeAttribute('open'); });
  });
});
