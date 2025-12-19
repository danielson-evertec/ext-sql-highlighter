(function () {
    // Lista de palavras reservadas (pode ajustar se quiser mais)
    var reserved = ['SELECT','INSERT','UPDATE','DELETE','FROM','WHERE','JOIN','INNER','LEFT','RIGHT','FULL','OUTER','ON','GROUP','BY','ORDER','HAVING','AS','AND','OR','NOT','INTO','VALUES','SET','CREATE','ALTER','DROP','TRUNCATE','UNION','DISTINCT','TOP','LIMIT','LIKE','IS','NULL','EXISTS','CASE','WHEN','THEN','ELSE','END','BETWEEN','PRIMARY','KEY','FOREIGN','INDEX'];
    var keywordsRegex = new RegExp('\\b(' + reserved.join('|') + ')\\b', 'gi');

    function highlightSqlKeywords(el) {
        if (!el) return;
        // grava texto original para permitir desfazer
        if (!el.dataset.originalText) el.dataset.originalText = el.textContent;
        var text = el.textContent;
        var html = text.replace(keywordsRegex, function (m) { return '<span class="sql-keyword">' + m + '</span>'; });
        // injeta estilo local (evita colis�o com a p�gina)
        if (!document.getElementById('sql-keyword-style')) {
            var style = document.createElement('style');
            style.id = 'sql-keyword-style';
            style.textContent = '.sql-keyword{color:#0000FF;font-weight:700;padding:0 2px;border-radius:2px;}';
            document.head.appendChild(style);
        }
        el.innerHTML = html;
    }

    function removeHighlight(el) {
        if (!el) return;
        if (el.dataset.originalText) {
            el.textContent = el.dataset.originalText;
            delete el.dataset.originalText;
        }
        var style = document.getElementById('sql-keyword-style');
        if (style) style.remove();
    }

    function apply(state) {
        var el = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1');
        var el2 = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter2');
        if (state) {
            highlightSqlKeywords(el);
            highlightSqlKeywords(el2);
        } else {
            removeHighlight(el);
            removeHighlight(el2);
        }
    }

    // tenta aplicar quando o elemento aparecer (caso o HTML seja carregado depois)
    function waitForElementsAndApply(enabled) {
        var tries = 0;
        function tryOnce() {
            var el = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1') || document.querySelector('#ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1');
            var el2 = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter2') || document.querySelector('#ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter2');
            if (el || el2) {
                apply(enabled);
            } else if (tries < 20) {
                tries++;
                setTimeout(tryOnce, 300);
            }
        }
        tryOnce();
    }

    // inicializa com o estado salvo
    chrome.storage.sync.get({ sqlHighlighterEnabled: false }, function (res) {
        waitForElementsAndApply(res.sqlHighlighterEnabled);
    });

    // responde a mudan�as de storage
    chrome.storage.onChanged.addListener(function (changes) {
        if (changes.sqlHighlighterEnabled) {
            waitForElementsAndApply(changes.sqlHighlighterEnabled.newValue);
        }
    });

    // aceita mensagens diretas do popup
    chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
        if (msg && msg.type === 'toggle') {
            waitForElementsAndApply(msg.enabled);
        }
    });
})();