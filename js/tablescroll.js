/* ============================================================
   TableScroll - Módulo Dolibarr
   Drag-to-scroll en tablas
   ============================================================ */

(function() {
    var activeEl = null;
    var startX = 0;
    var initialScroll = 0;
    var wasMoved = false;

    function isInputElement(el) {
        return el && (
            el.tagName === 'INPUT' ||
            el.tagName === 'SELECT' ||
            el.tagName === 'TEXTAREA' ||
            el.isContentEditable ||
            el.closest('input, select, textarea, [contenteditable]')
        );
    }

    document.addEventListener('mousedown', function(e) {
        if (isInputElement(e.target)) return;
        
        var target = e.target.closest('.div-table-responsive');
        if (!target) return;
        
        if (e.button !== 0) return;
        
        activeEl = target;
        startX = e.clientX;
        initialScroll = activeEl.scrollLeft;
        wasMoved = false;
        target.style.cursor = 'grabbing';
    });

    document.addEventListener('mousemove', function(e) {
        if (!activeEl) return;
        
        var delta = startX - e.clientX;
        if (Math.abs(delta) > 3) wasMoved = true;
        activeEl.scrollLeft = initialScroll + delta;
    });

    document.addEventListener('mouseup', function() {
        if (activeEl) {
            activeEl.style.cursor = 'grab';
            activeEl = null;
        }
    });

    function addCursor(els) {
        for (var i = 0; i < els.length; i++) {
            var el = els[i];
            if (el.classList && el.classList.contains('div-table-responsive')) {
                el.style.cursor = 'grab';
            }
        }
    }

    addCursor(document.querySelectorAll('div.div-table-responsive'));

    if (typeof MutationObserver !== 'undefined' && document.body) {
        var obs = new MutationObserver(function(muts) {
            try {
                for (var i = 0; i < muts.length; i++) {
                    var m = muts[i];
                    if (!m.addedNodes) continue;
                    for (var j = 0; j < m.addedNodes.length; j++) {
                        var n = m.addedNodes[j];
                        if (n.nodeType === 1) {
                            if (n.classList && n.classList.contains('div-table-responsive')) {
                                n.style.cursor = 'grab';
                            }
                            if (n.querySelectorAll) {
                                var els = n.querySelectorAll('div.div-table-responsive');
                                addCursor(els);
                            }
                        }
                    }
                }
            } catch (e) {}
        });
        obs.observe(document.body, { childList: true, subtree: true });
    }
})();
