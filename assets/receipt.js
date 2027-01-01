(function () {
  var main = document.querySelector('main');
  var toggle = document.getElementById('receipt-toggle');
  var modal = document.getElementById('receipt-modal');
  var closeBtn = document.getElementById('receipt-close');
  if (!toggle || !modal || !closeBtn) return;

  function setOpen(open) {
    modal.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (main) main.inert = open;
    if (open) {
      closeBtn.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(modal.hidden);
  });

  closeBtn.addEventListener('click', function () {
    setOpen(false);
  });

  modal.addEventListener('click', function (e) {
    if (e.target === modal) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus();
    }
  });
})();
