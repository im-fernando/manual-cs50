// Comportamento do Manual do CS50: busca, filtro, nível de detalhe, tema,
// troca de idioma e balõezinhos de ajuda (popovers).

(function () {
    'use strict';

    // ------------------------------------------------------------- índice

    var q = document.getElementById('q');
    var filter = document.getElementById('filter');
    var noResults = document.getElementById('no-results');

    if (q && filter) {
        var groups = [].slice.call(document.querySelectorAll('.group'));
        var items = groups.map(function (group) {
            return {
                group: group,
                header: group.querySelector('h1').textContent.trim(),
                entries: [].slice.call(group.querySelectorAll('li')).map(function (li) {
                    return { el: li, text: li.textContent.trim(), frequent: li.hasAttribute('data-frequent') };
                })
            };
        });

        var apply = function () {
            var terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
            var onlyFrequent = filter.checked;
            var visible = 0;

            items.forEach(function (group) {
                var shown = 0;
                group.entries.forEach(function (entry) {
                    var haystack = (group.header + ' ' + entry.text).toLowerCase();
                    var matches = terms.every(function (term) {
                        return haystack.indexOf(term) !== -1;
                    });
                    var show = matches && (!onlyFrequent || entry.frequent);
                    entry.el.classList.toggle('hidden', !show);
                    if (show) shown++;
                });
                group.group.classList.toggle('hidden', shown === 0);
                visible += shown;
            });

            if (noResults) {
                noResults.hidden = visible !== 0;
                if (visible === 0) {
                    noResults.textContent = (noResults.dataset.template || '').replace('{query}', q.value.trim());
                }
            }
        };

        q.addEventListener('input', apply);
        filter.addEventListener('change', apply);

        // Se a pessoa chegou por um link com âncora, mostra tudo para não sumir
        // com o cabeçalho apontado pela URL.
        if (location.hash) {
            filter.checked = false;
        }
        apply();
        if (!location.hash) {
            q.focus();
        }
    }

    // ------------------------------------------------- nível de detalhe

    // Cada seção com dois níveis tem seu próprio interruptor: ligado mostra a
    // explicação para quem está começando; desligado, a página completa.
    [].slice.call(document.querySelectorAll('.section')).forEach(function (section) {
        var toggle = section.querySelector('.switch input[type="checkbox"]');
        var less = section.querySelector('[data-detail="less"]');
        var more = section.querySelector('[data-detail="more"]');
        if (!toggle || !less || !more) return;

        var apply = function () {
            less.hidden = !toggle.checked;
            more.hidden = toggle.checked;
        };
        toggle.addEventListener('change', function () {
            apply();
            // Todas as seções acompanham a escolha, como no manual original.
            localStorage.setItem('detail', toggle.checked ? 'less' : 'more');
        });
        if (localStorage.getItem('detail') === 'more') {
            toggle.checked = false;
        }
        apply();
    });

    // ---------------------------------------------------------------- tema

    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var applyTheme = function () {
        document.documentElement.setAttribute('data-theme', media.matches ? 'dark' : 'light');
    };
    media.addEventListener ? media.addEventListener('change', applyTheme)
                           : media.addListener(applyTheme);

    // -------------------------------------------------------------- idioma

    var switcher = document.querySelector('[data-locale-switcher]');
    if (switcher) {
        switcher.addEventListener('change', function () {
            var from = document.body.dataset.locale;
            var to = switcher.value;
            localStorage.setItem('locale', to);
            location.href = location.pathname.replace('/' + from + '/', '/' + to + '/');
        });
    }

    // ------------------------------------------------------------ popovers

    var popover = document.getElementById('popover');
    var openTip = null;

    var hide = function () {
        if (!popover) return;
        popover.hidden = true;
        openTip = null;
    };

    var show = function (tip) {
        if (!popover) return;
        popover.innerHTML = tip.dataset.tip;
        popover.hidden = false;
        var rect = tip.getBoundingClientRect();
        var top = rect.bottom + window.scrollY + 6;
        var left = Math.min(
            rect.left + window.scrollX,
            document.documentElement.clientWidth - popover.offsetWidth - 12
        );
        popover.style.top = top + 'px';
        popover.style.left = Math.max(12, left) + 'px';
        openTip = tip;
    };

    document.addEventListener('click', function (event) {
        var tip = event.target.closest('.tip');
        if (tip) {
            event.preventDefault();
            if (openTip === tip) hide();
            else show(tip);
        } else if (!event.target.closest('.popover')) {
            hide();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') hide();
        if ((event.key === 'Enter' || event.key === ' ') && document.activeElement.classList.contains('tip')) {
            event.preventDefault();
            openTip === document.activeElement ? hide() : show(document.activeElement);
        }
        // "/" foca a busca, como em muitos sites de documentação.
        if (event.key === '/' && q && document.activeElement !== q) {
            event.preventDefault();
            q.focus();
        }
    });

    window.addEventListener('resize', hide);
})();
