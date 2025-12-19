(function () {
    // Lista de palavras reservadas (pode ajustar se quiser mais)
    var reserved = [
      'SELECT','INSERT','UPDATE','DELETE','FROM','WHERE','JOIN','INNER','LEFT','RIGHT','FULL','OUTER','ON','GROUP','BY','ORDER','HAVING','AS','AND','OR','NOT','INTO','VALUES','SET','CREATE','ALTER','DROP','TRUNCATE','UNION','DISTINCT','TOP','LIMIT','LIKE','IS','NULL','EXISTS','CASE','WHEN','THEN','ELSE','END','BETWEEN','PRIMARY','KEY','FOREIGN','INDEX'
    , 'BDSeg_Prebeg','BDSeg_PrevindusNovo','BDSeg_Unisys','BDSeg_Funbep','BDSeg_WEGNovo','BDSeg_funepp','BDseg_Unileverprev','BDSeg_SCANIA','bdseg_prhosper','BDSeg_Brahma','BDSeg_Novartis','BDSeg_BoticarioPrev','BDSeg_ItausaNovo','BDSeg_FordNovo','BDSeg_Visteon','BDSeg_VisaoPrev','BDSeg_EnerPrev','BDSeg_ItauFM','BDSeg_SaoBernardo','BDSeg_MBPrev','BDSeg_ItauBank','BDSeg_ItauBanco','BDSeg_Multipla','BDSeg_BaNorte','BDSeg_UBB','BDSeg_AbrilNovo','BDSeg_GM_Net','BDSeg_promon','BDSeg_ItaubancoPPU','BDSeg_ItaubancoBDCD','BDSeg_BFPP','BDSeg_IBM','BDSeg_ItauBanco002','BDSeg_ItauBancoCD','BDSeg_ItauBancoFranPrev','BDSeg_ItauBancoLAM','BDSeg_ItauBancoRedeCardCD','BDSeg_ItauBancoCitiPrevi','BDSeg_Viva','BDSeg_Citi','BDSeg_Libertas','BDSeg_Usiminas','BDSeg_Elos','BDSeg_MetLife','BDSeg_FUSAN','BDSeg_Centrus','BDSeg_ECOS','BDSeg_SEBRAE','BDSeg_PrevemeII','BDSeg_CAPEF','BDSeg_MULTICOOP','BDSeg_SantanderPrevi', 'BDSeg_eletros'
    , 'BDadosPrebeg','BDadosPrevindus','BDadosUnisys','BDadosFunbep','BDadosWeg','BDadosFunepp','BDadosUnileverPrev','BDadosSCANIA','BDadosPrhosper','BDadosAmbev','BDadosNovartis','BDadosBoticarioPrev','BDadosItausa','BDadosFord','BDadosVisteon','BDadosVisaoPrev','BDadosEnerPrev','BDadosItauFM','BDadosSaoBernardo','BDadosMBPrev','BDadosItauBank','BDadosItauBanco','BDadosMultipla','BDadosBaNorte','BDadosUBB','BDadosAbril','BDadosGM_Net','BDadosPromon','BDadosItaubancoPPU','BDadosItaubancoBDCD','BDadosBFPP','BDadosIBM','BDadosItauBanco002','BDadosItauBancoCD','BDadosItauBancoFranPrev','BDadosItauBancoLAM','BDadosItauBancoRedeCardCD','BDadosItauBancoCitiPrevi','BdadosViva','BDadosCiti','BDadosLibertas','BDadosUsiminas','BDadosElos','BDadosMetLife','BDadosFUSAN','BDadosCentrus','BDadosECOS','BDadosSEBRAE','BDadosPrevemeII','BDadosCAPEF','BDadosMULTICOOP','BDadosSantanderPrevi','BDadosEletros'
    , 'BDadosPrebegProcesso', 'BDadosPrevindusProcesso', 'BDadosUnisysProcesso', 'BDadosFunbepProcesso', 'BDadosWEGProcesso', 'BDadosFuneppProcesso', 'BDadosUnileverPrevProcesso', 'BDadosSCANIAProcesso', 'BDadosPrhosperProcesso', 'BDadosAmbevProcesso', 'BDadosNovartisProcesso', 'BDadosBoticarioPrevProcesso', 'BDadosItausaProcesso', 'BDadosFordProcesso', 'BDadosVisteonProcesso', 'BDadosVisaoPrevProcesso', 'BDadosEnerPrevProcesso', 'BDadosItauFMProcesso', 'BDadosSaoBernardoProcesso', 'BDadosMBPrevProcesso', 'BDadosItauBankProcesso', 'BDadosItauBancoProcesso', 'BDadosMultiplaProcesso', 'BDadosBaNorteProcesso', 'BDadosUBBProcesso', 'BDadosAbrilProcesso', 'BDadosGM_NetProcesso', 'BDadosPromonProcesso', 'BDadosItaubancoPPUProcesso', 'BDadosItaubancoBDCDProcesso', 'BDadosBFPPProcesso', 'BDadosIBMProcesso', 'BDadosItauBanco002Processo', 'BDadosItauBancoCDProcesso', 'BDadosItauBancoFranPrevProcesso', 'BDadosItauBancoLAMProcesso', 'BDadosItauBancoRedeCardCDProcesso', 'BDadosItauBancoCitiPreviProcesso', 'BDadosVivaProcesso', 'BDadosCitiProcesso', 'BDadosLibertasProcesso', 'BDadosUsiminasProcesso', 'BDadosElosProcesso', 'BDadosMetLifeProcesso', 'BDadosFUSANProcesso', 'BDadosCentrusProcesso', 'BDadosECOSProcesso', 'BDadosSEBRAEProcesso', 'BDadosPrevemeIIProcesso', 'BDadosCAPEFProcesso', 'BDadosMULTICOOPProcesso', 'BDadosSantanderPreviProcesso', 'BDadosEletrosProcesso'
    , 'BD_Pagamento_9','BD_PAGAMENTO_38','BD_PAGAMENTO_44','BD_Pagamento_46','BD_Pagamento_57','BD_PAGAMENTO_64','BD_PAGAMENTO_68','BD_Pagamento_69','BD_Pagamento_72','BD_Pagamento_76','BD_Pagamento_77','BD_Pagamento_90','BD_PAGAMENTO_96','BD_Pagamento_105','BD_Pagamento_111','BD_Pagamento_119','BD_Pagamento_123','BD_Pagamento_124','BD_Pagamento_126','BD_Pagamento_127','BD_Pagamento_131','BD_Pagamento_132','BD_Pagamento_136','BD_Pagamento_137','BD_Pagamento_138','BD_Pagamento_139','BD_Pagamento_141','BD_Pagamento_142','BD_Pagamento_144','BD_Pagamento_145','BD_Pagamento_146','BD_Pagamento_148','BD_Pagamento_150','BD_Pagamento_151','BD_Pagamento_152','BD_Pagamento_153','BD_Pagamento_158','BD_Pagamento_159','BD_Pagamento_160','BD_Pagamento_162','BD_Pagamento_163','BD_Pagamento_164','BD_Pagamento_165','BD_Pagamento_179','BD_Pagamento_181','BD_Pagamento_183','BD_Pagamento_185','BD_Pagamento_189','BD_Pagamento_190','BD_Pagamento_191','BD_Pagamento_194','BD_Pagamento_307','BD_Pagamento_310'
    , 'BDEntidade', 'DWCadastro', 'BD_Pagamento'];
    var keywordsRegex = new RegExp('\\b(' + reserved.join('|') + ')\\b', 'gi');

    var currentColor = '#0b5394';

    function ensureStyle(color) {
        var style = document.getElementById('sql-keyword-style');
        if (!style) {
            style = document.createElement('style');
            style.id = 'sql-keyword-style';
            document.head.appendChild(style);
        }
        style.textContent = '.sql-keyword{color:' + color + ';font-weight:700;padding:0 2px;border-radius:2px;}';
    }

    function highlightSqlKeywords(el) {
        if (!el) return;
        // grava texto original para permitir desfazer
        if (!el.dataset.originalText) el.dataset.originalText = el.textContent;
        var text = el.textContent;
        var html = text.replace(keywordsRegex, function (m) { return '<span class="sql-keyword">' + m + '</span>'; });
        // aplica estilo atual antes de inserir as tags
        ensureStyle(currentColor);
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

    // Determine se estamos no site alvo (http://sistemas/Script)
    var isScriptSite = (location.hostname === 'sistemas' || location.host === 'sistemas') && location.pathname.indexOf('/Script') !== -1;

    // injeta um botão/site-control no próprio site (apenas quando isScriptSite)
    function injectSiteControl() {
        if (!isScriptSite) return;
        if (document.getElementById('sql-page-control')) return;
        var container = document.createElement('div');
        container.id = 'sql-page-control';
        container.innerHTML = '<button id="sql-page-toggle" title="Ativa/Desativa destaque">Ativar destaque</button>' +
                              '<input type="color" id="sql-page-color" title="Escolher cor" style="margin-left:8px;vertical-align:middle">' +
                              '<span id="sql-page-sample" style="display:inline-block;width:14px;height:14px;border:1px solid #ccc;margin-left:8px;border-radius:2px;vertical-align:middle"></span>';
        var style = document.createElement('style');
        style.id = 'sql-page-control-style';
        style.textContent = '#sql-page-control{position:fixed;right:18px;bottom:18px;z-index:2147483647;background:#fff;border:1px solid #ddd;padding:8px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,0.15);font-family:Arial, sans-serif;font-size:12px}' +
                            '#sql-page-control button{background:#0b5394;color:#fff;border:none;padding:6px 8px;border-radius:4px;cursor:pointer}' +
                            '#sql-page-control input[type=color]{width:34px;height:26px;padding:0;border:0;background:transparent;cursor:pointer}';
        document.head.appendChild(style);
        document.body.appendChild(container);

        var btn = document.getElementById('sql-page-toggle');
        var colorInput = document.getElementById('sql-page-color');
        var sample = document.getElementById('sql-page-sample');

        btn.addEventListener('click', function () {
            chrome.storage.sync.get({ sqlHighlighterEnabled: false }, function (res) {
                var next = !res.sqlHighlighterEnabled;
                chrome.storage.sync.set({ sqlHighlighterEnabled: next }, function () {
                    apply(next);
                    updateSiteControlUI(next, currentColor);
                });
            });
        });

        colorInput.addEventListener('input', function () {
            var color = colorInput.value;
            chrome.storage.sync.set({ sqlHighlightColor: color }, function () {
                currentColor = color;
                ensureStyle(currentColor);
                updateSiteControlUI(null, currentColor);
            });
        });

        // inicializa valores
        chrome.storage.sync.get({ sqlHighlightColor: currentColor, sqlHighlighterEnabled: false }, function (res) {
            currentColor = res.sqlHighlightColor || currentColor;
            colorInput.value = currentColor;
            sample.style.backgroundColor = currentColor;
            updateSiteControlUI(res.sqlHighlighterEnabled, currentColor);
        });
    }

    function updateSiteControlUI(enabled, color) {
        var btn = document.getElementById('sql-page-toggle');
        var colorInput = document.getElementById('sql-page-color');
        var sample = document.getElementById('sql-page-sample');
        if (!btn) return;
        if (enabled !== null && enabled !== undefined) {
            btn.textContent = enabled ? 'Desativar destaque' : 'Ativar destaque';
            btn.style.background = enabled ? '#c0392b' : '#0b5394';
        }
        if (color) {
            colorInput.value = color;
            sample.style.backgroundColor = color;
        }
    }

    // tenta aplicar quando o elemento aparecer (caso o HTML seja carregado depois) e também injeta controle do site se aplicável
    function waitForElementsAndApply(enabled) {
        var tries = 0;
        function tryOnce() {
            var el = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1') || document.querySelector('#ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter1');
            var el2 = document.getElementById('ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter2') || document.querySelector('#ctl00_ContentPlaceHolder1_grdTarefaDetails_CodeHighlighter2');
            if (el || el2) {
                apply(enabled);
                // injeta o botão do site se estivermos no host correto
                if (isScriptSite) injectSiteControl();
            } else if (tries < 20) {
                tries++;
                setTimeout(tryOnce, 300);
            } else {
                // remove controle do site se o elemento não estiver presente
                var existing = document.getElementById('sql-page-control');
                if (existing) existing.remove();
                var style = document.getElementById('sql-page-control-style'); if (style) style.remove();
            }
        }
        tryOnce();
    }

    // inicializa com o estado salvo
    chrome.storage.sync.get({ sqlHighlighterEnabled: false, sqlHighlightColor: currentColor }, function (res) {
        currentColor = res.sqlHighlightColor || currentColor;
        ensureStyle(currentColor);
        if (isScriptSite) injectSiteControl();
        waitForElementsAndApply(res.sqlHighlighterEnabled);
    });

    // responde a mudan as de storage
    chrome.storage.onChanged.addListener(function (changes) {
        if (changes.sqlHighlighterEnabled) {
            waitForElementsAndApply(changes.sqlHighlighterEnabled.newValue);
            updateSiteControlUI(changes.sqlHighlighterEnabled.newValue, currentColor);
        }
        if (changes.sqlHighlightColor) {
            currentColor = changes.sqlHighlightColor.newValue;
            ensureStyle(currentColor);
            updateSiteControlUI(null, currentColor);
        }
    });

    // aceita mensagens diretas do popup
    chrome.runtime.onMessage.addListener(function (msg, sender, sendResponse) {
        if (msg && msg.type === 'toggle') {
            waitForElementsAndApply(msg.enabled);
            updateSiteControlUI(msg.enabled, currentColor);
        }
        if (msg && msg.type === 'color') {
            currentColor = msg.color;
            ensureStyle(currentColor);
            updateSiteControlUI(null, currentColor);
        }
    });
})();