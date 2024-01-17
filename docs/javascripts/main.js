function ready(fn) {
  if (document.readyState !== 'loading') {
    fn();
  } else {
    document.addEventListener('DOMContentLoaded', fn);
  }
}

var stickyHeader = {
  init: function() {
    console.log("init!");
    stickyHeader.$header = document.getElementById("page-header");
    window.addEventListener("load", stickyHeader.runOnScroll);
    window.addEventListener("scroll", stickyHeader.runOnScroll);
    console.log("finished init!");
  },
  runOnScroll: function() {
    if (document.documentElement.scrollTop >= 50) {
      console.log("sticky!");
      stickyHeader.$header.classList.add("sticky");
    } else {
      console.log("not!");
      stickyHeader.$header.classList.remove("sticky");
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