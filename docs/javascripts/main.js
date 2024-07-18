function ready(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

var stickyHeader = {
  init: function() {
    stickyHeader.$header = document.getElementById('header');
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


var hamburgerNav = {
  init: function() {
    hamburgerNav.$body = document.getElementsByTagName("body")[0];
    hamburgerNav.$menuToggler = document.getElementsByClassName("ham-wrap")[0];
    hamburgerNav.$menuToggler.addEventListener('click', hamburgerNav.toggleMenu);
  },
  toggleMenu: function() {
    hamburgerNav.$body.classList.toggle('open-ham');
  }
};
ready(hamburgerNav.init);


var versionsToggle = {
  init: function() {
    versionsToggle.$primaryMenu = document.getElementById('primary-menu');
    versionsToggle.$submenuToggler = document.getElementById('versions-sub-menu-toggler');
    versionsToggle.$submenuToggler.addEventListener('click', versionsToggle.toggleIt);
  },
  toggleIt: function () {
    versionsToggle.$primaryMenu.classList.toggle('open-versions-sub-menu');
  }
}
ready(versionsToggle.init);

