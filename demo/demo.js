/* ============================================================
   GuoUI 3.0 Demo · interactions
   Zero dependencies. Works from file:// as well as a web server.
   ============================================================ */
(function () {
    'use strict';

    var root = document.documentElement;
    var THEME_KEY = 'guo-demo-theme';

    /* ---------- Theme / 主题切换 ---------- */
    function systemTheme() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function currentTheme() {
        var t = root.getAttribute('data-guo-theme');
        return t === 'dark' || t === 'light' ? t : systemTheme();
    }

    function applyTheme(theme, persist) {
        root.setAttribute('data-guo-theme', theme);
        if (persist) {
            try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
        }
        syncThemeButtons();
    }

    function syncThemeButtons() {
        var dark = currentTheme() === 'dark';
        document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
            var label = dark ? '切换到浅色模式' : '切换到深色模式';
            btn.setAttribute('aria-label', label);
            btn.setAttribute('title', label);
            btn.setAttribute('aria-pressed', String(dark));
        });
    }

    try {
        var savedTheme = localStorage.getItem(THEME_KEY);
        applyTheme(savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : systemTheme(), false);
    } catch (e) {
        applyTheme(systemTheme(), false);
    }

    document.addEventListener('click', function (e) {
        var toggle = e.target.closest('[data-theme-toggle]');
        if (!toggle) return;
        applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });

    if (window.matchMedia) {
        var mq = window.matchMedia('(prefers-color-scheme: dark)');
        var onSystemChange = function () {
            var saved = null;
            try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
            if (saved !== 'dark' && saved !== 'light') applyTheme(systemTheme(), false);
        };
        if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
        else if (mq.addListener) mq.addListener(onSystemChange);
    }

    /* ---------- Clock / 时钟（GuoUI 时钟小组件样式） ---------- */
    function updateClock() {
        var timeEls = document.querySelectorAll('[data-clock-time]');
        var dateEls = document.querySelectorAll('[data-clock-date]');
        if (!timeEls.length && !dateEls.length) return;
        var now = new Date();
        var hh = String(now.getHours()).padStart(2, '0');
        var mm = String(now.getMinutes()).padStart(2, '0');
        var ss = String(now.getSeconds()).padStart(2, '0');
        var weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        var dateText = now.getFullYear() + '年' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + weekdays[now.getDay()];
        timeEls.forEach(function (el) { el.textContent = hh + ':' + mm + ':' + ss; });
        dateEls.forEach(function (el) { el.textContent = dateText; });
    }

    updateClock();
    setInterval(updateClock, 1000);

    /* ---------- Year / 年份 ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = String(new Date().getFullYear());
    });

    /* ---------- Toast ---------- */
    var toastEl = document.getElementById('demo-toast');
    var toastTimer = null;

    window.guoToast = function (message) {
        if (!toastEl) return;
        toastEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg><span></span>';
        toastEl.querySelector('span').textContent = message;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toastEl.classList.remove('is-visible');
        }, 2400);
    };

    /* ---------- Declarative toast buttons ---------- */
    document.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-toast]');
        if (btn) window.guoToast(btn.getAttribute('data-toast'));
    });

    /* ---------- Home: tag filter + live search ---------- */
    var postList = document.getElementById('postList');
    if (postList) {
        var postItems = Array.prototype.slice.call(postList.querySelectorAll('[data-post]'));
        var filterChips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
        var searchInput = document.querySelector('[data-post-search]');
        var searchForm = document.querySelector('[data-post-search-form]');
        var emptyEl = document.getElementById('postEmpty');
        var activeFilter = 'all';

        var applyFilter = function () {
            var keyword = searchInput ? searchInput.value.trim().toLowerCase() : '';
            var visible = 0;
            postItems.forEach(function (item) {
                var tags = (item.getAttribute('data-tags') || '').split(',');
                var matchTag = activeFilter === 'all' || tags.indexOf(activeFilter) !== -1;
                var text = (item.textContent || '').toLowerCase();
                var matchKeyword = !keyword || text.indexOf(keyword) !== -1;
                var show = matchTag && matchKeyword;
                item.hidden = !show;
                if (show) visible++;
            });
            if (emptyEl) emptyEl.hidden = visible !== 0;
        };

        filterChips.forEach(function (chip) {
            chip.addEventListener('click', function () {
                activeFilter = chip.getAttribute('data-filter') || 'all';
                filterChips.forEach(function (c) {
                    var active = c === chip;
                    c.classList.toggle('is-active', active);
                    c.setAttribute('aria-pressed', String(active));
                });
                applyFilter();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', applyFilter);
        }

        if (searchForm) {
            searchForm.addEventListener('submit', function (e) {
                e.preventDefault();
                applyFilter();
            });
        }
    }

    /* ---------- Hero tag chips -> jump to filter on home ---------- */
    document.querySelectorAll('[data-jump-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var target = document.querySelector('[data-filter="' + btn.getAttribute('data-jump-filter') + '"]');
            if (target) target.click();
            var list = document.getElementById('postList');
            if (list) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    /* ---------- Newsletter subscribe ---------- */
    document.querySelectorAll('form[data-subscribe]').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var input = form.querySelector('input[type="email"]');
            var value = input ? input.value.trim() : '';
            if (!value || value.indexOf('@') === -1) {
                window.guoToast('请输入有效的邮箱地址');
                if (input) input.focus();
                return;
            }
            window.guoToast('订阅成功，感谢关注！');
            if (input) input.value = '';
        });
    });

    /* ---------- Copy code buttons ---------- */
    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        return ok;
    }

    document.addEventListener('click', function (e) {
        var copyBtn = e.target.closest('.guo-code-wrap__copy, [data-copy-code]');
        if (!copyBtn) return;
        var wrap = copyBtn.closest('.guo-code-wrap');
        var code = wrap ? wrap.querySelector('code') : null;
        var text = code ? code.textContent : '';
        var done = function (ok) {
            var label = copyBtn.querySelector('span');
            if (label) {
                var prev = label.textContent;
                label.textContent = ok ? '已复制' : '复制失败';
                setTimeout(function () { label.textContent = prev; }, 1600);
            }
            window.guoToast(ok ? '代码已复制到剪贴板' : '复制失败，请手动复制');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        } else {
            done(fallbackCopy(text));
        }
    });

    /* ---------- Dropdown menus ---------- */
    function closeAllMenus(except) {
        document.querySelectorAll('[data-menu-trigger]').forEach(function (trigger) {
            var id = trigger.getAttribute('aria-controls');
            var menu = id ? document.getElementById(id) : null;
            if (!menu || menu === except) return;
            menu.hidden = true;
            trigger.setAttribute('aria-expanded', 'false');
        });
    }

    document.addEventListener('click', function (e) {
        var trigger = e.target.closest('[data-menu-trigger]');
        if (trigger) {
            e.preventDefault();
            var id = trigger.getAttribute('aria-controls');
            var menu = id ? document.getElementById(id) : null;
            if (!menu) return;
            var willOpen = menu.hidden;
            closeAllMenus(willOpen ? menu : null);
            menu.hidden = !willOpen;
            trigger.setAttribute('aria-expanded', String(willOpen));
            return;
        }
        var insideMenu = e.target.closest('.guo-menu');
        if (insideMenu) {
            closeAllMenus();
            return;
        }
        closeAllMenus();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeAllMenus();
    });

    /* ---------- Native <dialog> modals ---------- */
    document.addEventListener('click', function (e) {
        var opener = e.target.closest('[data-dialog-open]');
        if (opener) {
            var dialog = document.getElementById(opener.getAttribute('data-dialog-open'));
            if (dialog && typeof dialog.showModal === 'function') {
                closeAllMenus();
                dialog.showModal();
            }
            return;
        }
        var closer = e.target.closest('[data-dialog-close]');
        if (closer) {
            var dlg = closer.closest('dialog');
            if (dlg && typeof dlg.close === 'function') dlg.close();
        }
    });

    document.querySelectorAll('dialog.guo-modal').forEach(function (dialog) {
        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) dialog.close();
        });
    });

    /* ---------- Progressive top blur on scroll ---------- */
    var scrollBlurs = Array.prototype.slice.call(document.querySelectorAll('.guo-topblur[data-scroll-blur]'));
    if (scrollBlurs.length) {
        var syncTopBlur = function () {
            var show = window.scrollY > 6;
            scrollBlurs.forEach(function (el) {
                el.classList.toggle('is-visible', show);
            });
        };
        window.addEventListener('scroll', syncTopBlur, { passive: true });
        syncTopBlur();
    }

    /* ---------- Segmented control demo ---------- */
    document.querySelectorAll('[data-segment]').forEach(function (segment) {
        var items = Array.prototype.slice.call(segment.querySelectorAll('.guo-segment__item'));
        var output = document.querySelector(segment.getAttribute('data-segment-output') || '');
        items.forEach(function (item) {
            item.addEventListener('click', function () {
                items.forEach(function (it) {
                    var active = it === item;
                    it.classList.toggle('is-active', active);
                    it.setAttribute('aria-selected', String(active));
                });
                if (output) output.textContent = item.getAttribute('data-value') || item.textContent.trim();
            });
        });
    });
})();
