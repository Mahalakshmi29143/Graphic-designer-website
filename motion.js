if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );

  document
    .querySelectorAll(
      '.section-heading,.about-grid,.education,.work-item,.contact-grid,.gallery-tile,.blog-card',
    )
    .forEach((el) => {
      el.classList.add('reveal');
      io.observe(el);
    });
}
