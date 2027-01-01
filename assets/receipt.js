(function () {
  var main = document.querySelector('main');
  var toggle = document.getElementById('receipt-toggle');
  var modal = document.getElementById('receipt-modal');
  var closeBtn = document.getElementById('receipt-close');
  if (!toggle || !modal || !closeBtn) return;

  function focusables() {
    return Array.prototype.slice.call(
      modal.querySelectorAll('a[href], button:not([disabled])')
    );
  }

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
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (!modal.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
