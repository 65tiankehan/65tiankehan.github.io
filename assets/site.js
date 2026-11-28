// 个人主页交互：主题切换 / 入场动画 / 导航高亮。无第三方依赖、无网络请求。

(function () {
  var root = document.documentElement;
  var THEME_KEY = 'theme';
  var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-value]'));

  function currentTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {
      saved = null;
    }
    return saved === 'light' || saved === 'dark' ? saved : 'system';
  }

  function paintTheme(value) {
    if (value === 'light' || value === 'dark') {
      root.dataset.theme = value;
    } else {
      delete root.dataset.theme;
    }

    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeValue === value));
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.dataset.themeValue;
      try {
        if (value === 'system') {
          localStorage.removeItem(THEME_KEY);
        } else {
          localStorage.setItem(THEME_KEY, value);
        }
      } catch (e) {
        /* 存不了就只在本次生效 */
      }
      paintTheme(value);
    });
  });

  paintTheme(currentTheme());

  // 入场动画：进入视口后一次性淡入上移
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) {
      el.classList.add('is-in');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var siblings = Array.prototype.slice.call(el.parentElement.children);
          var index = Math.max(0, siblings.indexOf(el));
          el.style.transitionDelay = Math.min(index * 60, 240) + 'ms';
          el.classList.add('is-in');
          revealObserver.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );

    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });

    // 兜底：个别浏览器在超长视口或排版抖动时可能漏掉首屏回调，
    // 加载后统一扫一遍已在视口内的块，避免内容一直停在透明状态。
    function sweepVisible() {
      var limit = window.innerHeight;
      reveals.forEach(function (el) {
        if (el.classList.contains('is-in')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < limit && rect.bottom > 0) {
          el.classList.add('is-in');
          revealObserver.unobserve(el);
        }
      });
    }

    window.addEventListener('load', function () {
      setTimeout(sweepVisible, 600);
    });
    window.addEventListener('resize', sweepVisible);
  }

  // 导航高亮：滚动到哪个区块就点亮哪个
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href').slice(1);
      return { link: link, section: document.getElementById(id) };
    })
    .filter(function (item) {
      return item.section;
    });

  if (sections.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          sections.forEach(function (item) {
            if (item.section === entry.target) {
              item.link.setAttribute('aria-current', 'true');
            } else {
              item.link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach(function (item) {
      sectionObserver.observe(item.section);
    });
  }
})();
