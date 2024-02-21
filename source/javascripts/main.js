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

var mainNavigation = {
  init: function () {
    this.$mainNavContainer = $('#site-navigation');
    this.$menuToggler = $('.hamburger');
    this.$body = $('body');
    this.windowWidth = $(window).width();
    this.$mainMenuContainer = this.$mainNavContainer.find('.menu-primary-container');
    this.$mainMenu = this.$mainNavContainer.find('#primary-menu');
    this.$menuToggler.on('click', this.toggleMenu.bind(this));
  },
  toggleMenu: function (e) {
    e.preventDefault();
    /* open hamburger */
    this.$body.toggleClass('open-ham');
  }
};

ready(stickyHeader.init);
