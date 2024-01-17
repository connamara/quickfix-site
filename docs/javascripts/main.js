function ready(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

var stickyHeader = {
  init: function() {
    stickyHeader.$header = document.getElementById('page-header');
    stickyHeader.$clickToTop = document.getElementById('click-to-top');
    window.addEventListener('load', stickyHeader.runOnScroll);
    window.addEventListener('scroll', stickyHeader.runOnScroll);
  },
  runOnScroll: function() {
    if (document.documentElement.scrollTop >= 50) {
      stickyHeader.$header.classList.add('sticky');
      stickyHeader.$clickToTop.classList.replace('hide', 'show');
    } else {
      stickyHeader.$header.classList.remove('sticky');
      stickyHeader.$clickToTop.classList.replace('show', 'hide');
    }
  }
};

ready(stickyHeader.init);
