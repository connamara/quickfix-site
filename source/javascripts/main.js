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

var mainNav = {
  init: function () {
    mainNav.$body = document.getElementsByTagName("body")[0];
    mainNav.$menuToggler = document.getElementsByClassName("ham-wrap")[0];
    mainNav.$menuToggler.addEventListener('click', mainNav.toggleMenu);
    //mainNav.$mainNavContainer = $('#site-navigation');
    //mainNav.windowWidth = $(window).width();
    //mainNav.$mainMenuContainer = mainNav.$mainNavContainer.find('.menu-primary-container');
    //mainNav.$mainMenu = mainNav.$mainNavContainer.find('#primary-menu');
    //mainNav.$menuToggler.on('click', mainNav.toggleMenu.bind(mainNav));
  },
  toggleMenu: function () {
    mainNav.$body.classList.toggle('open-ham');
  }
};

ready(stickyHeader.init);
ready(mainNav.init);
