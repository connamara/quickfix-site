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


/*
var stickyHeader = {
  init: function () {
      this.cacheDOM();
      this.eventListener();
  },
  cacheDOM: function () {
      this.$html = $('html, body');
      this.$header = $(".general-page-header");
      this.$body = $("body");
//      this.$backToTop = $('.back-top-icon');
  },
  eventListener: function () {
//      this.$backToTop.hide();
      $(window).on('scroll load', this.stickyCall.bind(this));
//      this.$backToTop.on('click', this.backToTop.bind(this) );
  },
  stickyCall: function () {
      var windowScrolled = $(window).scrollTop();
      if (windowScrolled >= 50) {
          this.$header.addClass("sticky");
//          this.$backToTop.fadeIn(200);
      } else {
          this.$header.removeClass("sticky");
//          this.$backToTop.fadeOut(200);
      }
  },
  backToTop: function() {
      this.$html.animate({ scrollTop: 0 }, 700);
      return false;
  }
};
*/

ready(stickyHeader.init);