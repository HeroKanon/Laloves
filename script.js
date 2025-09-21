document.addEventListener('DOMContentLoaded', function () {
  const link = document.querySelector('.back-link');

  if (!link) return; // no element found; exit safely

  link.addEventListener('click', function (e) {
    e.preventDefault(); // prevent instant nav

    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    document.body.appendChild(sparkle);

    sparkle.style.left = e.pageX + 'px';
    sparkle.style.top = e.pageY + 'px';

    setTimeout(() => {
      sparkle.remove();
      window.location.href = link.href;
    }, 400); // delay navigation so sparkle shows
  });
});
