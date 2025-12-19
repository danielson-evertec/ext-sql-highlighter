document.addEventListener('DOMContentLoaded', function () {
    var checkbox = document.getElementById('toggle');
    var status = document.getElementById('status');
    var colorPicker = document.getElementById('colorPicker');
    var colorVal = document.getElementById('colorVal');
    var colorSample = document.getElementById('colorSample');

    function updateStatus(enabled) {
        status.textContent = enabled ? 'Ativado' : 'Desativado';
    }

    function updateColorDisplay(color) {
        if (!color) return;
        colorVal.value = color;
        colorSample.style.backgroundColor = color;
        colorPicker.value = color;
    }

    chrome.storage.sync.get({ sqlHighlighterEnabled: false, sqlHighlightColor: '#0b5394' }, function (res) {
        checkbox.checked = res.sqlHighlighterEnabled;
        updateStatus(res.sqlHighlighterEnabled);
        updateColorDisplay(res.sqlHighlightColor);
    });

    checkbox.addEventListener('change', function () {
        var enabled = checkbox.checked;
        chrome.storage.sync.set({ sqlHighlighterEnabled: enabled }, function () {
            updateStatus(enabled);
            // manda mensagem para a aba ativa para aplicar imediatamente
            chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
                tabs.forEach(function (t) {
                    chrome.tabs.sendMessage(t.id, { type: 'toggle', enabled: enabled });
                });
            });
        });
    });

    colorPicker.addEventListener('input', function () {
        var color = colorPicker.value;
        chrome.storage.sync.set({ sqlHighlightColor: color }, function () {
            updateColorDisplay(color);
            chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
                tabs.forEach(function (t) {
                    chrome.tabs.sendMessage(t.id, { type: 'color', color: color });
                });
            });
        });
    });

    // atualiza UI se outro local (ou sincronização) mudar storage
    chrome.storage.onChanged.addListener(function (changes) {
        if (changes.sqlHighlighterEnabled) {
            checkbox.checked = changes.sqlHighlighterEnabled.newValue;
            updateStatus(changes.sqlHighlighterEnabled.newValue);
        }
        if (changes.sqlHighlightColor) {
            updateColorDisplay(changes.sqlHighlightColor.newValue);
        }
    });
});