(() => {
  const comparison = document.querySelector('[data-comparison]');
  if (!comparison) return;

  const range = comparison.querySelector('[data-comparison-range]');
  const setPosition = (value) => comparison.style.setProperty('--comparison-position', `${value}%`);

  setPosition(range.value);
  range.addEventListener('input', (event) => setPosition(event.target.value));
})();
