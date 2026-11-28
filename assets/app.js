$(function () {
  const dialog = document.getElementById('contact-dialog');
  const $menuToggle = $('.menu-toggle');
  const $mobileMenu = $('#mobile-menu');
  let contactOpener;

  function closeMenu() {
    $mobileMenu.prop('hidden', true);
    $menuToggle.attr({ 'aria-expanded': 'false', 'aria-label': 'باز کردن منو' });
  }

  $menuToggle.on('click', function () {
    const open = $mobileMenu.prop('hidden');
    $mobileMenu.prop('hidden', !open);
    $menuToggle.attr({
      'aria-expanded': String(open),
      'aria-label': open ? 'بستن منو' : 'باز کردن منو'
    });
  });
  $mobileMenu.on('click', 'a', closeMenu);
  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && !$mobileMenu.prop('hidden')) {
      closeMenu();
      $menuToggle.trigger('focus');
    }
  });
  $(window).on('resize', function () {
    if (window.innerWidth > 760) closeMenu();
  });

  const $frames = $('.frame');
  const captions = [
    'لوک‌بوک لوسیفای · استایل‌های لایه‌لایه',
    'لوک‌بوک لوسیفای · پوشاک خاکی و کرم'
  ];
  let currentFrame = 0;

  function changeFrame(step) {
    currentFrame = (currentFrame + step + $frames.length) % $frames.length;
    $frames.prop('hidden', true).removeClass('entering');
    $frames.eq(currentFrame).prop('hidden', false).addClass('entering');
    $('.frame-count b').text(String(currentFrame + 1).padStart(2, '0'));
    $('#frame-caption').text(captions[currentFrame]);
  }

  $('[data-frame-step]').on('click', function () {
    changeFrame(Number(this.dataset.frameStep));
  });
  $('.frame-controls').on('keydown', function (event) {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    changeFrame(event.key === 'ArrowRight' ? 1 : -1);
  });

  $('[data-contact]').on('click', function () {
    contactOpener = this;
    closeMenu();
    $('#contact-purpose').text(this.dataset.contact);
    $('#copy-status').text('');
    dialog.showModal();
  });
  $('.close-dialog').on('click', () => dialog.close());
  $(dialog).on('close', () => contactOpener?.focus({ preventScroll: true }));
  $(dialog).on('click', function (event) {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  $('#copy-phone').on('click', async function () {
    try {
      await navigator.clipboard.writeText('09190810855');
      $('#copy-status').text('شماره همراه کپی شد.');
    } catch {
      $('#copy-status').text('شماره همراه برای کپی دستی: 09190810855');
    }
  });
  $('.benefits-list details').on('toggle', function () {
    if (this.open) $(this).siblings('details').prop('open', false);
  });
});
