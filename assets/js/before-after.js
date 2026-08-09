(() => {
  const comparison = document.querySelector('[data-comparison]');
  if (!comparison) return;

  const range = comparison.querySelector('[data-comparison-range]');
  const update = (value) => {
    const position = Math.max(0, Math.min(100, Number(value)));
    comparison.style.setProperty('--comparison-position', `${position}%`);
    range.value = position;
  };

  update(range.value);
  range.addEventListener('input', (event) => update(event.target.value));
  comparison.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      update(Number(range.value) + (event.key === 'ArrowLeft' ? -5 : 5));
    }
  });
})();
